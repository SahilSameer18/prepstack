const t = require('./helpers/setup');
const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { Evidence } = require('../src/modules/learning/evidence.model');
const { recordEvidence, currentEvidence } = require('../src/modules/learning/evidence.service');
const { resolveActivity } = require('../src/modules/learning/learningCatalog');
const { previewPlannerEvidence, legacyKey } = require('../src/modules/learning/plannerEvidence');

const activity = { kind: 'notes-topic', id: 'dbms-indexing-file-organization/composite-multi-column-indexes' };
let sequence = 0;
function observation(changes = {}) {
  return {
    sourceEventId: `event-${++sequence}`, attemptId: `attempt-${sequence}`, activity,
    activityVersion: resolveActivity(activity).version, skillId: 'dbms.composite-indexes',
    dimension: 'reasoning', criterionId: 'index-choice', rubricVersion: 'fixture-v1',
    method: 'self-reported', assistance: 'hinted', outcome: 'partial',
    occurredAt: '2026-01-01T12:00:00Z', ...changes,
  };
}
const context = account => ({ userId: account.id, source: 'notes' });
const hasStatus = code => error => error.statusCode === code;

describe('Shared evidence: transactional append, privacy and replay', () => {
  before(async () => { await t.start({ replSet: true }); await Evidence.init(); });
  after(() => t.stop());

  it('deduplicates concurrent delivery retries and rejects changed payloads', async () => {
    const account = await t.register();
    const User = t.getModels().User;
    const initialVersion = (await User.findById(account.id)).__v;
    const input = observation();
    const records = await Promise.all(Array.from({ length: 4 }, () => recordEvidence(context(account), input)));
    assert.equal(new Set(records.map(record => String(record._id))).size, 1);
    assert.equal(await Evidence.countDocuments({ user: account.id }), 1);
    assert.equal((await User.findById(account.id)).__v, initialVersion, 'evidence must not change the version used by other user updates');
    assert.equal((await User.findById(account.id)).evidenceWriteVersion, undefined, 'the transaction fence is private');
    await assert.rejects(recordEvidence(context(account), { ...input, outcome: 'demonstrated' }), hasStatus(409));
  });

  it('appends corrections, keeps original history and counts only the current result', async () => {
    const account = await t.register();
    const input = observation();
    const first = await recordEvidence(context(account), input);
    const corrected = { ...input, sourceEventId: `correction-${sequence}`, supersedesId: String(first._id), outcome: 'demonstrated' };
    const second = await recordEvidence(context(account), corrected);
    assert.equal(await Evidence.countDocuments({ user: account.id }), 2);
    assert.equal((await Evidence.findById(first._id)).outcome, 'partial');
    assert.equal((await currentEvidence(account.id))[0].outcome, 'demonstrated');
    assert.equal((await currentEvidence(account.id)).length, 1);
    assert.equal(String((await recordEvidence(context(account), corrected))._id), String(second._id));
    await assert.rejects(recordEvidence(context(account), { ...corrected, sourceEventId: 'stale-correction' }), hasStatus(409));
    const third = await recordEvidence(context(account), { ...corrected, sourceEventId: 'next-correction', supersedesId: String(second._id), outcome: 'unevaluated' });
    assert.equal(String((await currentEvidence(account.id))[0]._id), String(third._id));
  });

  it('requires corrections for a changed result on the same attempt and criterion', async () => {
    const account = await t.register();
    const input = observation();
    await recordEvidence(context(account), input);
    await assert.rejects(recordEvidence(context(account), { ...input, sourceEventId: 'second-root' }), hasStatus(409));
    await recordEvidence(context(account), { ...input, sourceEventId: 'new-attempt', attemptId: 'new-attempt' });
    assert.equal((await currentEvidence(account.id)).length, 2);
  });

  it('can stop new recording for rollback while keeping existing evidence readable', async () => {
    const account = await t.register();
    await recordEvidence(context(account), observation());
    const prior = process.env.LEARNING_EVIDENCE_WRITES;
    process.env.LEARNING_EVIDENCE_WRITES = 'off';
    try {
      await assert.rejects(recordEvidence(context(account), observation()), hasStatus(503));
      assert.equal((await currentEvidence(account.id)).length, 1);
    } finally {
      if (prior === undefined) delete process.env.LEARNING_EVIDENCE_WRITES;
      else process.env.LEARNING_EVIDENCE_WRITES = prior;
    }
  });

  it('accepts one competing correction and rejects the other without duplicate credit', async () => {
    const account = await t.register();
    const input = observation();
    const first = await recordEvidence(context(account), input);
    const results = await Promise.allSettled(['a', 'b'].map(suffix => recordEvidence(context(account), {
      ...input, sourceEventId: `race-${suffix}`, supersedesId: String(first._id), outcome: 'demonstrated',
    })));
    assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
    assert.equal(results.find(result => result.status === 'rejected').reason.statusCode, 409);
    assert.equal((await currentEvidence(account.id)).length, 1);
  });

  it('rejects cross-account corrections and changes to the attempt/criterion scope', async () => {
    const owner = await t.register(); const other = await t.register();
    const input = observation();
    const original = await recordEvidence(context(owner), input);
    const correction = { ...input, sourceEventId: 'wrong-owner', supersedesId: String(original._id) };
    await assert.rejects(recordEvidence(context(other), correction), hasStatus(404));
    for (const changed of [{ attemptId: 'different-attempt' }, { criterionId: 'different-criterion' }, { rubricVersion: 'different-rubric' }]) {
      await assert.rejects(recordEvidence(context(owner), { ...correction, ...changed }), hasStatus(409));
    }
    assert.equal(await Evidence.countDocuments({ user: other.id }), 0);
  });

  it('validates input, known mappings, versions and dates at the producer boundary', async () => {
    const account = await t.register();
    for (const changed of [
      { ownerId: account.id }, { user: account.id }, { method: 'trusted' }, { outcome: 'mastered' },
      { skillId: 'unknown' }, { occurredAt: 'not-a-date' }, { occurredAt: '9999-01-01T00:00:00Z' },
      { activity: { kind: 'problem', id: 'https://example.com/unknown' } },
    ]) await assert.rejects(recordEvidence(context(account), observation(changed)), hasStatus(422));
    await assert.rejects(recordEvidence(context(account), observation({ activityVersion: 'old-version' })), hasStatus(409));
    await assert.rejects(recordEvidence({ ...context(account), source: 'unknown' }, observation()), hasStatus(422));
    assert.equal(await Evidence.countDocuments({ user: account.id }), 0);
  });

  it('replays legacy exposure without upgrading self-reports or inventing content versions', async () => {
    const account = await t.register();
    const item = { type: 'notes', ref: 'notes:dbms:dbms-introduction' };
    const plan = { _id: 'old-plan', items: [item], learningAttempts: [{ key: legacyKey(item), kind: 'task', at: '2026-01-01T12:00:00Z', day: '2026-01-01', complete: true, tested: true, outcome: 'independent' }] };
    const input = previewPlannerEvidence(plan).observations[0];
    const producer = { userId: account.id, source: 'planner-legacy' };
    await recordEvidence(producer, input);
    await recordEvidence(producer, input);
    const [record] = await currentEvidence(account.id);
    assert.equal(record.method, 'self-reported');
    assert.equal(record.outcome, 'unevaluated');
    assert.equal(record.assistance, 'unknown');
    assert.equal(record.activityVersion, 'legacy-unknown');
    await assert.rejects(recordEvidence(producer, { ...input, method: 'test-checked' }), hasStatus(422));
    assert.equal(await Evidence.countDocuments({ user: account.id }), 1);
  });

  it('returns only owned current records and refuses generic evidence writes', async () => {
    const owner = await t.register(); const other = await t.register();
    await recordEvidence(context(owner), observation());
    await recordEvidence(context(other), observation());
    const result = await t.api.get('/api/learning/evidence?skillId=dbms.composite-indexes&limit=1', { cookies: owner.cookies });
    assert.equal(result.status, 200);
    assert.equal(result.body.data.observations.length, 1);
    assert.equal(result.body.data.observations[0].ownerId, owner.id);
    assert.equal(result.body.data.observations[0].payloadHash, undefined);
    for (const query of ['limit=0', 'limit=101', 'ownerId=someone', 'skillId=unknown']) {
      assert.equal((await t.api.get(`/api/learning/evidence?${query}`, { cookies: owner.cookies })).status, 422);
    }
    assert.equal((await t.api.get('/api/learning/evidence')).status, 401);
    assert.equal((await t.api.post('/api/learning/evidence', { cookies: owner.cookies, body: observation({ method: 'test-checked' }) })).status, 404);
  });

  it('rolls back an interrupted append without changing history or the user write fence', async () => {
    const account = await t.register();
    const User = t.getModels().User;
    const before = (await User.findById(account.id).select('+evidenceWriteVersion')).evidenceWriteVersion;
    const originalCreate = Evidence.create;
    Evidence.create = async () => { throw new Error('simulated storage failure'); };
    try { await assert.rejects(recordEvidence(context(account), observation()), /simulated storage failure/); }
    finally { Evidence.create = originalCreate; }
    assert.equal(await Evidence.countDocuments({ user: account.id }), 0);
    assert.equal((await User.findById(account.id).select('+evidenceWriteVersion')).evidenceWriteVersion, before);
  });

  it('deletes correction chains and prevents old sessions or producers recreating orphan evidence', async () => {
    const account = await t.register(); const other = await t.register();
    const input = observation();
    const first = await recordEvidence(context(account), input);
    await recordEvidence(context(account), { ...input, sourceEventId: 'delete-correction', supersedesId: String(first._id) });
    await recordEvidence(context(other), observation());
    assert.equal((await t.api.del('/api/user/account', { cookies: account.cookies, body: { password: account.password } })).status, 200);
    assert.equal(await Evidence.countDocuments({ user: account.id }), 0);
    assert.equal(await Evidence.countDocuments({ user: other.id }), 1);
    await assert.rejects(recordEvidence(context(account), observation()), hasStatus(404));
    assert.equal((await t.api.get('/api/learning/evidence', { cookies: account.cookies })).status, 401);
    assert.equal((await t.api.post('/api/learning/evidence', { cookies: account.cookies, body: input })).status, 401);
  });

  it('leaves no orphan evidence when account deletion races multiple appends', async () => {
    const account = await t.register();
    const pending = Array.from({ length: 4 }, () => recordEvidence(context(account), observation()));
    const deletion = t.api.del('/api/user/account', { cookies: account.cookies, body: { password: account.password } });
    const results = await Promise.allSettled([...pending, deletion]);
    assert.equal(results.at(-1).status, 'fulfilled');
    assert.equal(results.at(-1).value.status, 200);
    assert.equal(await Evidence.countDocuments({ user: account.id }), 0);
    assert.equal(await t.getModels().User.exists({ _id: account.id }), null);
    for (const result of results.slice(0, -1)) if (result.status === 'rejected') assert.equal(result.reason.statusCode, 404);
  });
});

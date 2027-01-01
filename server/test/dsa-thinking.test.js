const t = require('./helpers/setup');
const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const Attempt = require('../src/modules/dsa-thinking/thinking.model');
const { Evidence } = require('../src/modules/learning/evidence.model');
const { activities, checkAnswers } = require('../src/modules/dsa-thinking/thinking.catalog');
const service = require('../src/modules/dsa-thinking/thinking.service');
const { resolveActivity, skillsForActivity } = require('../src/modules/learning/learningCatalog');

// A test-only activity exercises every checker without changing product content.
const fixture = {
  id: 'reasoning-test-001', guideId: 'foundations', version: 1, mode: 'independent', skills: ['T01', 'T02'], title: 'Fixture contract',
  questions: [
    { id: 'n', kind: 'number', expected: -6, feedback: { correct: 'Right number.', incorrect: 'Check the total.' } },
    { id: 's', kind: 'select', options: [{ id: 'a' }, { id: 'b' }], expected: 'b', feedback: { correct: 'Right choice.', incorrect: 'Check the condition.' } },
    { id: 'm', kind: 'multi', options: [{ id: 'a' }, { id: 'b' }, { id: 'c' }], expected: ['a', 'c'], feedback: { correct: 'Right set.', incorrect: 'Check each member.' } },
    { id: 'o', kind: 'order', options: [{ id: 'a' }, { id: 'b' }], expected: ['b', 'a'], feedback: { correct: 'Right order.', incorrect: 'Check the dependency.' } },
  ],
};
activities().push(fixture);
const answers = { n: -6, s: 'b', m: ['c', 'a'], o: ['b', 'a'] };
let counter = 0;
const input = (changes = {}) => ({ attemptId: `attempt-test-${++counter}`, activityId: fixture.id, contentVersion: 1, mode: 'independent', priorExposure: 'first-time', ...changes });
const update = (revision = 0, changes = {}) => ({ revision, answers, help: 'none', ...changes });
const post = (account, body) => t.api.post('/api/dsa-thinking/attempts', { cookies: account.cookies, body });
const complete = (account, id, body = update()) => t.api.post(`/api/dsa-thinking/attempts/${id}/complete`, { cookies: account.cookies, body });

describe('DSA reasoning private attempts and shared evidence', () => {
  before(async () => { await t.start({ replSet: true }); await Promise.all([Attempt.init(), Evidence.init()]); });
  after(() => t.stop());

  it('requires login and rejects fabricated scores, scratchpad text and unsupported input', async () => {
    assert.equal((await t.api.get('/api/dsa-thinking/progress')).status, 401);
    const owner = await t.register();
    for (const extra of [{ score: 100 }, { userId: owner.id }, { scratchpad: 'private notes' }]) {
      assert.equal((await post(owner, input(extra))).status, 422);
    }
    assert.equal((await post(owner, input({ activityId: 'missing-activity' }))).status, 404);
    assert.equal((await post(owner, input({ contentVersion: 99 }))).status, 409);
    const started = await post(owner, input());
    assert.equal(started.status, 200);
    assert.equal(started.headers['cache-control'], 'private, no-store');
    assert.equal(started.body.data.attempt.result, undefined);
    assert.equal(started.body.data.attempt.user, undefined);
    assert.equal(started.body.data.attempt.activityHash, undefined);
  });

  it('registers Thinking tasks in the existing evidence catalog and accepts all supported checker types', () => {
    const registered = resolveActivity({ kind: 'thinking-task', id: fixture.id });
    assert.ok(registered);
    assert.deepEqual(skillsForActivity(registered).map(skill => skill.id).sort(), ['dsa.thinking.contract', 'dsa.thinking.trace']);
    assert.equal(checkAnswers(fixture, answers, true).filter(check => check.correct).length, 4);
    assert.throws(() => checkAnswers(fixture, { ...answers, extra: 1 }, true), /unknown question/);
    assert.throws(() => checkAnswers(fixture, { ...answers, n: 'wrong type' }, true), /finite number/);
    assert.throws(() => checkAnswers(fixture, { ...answers, m: ['a', 'a'] }, true), /distinct/);
    assert.throws(() => checkAnswers(fixture, { ...answers, o: ['b'] }, true), /each available step/);
  });

  it('checks every canonical activity and rejects plausible wrong answers for each question', () => {
    const catalog = activities().filter(activity => activity.id !== fixture.id);
    assert.ok(catalog.length >= 55, 'retain all originally published activities');
    for (const activity of catalog) {
      const expected = Object.fromEntries(activity.questions.map(question => [question.id, question.expected]));
      assert.ok(checkAnswers(activity, expected, true).every(check => check.correct), activity.id);
      for (const question of activity.questions) {
        let wrong;
        if (question.kind === 'number') wrong = question.expected + 1;
        else if (question.kind === 'select') wrong = question.options.find(option => option.id !== question.expected).id;
        else if (question.kind === 'order') wrong = [...question.expected].reverse();
        else wrong = question.expected.length ? question.expected.slice(1) : [question.options[0].id];
        const result = checkAnswers(activity, { ...expected, [question.id]: wrong }, true);
        assert.equal(result.find(check => check.questionId === question.id).correct, false, `${activity.id}/${question.id}`);
      }
    }
  });

  it('deduplicates concurrent start and completion retries without duplicate evidence', async () => {
    const owner = await t.register();
    const body = input();
    const starts = await Promise.all(Array.from({ length: 3 }, () => post(owner, body)));
    assert.ok(starts.every(result => result.status === 200), JSON.stringify(starts.map(result => result.body)));
    assert.equal(await Attempt.countDocuments({ user: owner.id }), 1);
    const results = await Promise.all(Array.from({ length: 3 }, () => complete(owner, body.attemptId)));
    assert.ok(results.every(result => result.status === 200), JSON.stringify(results.map(result => result.body)));
    assert.equal(await Evidence.countDocuments({ user: owner.id, source: 'dsa' }), 4);
    assert.equal(await Evidence.countDocuments({ user: owner.id, skillId: 'dsa.thinking.trace' }), 0, 'supporting skills are not all credited from a structured answer');
    assert.equal(results[0].body.data.attempt.result.correct, 4);
    assert.equal(results[0].body.data.attempt.result.evidenceStatus, 'saved');
    assert.equal((await complete(owner, body.attemptId, update(0, { answers: { ...answers, n: 0 } }))).status, 409);
  });

  it('enforces ownership, stale revisions and finalization without leaking another owner result', async () => {
    const owner = await t.register(); const other = await t.register();
    const body = input(); await post(owner, body);
    assert.equal((await t.api.get(`/api/dsa-thinking/attempts/${body.attemptId}`, { cookies: other.cookies })).status, 404);
    const path = `/api/dsa-thinking/attempts/${body.attemptId}`;
    const saved = await t.api.patch(path, { cookies: owner.cookies, body: update(0) });
    assert.equal(saved.status, 200);
    assert.equal(saved.body.data.attempt.revision, 1);
    assert.equal((await t.api.patch(path, { cookies: owner.cookies, body: update(0) })).status, 409);
    assert.equal((await complete(owner, body.attemptId, update(0))).status, 409);
    assert.equal((await complete(owner, body.attemptId, update(1))).status, 200);
    assert.equal((await t.api.patch(path, { cookies: owner.cookies, body: update(2) })).status, 409);
  });

  it('never downgrades known help and a retry cannot become a first independent exposure', async () => {
    const owner = await t.register(); const first = input(); await post(owner, first);
    const path = `/api/dsa-thinking/attempts/${first.attemptId}`;
    await t.api.patch(path, { cookies: owner.cookies, body: update(0, { help: 'hinted' }) });
    const saved = await t.api.patch(path, { cookies: owner.cookies, body: update(1, { help: 'none' }) });
    assert.equal(saved.body.data.attempt.help, 'hinted');
    const result = await complete(owner, first.attemptId, update(2));
    assert.equal(result.body.data.attempt.result.assistance, 'hinted');
    const second = await post(owner, input());
    assert.equal(second.body.data.attempt.priorExposure, 'seen-before');
    assert.equal(second.body.data.attempt.help, 'solution-seen');
    const retry = await complete(owner, second.body.data.attempt.attemptId);
    assert.equal(retry.body.data.attempt.result.assistance, 'solution-seen');

    const separate = await t.register();
    const hintOnly = input(); await post(separate, hintOnly);
    await t.api.patch(`/api/dsa-thinking/attempts/${hintOnly.attemptId}`, { cookies: separate.cookies, body: update(0, { help: 'hinted' }) });
    const later = input(); await post(separate, later); await complete(separate, later.attemptId);
    const afterLater = await post(separate, input());
    assert.equal(afterLater.body.data.attempt.help, 'solution-seen', 'a later completed attempt must dominate an earlier hint-only attempt');
  });

  it('persists help without answers or checking, merges delayed exposure, and resumes the same attempt', async () => {
    const owner = await t.register(); const body = input(); await post(owner, body);
    const path = `/api/dsa-thinking/attempts/${body.attemptId}`;
    const patch = payload => t.api.patch(path, { cookies: owner.cookies, body: payload });
    const hint = await patch({ revision: 0, help: 'hinted' });
    assert.equal(hint.status, 200);
    assert.equal(hint.body.data.attempt.status, 'started');
    assert.deepEqual(hint.body.data.attempt.answers || {}, {});
    assert.equal(await Evidence.countDocuments({ user: owner.id }), 0);
    const saved = await patch(update(1));
    assert.equal(saved.status, 200);
    const delayed = await patch({ revision: 0, help: 'solution-seen' });
    assert.equal(delayed.status, 200);
    assert.deepEqual(delayed.body.data.attempt.answers, answers);
    assert.equal(delayed.body.data.attempt.revision, 3);
    const repeat = await patch({ revision: 0, help: 'hinted' });
    assert.equal(repeat.body.data.attempt.revision, 3);
    const resumed = await post(owner, body);
    assert.equal(resumed.body.data.attempt.help, 'solution-seen');
    assert.equal(await Attempt.countDocuments({ user: owner.id }), 1);
    assert.equal((await complete(owner, body.attemptId, update(3))).status, 200);
    assert.equal((await patch({ revision: 0, help: 'solution-seen' })).status, 409);
  });

  it('rolls attempt finalization back when shared evidence writes are disabled', async () => {
    const owner = await t.register(); const body = input(); await post(owner, body);
    const previous = process.env.LEARNING_EVIDENCE_WRITES;
    process.env.LEARNING_EVIDENCE_WRITES = 'off';
    try {
      assert.equal((await complete(owner, body.attemptId)).status, 503);
      assert.equal((await Attempt.findOne({ user: owner.id, attemptId: body.attemptId })).status, 'started');
      assert.equal(await Evidence.countDocuments({ user: owner.id }), 0);
    } finally {
      if (previous === undefined) delete process.env.LEARNING_EVIDENCE_WRITES;
      else process.env.LEARNING_EVIDENCE_WRITES = previous;
    }
    assert.equal((await complete(owner, body.attemptId)).status, 200);
  });

  it('leaves saved plans and sheet solves untouched and offers only optional practice links', async () => {
    const owner = await t.register();
    await t.seedSheets();
    const plan = await t.api.post('/api/plan', { cookies: owner.cookies, body: { goalType: 'placements', style: 'one-topic', weeks: 4, weekdayHours: 4, weekendHours: 4, restDay: null, sheetSlug: 'blind-75', subjects: [] } });
    assert.equal(plan.status, 201, JSON.stringify(plan.body));
    const Plan = require('../src/modules/plan/plan.model');
    const before = await Plan.findOne({ user: owner.id }).lean();
    const solvesBefore = await t.api.get('/api/sheets/blind-75/progress', { cookies: owner.cookies });
    const body = input(); await post(owner, body); await complete(owner, body.attemptId);
    assert.deepEqual(await Plan.findOne({ user: owner.id }).lean(), before);
    assert.deepEqual((await t.api.get('/api/sheets/blind-75/progress', { cookies: owner.cookies })).body, solvesBefore.body);
    const offers = await t.api.get('/api/dsa-thinking/recommendations', { cookies: owner.cookies });
    assert.equal(offers.status, 200);
    assert.equal(offers.body.data.scheduling.available, true);
    assert.ok(offers.body.data.recommendations.length > 0);
    const learning = await t.api.get('/api/plan/learning', { cookies: owner.cookies });
    const offer = learning.body.data.offers.find(item => item.id.startsWith('thinking:'));
    assert.ok(offer, JSON.stringify(learning.body));
    const preview = await t.api.post('/api/plan/learning/preview', { cookies: owner.cookies, body: { offerId: offer.id } });
    assert.equal(preview.status, 200, JSON.stringify(preview.body));
    assert.deepEqual(await Plan.findOne({ user: owner.id }).lean(), before, 'preview must not save the change');
    const applied = await t.api.post('/api/plan/learning/apply', { cookies: owner.cookies, body: { offerId: offer.id, checksum: preview.body.data.checksum } });
    assert.equal(applied.status, 200, JSON.stringify(applied.body));
    const after = await Plan.findOne({ user: owner.id }).lean();
    assert.ok(after.items.some(item => item.source === 'learning' && item.link.startsWith('/dsa/practice/reasoning-')));
    assert.equal(after.deadline, before.deadline);
    const afterOffers = await t.api.get('/api/plan/learning', { cookies: owner.cookies });
    assert.ok(!afterOffers.body.data.offers.some(item => item.id === offer.id), 'pending Thinking activity must not be duplicated');
    assert.deepEqual((await t.api.get('/api/sheets/blind-75/progress', { cookies: owner.cookies })).body, solvesBefore.body);
  });

  it('account deletion removes attempts and evidence and fences further writes', async () => {
    const owner = await t.register(); const body = input(); await post(owner, body); await complete(owner, body.attemptId);
    const erased = await t.api.del('/api/user/account', { cookies: owner.cookies, body: { password: owner.password } });
    assert.equal(erased.status, 200);
    assert.equal(await Attempt.countDocuments({ user: owner.id }), 0);
    assert.equal(await Evidence.countDocuments({ user: owner.id }), 0);
    await assert.rejects(service.startAttempt(owner.id, input()), error => error.statusCode === 404);
  });

  it('leaves no orphan reasoning attempts when account deletion races starts', async () => {
    const owner = await t.register();
    await Promise.allSettled([
      ...Array.from({ length: 3 }, () => service.startAttempt(owner.id, input())),
      t.api.del('/api/user/account', { cookies: owner.cookies, body: { password: owner.password } }),
    ]);
    assert.equal(await t.getModels().User.countDocuments({ _id: owner.id }), 0);
    assert.equal(await Attempt.countDocuments({ user: owner.id }), 0);
    assert.equal(await Evidence.countDocuments({ user: owner.id }), 0);
  });
});

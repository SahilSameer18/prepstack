import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mayReadOrder, acceptSession, profilePatch, dueOccurrences, claimJob, finishJob, receiveWebhook, resumeEvents, enqueueFrame, readConfig, reloadConfig, latencyBudget, rolloutDecision } from './operations-reference.mjs';

const actor = { id: 'u1', tenantId: 'a' };
const order = { ownerId: 'u1', tenantId: 'a' };
const member = { userId: 'u1', tenantId: 'a', active: true, permissions: [] };
test('authorization binds actor, membership, tenant and object; absent evidence denies', () => {
  assert.equal(mayReadOrder(actor, order, member), true);
  for (const changed of [null, { ...member, active: false }, { ...member, tenantId: 'b' }, { ...member, userId: 'u2' }]) assert.equal(mayReadOrder(actor, order, changed), false);
  assert.equal(mayReadOrder(actor, { ...order, ownerId: 'u2' }, member), false);
  assert.equal(mayReadOrder(actor, { ...order, ownerId: 'u2' }, { ...member, permissions: undefined }), false);
  assert.equal(mayReadOrder({ ...actor, tenantId: 'b' }, order, member), false);
  assert.equal(mayReadOrder(actor, { ...order, tenantId: 'b' }, { ...member, permissions: ['orders:read:any'] }), false);
  assert.equal(mayReadOrder(actor, { ...order, ownerId: 'u2' }, { ...member, permissions: ['orders:read:any'] }), true);
});
test('expired, revoked and older account-version sessions are refused', () => {
  const session = { expiresAt: 100, accountVersion: 2, revoked: false };
  assert.equal(acceptSession(session, 99, 2), true);
  assert.equal(acceptSession(session, 100, 2), false);
  assert.equal(acceptSession({ ...session, revoked: true }, 99, 2), false);
  assert.equal(acceptSession(session, 99, 3), false);
});
test('an accepted profile schema never binds permission fields', () => {
  assert.deepEqual(profilePatch({ displayName: '  Mira  ' }), { displayName: 'Mira' });
  assert.throws(() => profilePatch({ displayName: 'Mira', role: 'admin' }));
  assert.throws(() => profilePatch({ displayName: '' }));
});
test('missed occurrences have unique instants and bounded catchup', () => {
  assert.deepEqual(dueOccurrences([10, 20, 20, 30, 40], 10, 40, 2), { selected: [20, 30], remaining: 1 });
  assert.throws(() => dueOccurrences([], 10, 9, 1));
});
test('lease expiry does not allow the older worker to finalize newer ownership', () => {
  const job = { done: false, owner: null, leaseUntil: 0, generation: 0 };
  const a = claimJob(job, 'a', 0, 10);
  assert.equal(claimJob(job, 'b', 9, 10), null);
  const b = claimJob(job, 'b', 10, 10);
  assert.equal(finishJob(job, a, 11), false);
  assert.equal(finishJob(job, b, 11), true);
  assert.equal(finishJob(job, b, 12), false);
});
test('reused worker name does not revive an older generation or expired claim', () => {
  const job = { done: false, owner: null, leaseUntil: 0, generation: 0 };
  const old = claimJob(job, 'same-worker', 0, 10);
  const current = claimJob(job, 'same-worker', 10, 10);
  assert.equal(finishJob(job, old, 11), false);
  assert.equal(finishJob(job, current, 20), false);
  assert.equal(job.done, false);
});
test('webhook verification seam preserves exact bytes and waits for receipt', async () => {
  const raw = Buffer.from('{ "id": "evt1" }'); let stored = false;
  const response = await receiveWebhook(raw, 'fixture-header', async (bytes, header) => {
    assert.equal(bytes, raw); assert.equal(header, 'fixture-header');
    return { id: 'evt1', account: 'a' };
  }, async () => { await Promise.resolve(); stored = true; });
  assert.equal(stored, true); assert.equal(response.status, 202);
});
test('verification or receipt failure never becomes a success acknowledgment', async () => {
  let writes = 0;
  await assert.rejects(receiveWebhook(Buffer.from('{}'), 'fixture', async () => { throw new Error('SDK rejection'); }, async () => writes++));
  assert.equal(writes, 0);
  await assert.rejects(receiveWebhook(Buffer.from('{}'), 'fixture', async () => ({ id: 'e', account: 'a' }), async () => { throw new Error('storage unavailable'); }));
  await assert.rejects(receiveWebhook(Buffer.alloc(65537), 'fixture', async () => {}, async () => {}));
});
test('resume refuses expired/future cursors or a catchup beyond chosen buffer bound', () => {
  const events = [{ seq: 8 }, { seq: 9 }, { seq: 10 }];
  assert.deepEqual(resumeEvents(events, 8, 8, 10, 2), { kind: 'events', events: [{ seq: 9 }, { seq: 10 }] });
  for (const cursor of [6, 11]) assert.equal(resumeEvents(events, cursor, 8, 10, 3).kind, 'snapshot-required');
  assert.equal(resumeEvents(events, 7, 8, 10, 2).kind, 'snapshot-required');
});
test('slow-consumer queue is bounded by encoded bytes, not character count', () => {
  const queue = { bytes: 0, frames: [] };
  assert.equal(enqueueFrame(queue, 'é', 3), true);
  assert.equal(enqueueFrame(queue, 'é', 3), false);
  assert.equal(queue.bytes, 2); assert.equal(queue.frames.length, 1);
});
const values = { REQUEST_MS: '1000', DEPENDENCY_MS: '700', FEATURE_ON: 'false' };
test('configuration parses booleans explicitly and checks cross-field constraints', () => {
  assert.deepEqual(readConfig(values), { requestMs: 1000, dependencyMs: 700, featureOn: false });
  for (const changed of [{ REQUEST_MS: '' }, { DEPENDENCY_MS: '1000' }, { FEATURE_ON: 'yes' }, { REQUEST_MS: '10x' }]) assert.throws(() => readConfig({ ...values, ...changed }));
});
test('invalid hot reload preserves the entire last good configuration', () => {
  const current = readConfig(values);
  assert.equal(reloadConfig(current, { ...values, REQUEST_MS: 'bad' }).config, current);
  assert.equal(reloadConfig(current, { ...values, FEATURE_ON: 'true' }).config.featureOn, true);
});
test('threshold SLI combines cumulative counts rather than averaging percentiles', () => {
  const a = [80, 95, 100], b = [15, 19, 20];
  const sum = a.map((value, i) => value + b[i]);
  const result = latencyBudget(sum, 1, 0.95);
  assert.equal(result.total, 120); assert.equal(result.good, 114); assert.equal(result.bad, 6);
  assert.ok(Math.abs(result.burnRate - 1) < 1e-12);
  assert.deepEqual(latencyBudget([0, 0], 0, 0.99), { state: 'no-data' });
  assert.throws(() => latencyBudget([3, 2], 0, 0.99));
});
test('rollout needs readiness, a sample and a data-compatible recovery path', () => {
  const state = { ready: true, observed: 100, minimumSample: 100, errorRate: 0, threshold: 0.02, rollbackCompatible: true };
  assert.equal(rolloutDecision({ ...state, ready: false }).action, 'hold');
  assert.equal(rolloutDecision({ ...state, observed: 0 }).action, 'hold');
  assert.equal(rolloutDecision({ ...state, errorRate: 0.1 }).action, 'rollback');
  assert.equal(rolloutDecision({ ...state, errorRate: 0.1, rollbackCompatible: false }).action, 'pause-and-repair');
  assert.equal(rolloutDecision(state).action, 'consider-promotion');
});

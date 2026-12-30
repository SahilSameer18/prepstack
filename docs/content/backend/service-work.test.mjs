import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acceptOrder, statusForClient, recoverCheckout, readCached, consumeCredit, completeFile, recoverConnection, planRelease } from './service-work.mjs';
import { VersionedCache, mayDeleteUpload } from './service-decisions.mjs';

test('request-boundary: accept only permitted fields and bind trusted tenant', () => {
  const actor = { id: 'u1', tenantId: 'a' };
  const membership = { userId: 'u1', tenantId: 'a', active: true, permissions: ['orders:create'] };
  assert.deepEqual(acceptOrder(actor, membership, { itemId: 'book', quantity: 2 }), { actorId: 'u1', tenantId: 'a', itemId: 'book', quantity: 2 });
  assert.throws(() => acceptOrder(actor, membership, { itemId: 'book', quantity: 2, tenantId: 'b' }));
  assert.throws(() => acceptOrder(actor, { ...membership, active: false }, { itemId: 'book', quantity: 2 }));
});
test('contract-change: support an old reader during the new release', () => {
  const order = { id: 'o41', state: 'ready' };
  assert.deepEqual(statusForClient(order, 1), { id: 'o41', status: 'ready' });
  assert.deepEqual(statusForClient(order, 2), { id: 'o41', state: 'ready' });
  assert.throws(() => statusForClient(order, 3));
});
test('lost-reply: recover a known provider identity without creating another charge', async () => {
  const attempt = { state: 'uncertain', providerKey: 'saved-provider-key' };
  let finished, lookups = 0, charges = 0;
  const dependencies = {
    account: 'a', key: 'original-action', authorised: true,
    store: { read: async () => attempt, finish: async (id, result) => { finished = { id, result }; } },
    provider: { lookup: async key => { lookups++; assert.equal(key, attempt.providerKey); return { status: 200, payment: 'p1' }; }, charge: async () => { charges++; } },
  };
  assert.equal((await recoverCheckout(dependencies)).status, 200);
  assert.equal(lookups, 1); assert.equal(charges, 0); assert.equal(finished.result.payment, 'p1');
  dependencies.provider.lookup = async () => { throw new Error('unavailable'); };
  assert.equal((await recoverCheckout(dependencies)).status, 202); assert.equal(charges, 0);
  assert.equal((await recoverCheckout({ ...dependencies, authorised: false })).status, 403);
});
test('stale-read: invalidation racing an old database read cannot refill current cache', async () => {
  const cache = new VersionedCache();
  assert.equal(await readCached(cache, async () => 'fresh', 0, 10), 'fresh');
  assert.equal(cache.read(9), 'fresh'); assert.equal(cache.read(10), null);
  const raced = readCached(cache, async () => { cache.invalidate(); return 'old'; }, 10, 10);
  await assert.rejects(raced, /changed/); assert.equal(cache.read(10), null);
});
test('worker-replay: receipt and credit share a rollback boundary', async () => {
  // A deterministic single-process transaction double. Real unique-constraint
  // races are checked separately by backend-operations-db-check.py.
  const state = { receipts: [], balance: 0 }; let fail = false;
  const database = { transaction: async run => {
    const snapshot = structuredClone(state);
    try { return await run({ insertReceipt: async (...identity) => {
      const key = JSON.stringify(identity); if (state.receipts.includes(key)) return false;
      state.receipts.push(key); return true;
    }, addCredit: async (account, amount) => { assert.equal(account, 'a'); state.balance += amount; if (fail) throw new Error('write failure'); } }); }
    catch (error) { Object.assign(state, snapshot); throw error; }
  } };
  const event = { source: 'orders', id: 'e1', account: 'a', amount: 10 };
  assert.equal(await consumeCredit(database, event), 'applied');
  assert.equal(await consumeCredit(database, event), 'duplicate'); assert.equal(state.balance, 10);
  fail = true; await assert.rejects(consumeCredit(database, { ...event, id: 'e2' }));
  assert.equal(state.balance, 10); assert.equal(state.receipts.length, 1);
});
test('upload-recovery: HTTP success alone cannot publish bytes or authorize cleanup', () => {
  const record = { state: 'pending', owner: 'a', key: 'f1', version: 'v1', bytes: 100, expires: 10 };
  const observed = { owner: 'a', key: 'f1', version: 'v1', bytes: 100, integrityVerified: true };
  assert.equal(completeFile(record, 200, { kind: 'embedded-error' }, observed), false);
  assert.equal(completeFile(record, 200, { kind: 'success' }, { ...observed, owner: 'b' }), false);
  assert.equal(completeFile(record, 200, { kind: 'success' }, observed), true);
  assert.equal(mayDeleteUpload(record, observed, 20), false);
});
test('connection-gap: reauthorize before replay and require snapshot outside retention', () => {
  const input = { allowed: true, events: [{ seq: 8 }, { seq: 9 }], cursor: 8, oldest: 8, current: 9, limit: 5 };
  assert.deepEqual(recoverConnection(input), { kind: 'events', events: [{ seq: 9 }] });
  assert.deepEqual(recoverConnection({ ...input, cursor: 6 }), { kind: 'snapshot-required' });
  assert.deepEqual(recoverConnection({ ...input, allowed: false }), { kind: 'denied' });
});
test('release-incident: reject partial configuration and avoid incompatible rollback', () => {
  const current = { fixture: 'last-good' };
  const candidate = { REQUEST_MS: '1000', DEPENDENCY_MS: '700', FEATURE_ON: 'false' };
  const signals = { ready: true, observed: 100, minimumSample: 100, errorRate: .1, threshold: .02, rollbackCompatible: false };
  assert.equal(planRelease(current, candidate, signals).action, 'pause-and-repair');
  assert.equal(planRelease(current, candidate, { ...signals, rollbackCompatible: true }).action, 'rollback');
  const invalid = planRelease(current, { ...candidate, DEPENDENCY_MS: '2000' }, signals);
  assert.equal(invalid.action, 'hold'); assert.equal(invalid.config, current);
});

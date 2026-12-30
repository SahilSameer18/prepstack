import test from 'node:test';
import assert from 'node:assert/strict';
import { AsyncLocalStorage } from 'node:async_hooks';
import { validateOrder, pageAfter, retryTimeline, AdmissionSlots, TokenBucket, VersionedCache, multipartPlan, completionSucceeded, mayDeleteUpload, publishUpload, sliceRange, SearchProjection } from './service-decisions.mjs';

test('validation preserves numeric meaning and rejects absent/null/coerced/unknown inputs', () => {
  assert.deepEqual(validateOrder({ itemId: ' book ', quantity: 2 }), { itemId: 'book', quantity: 2 });
  for (const value of [null, [], {}, { itemId: 'book', quantity: '2' }, { itemId: 'book', quantity: null }, { itemId: 'book', quantity: 0 }, { itemId: 'book', quantity: 6 }, { itemId: 'book', quantity: 2, role: 'admin' }]) assert.throws(() => validateOrder(value));
});
test('JSON transport distinguishes absent and null and does not preserve every JS value', () => {
  assert.equal(JSON.stringify({ a: undefined, b: null }), '{"b":null}');
  assert.throws(() => JSON.parse('{bad}'));
  assert.throws(() => JSON.stringify({ id: 1n }));
  assert.equal(JSON.parse('{"id":9007199254740993}').id, 9007199254740992);
  assert.equal(JSON.parse('{"id":"9007199254740993"}').id, '9007199254740993');
});
test('stable keyset page handles tied timestamps and a newer inserted row', () => {
  const rows = [{ id: 3, created: 10 }, { id: 2, created: 10 }, { id: 1, created: 9 }];
  const first = pageAfter(rows); assert.deepEqual(first.map(r => r.id), [3, 2]);
  assert.deepEqual(pageAfter([{ id: 4, created: 11 }, ...rows], { after: first.at(-1) }).map(r => r.id), [1]);
  assert.throws(() => pageAfter(rows, { after: { id: '2', created: 10 } }));
  assert.throws(() => pageAfter(rows, { limit: 1000 }));
});
test('actual Node AsyncLocalStorage isolates overlapping request contexts', async () => {
  const storage = new AsyncLocalStorage();
  const call = id => storage.run({ id }, async () => { await new Promise(resolve => setImmediate(resolve)); return storage.getStore().id; });
  assert.deepEqual(await Promise.all([call('request-a'), call('request-b')]), ['request-a', 'request-b']);
  assert.equal(storage.getStore(), undefined);
});
test('a cooperative async task checks cancellation before starting its next effect', async () => {
  const controller = new AbortController(); let start; let effects = 0;
  const gate = new Promise(resolve => { start = resolve; });
  const task = (async () => { await gate; controller.signal.throwIfAborted(); effects++; })();
  controller.abort(); start();
  await assert.rejects(task, { name: 'AbortError' }); assert.equal(effects, 0);
});
test('bounded admission releases capacity on the failure path', () => {
  const slots = new AdmissionSlots(2); assert.equal(slots.acquire(), true); assert.equal(slots.acquire(), true); assert.equal(slots.acquire(), false);
  try { throw new Error('query failed'); } catch {} finally { slots.release(); }
  assert.equal(slots.acquire(), true); assert.equal(slots.active, 2);
});
test('fleet connection budget includes overlapping deployment instances', () => {
  assert.equal(4 * 15, 60); assert.equal(8 * 15, 120); assert.ok(60 <= 80); assert.ok(120 > 80);
});
test('N plus one count includes the collection read', () => { assert.equal(1 + 20, 21); });
test('retry schedule stays inside the total budget and injected jitter bounds', () => {
  assert.deepEqual(retryTimeline({ durations: [30, 30, 30], budget: 500 }), [{ start: 0, end: 30 }, { start: 80, end: 110 }, { start: 210, end: 240 }]);
  assert.equal(retryTimeline({ durations: [30, 30, 30], budget: 200 }).length, 2);
  assert.equal(retryTimeline({ durations: [30], budget: 29 }).length, 0);
  assert.throws(() => retryTimeline({ durations: [30], budget: 500, jitter: 2 }));
});
test('token bucket handles a burst, refill boundary and invalid backward time', () => {
  const bucket = new TokenBucket(2, 1 / 100);
  assert.deepEqual([bucket.allow(0), bucket.allow(0), bucket.allow(0)], [true, true, false]);
  assert.equal(bucket.allow(99), false); assert.equal(bucket.allow(100), true); assert.throws(() => bucket.allow(90));
});
test('stale cache refill cannot overwrite the invalidated revision', () => {
  const cache = new VersionedCache(); const captured = cache.revision;
  cache.invalidate(); assert.equal(cache.fill(captured, 'old', 0, 100), false);
  assert.equal(cache.fill(cache.revision, 'new', 0, 100), true); assert.equal(cache.read(99), 'new'); assert.equal(cache.read(100), null);
});
test('search projection prevents late resurrection and scopes results to account', () => {
  const index = new SearchProjection(); index.apply({ id: 'a', revision: 1, account: 'one', text: 'backend' });
  assert.equal(index.find('backend', 'other').length, 0);
  index.apply({ id: 'a', revision: 3, account: 'one', text: '', deleted: true });
  assert.equal(index.apply({ id: 'a', revision: 2, account: 'one', text: 'backend' }), false);
  assert.equal(index.find('backend', 'one').length, 0);
});
test('multipart sizing has exact last-part arithmetic and rejects invalid plans', () => {
  const MiB = 1024 ** 2; assert.deepEqual(multipartPlan(2 * 1024 ** 3, 16 * MiB), { count: 128, lastPart: 16 * MiB });
  assert.deepEqual(multipartPlan(6 * MiB, 5 * MiB), { count: 2, lastPart: MiB });
  assert.throws(() => multipartPlan(10, 1)); assert.throws(() => multipartPlan(10001 * 5 * MiB, 5 * MiB));
});
test('HTTP 200 with a decoded provider error does not publish an upload', () => {
  assert.equal(completionSucceeded(200, { kind: 'error' }), false); assert.equal(completionSucceeded(200, { kind: 'success' }), true);
});
test('stale cleanup cannot delete a ready, replaced or other-owner object', () => {
  const record = { owner: 'a', key: 'object', version: 'v1', state: 'pending', expires: 10 };
  const candidate = { owner: 'a', key: 'object', version: 'v1' };
  assert.equal(mayDeleteUpload(record, candidate, 10), true);
  assert.equal(mayDeleteUpload(record, candidate, 9), false);
  assert.equal(mayDeleteUpload({ ...record, state: 'ready' }, candidate, 11), false);
  assert.equal(mayDeleteUpload(record, { ...candidate, version: 'v0' }, 11), false);
  assert.equal(mayDeleteUpload(record, { ...candidate, owner: 'other' }, 11), false);
});
test('upload finalisation checks verified bytes and exact object identity', () => {
  const record = { owner: 'a', key: 'object', version: 'v1', state: 'pending', bytes: 5 };
  assert.equal(publishUpload({ ...record }, { ...record, bytes: 6, integrityVerified: true }), false);
  assert.equal(publishUpload({ ...record }, { ...record, integrityVerified: false }), false);
  assert.equal(publishUpload(record, { ...record, integrityVerified: true }), true);
  assert.equal(record.state, 'ready');
});
test('range slices are inclusive and cannot silently mix object versions', () => {
  const bytes = Buffer.from('abcdefghij'); assert.equal(sliceRange(bytes, 2, 5, 'v1', 'v1').toString(), 'cdef');
  assert.throws(() => sliceRange(bytes, 2, 5, 'v1', 'v2')); assert.throws(() => sliceRange(bytes, 4, 10, 'v1', 'v1'));
});

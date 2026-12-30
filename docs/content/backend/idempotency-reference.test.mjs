import test from 'node:test';
import assert from 'node:assert/strict';
import { beginPayment, recoverPayment } from './idempotency-reference.mjs';

// Model-only adapters: no claim that Map is a durable or cross-process store.
function fixture({ loseReply = false, failSave = false } = {}) {
  const records = new Map();
  const charges = new Map();
  let next = 0;
  const store = {
    async claim(identity, intent) {
      if (records.has(identity)) return { attempt: records.get(identity), created: false };
      const attempt = { intent, providerKey: `synthetic-${++next}`, state: 'running' };
      records.set(identity, attempt);
      return { attempt, created: true };
    },
    async finish(identity, result) {
      if (failSave) { failSave = false; throw new Error('local save unavailable'); }
      Object.assign(records.get(identity), { state: 'done', result });
    },
    async uncertain(identity) { records.get(identity).state = 'unknown'; },
    async read(identity) { return records.get(identity); },
  };
  const provider = {
    async charge(key) {
      if (!charges.has(key)) charges.set(key, { status: 201, reference: `receipt-${charges.size + 1}` });
      if (loseReply) { loseReply = false; throw new Error('reply lost after effect'); }
      return charges.get(key);
    },
    async lookup(key) { return charges.get(key); },
  };
  const args = { store, provider, account: 'account-a', key: 'action-1', request: { order: 'order-7', amount: 500, currency: 'INR' }, authorised: true };
  return { args, charges, records };
}

test('normal request and repeated request preserve one effect', async () => {
  const { args, charges } = fixture();
  assert.deepEqual(await beginPayment(args), await beginPayment(args));
  assert.equal(charges.size, 1);
});
test('same key with changed meaningful input is rejected', async () => {
  const { args, charges } = fixture();
  await beginPayment(args);
  assert.equal((await beginPayment({ ...args, request: { ...args.request, amount: 900 } })).status, 409);
  assert.equal(charges.size, 1);
});
test('simultaneous requests in the model do not create two effects', async () => {
  const { args, charges } = fixture();
  const results = await Promise.all([beginPayment(args), beginPayment(args)]);
  assert.deepEqual(results.map(r => r.status).sort(), [201, 202]);
  assert.equal(charges.size, 1);
});
test('lost provider reply is uncertain and recovery uses the saved identity', async () => {
  const { args, charges } = fixture({ loseReply: true });
  assert.equal((await beginPayment(args)).status, 202);
  assert.equal((await beginPayment(args)).status, 202);
  assert.equal((await recoverPayment(args)).status, 201);
  assert.equal(charges.size, 1);
});
test('provider success followed by failed local save is recoverable', async () => {
  const { args, charges } = fixture({ failSave: true });
  assert.equal((await beginPayment(args)).status, 202);
  assert.equal((await recoverPayment(args)).status, 201);
  assert.equal(charges.size, 1);
});
test('unknown or expired provider evidence stays uncertain', async () => {
  const { args, charges } = fixture({ loseReply: true });
  await beginPayment(args);
  charges.clear(); // Models unavailable evidence; does not undo a real payment.
  assert.equal((await recoverPayment(args)).status, 202);
  assert.equal(charges.size, 0); // Recovery did not issue another charge.
});
test('unavailable provider lookup does not become a terminal failure', async () => {
  const { args } = fixture({ loseReply: true });
  await beginPayment(args);
  args.provider.lookup = async () => { throw new Error('unavailable'); };
  assert.equal((await recoverPayment(args)).status, 202);
});
test('revoked access cannot replay an old private result', async () => {
  const { args } = fixture();
  await beginPayment(args);
  assert.equal((await beginPayment({ ...args, authorised: false })).status, 403);
  assert.equal((await recoverPayment({ ...args, authorised: false })).status, 403);
});
test('separate accounts and distinct intended actions have separate identities', async () => {
  const { args, charges } = fixture();
  await beginPayment(args);
  await beginPayment({ ...args, account: 'account-b' });
  await beginPayment({ ...args, key: 'action-2' });
  assert.equal(charges.size, 3);
});
test('invalid input never reaches the provider', async () => {
  const { args, charges } = fixture();
  for (const amount of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal((await beginPayment({ ...args, request: { ...args.request, amount } })).status, 400);
  }
  assert.equal(charges.size, 0);
});
test('missing recovery identity does not create an operation', async () => {
  const { args, charges } = fixture();
  assert.equal((await recoverPayment(args)).status, 404);
  assert.equal(charges.size, 0);
});

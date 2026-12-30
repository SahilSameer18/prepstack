// Original connected teaching reference. External dependencies are controlled
// adapters; the included Map fixtures are not durable production services.
import { validateOrder } from './service-decisions.mjs';
import { recoverPayment } from './idempotency-reference.mjs';
import { publishUpload, completionSucceeded } from './service-decisions.mjs';
import { resumeEvents, readConfig, rolloutDecision } from './operations-reference.mjs';

export function acceptOrder(actor, membership, input) {
  if (!actor || !membership?.active || membership.userId !== actor.id
      || membership.tenantId !== actor.tenantId || !membership.permissions.includes('orders:create')) {
    throw new Error('Not permitted');
  }
  return { actorId: actor.id, tenantId: actor.tenantId, ...validateOrder(input) };
}

export function statusForClient(order, version) {
  if (version === 1) return { id: order.id, status: order.state };
  if (version === 2) return { id: order.id, state: order.state };
  throw new Error('Unsupported contract');
}

export async function recoverCheckout(dependencies) {
  // No charge call or new provider key is permitted in this recovery path.
  return recoverPayment(dependencies);
}

export async function readCached(cache, readDatabase, now, ttl) {
  const hit = cache.read(now);
  if (hit !== null) return hit;
  const revision = cache.revision;
  const value = await readDatabase();
  if (cache.fill(revision, value, now, ttl)) return value;
  // An invalidation raced this read. Do not return the rejected stale fill as
  // if it represented current data; retry under the caller's finite budget.
  throw new Error('Read changed; retry within deadline');
}

export async function consumeCredit(database, event) {
  if (!Number.isSafeInteger(event.amount) || event.amount <= 0) throw new Error('Invalid amount');
  return database.transaction(async transaction => {
    const first = await transaction.insertReceipt(event.source, event.account, event.id);
    if (!first) return 'duplicate';
    await transaction.addCredit(event.account, event.amount);
    return 'applied';
  });
}

export function completeFile(record, httpStatus, decodedResult, observed) {
  if (!completionSucceeded(httpStatus, decodedResult)) return false;
  return publishUpload(record, observed);
}

export function recoverConnection({ allowed, events, cursor, oldest, current, limit }) {
  if (!allowed) return { kind: 'denied' };
  return resumeEvents(events, cursor, oldest, current, limit);
}

export function planRelease(currentConfig, candidate, signals) {
  // Do not mutate the live configuration before validating the whole candidate.
  let config;
  try { config = readConfig(candidate); }
  catch { return { action: 'hold', config: currentConfig, reason: 'invalid-config' }; }
  return { ...rolloutDecision(signals), config };
}

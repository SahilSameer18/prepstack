// Original teaching models. In-memory state is NOT durable across processes.
// Callers supply already verified identity; this module does not verify credentials.
export function mayReadOrder(actor, order, membership) {
  return Boolean(actor && order && membership?.active
    && membership.userId === actor.id
    && membership.tenantId === order.tenantId
    && actor.tenantId === order.tenantId
    && (order.ownerId === actor.id || (Array.isArray(membership.permissions)
      && membership.permissions.includes('orders:read:any'))));
}

export function acceptSession(session, now, accountVersion) {
  return Boolean(session && !session.revoked && session.expiresAt > now
    && session.accountVersion === accountVersion);
}

export function profilePatch(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)
      || Object.keys(input).some(key => key !== 'displayName')
      || typeof input.displayName !== 'string'
      || input.displayName.trim().length < 1 || input.displayName.length > 80) {
    throw new Error('Invalid profile change');
  }
  return { displayName: input.displayName.trim() };
}

// Persist a unique occurrence key in a real scheduler. This model uses epoch time;
// a named-zone recurrence must be resolved by a maintained timezone library first.
export function dueOccurrences(times, lastSeen, now, maxCatchup) {
  if (!Number.isInteger(maxCatchup) || maxCatchup < 1 || now < lastSeen) throw new Error('Invalid schedule');
  const due = [...new Set(times)].filter(time => time > lastSeen && time <= now).sort((a, b) => a - b);
  return { selected: due.slice(0, maxCatchup), remaining: Math.max(0, due.length - maxCatchup) };
}

export function claimJob(job, owner, now, leaseMs) {
  if (!owner || !Number.isFinite(leaseMs) || leaseMs <= 0) throw new Error('Invalid lease');
  if (job.done || (job.owner && job.leaseUntil > now)) return null;
  job.owner = owner;
  job.leaseUntil = now + leaseMs;
  job.generation += 1;
  return { owner, generation: job.generation };
}

export function finishJob(job, claim, now) {
  if (job.done || job.owner !== claim.owner || job.generation !== claim.generation || now >= job.leaseUntil) return false;
  job.done = true;
  return true;
}

// The verifier is an established provider SDK adapter. It must receive exact bytes
// and apply its documented signature/timestamp/secret-rotation policy.
// This seam does not itself establish signature correctness or durable receipt.
export async function receiveWebhook(rawBody, signature, verify, persist) {
  if (!Buffer.isBuffer(rawBody) || rawBody.length > 65536 || typeof signature !== 'string') throw new Error('Invalid delivery');
  const event = await verify(rawBody, signature);
  if (!event || typeof event.id !== 'string' || !event.id || typeof event.account !== 'string') throw new Error('Invalid verified event');
  await persist(event);
  return { status: 202 };
}

export function resumeEvents(events, cursor, oldestRetained, current, limit) {
  // Caller must supply the complete, authorized retained range for this stream.
  // This model does not construct the atomic snapshot/subscription handoff.
  if (!Number.isSafeInteger(cursor) || cursor < oldestRetained - 1 || cursor > current) return { kind: 'snapshot-required' };
  const pending = events.filter(event => event.seq > cursor && event.seq <= current);
  if (pending.length > limit) return { kind: 'snapshot-required' };
  return { kind: 'events', events: pending };
}

export function enqueueFrame(queue, frame, maxBytes) {
  const size = Buffer.byteLength(frame);
  if (queue.bytes + size > maxBytes) return false;
  queue.frames.push(frame);
  queue.bytes += size;
  return true;
}

export function readConfig(values) {
  const number = (name, min, max) => {
    const text = values[name];
    if (typeof text !== 'string' || !/^\d+$/.test(text)) throw new Error(`Invalid ${name}`);
    const value = Number(text);
    if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error(`Invalid ${name}`);
    return value;
  };
  const config = { requestMs: number('REQUEST_MS', 1, 60000), dependencyMs: number('DEPENDENCY_MS', 1, 60000) };
  if (config.dependencyMs >= config.requestMs) throw new Error('Dependency budget must leave response time');
  if (values.FEATURE_ON !== 'true' && values.FEATURE_ON !== 'false') throw new Error('Invalid FEATURE_ON');
  return Object.freeze({ ...config, featureOn: values.FEATURE_ON === 'true' });
}

export function reloadConfig(current, values) {
  try { return { config: readConfig(values), accepted: true }; }
  catch { return { config: current, accepted: false }; }
}

export function latencyBudget(counts, goodIndex, objective) {
  if (!counts.length || counts.some(value => !Number.isSafeInteger(value) || value < 0)
      || counts.some((value, index) => index > 0 && value < counts[index - 1])
      || !Number.isInteger(goodIndex) || goodIndex < 0 || goodIndex >= counts.length
      || !Number.isFinite(objective) || objective <= 0 || objective >= 1) throw new Error('Invalid cumulative histogram');
  const total = counts.at(-1);
  if (total === 0) return { state: 'no-data' };
  const bad = total - counts[goodIndex];
  return { total, good: counts[goodIndex], bad, allowedBad: total * (1 - objective), burnRate: (bad / total) / (1 - objective) };
}

export function rolloutDecision({ ready, observed, minimumSample, errorRate, threshold, rollbackCompatible }) {
  if (!ready) return { action: 'hold', reason: 'not-ready' };
  if (observed < minimumSample) return { action: 'hold', reason: 'insufficient-evidence' };
  if (errorRate > threshold) return { action: rollbackCompatible ? 'rollback' : 'pause-and-repair', reason: 'outcome-regression' };
  return { action: 'consider-promotion', reason: 'chosen-checks-pass' };
}

// Small executable teaching models. These are not product services or cloud adapters.
export function validateOrder(input) {
  if (!input || Array.isArray(input) || typeof input !== 'object') throw new TypeError('object required');
  if (Object.keys(input).some(key => !['itemId', 'quantity'].includes(key))) throw new TypeError('unknown field');
  if (typeof input.itemId !== 'string' || !input.itemId.trim()) throw new TypeError('itemId required');
  // This fixture chooses 1–5 units as an invented business rule.
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 5) throw new RangeError('quantity');
  return { itemId: input.itemId.trim(), quantity: input.quantity };
}

export function pageAfter(rows, { after = null, limit = 2 } = {}) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new RangeError('limit');
  if (after && (!Number.isSafeInteger(after.created) || !Number.isSafeInteger(after.id))) throw new TypeError('cursor');
  return [...rows].sort((a, b) => b.created - a.created || b.id - a.id)
    .filter(row => !after || row.created < after.created || (row.created === after.created && row.id < after.id)).slice(0, limit);
}

export function retryTimeline({ durations, budget, base = 100, jitter = 0.5 }) {
  if (!durations.length || durations.some(ms => !Number.isFinite(ms) || ms < 0) || !Number.isFinite(budget) || !Number.isFinite(base) || !Number.isFinite(jitter) || budget < 0 || base < 0 || jitter < 0 || jitter > 1) throw new RangeError('retry inputs');
  let elapsed = 0;
  const attempts = [];
  for (let index = 0; index < durations.length; index++) {
    const wait = index ? Math.min(base * 2 ** (index - 1), 1000) * jitter : 0;
    if (elapsed + wait + durations[index] > budget) break;
    elapsed += wait;
    attempts.push({ start: elapsed, end: elapsed + durations[index] });
    elapsed += durations[index];
  }
  return attempts;
}

export class AdmissionSlots {
  constructor(capacity) { if (!Number.isSafeInteger(capacity) || capacity < 1) throw new RangeError('capacity'); this.capacity = capacity; this.active = 0; }
  acquire() { if (this.active >= this.capacity) return false; this.active++; return true; }
  release() { if (!this.active) throw new Error('nothing held'); this.active--; }
}

export class TokenBucket {
  constructor(capacity, tokensPerMs) { if (!Number.isSafeInteger(capacity) || capacity < 1 || !Number.isFinite(tokensPerMs) || tokensPerMs <= 0) throw new RangeError('bucket inputs'); this.capacity = capacity; this.rate = tokensPerMs; this.tokens = capacity; this.at = 0; }
  allow(now) {
    if (!Number.isFinite(now) || now < this.at) throw new RangeError('monotonic time required');
    this.tokens = Math.min(this.capacity, this.tokens + (now - this.at) * this.rate);
    this.at = now;
    if (this.tokens < 1) return false;
    this.tokens--; return true;
  }
}

export class VersionedCache {
  constructor() { this.revision = 0; this.entry = null; }
  invalidate() { this.revision++; this.entry = null; }
  fill(expectedRevision, value, now, ttl) {
    if (expectedRevision !== this.revision) return false;
    this.entry = { value, expires: now + ttl }; return true;
  }
  read(now) { return this.entry && now < this.entry.expires ? this.entry.value : null; }
}

export function multipartPlan(bytes, partSize) {
  const MiB = 1024 ** 2;
  if (!Number.isSafeInteger(bytes) || bytes <= 0 || !Number.isSafeInteger(partSize) || partSize < 5 * MiB || partSize > 5 * 1024 ** 3) throw new RangeError('invalid part sizing');
  const count = Math.ceil(bytes / partSize);
  if (count > 10000) throw new RangeError('too many parts');
  return { count, lastPart: bytes - partSize * (count - 1) };
}

export function completionSucceeded(httpStatus, decodedSdkResult) {
  // The supported SDK must decode the real protocol; HTTP status alone is insufficient.
  return httpStatus === 200 && decodedSdkResult?.kind === 'success';
}

export function mayDeleteUpload(record, candidate, now) {
  return record.state === 'pending' && record.key === candidate.key && record.version === candidate.version &&
    record.owner === candidate.owner && record.expires <= now;
}

export function publishUpload(record, observed) {
  if (record.state !== 'pending' || record.owner !== observed.owner || record.key !== observed.key || record.version !== observed.version || record.bytes !== observed.bytes || !observed.integrityVerified) return false;
  record.state = 'ready'; return true;
}

export function sliceRange(buffer, start, end, expectedVersion, actualVersion) {
  if (expectedVersion !== actualVersion) throw new Error('object version changed');
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end >= buffer.length) throw new RangeError('unsatisfied range');
  return buffer.subarray(start, end + 1);
}

export class SearchProjection {
  constructor() { this.rows = new Map(); }
  apply(event) {
    const old = this.rows.get(event.id);
    if (old && old.revision >= event.revision) return false;
    // Retain a tombstone revision so late updates cannot resurrect a deletion.
    this.rows.set(event.id, { ...event }); return true;
  }
  find(term, account) {
    return [...this.rows.values()].filter(row => !row.deleted && row.account === account && row.text.toLowerCase().includes(term.toLowerCase()));
  }
}

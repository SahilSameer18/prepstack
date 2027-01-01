import { activityById, activityFamily, reasoningActivities } from './activities';

const PREFIX = 'prepstack-thinking-mix:';
const memory = new Map();
const allowedModes = new Set(['guided', 'own']);

// Reproducible ordering for practice variety, not secret or secure exam content.
function shuffled(items, seed) {
  let state = Number(seed) >>> 0;
  const next = [...items];
  for (let i = next.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const at = state % (i + 1);
    [next[i], next[at]] = [next[at], next[i]];
  }
  return next;
}

export function buildMixedSession({ mode = 'own', size = 5, seed = Date.now(), seenIds = [], catalog = reasoningActivities } = {}) {
  if (!allowedModes.has(mode) || ![3, 5, 8].includes(size)) throw new Error('Choose an available practice mode and set size.');
  const pool = shuffled(catalog.filter(item => item.kind !== 'bridge'
    && (mode === 'guided' ? item.mode === 'guided' : ['independent', 'transfer'].includes(item.mode))), seed);
  const seen = new Set(seenIds);
  const counts = new Map();
  const chosen = [];
  while (pool.length && chosen.length < size) {
    const lowest = Math.min(...pool.map(item => counts.get(activityFamily(item)) || 0));
    const balanced = pool.filter(item => (counts.get(activityFamily(item)) || 0) === lowest);
    const item = balanced.find(entry => !seen.has(entry.id)) || balanced[0];
    chosen.push(item);
    pool.splice(pool.indexOf(item), 1);
    counts.set(activityFamily(item), (counts.get(activityFamily(item)) || 0) + 1);
  }
  if (!chosen.length) throw new Error('No activities are available for this practice mode.');
  return {
    schemaVersion: 1, id: `mix-${globalThis.crypto.randomUUID()}`, seed: Number(seed), mode,
    currentIndex: 0, includesSeen: chosen.some(item => seen.has(item.id)), historyAvailable: true,
    entries: chosen.map(item => ({ activityId: item.id, version: item.version, status: 'ready' })),
  };
}

export function mixedQuestionPath(session, index = session.currentIndex) {
  const entry = session.entries[index];
  if (!entry) return `/dsa/practice?recap=${encodeURIComponent(session.id)}`;
  const params = new URLSearchParams({ session: session.id });
  if (entry.attemptId) params.set('attempt', entry.attemptId);
  return `/dsa/practice/${encodeURIComponent(entry.activityId)}?${params}`;
}

function validSession(session) {
  return session?.schemaVersion === 1 && /^mix-[a-zA-Z0-9-]{8,60}$/.test(session.id)
    && allowedModes.has(session.mode) && Number.isInteger(session.currentIndex)
    && Array.isArray(session.entries) && session.entries.length >= 1 && session.entries.length <= 8
    && session.currentIndex >= 0 && session.currentIndex <= session.entries.length
    && new Set(session.entries.map(entry => entry.activityId)).size === session.entries.length
    && session.entries.every(entry => {
      const activity = activityById(entry.activityId);
      if (!activity || activity.version !== entry.version || !['ready', 'checked', 'skipped'].includes(entry.status)) return false;
      if (activity.kind === 'bridge' || (session.mode === 'guided' ? activity.mode !== 'guided' : !['independent', 'transfer'].includes(activity.mode))) return false;
      if (entry.attemptId && !/^[a-zA-Z0-9][a-zA-Z0-9_-]{7,99}$/.test(entry.attemptId)) return false;
      return entry.status !== 'checked' || (Number.isInteger(entry.correct) && Number.isInteger(entry.total)
        && entry.total === activity.questions.length && entry.correct >= 0 && entry.correct <= entry.total);
    });
}

export function saveMixedSession(owner, session) {
  memory.set(owner || 'guest', session);
  try {
    sessionStorage.setItem(PREFIX + encodeURIComponent(owner || 'guest'), JSON.stringify(session));
    return true;
  } catch { return false; }
}

export function readMixedSession(owner = 'guest', id) {
  try {
    const raw = sessionStorage.getItem(PREFIX + encodeURIComponent(owner || 'guest'));
    const stored = raw && raw.length <= 16000 ? JSON.parse(raw) : null;
    if (validSession(stored) && (!id || stored.id === id)) return stored;
  } catch { /* The current in-memory set remains usable with blocked storage. */ }
  const stored = memory.get(owner || 'guest');
  return validSession(stored) && (!id || stored.id === id) ? stored : null;
}

export function recordMixedResult(session, activityId, result, attemptId) {
  return { ...session, entries: session.entries.map(entry => entry.activityId !== activityId ? entry : {
    ...entry, status: 'checked', correct: result.correct, total: result.total,
    savedToAccount: result.evidenceStatus === 'saved',
    ...(attemptId ? { attemptId } : {}),
  }) };
}

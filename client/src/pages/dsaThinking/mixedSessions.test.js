import { afterEach, expect, it, vi } from 'vitest';
import { activityById, activityFamily } from './activities';
import { buildMixedSession, mixedQuestionPath, readMixedSession, recordMixedResult, saveMixedSession } from './mixedSessions';

afterEach(() => vi.unstubAllGlobals());

it('creates reproducible, diverse checked sets without duplicate questions or guided leaks', () => {
  const first = buildMixedSession({ seed: 42, size: 5 });
  const again = buildMixedSession({ seed: 42, size: 5 });
  expect(first.entries.map(item => item.activityId)).toEqual(again.entries.map(item => item.activityId));
  expect(new Set(first.entries.map(item => item.activityId)).size).toBe(5);
  expect(new Set(first.entries.map(item => activityFamily(activityById(item.activityId)))).size).toBe(5);
  for (const entry of first.entries) expect(['independent', 'transfer']).toContain(activityById(entry.activityId).mode);
  const fresh = buildMixedSession({ seed: 42, size: 5, seenIds: first.entries.map(item => item.activityId) });
  expect(fresh.entries.some(item => !first.entries.some(previous => previous.activityId === item.activityId))).toBe(true);
  const guided = buildMixedSession({ seed: 21, mode: 'guided', size: 8 });
  expect(guided.entries.every(entry => activityById(entry.activityId).mode === 'guided' && activityById(entry.activityId).kind !== 'bridge')).toBe(true);
});

it('keeps local recap separate by account and retains only checked counts and resume identity', () => {
  const storage = new Map();
  vi.stubGlobal('sessionStorage', { getItem: key => storage.get(key) || null, setItem: (key, value) => storage.set(key, value) });
  let session = buildMixedSession({ seed: 21, size: 3 });
  const entry = session.entries[0];
  session = recordMixedResult(session, entry.activityId, { correct: 1, total: activityById(entry.activityId).questions.length, evidenceStatus: 'saved' }, 'attempt-valid-001');
  expect(saveMixedSession('account-a', session)).toBe(true);
  expect(readMixedSession('account-b', session.id)).toBeNull();
  expect(readMixedSession('account-a', session.id).entries[0].status).toBe('checked');
  expect(mixedQuestionPath(session)).toContain('attempt=attempt-valid-001');
  expect(mixedQuestionPath(session, 3)).toContain('/dsa/practice?recap=');
  expect([...storage.values()].join('')).not.toContain('scratchpad');
});

it('supports memory fallback, rejects invalid modes and does not resume mismatched session links', () => {
  vi.stubGlobal('sessionStorage', { getItem() { throw new Error('Blocked'); }, setItem() { throw new Error('Blocked'); } });
  const session = buildMixedSession({ seed: 5, size: 3 });
  expect(saveMixedSession('blocked-owner', session)).toBe(false);
  expect(readMixedSession('blocked-owner', session.id)?.id).toBe(session.id);
  expect(readMixedSession('blocked-owner', 'mix-other-session')).toBeNull();
  expect(() => buildMixedSession({ mode: 'unknown' })).toThrow();
});

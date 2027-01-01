import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });

it('retains help after module reload, separates owners and never downgrades a reveal', async () => {
  const data = new Map();
  vi.stubGlobal('sessionStorage', { getItem: key => data.get(key) || null, setItem: (key, value) => data.set(key, value) });
  let session = await import('./previewSession');
  session.rememberHelp(['reasoning-046'], 'solution-seen', 'account-a');
  session.rememberHelp(['reasoning-046'], 'hinted', 'account-a');
  expect(session.helpForTask('reasoning-046', 'account-b')).toBe('none');
  expect(session.helpForTask('reasoning-046')).toBe('none');
  vi.resetModules();
  session = await import('./previewSession');
  expect(session.helpForTask('reasoning-046', 'account-a')).toBe('solution-seen');
  expect(session.helpForTask('reasoning-046', 'account-b')).toBe('none');
  expect([...data.values()].join('')).not.toContain('answers');
});

it('keeps help in memory when storage is denied and treats overflow conservatively', async () => {
  vi.stubGlobal('sessionStorage', { getItem() { throw new Error('Blocked'); }, setItem() { throw new Error('Blocked'); } });
  const session = await import('./previewSession');
  expect(session.rememberHelp(['reasoning-046'], 'hinted', 'account-a')).toBe(false);
  expect(session.helpForTask('reasoning-046', 'account-a')).toBe('hinted');
  session.rememberHelp(Array.from({ length: 260 }, (_, index) => `item-${index}`), 'hinted', 'account-a');
  expect(session.helpForTask('item-not-stored', 'account-a')).toBe('hinted');
  expect(session.helpForTask('item-not-stored', 'account-b')).toBe('none');
});

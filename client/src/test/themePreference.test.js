import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, currentTheme, hasSavedTheme, saveTheme, systemTheme } from '../utils/theme';

afterEach(() => vi.unstubAllGlobals());

function themeEnvironment() {
  const attributes = new Map();
  const browser = new EventTarget();
  browser.matchMedia = () => ({ matches: true });
  const meta = { setAttribute: vi.fn() };
  vi.stubGlobal('window', browser);
  vi.stubGlobal('document', {
    documentElement: {
      setAttribute: (key, value) => attributes.set(key, value),
      getAttribute: key => attributes.get(key),
    },
    querySelector: () => meta,
  });
  vi.stubGlobal('getComputedStyle', () => ({ getPropertyValue: () => '#22231f' }));
  return { browser, meta };
}

describe('shared theme preference', () => {
  it('notifies every mounted control when the theme changes and updates the browser bar', () => {
    const { browser, meta } = themeEnvironment();
    const desktop = vi.fn(), mobile = vi.fn();
    browser.addEventListener('prepstack-theme-change', desktop);
    browser.addEventListener('prepstack-theme-change', mobile);
    applyTheme('dark');
    expect(currentTheme()).toBe('dark');
    expect(meta.setAttribute).toHaveBeenCalledWith('content', '#22231f');
    expect(desktop).toHaveBeenCalledOnce();
    expect(mobile).toHaveBeenCalledOnce();
  });

  it('still switches when storage is denied, leaving system preference available', () => {
    themeEnvironment();
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('denied'); },
      setItem: () => { throw new Error('denied'); },
    });
    expect(systemTheme()).toBe('light');
    expect(hasSavedTheme()).toBe(false);
    expect(() => saveTheme('dark')).not.toThrow();
    expect(currentTheme()).toBe('dark');
  });

  it('recognises valid saved preferences and ignores invalid ones', () => {
    themeEnvironment();
    const storage = { getItem: vi.fn(() => 'dark'), setItem: vi.fn() };
    vi.stubGlobal('localStorage', storage);
    expect(hasSavedTheme()).toBe(true);
    storage.getItem.mockReturnValue('invalid');
    expect(hasSavedTheme()).toBe(false);
    saveTheme('light');
    expect(storage.setItem).toHaveBeenCalledWith('prepstack-theme', 'light');
  });
});

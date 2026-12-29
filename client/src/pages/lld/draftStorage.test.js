import { describe, expect, it } from 'vitest';
import { draftKey, MAX_DRAFT_LENGTH, readDraft, writeDraft } from './draftStorage';

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

describe('LLD session drafts', () => {
  const first = draftKey('lld-guide-requirements', 1);
  it('restores exact text, including JSON escapes, without mixing activities or versions', () => {
    const storage = memoryStorage();
    const text = '\n\t"<script>not HTML</script>\u0000'.repeat(80);
    expect(writeDraft(storage, first, text)).toBe(true);
    expect(readDraft(storage, first)).toEqual({ text, persisted: true });
    expect(readDraft(storage, draftKey('lld-guide-contracts', 1)).text).toBe('');
    expect(readDraft(storage, draftKey('lld-guide-requirements', 2)).text).toBe('');
  });

  it('clears only the chosen activity and preserves unrelated browser data', () => {
    const storage = memoryStorage({ other: 'keep', [draftKey('lld-guide-contracts', 1)]: 'keep' });
    writeDraft(storage, first, 'My rule');
    expect(writeDraft(storage, first, '')).toBe(true);
    expect(readDraft(storage, first).text).toBe('');
    expect(storage.getItem('other')).toBe('keep');
    expect(storage.getItem(draftKey('lld-guide-contracts', 1))).toBe('keep');
  });

  it('reports failure honestly for denied writes, reads and removal', () => {
    const blocked = {
      getItem() {
        throw Error('denied');
      },
      setItem() {
        throw Error('full');
      },
      removeItem() {
        throw Error('denied');
      },
    };
    expect(readDraft(blocked, first)).toEqual({ text: '', persisted: false });
    expect(writeDraft(blocked, first, 'keep in memory')).toBe(false);
    expect(writeDraft(blocked, first, '')).toBe(false);
    expect(readDraft(null, first).persisted).toBe(false);
    expect(writeDraft(null, first, 'hello')).toBe(false);
  });

  it('rejects malformed, oversized and wrong-version stored data without deleting it', () => {
    for (const raw of [
      'not JSON',
      '{"version":2,"text":"old"}',
      '{"version":1,"text":false}',
      JSON.stringify({ version: 1, text: 'a'.repeat(MAX_DRAFT_LENGTH + 1) }),
    ]) {
      const storage = memoryStorage({ [first]: raw });
      expect(readDraft(storage, first).persisted).toBe(false);
      expect(storage.getItem(first)).toBe(raw);
    }
  });

  it('enforces limits without evicting an older answer', () => {
    const other = draftKey('lld-guide-contracts', 1);
    const storage = memoryStorage({ [other]: 'x'.repeat(128000) });
    expect(writeDraft(storage, first, 'new answer')).toBe(false);
    expect(storage.getItem(other)).toHaveLength(128000);
    expect(writeDraft(memoryStorage(), first, 'x'.repeat(MAX_DRAFT_LENGTH + 1))).toBe(false);
  });
});

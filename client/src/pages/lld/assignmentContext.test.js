import { describe, expect, it } from 'vitest';
import {
  assignmentPath, assignmentQuery, contextKey, hasExposure, readContext, updateContext,
} from './assignmentContext';

function memoryStorage() {
  const values = new Map();
  return {
    get length() { return values.size; },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

const item = { id: 'lld-assignment-parking-lot', version: 1 };

describe('assignment URL state', () => {
  it('defaults to guided workspace for absent or unrecognised values', () => {
    for (const query of ['', 'form=__proto__&view=constructor', 'form=Independent&view=other']) {
      expect(assignmentQuery(new URLSearchParams(query))).toEqual({ form: 'guided', view: 'workspace' });
    }
  });

  it('keeps the changed independent form in shareable review and reference URLs', () => {
    for (const view of ['workspace', 'review', 'reference']) {
      const path = assignmentPath('parking-lot', 'independent', view);
      expect(path.startsWith('/lld/practice/parking-lot?')).toBe(true);
      expect(assignmentQuery(new URLSearchParams(path.split('?')[1])))
        .toEqual({ form: 'independent', view });
    }
  });

  it('encodes path segments without introducing another route', () => {
    expect(assignmentPath('a/b?c', 'guided')).toBe('/lld/practice/a%2Fb%3Fc?form=guided');
  });
});

describe('bounded per-tab assignment context', () => {
  it('isolates forms, tasks and versions while restoring help honestly', () => {
    const storage = memoryStorage();
    const guided = readContext(storage, item, 'guided');
    updateContext(storage, item, 'guided', guided, 'reference');
    expect(readContext(storage, item, 'guided').reference).toBe(true);
    expect(hasExposure(readContext(storage, item, 'independent'))).toBe(false);
    expect(hasExposure(readContext(storage, { ...item, version: 2 }, 'guided'))).toBe(false);
    expect(hasExposure(readContext(storage, { ...item, id: 'lld-assignment-other' }, 'guided'))).toBe(false);
  });

  it('retains prior exposure after an explicit reset without modifying notes', () => {
    const storage = memoryStorage();
    storage.setItem('unrelated-notes', 'preserve');
    const helped = updateContext(storage, item, 'guided', readContext(storage, item, 'guided'), 'hints');
    const reset = updateContext(storage, item, 'guided', helped, 'reset');
    expect(reset).toEqual({ hints: false, reference: false, previousExposure: true, persisted: true });
    expect(hasExposure(readContext(storage, item, 'guided'))).toBe(true);
    expect(storage.getItem('unrelated-notes')).toBe('preserve');
  });

  it('retains help in memory when storage is denied or its total bound is reached', () => {
    const empty = readContext(null, item, 'guided');
    expect(updateContext(null, item, 'guided', empty, 'reference'))
      .toMatchObject({ reference: true, persisted: false });
    const storage = memoryStorage();
    storage.setItem('prepstack:lld:draft:other', 'x'.repeat(128000));
    expect(updateContext(storage, item, 'guided', empty, 'hints'))
      .toMatchObject({ hints: true, persisted: false });
    expect(storage.getItem('prepstack:lld:draft:other')).toHaveLength(128000);
  });

  it('treats malformed context as unknown exposure rather than independent evidence', () => {
    const storage = memoryStorage();
    storage.setItem(contextKey(item, 'guided'), JSON.stringify({ version: 1, text: '{"hints":"yes"}' }));
    expect(readContext(storage, item, 'guided')).toMatchObject({ previousExposure: true, persisted: false });
  });
});

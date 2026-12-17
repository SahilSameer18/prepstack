const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  KNOWLEDGE_VECTOR_INDEX_NAME,
  KNOWLEDGE_VECTOR_DIMS,
  KNOWLEDGE_VECTOR_INDEX_DEFINITION,
  ensureVectorIndex,
} = require('../scripts/knowledgeIndex');

const SUBJECTS = ['cn', 'dbms', 'hld', 'oops', 'os'];

describe('Knowledge Phase 0 contracts', () => {
  it('confirms 64 active CS note sections across 5 subjects', () => {
    const allIds = new Set();
    for (const s of SUBJECTS) {
      const mod = require(`../src/modules/notes/content/${s}`);
      for (const sec of mod.sections) allIds.add(sec.id);
    }
    assert.equal(allIds.size, 64);
  });

  it('validates knowledge-eval.json split, types, and real goldSectionIds', () => {
    const raw = fs.readFileSync(path.join(__dirname, 'fixtures', 'knowledge-eval.json'), 'utf8');
    const items = JSON.parse(raw);
    assert.equal(items.length, 50);

    const validIds = new Set();
    for (const s of SUBJECTS) {
      const mod = require(`../src/modules/notes/content/${s}`);
      for (const sec of mod.sections) validIds.add(sec.id);
    }

    const dev = items.filter((x) => x.split === 'dev');
    const holdout = items.filter((x) => x.split === 'holdout');
    assert.equal(dev.length, 25);
    assert.equal(holdout.length, 25);

    const seenIds = new Set();
    for (const item of items) {
      assert.ok(item.id && !seenIds.has(item.id), `Duplicate or missing id: ${item.id}`);
      seenIds.add(item.id);
      assert.ok(['direct', 'paraphrase', 'hinglish', 'out_of_scope'].includes(item.type));
      assert.ok(typeof item.question === 'string' && item.question.trim().length > 5);
      assert.ok(Array.isArray(item.goldSectionIds));
      if (item.type === 'out_of_scope') {
        assert.equal(item.goldSectionIds.length, 0);
      } else {
        assert.ok(item.goldSectionIds.length >= 1, `${item.id} needs at least one goldSectionId`);
        for (const sid of item.goldSectionIds) {
          assert.ok(validIds.has(sid), `Unknown sectionId "${sid}" in ${item.id}`);
        }
      }
    }
  });

  it('creates vector index when missing and waits until queryable', async () => {
    assert.equal(KNOWLEDGE_VECTOR_DIMS, 768);
    assert.deepEqual(
      KNOWLEDGE_VECTOR_INDEX_DEFINITION.fields.map((f) => f.path),
      ['embedding', 'subject', 'sourceType', 'embeddingModel']
    );

    let created = false;
    let polls = 0;
    const fakeCollection = {
      listSearchIndexes: () => ({
        toArray: async () => {
          if (!created) return [];
          polls += 1;
          return [{ name: KNOWLEDGE_VECTOR_INDEX_NAME, queryable: polls >= 2, status: polls >= 2 ? 'READY' : 'BUILDING' }];
        },
      }),
      createSearchIndex: async (spec) => {
        assert.equal(spec.name, KNOWLEDGE_VECTOR_INDEX_NAME);
        assert.equal(spec.type, 'vectorSearch');
        created = true;
      },
    };
    const fakeDb = {
      listCollections: () => ({ toArray: async () => [] }),
      createCollection: async () => {},
      collection: () => fakeCollection,
    };

    const idx = await ensureVectorIndex(fakeDb, { pollMs: 5, waitMs: 500 });
    assert.equal(created, true);
    assert.equal(idx.queryable, true);
    assert.equal(polls, 2);
  });

  it('skips createSearchIndex when index already exists', async () => {
    let createCalled = false;
    const fakeDb = {
      listCollections: () => ({ toArray: async () => [{ name: 'knowledgechunks' }] }),
      createCollection: async () => { throw new Error('should not create existing collection'); },
      collection: () => ({
        listSearchIndexes: () => ({ toArray: async () => [{ name: KNOWLEDGE_VECTOR_INDEX_NAME, queryable: true, status: 'READY' }] }),
        createSearchIndex: async () => { createCalled = true; },
      }),
    };

    const idx = await ensureVectorIndex(fakeDb, { pollMs: 5, waitMs: 500 });
    assert.equal(createCalled, false);
    assert.equal(idx.status, 'READY');
  });
});

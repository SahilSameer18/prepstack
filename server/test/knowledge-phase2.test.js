const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = require('../src/app');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');
const {
  searchKnowledge,
  deduplicateBySection,
  resetSearchCache,
} = require('../src/modules/knowledge/knowledge.service');
const { resetEmbedderState } = require('../src/modules/knowledge/embedder');
const { resetBudgetMemory } = require('../src/modules/ai/aiBudget');

describe('Knowledge Phase 2: GET /api/knowledge/search', () => {
  let mongo;

  const unitVec = (i) => {
    const v = new Array(768).fill(0);
    v[i] = 1;
    return v;
  };

  before(async () => {
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri());
    await KnowledgeChunk.init();
  });

  after(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });

  beforeEach(async () => {
    resetSearchCache();
    resetEmbedderState();
    resetBudgetMemory();
    await KnowledgeChunk.deleteMany({});
    await KnowledgeChunk.insertMany([
      {
        chunkId: 'os-deadlocks#overview',
        sourceType: 'notes',
        subject: 'os',
        sectionId: 'os-deadlocks',
        title: 'Deadlocks — Overview',
        url: '/notes/os/os-deadlocks',
        contentHash: 'h1',
        embedKey: 'k1',
        embeddingModel: 'gemini-embedding-001',
        embeddingDims: 768,
        text: 'Operating Systems > Deadlocks: Coffman conditions cause circular wait between processes.',
        embedding: unitVec(0),
      },
      {
        chunkId: 'os-deadlocks#prevention',
        sourceType: 'notes',
        subject: 'os',
        sectionId: 'os-deadlocks',
        title: 'Deadlocks: Prevention',
        url: '/notes/os/os-deadlocks',
        contentHash: 'h2',
        embedKey: 'k2',
        embeddingModel: 'gemini-embedding-001',
        embeddingDims: 768,
        text: 'Operating Systems > Deadlocks: break one of the four Coffman conditions to prevent deadlock.',
        embedding: unitVec(0),
      },
      {
        chunkId: 'dbms-transactions#acid',
        sourceType: 'notes',
        subject: 'dbms',
        sectionId: 'dbms-transactions',
        title: 'Transactions — ACID',
        url: '/notes/dbms/dbms-transactions',
        contentHash: 'h3',
        embedKey: 'k3',
        embeddingModel: 'gemini-embedding-001',
        embeddingDims: 768,
        text: 'Database Management Systems > Transactions: atomicity, consistency, isolation, durability.',
        embedding: unitVec(1),
      },
    ]);
  });

  it('validates query length with 422', async () => {
    const res = await request(app).get('/api/knowledge/search?q=a');
    assert.equal(res.status, 422);
    assert.equal(res.body.success, false);
  });

  it('falls back gracefully to $text keyword search when embedding budget is missing', async () => {
    const prev = process.env.AI_BUDGETS;
    delete process.env.AI_BUDGETS;
    try {
      const res = await request(app).get('/api/knowledge/search?q=Coffman');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.mode, 'keyword');
      assert.equal(res.body.data.path, 'text');
      assert.equal(res.body.data.results.length, 1); // deduplicated by sectionId!
      assert.equal(res.body.data.results[0].sectionId, 'os-deadlocks');
    } finally {
      if (prev === undefined) delete process.env.AI_BUDGETS;
      else process.env.AI_BUDGETS = prev;
    }
  });

  it('deduplicates by sectionId and filters vector scores below searchMinScore', async () => {
    const prevMin = process.env.KNOWLEDGE_SEARCH_MIN_SCORE;
    process.env.KNOWLEDGE_SEARCH_MIN_SCORE = '0.75';
    try {
      // unitVec(0) scores 1.0 against os-deadlocks (2 chunks -> deduped to 1) and 0.5 against dbms-transactions (filtered out!)
      const out = await searchKnowledge({
        q: 'circular wait',
        embedFn: async () => unitVec(0),
      });
      assert.equal(out.mode, 'vector');
      assert.equal(out.results.length, 1);
      assert.equal(out.results[0].sectionId, 'os-deadlocks');
      assert.equal(out.results[0].score, 1);
    } finally {
      if (prevMin === undefined) delete process.env.KNOWLEDGE_SEARCH_MIN_SCORE;
      else process.env.KNOWLEDGE_SEARCH_MIN_SCORE = prevMin;
    }
  });

  it('deduplicateBySection caps results and preserves highest score per section', () => {
    const items = [
      { sourceType: 'notes', sectionId: 'a', title: 'A1', subject: 'os', url: '/notes/os/a', text: 'one', score: 0.9 },
      { sourceType: 'notes', sectionId: 'a', title: 'A2', subject: 'os', url: '/notes/os/a', text: 'two', score: 0.8 },
      { sourceType: 'notes', sectionId: 'b', title: 'B1', subject: 'os', url: '/notes/os/b', text: 'three', score: 0.7 },
    ];
    const deduped = deduplicateBySection(items, 5);
    assert.equal(deduped.length, 2);
    assert.equal(deduped[0].title, 'A1');
    assert.equal(deduped[1].title, 'B1');
  });

  it('enforces per-IP rate limiting on GET /api/knowledge/search (429)', async () => {
    const resList = [];
    // knowledgeSearchLimiter defaults to 30/min; hit 31 times from test IP
    for (let i = 0; i < 31; i += 1) {
      resList.push(await request(app).get('/api/knowledge/search?q=Coffman'));
    }
    assert.equal(resList[0].status, 200);
    assert.equal(resList[30].status, 429);
  });
});

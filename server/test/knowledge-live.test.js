// OPT-IN: runs against REAL MongoDB Atlas $vectorSearch, skipped during normal `npm test`.
// Run with: npm run test:knowledge-live
const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { atlasVectorSearch, normalizedCosineScore } = require('../src/modules/knowledge/retriever');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');

const runLive = Boolean(process.env.MONGO_URI && process.env.LIVE_KNOWLEDGE_TEST === '1');

describe('Knowledge live Atlas $vectorSearch parity', {
  skip: runLive ? false : 'set MONGO_URI and LIVE_KNOWLEDGE_TEST=1 (npm run test:knowledge-live)',
}, () => {
  before(async () => {
    await mongoose.connect(process.env.MONGO_URI);
  });

  after(async () => {
    await mongoose.disconnect();
  });

  it('returns Atlas $vectorSearch scores matching (1 + cosine) / 2 within tolerance', async () => {
    const sample = await KnowledgeChunk.findOne({ embeddingModel: 'gemini-embedding-001' }).lean();
    assert.ok(sample && Array.isArray(sample.embedding), 'Seed knowledge chunks first (npm run seed:knowledge)');
    const results = await atlasVectorSearch({ queryEmbedding: sample.embedding, limit: 3 });
    assert.ok(results.length >= 1);
    const expected = normalizedCosineScore(sample.embedding, sample.embedding);
    assert.ok(Math.abs(results[0].score - expected) < 1e-3, `Atlas score ${results[0].score} vs local ${expected}`);
  });
});

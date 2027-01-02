const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { buildDsaKnowledge } = require('../scripts/export-dsa-knowledge.cjs');
const { buildChunks, computeCorpusVersion } = require('../src/modules/knowledge/chunker');
const { visibleSources } = require('../src/modules/knowledge/knowledge.sources');
const { KnowledgeChunk, KnowledgeMeta } = require('../src/modules/knowledge/knowledgeChunk.model');
const { searchKnowledge, resetSearchCache } = require('../src/modules/knowledge/knowledge.service');
const { askPrepStack } = require('../src/modules/knowledge/knowledge.ask.service');
const { getModel, getDims } = require('../src/modules/knowledge/embedder');
const manifest = require('../src/modules/knowledge/knowledge-manifest.json');
const exported = require('../src/shared/content/dsaThinkingPreview.json');

describe('Phase 4.5 local integration', () => {
  let mongo;
  const original = { mode: process.env.NODE_ENV, preview: process.env.DSA_THINKING_PREVIEW };
  before(async () => {
    mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 60000 } });
    await mongoose.connect(mongo.getUri());
    await KnowledgeChunk.init();
  });
  after(async () => {
    for (const [key, value] of [['NODE_ENV', original.mode], ['DSA_THINKING_PREVIEW', original.preview]]) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
    await mongoose.disconnect(); await mongo.stop();
  });
  it('exports only authored guide material and preserves every existing chunk', async () => {
    assert.deepEqual(await buildDsaKnowledge(), exported);
    const base = buildChunks({ includeDsaThinking: false, includeLld: false, includeSql: false, includeBackend: false, includeNotesTeaching: false }), preview = buildChunks({ includeLld: false, includeSql: false, includeBackend: false, includeNotesTeaching: false });
    assert.equal(buildChunks().length, manifest.totalChunks);
    assert.deepEqual(preview.slice(0, base.length), base);
    assert.equal(preview.length - base.length, 125);
    assert.equal(new Set(preview.map(chunk => chunk.chunkId)).size, preview.length);
    assert.ok(exported.every(unit => !unit.text.includes('dev-dsa-check-') && unit.url.startsWith('/dsa/thinking/')));
  });
  it('ingests and replays the preview with zero real embeddings, then retrieves and cites it', async () => {
    process.env.NODE_ENV = 'test'; process.env.DSA_THINKING_PREVIEW = 'true';
    const chunks = buildChunks({ includeDsaThinking: true });
    const target = chunks.find(chunk => chunk.chunkId.includes('last-seen-jump'));
    const vector = (selected) => { const value = Array(getDims()).fill(0); value[selected ? 0 : 1] = 1; return value; };
    let embedded = 0;
    async function ingest() {
      for (const chunk of chunks) {
        const existing = await KnowledgeChunk.findOne({ chunkId: chunk.chunkId }).lean();
        if (existing?.embedKey === chunk.embedKey) continue;
        embedded++;
        await KnowledgeChunk.updateOne({ chunkId: chunk.chunkId }, { $set: { ...chunk, embedding: vector(chunk.chunkId === target.chunkId) } }, { upsert: true });
      }
      await KnowledgeMeta.updateOne({ key: 'corpus' }, { $set: { corpusVersion: computeCorpusVersion(chunks.map(chunk => chunk.embedKey)), embeddingModel: getModel(), embeddingDims: getDims(), chunkCount: chunks.length } }, { upsert: true });
    }
    await ingest(); assert.equal(embedded, chunks.length);
    await ingest(); assert.equal(embedded, chunks.length, 'replay performs zero new synthetic embeddings');
    resetSearchCache();
    const result = await searchKnowledge({ q: 'longest unique substring', subject: 'dsa', embedFn: async () => vector(true) });
    assert.equal(result.results[0].sectionId, target.sectionId);
    const answer = await askPrepStack({ userId: new mongoose.Types.ObjectId(), question: 'How does last-seen avoid moving left backwards?', subject: 'dsa', embedFn: async () => vector(true), generateFn: async () => null });
    assert.ok(answer.citations.some(citation => citation.sectionId === target.sectionId));
    delete process.env.DSA_THINKING_PREVIEW;
    resetSearchCache();
    const published = await searchKnowledge({ q: 'longest unique substring', subject: 'dsa', embedFn: async () => vector(true) });
    assert.ok(published.results.some(result => result.sectionId === target.sectionId));
    process.env.DSA_THINKING_PREVIEW = 'true'; process.env.NODE_ENV = 'production';
    assert.deepEqual(visibleSources({ ask: true }), { $in: ['notes', 'dsa-guide'] });
    assert.ok(visibleSources().$in.includes('dsa-guide'));
    delete process.env.NODE_ENV;
    assert.deepEqual(visibleSources({ ask: true }), { $in: ['notes', 'dsa-guide'] }, 'source publication must not depend on development environment');
    process.env.NODE_ENV = 'test';
  });
});

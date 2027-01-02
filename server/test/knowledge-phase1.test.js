const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { buildChunks, chunkNoteSection, computeCorpusVersion, NOTE_SUBJECTS } = require('../src/modules/knowledge/chunker');
const { generateManifest, MANIFEST_PATH } = require('../scripts/buildKnowledgeManifest');
const {
  normalizeVector,
  embedDocument,
  embedQuery,
  resetEmbedderState,
} = require('../src/modules/knowledge/embedder');
const {
  normalizedCosineScore,
  atlasVectorSearch,
  inMemoryVectorSearch,
  keywordSearch,
  retrieve,
} = require('../src/modules/knowledge/retriever');
const { KnowledgeChunk, KnowledgeMeta } = require('../src/modules/knowledge/knowledgeChunk.model');
const { resetBudgetMemory } = require('../src/modules/ai/aiBudget');
const roadmapCatalog = require('../src/shared/content/roadmapReadingCatalog.json');

describe('Knowledge Phase 1: chunker, manifest, embedder & retriever', () => {
  it('builds deterministic chunks and never leaves unbalanced code fences', () => {
    const a = buildChunks();
    const b = buildChunks();
    assert.equal(a.length, b.length);
    assert.ok(a.length > 500);
    for (let i = 0; i < a.length; i += 1) {
      assert.equal(a[i].chunkId, b[i].chunkId);
      assert.equal(a[i].contentHash, b[i].contentHash);
      assert.equal(a[i].embedKey, b[i].embedKey);
      const fences = (a[i].text.match(/```/g) || []).length;
      assert.equal(fences % 2, 0, `Unbalanced code fence in ${a[i].chunkId}`);
    }
  });

  it('keeps all applied-depth exercises inside retrievable topic chunks', () => {
    const chunks = buildChunks().filter(chunk => ['dbms', 'os', 'cn', 'oops'].includes(chunk.subject));
    assert.equal(chunks.filter(chunk => chunk.text.includes('Practice ladder —')).length, 43);
    assert.equal(chunks.filter(chunk => chunk.text.includes('Worked case —')).length, 12);
    for (const subject of ['dbms', 'os', 'cn', 'oops']) {
      assert.equal(chunks.filter(chunk => chunk.subject === subject && chunk.text.includes('Worked case —')).length, 3);
    }
    assert.ok(chunks.some(chunk => chunk.text.includes('class WorkQueue:')));
    assert.ok(chunks.some(chunk => chunk.text.includes('public class OrderExercise')));
    assert.ok(chunks.some(chunk => chunk.text.includes('public class ObserverExercise')));
  });

  it('matches committed knowledge-manifest.json (drift test)', () => {
    const committed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const current = generateManifest();
    assert.deepEqual(current, committed, 'Run npm run build:knowledge-manifest after editing content');
  });

  it('keeps foundation worked cases and operational additions retrievable', () => {
    const sections = require('../src/modules/notes/content/hld').sections.slice(0, 11);
    const ids = new Set(sections.map(section => section.id));
    const chunks = buildChunks().filter(chunk => ids.has(chunk.sectionId));
    assert.equal(sections.reduce((total, section) => total + section.topics.length, 0), 77);
    assert.equal(chunks.filter(chunk => chunk.text.includes('Worked case —')).length, 11);
    assert.equal(chunks.filter(chunk => chunk.text.includes('Practice ladder —')).length, 11);
    for (const id of ids) {
      assert.ok(chunks.some(chunk => chunk.sectionId === id && chunk.text.includes('Worked case —')));
    }
    assert.ok(chunks.some(chunk => chunk.text.includes('CREATE TABLE outbox')));
    for (const id of [
      'hld-approach-estimation/logs-metrics-and-traces',
      'hld-scaling-basics/backpressure-and-safe-scaling-changes',
      'hld-choosing-databases/schema-changes-and-safe-migration',
      'hld-messaging-streaming/transactional-outbox-and-change-data-capture',
      'hld-api-rate-limiting/authorization-and-api-compatibility',
      'hld-reliability/recovery-objectives-and-restore-drills',
    ]) assert.ok(chunks.some(chunk => chunk.chunkId === `topic:${id}`));
  });

  it('keeps all system design case walkthroughs and the booking fixture retrievable', () => {
    const cases = require('../src/modules/notes/content/hld').sections.filter(section => section.id.startsWith('hld-case-'));
    const chunks = buildChunks().filter(chunk => chunk.sectionId?.startsWith('hld-case-'));
    assert.equal(cases.length, 12);
    for (const section of cases) {
      assert.equal(section.topics.length, 7);
      assert.equal(chunks.filter(chunk => chunk.sectionId === section.id && chunk.text.includes('Worked case —')).length, 1);
      assert.equal(chunks.filter(chunk => chunk.sectionId === section.id && chunk.text.includes('Practice ladder —')).length, 1);
    }
    assert.ok(chunks.some(chunk => chunk.text.includes('CREATE TEMP TABLE case_seat')));
    assert.ok(chunks.some(chunk => chunk.text.includes('union of local top-one lists')));
  });

  it('retains legacy topic aliases when a lesson gains topics or changes their order', () => {
    for (const [subject, sectionId, addition] of [
      ['dbms', 'dbms-transactions', 'savepoints-and-transaction-error-handling'],
      ['os', 'os-virtual-memory', 'memory-mappings-allocation-and-page-fault-types'],
      ['cn', 'cn-transport-layer', 'tcp-message-framing-and-socket-lifecycle'],
      ['oops', 'oops-generics', 'generic-classes-and-invariance'],
      ['hld', 'hld-reliability', 'recovery-objectives-and-restore-drills'],
    ]) {
      const section = require(`../src/modules/notes/content/${subject}`).sections.find(s => s.id === sectionId);
      const original = chunkNoteSection(subject, subject, section);
      const reordered = chunkNoteSection(subject, subject, { ...section, topics: [...section.topics].reverse() });
      assert.deepEqual(original.map(c => [c.title, c.chunkId]).sort(), reordered.map(c => [c.title, c.chunkId]).sort());
      assert.ok(original.some(c => c.chunkId === `topic:${sectionId}/${addition}`));
    }
    const synthetic = chunkNoteSection('example', 'Example', { id: 'synthetic', topics: [{ name: 'First topic' }] });
    assert.equal(synthetic[0].chunkId, 'synthetic#first-topic-0');
  });

  it('resolves every chunk url to a valid note section, roadmap, or behavioral route', () => {
    const validNoteUrls = new Set();
    for (const s of NOTE_SUBJECTS) {
      const mod = require(`../src/modules/notes/content/${s}`);
      for (const sec of mod.sections) validNoteUrls.add(`/notes/${s}/${sec.id}`);
    }
    const validRoadmapUrls = new Set(roadmapCatalog.map((r) => `/roadmaps/${r.slug}`));

    for (const chunk of buildChunks()) {
      if (chunk.sourceType === 'notes') {
        const url = new URL(chunk.url, 'https://example.com');
        assert.ok(validNoteUrls.has(url.pathname), `Invalid note url: ${chunk.url}`);
        if (url.hash) {
          const teaching = require('../src/shared/content/notesTeaching.json');
          assert.ok(teaching.units.some(unit => unit.url === chunk.url), `Unknown teaching anchor: ${chunk.url}`);
        }
      } else if (chunk.sourceType === 'roadmap') {
        assert.ok(validRoadmapUrls.has(chunk.url), `Invalid roadmap url: ${chunk.url}`);
      } else if (chunk.sourceType === 'dsa-guide') {
        assert.ok(chunk.url.startsWith('/dsa/thinking/'));
      } else if (chunk.sourceType === 'lld') {
        assert.match(chunk.url, /^\/lld\/(guides|cases)\/[a-z0-9-]+(?:\?stage=understand)?$/);
      } else if (chunk.sourceType === 'sql') {
        assert.match(chunk.url, /^\/sql\/learn\/[a-z0-9-]+(?:#[a-z0-9-]+)?$/);
      } else if (chunk.sourceType === 'backend') {
        assert.match(chunk.url, /^\/backend\/lessons\/[a-z0-9-]+#[a-z0-9-]+$/);
      } else {
        const url = new URL(chunk.url, 'https://example.com');
        assert.equal(url.pathname, '/behavioral');
        assert.ok(['questions', 'projects', 'guide'].includes(url.searchParams.get('view')));
      }
    }
  });

  it('fails closed when AI_BUDGETS is missing embedding entry, and normalizes vectors', async () => {
    const prevBudgets = process.env.AI_BUDGETS;
    delete process.env.AI_BUDGETS;
    resetEmbedderState();
    resetBudgetMemory();

    let called = false;
    const fakeClient = {
      models: {
        embedContent: async () => {
          called = true;
          return { embeddings: [{ values: new Array(768).fill(1) }] };
        },
      },
    };

    await assert.rejects(
      () => embedQuery('deadlock', { client: fakeClient }),
      (err) => err.code === 'EMBEDDING_BUDGET_MISSING'
    );
    assert.equal(called, false);

    process.env.AI_BUDGETS = JSON.stringify({ 'gemini:gemini-embedding-001': { perMinute: 10, perDay: 100 } });
    resetEmbedderState();

    let capturedConfig;
    const vec = await embedDocument('Mutex prevents race conditions', 'OS Synchronization', {
      client: {
        models: {
          embedContent: async (req) => {
            capturedConfig = req.config;
            const raw = new Array(768).fill(0);
            raw[0] = 3;
            raw[1] = 4;
            return { embeddings: [{ values: raw }] };
          },
        },
      },
    });
    assert.equal(capturedConfig.taskType, 'RETRIEVAL_DOCUMENT');
    assert.equal(capturedConfig.title, 'OS Synchronization');
    assert.equal(capturedConfig.outputDimensionality, 768);
    assert.ok(Math.abs(vec[0] - 0.6) < 1e-6);
    assert.ok(Math.abs(vec[1] - 0.8) < 1e-6);

    const normed = normalizeVector([3, 4]);
    assert.ok(Math.abs(normed[0] - 0.6) < 1e-6);

    if (prevBudgets === undefined) delete process.env.AI_BUDGETS;
    else process.env.AI_BUDGETS = prevBudgets;
    resetEmbedderState();
    resetBudgetMemory();
  });

  describe('Retriever (mongodb-memory-server + Atlas-shaped parity)', () => {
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
          text: 'Operating Systems > Deadlocks: four Coffman conditions cause circular wait.',
          embedding: unitVec(0),
        },
        {
          chunkId: 'dbms-transactions#acid',
          sourceType: 'notes',
          subject: 'dbms',
          sectionId: 'dbms-transactions',
          title: 'Transactions — ACID',
          url: '/notes/dbms/dbms-transactions',
          contentHash: 'h2',
          embedKey: 'k2',
          embeddingModel: 'gemini-embedding-001',
          embeddingDims: 768,
          text: 'Database Management Systems > Transactions: atomicity and rollback.',
          embedding: unitVec(1),
        },
        {
          chunkId: 'legacy-model-chunk',
          sourceType: 'notes',
          subject: 'os',
          sectionId: 'os-deadlocks',
          title: 'Legacy Deadlock Chunk',
          url: '/notes/os/os-deadlocks',
          contentHash: 'h3',
          embedKey: 'k3',
          embeddingModel: 'old-embedding-model',
          embeddingDims: 768,
          text: 'Old model chunk that must be refused.',
          embedding: unitVec(0),
        },
      ]);
    });

    const syncScopes = ['dbms', 'os', 'cn', 'oops', 'hld'].map(subject => ({ subject }));
    syncScopes.push({ subject: 'hld', sectionPrefix: 'hld-case-' });
    // Include the exact cross-subject corrections, not only a worked-case chunk.
    syncScopes.push(
      { subject: 'cn', sectionPrefix: 'cn-http-https-tls', marker: 'A method is the action word' },
      { subject: 'os', sectionPrefix: 'os-synchronization', marker: 'Java volatile follows different language rules' },
    );
    for (const { subject, sectionPrefix, marker = 'Worked case —' } of syncScopes) {
      it(`re-syncs ${sectionPrefix || subject} worked cases and missing topics without duplicate embeddings`, async (t) => {
        // Exercise real ingestion against disposable MongoDB, with no .env, Redis or paid AI calls.
        const embedder = require('../src/modules/knowledge/embedder');
        t.mock.method(require('dotenv'), 'config', () => ({}));
        t.mock.method(require('../src/shared/config/redis'), 'getRedis', () => null);
        const embedding = t.mock.method(embedder, 'embedDocument', async () => unitVec(0));
        const seedPath = require.resolve('../scripts/seedKnowledge');
        delete require.cache[seedPath];
        t.after(() => { delete require.cache[seedPath]; });
        const { seedKnowledge } = require(seedPath);
        const desired = buildChunks({ embeddingModel: embedder.getModel(), embeddingDims: embedder.getDims() });
        await KnowledgeChunk.deleteMany({});
        await KnowledgeChunk.insertMany(desired.map(chunk => ({ ...chunk, embedding: unitVec(0) })));
        const inScope = chunk => chunk.subject === subject && (!sectionPrefix || chunk.sectionId?.startsWith(sectionPrefix));
        const revised = desired.find(chunk => inScope(chunk) && chunk.text.includes(marker));
        const added = sectionPrefix
          ? desired.find(chunk => inScope(chunk) && !chunk.chunkId.endsWith('#overview') && chunk.chunkId !== revised?.chunkId)
          : desired.find(chunk => chunk.chunkId.startsWith(`topic:${subject}-`));
        assert.ok(revised && added && revised.chunkId !== added.chunkId);
        await KnowledgeChunk.updateOne({ chunkId: revised.chunkId }, { $set: { text: 'Stale subject note', embedKey: 'stale' } });
        await KnowledgeChunk.deleteOne({ chunkId: added.chunkId });

        const preview = await seedKnowledge({ dryRun: true });
        assert.equal(preview.toEmbed, 2);
        assert.equal(embedding.mock.callCount(), 0);
        const synced = await seedKnowledge({ dryRun: false, max: 0, paceMs: 0 });
        assert.equal(synced.embedded, 2);
        assert.equal(embedding.mock.callCount(), 2);
        assert.equal((await KnowledgeChunk.findOne({ chunkId: revised.chunkId }).lean()).text, revised.text);
        assert.equal((await KnowledgeChunk.findOne({ chunkId: added.chunkId }).lean()).text, added.text);
        assert.equal(await KnowledgeChunk.countDocuments(), desired.length);
        const meta = await KnowledgeMeta.findOne({ key: 'corpus' }).lean();
        assert.equal(meta.corpusVersion, computeCorpusVersion(desired.map(chunk => chunk.embedKey)));
        const found = await keywordSearch({ query: added.title, subject, sourceType: 'notes', limit: 100 });
        assert.ok(found.some(chunk => chunk.chunkId === added.chunkId), 'new subject topic is searchable after ingestion');
        const worked = await keywordSearch({ query: revised.title, subject, sourceType: 'notes', limit: 100 });
        assert.ok(worked.some(chunk => chunk.chunkId === revised.chunkId && chunk.text.includes(marker)));
        const replay = await seedKnowledge({ dryRun: false, max: 0, paceMs: 0 });
        assert.equal(replay.embedded, 0);
        assert.equal(embedding.mock.callCount(), 2);
      });
    }

    it('matches Atlas (1 + cosine) / 2 scale and filters out mismatched models', async () => {
      const q = unitVec(0);
      assert.equal(normalizedCosineScore(q, unitVec(0)), 1);
      assert.equal(normalizedCosineScore(q, unitVec(1)), 0.5);

      const mem = await inMemoryVectorSearch({ queryEmbedding: q, limit: 5 });
      assert.equal(mem.length, 2);
      assert.equal(mem[0].chunkId, 'os-deadlocks#overview');
      assert.equal(mem[0].score, 1);
      assert.equal(mem[1].chunkId, 'dbms-transactions#acid');
      assert.equal(mem[1].score, 0.5);

      // Faked Atlas $vectorSearch response returns the exact same score shape
      const origAggregate = KnowledgeChunk.aggregate.bind(KnowledgeChunk);
      KnowledgeChunk.aggregate = async () => mem.map((m) => ({ ...m }));
      try {
        const atlas = await atlasVectorSearch({ queryEmbedding: q, limit: 5 });
        assert.equal(atlas.length, mem.length);
        assert.ok(Math.abs(atlas[0].score - mem[0].score) < 1e-6);
      } finally {
        KnowledgeChunk.aggregate = origAggregate;
      }
    });

    it('falls back to in-memory vector search when Atlas $vectorSearch fails, and $text when no vector', async () => {
      const { results: vecRes, path: vecPath } = await retrieve({
        query: 'deadlock',
        queryEmbedding: unitVec(0),
        limit: 2,
        subject: 'os',
      });
      assert.equal(vecPath, 'memory');
      assert.equal(vecRes.length, 1);
      assert.equal(vecRes[0].chunkId, 'os-deadlocks#overview');

      const { results: textRes, path: textPath } = await retrieve({
        query: 'Coffman',
        queryEmbedding: null,
        limit: 2,
      });
      assert.equal(textPath, 'text');
      assert.equal(textRes.length, 1);
      assert.equal(textRes[0].chunkId, 'os-deadlocks#overview');
    });
  });
});

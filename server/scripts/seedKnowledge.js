// Idempotent ingestion script for PrepStack Knowledge Engine.
// Usage:
//   npm run seed:knowledge -- --dry-run
//   npm run seed:knowledge -- --max 50 --pace 750
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mongoose = require('mongoose');
const { buildChunks, computeCorpusVersion } = require('../src/modules/knowledge/chunker');
const { embedDocument, getModel, getDims } = require('../src/modules/knowledge/embedder');
const { KnowledgeChunk, KnowledgeMeta } = require('../src/modules/knowledge/knowledgeChunk.model');
const { getRedis, redisKey } = require('../src/shared/config/redis');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const flag = (name) => process.argv.includes(`--${name}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function embedWithRetry(text, title, { retries = 3, baseBackoffMs = 5000 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await embedDocument(text, title, { checkBudget: false });
    } catch (err) {
      const status = err?.status || err?.statusCode;
      if (attempt < retries && (status === 429 || status >= 500)) {
        const wait = baseBackoffMs * (attempt + 1);
        console.warn(`Retry ${attempt + 1}/${retries} after ${wait}ms (${err.message})`);
        await sleep(wait);
        continue;
      }
      throw err;
    }
  }
}

async function clearKnowledgeCaches() {
  const client = getRedis();
  if (!client) return 0;
  try {
    const pattern = redisKey('knowledge', '*');
    const keys = await client.keys(pattern);
    if (keys.length) await client.del(...keys);
    return keys.length;
  } catch {
    return 0;
  }
}

async function seedKnowledge({
  dryRun = flag('dry-run'),
  max = Number(arg('max', 0)) || 0,
  paceMs = Number(arg('pace', 700)),
  allowOrphanDeletion = !flag('preserve-orphans'),
} = {}) {
  const model = getModel();
  const dims = getDims();
  const chunks = buildChunks({ embeddingModel: model, embeddingDims: dims });
  const existing = await KnowledgeChunk.find({}, { chunkId: 1, embedKey: 1 }).lean();
  const existingMap = new Map(existing.map((d) => [d.chunkId, d.embedKey]));

  const desiredIds = new Set(chunks.map((c) => c.chunkId));
  const orphanIds = existing.filter((d) => !desiredIds.has(d.chunkId)).map((d) => d.chunkId);
  const toEmbed = chunks.filter((c) => existingMap.get(c.chunkId) !== c.embedKey);

  if (dryRun) {
    console.log(`[dry-run] Total chunks: ${chunks.length}, unchanged: ${chunks.length - toEmbed.length}, to embed: ${toEmbed.length}, orphans to delete: ${orphanIds.length}`);
    return { total: chunks.length, toEmbed: toEmbed.length, embedded: 0, deleted: 0 };
  }

  if (orphanIds.length && !allowOrphanDeletion) {
    throw new Error(`Seed stopped before writes: ${orphanIds.length} unrecognized existing chunks require review.`);
  }

  const batch = max > 0 ? toEmbed.slice(0, max) : toEmbed;
  let embedded = 0;
  for (const chunk of batch) {
    const embedding = await embedWithRetry(chunk.text, chunk.title);
    await KnowledgeChunk.updateOne(
      { chunkId: chunk.chunkId },
      { $set: { ...chunk, embedding } },
      { upsert: true }
    );
    embedded += 1;
    if (embedded % 25 === 0 || embedded === batch.length) {
      console.log(`Embedded ${embedded}/${batch.length} chunks...`);
    }
    if (paceMs > 0 && embedded < batch.length) await sleep(paceMs);
  }

  let deleted = 0;
  if (orphanIds.length && (max === 0 || toEmbed.length <= max)) {
    const res = await KnowledgeChunk.deleteMany({ chunkId: { $in: orphanIds } });
    deleted = res.deletedCount || 0;
  }

  const corpusVersion = computeCorpusVersion(chunks.map((c) => c.embedKey));
  await KnowledgeMeta.updateOne(
    { key: 'corpus' },
    { $set: { key: 'corpus', corpusVersion, embeddingModel: model, embeddingDims: dims, chunkCount: chunks.length } },
    { upsert: true }
  );
  const cleared = await clearKnowledgeCaches();
  console.log(`Done. Embedded: ${embedded}, deleted orphans: ${deleted}, corpusVersion: ${corpusVersion}, caches cleared: ${cleared}`);
  return { total: chunks.length, toEmbed: toEmbed.length, embedded, deleted, corpusVersion };
}

if (require.main === module) {
  (async () => {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error('MONGO_URI is not set.');
      process.exit(1);
    }
    try {
      await mongoose.connect(uri);
      await seedKnowledge();
    } catch (err) {
      console.error('seed:knowledge failed:', err.message);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect().catch(() => {});
    }
  })();
}

module.exports = { seedKnowledge };

// Orchestrates semantic + keyword search over PrepStack's KnowledgeChunk collection:
//   1. Checks query-embedding cache (Redis -> memory) to save free Gemini embedding quota
//   2. Falls back cleanly to MongoDB $text keyword search if embedding budget is spent or unavailable
//   3. Deduplicates matching chunks by sectionId and applies searchMinScore ONLY to vector scores (D8)
const crypto = require('node:crypto');
const { getRedis, redisKey } = require('../../shared/config/redis');
const { embedQuery, getModel } = require('./embedder');
const { retrieve } = require('./retriever');
const { visibleSources } = require('./knowledge.sources');

const QUERY_EMBED_TTL_SEC = 15 * 60;
const memoryQueryCache = new Map();

const normalizeQuestion = (q) => String(q || '').trim().toLowerCase().replace(/\s+/g, ' ');
const hashQuery = (q) => crypto.createHash('sha256').update(`${getModel()}:${normalizeQuestion(q)}`).digest('hex');

const getSearchMinScore = () => {
  const n = Number(process.env.KNOWLEDGE_SEARCH_MIN_SCORE);
  // Calibrated on normalized (1 + cosine) / 2 scale via knowledge-eval-v2.json (filters off-topic noise below ~0.78)
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : 0.78;
};

async function getCachedQueryEmbedding(query, embedFn = embedQuery) {
  const key = hashQuery(query);
  const rKey = redisKey('knowledge', 'qembed', key);
  const client = getRedis();

  if (client) {
    try {
      const hit = await client.get(rKey);
      if (hit) return JSON.parse(hit);
    } catch { /* fall through to memory/embedder */ }
  }

  const mem = memoryQueryCache.get(key);
  if (mem && mem.expiresAt > Date.now()) return mem.vec;

  const vec = await embedFn(query);
  if (memoryQueryCache.size > 500) memoryQueryCache.clear();
  memoryQueryCache.set(key, { vec, expiresAt: Date.now() + QUERY_EMBED_TTL_SEC * 1000 });

  if (client) {
    try {
      await client.set(rKey, JSON.stringify(vec), 'EX', QUERY_EMBED_TTL_SEC);
    } catch { /* non-fatal cache write failure */ }
  }
  return vec;
}

function makeSnippet(text, maxLen = 180) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function deduplicateBySection(chunks, limit = 5) {
  const seen = new Set();
  const out = [];
  for (const chunk of chunks) {
    const key = `${chunk.sourceType}:${chunk.sectionId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      sectionId: chunk.sectionId,
      title: chunk.title,
      subject: chunk.subject,
      sourceType: chunk.sourceType,
      url: chunk.url,
      snippet: makeSnippet(chunk.text),
      score: Number(chunk.score?.toFixed(4) ?? 0),
    });
    if (out.length >= limit) break;
  }
  return out;
}

async function searchKnowledge({ q, subject, embedFn = embedQuery } = {}) {
  let queryEmbedding = null;
  try {
    queryEmbedding = await getCachedQueryEmbedding(q, embedFn);
  } catch {
    // Fail gracefully to $text keyword search when embedding budget is spent or unavailable (D10)
    queryEmbedding = null;
  }

  const { results, path } = await retrieve({
    query: q,
    queryEmbedding,
    limit: 15,
    subject,
    sourceType: visibleSources(),
  });

  const isVector = path === 'atlas' || path === 'memory';
  const minScore = getSearchMinScore();
  // D8: searchMinScore applies ONLY to normalized vector scores, never to $text scores
  const filtered = isVector ? results.filter((r) => r.score >= minScore) : results;

  return {
    mode: isVector ? 'vector' : 'keyword',
    path,
    results: deduplicateBySection(filtered, 5),
  };
}

const resetSearchCache = () => memoryQueryCache.clear();

module.exports = {
  searchKnowledge,
  getCachedQueryEmbedding,
  makeSnippet,
  deduplicateBySection,
  getSearchMinScore,
  resetSearchCache,
};

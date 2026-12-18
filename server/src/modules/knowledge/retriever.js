// Retrieves matching chunks using MongoDB Atlas $vectorSearch, with two automatic fallbacks:
//   1. In-memory JS cosine scan normalized to (1 + cosine) / 2 (used in unit tests or when Atlas is warming up)
//   2. MongoDB $text keyword search (used when embeddings are unavailable or the embedding budget is spent)
const { KnowledgeChunk } = require("./knowledgeChunk.model");
const { getModel, getDims } = require("./embedder");

const DEFAULT_INDEX =
  process.env.KNOWLEDGE_VECTOR_INDEX || "knowledge_vector_index";

function cosineSimilarity(a, b) {
  if (
    !Array.isArray(a) ||
    !Array.isArray(b) ||
    a.length !== b.length ||
    !a.length
  )
    return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  if (!denom) return 0;
  return Math.max(-1, Math.min(1, dot / denom));
}

/** Atlas $vectorSearch normalizes cosine similarity to (1 + cosine) / 2 in [0, 1]. */
function normalizedCosineScore(a, b) {
  return (1 + cosineSimilarity(a, b)) / 2;
}

function buildFilter({ subject, sourceType, model }) {
  const filter = { embeddingModel: model };
  if (subject) filter.subject = subject;
  if (sourceType) filter.sourceType = sourceType;
  return filter;
}

const formatChunk = (doc, score) => ({
  chunkId: doc.chunkId,
  sourceType: doc.sourceType,
  subject: doc.subject,
  sectionId: doc.sectionId,
  title: doc.title,
  url: doc.url,
  text: doc.text,
  embeddingModel: doc.embeddingModel,
  embeddingDims: doc.embeddingDims,
  score,
});

async function atlasVectorSearch({
  queryEmbedding,
  limit = 5,
  subject,
  sourceType,
  model = getModel(),
  dims = getDims(),
  indexName = DEFAULT_INDEX,
}) {
  const filter = buildFilter({ subject, sourceType, model });
  const pipeline = [
    {
      $vectorSearch: {
        index: indexName,
        path: "embedding",
        queryVector: queryEmbedding,
        numCandidates: Math.max(limit * 15, 50),
        limit,
        filter,
      },
    },
    {
      $project: {
        _id: 0,
        chunkId: 1,
        sourceType: 1,
        subject: 1,
        sectionId: 1,
        title: 1,
        url: 1,
        text: 1,
        embeddingModel: 1,
        embeddingDims: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ];
  const docs = await KnowledgeChunk.aggregate(pipeline);
  return docs
    .filter((d) => d.embeddingModel === model && d.embeddingDims === dims)
    .map((d) => formatChunk(d, d.score));
}

async function inMemoryVectorSearch({
  queryEmbedding,
  limit = 5,
  subject,
  sourceType,
  model = getModel(),
  dims = getDims(),
}) {
  const filter = {
    ...buildFilter({ subject, sourceType, model }),
    embeddingDims: dims,
  };
  const docs = await KnowledgeChunk.find(filter).lean();
  const scored = [];
  for (const doc of docs) {
    if (doc.embeddingModel !== model || doc.embeddingDims !== dims) continue;
    if (
      !Array.isArray(doc.embedding) ||
      doc.embedding.length !== queryEmbedding.length
    )
      continue;
    scored.push(
      formatChunk(doc, normalizedCosineScore(queryEmbedding, doc.embedding)),
    );
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

async function keywordSearch({ query, limit = 5, subject, sourceType }) {
  if (!query || !String(query).trim()) return [];
  const filter = { $text: { $search: String(query).trim() } };
  if (subject) filter.subject = subject;
  if (sourceType) filter.sourceType = sourceType;
  const docs = await KnowledgeChunk.find(filter, {
    score: { $meta: "textScore" },
  })
    .sort({ score: { $meta: "textScore" } })
    .limit(limit)
    .lean();
  return docs.map((d) => formatChunk(d, d.score));
}

async function retrieve({
  query,
  queryEmbedding = null,
  limit = 5,
  subject,
  sourceType,
  model = getModel(),
  dims = getDims(),
} = {}) {
  if (Array.isArray(queryEmbedding) && queryEmbedding.length === dims) {
    try {
      const results = await atlasVectorSearch({
        queryEmbedding,
        limit,
        subject,
        sourceType,
        model,
        dims,
      });
      return { results, path: "atlas" };
    } catch {
      const results = await inMemoryVectorSearch({
        queryEmbedding,
        limit,
        subject,
        sourceType,
        model,
        dims,
      });
      return { results, path: "memory" };
    }
  }
  const results = await keywordSearch({ query, limit, subject, sourceType });
  return { results, path: "text" };
}

module.exports = {
  cosineSimilarity,
  normalizedCosineScore,
  atlasVectorSearch,
  inMemoryVectorSearch,
  keywordSearch,
  retrieve,
};

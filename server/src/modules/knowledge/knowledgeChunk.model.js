const mongoose = require("mongoose");

// Stores one searchable piece ("chunk") of a CS note, roadmap step, or behavioral question.
// Each chunk carries its own embeddingModel & embeddingDims so we never mix incompatible vector spaces.
const knowledgeChunkSchema = new mongoose.Schema(
  {
    chunkId: { type: String, required: true, unique: true, trim: true }, // e.g. "os-deadlocks#overview"
    sourceType: {
      type: String,
      required: true,
      enum: ["notes", "roadmap", "behavioral", "dsa-guide", "lld", "sql", "backend"],
    },
    subject: { type: String, required: true, trim: true }, // "os", "dbms", roadmap slug, or "behavioral"
    sectionId: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    contentHash: { type: String, required: true }, // detects content edits
    embedKey: { type: String, required: true }, // hash of title + text + model + dims + taskType; skips re-embedding when unchanged
    embeddingModel: { type: String, required: true },
    embeddingDims: { type: Number, required: true },
    text: { type: String, required: true },
    embedding: { type: [Number], required: true }, // normalized 768-float vector
  },
  { timestamps: true },
);

// Fast pre-filtering by sourceType/subject, plus a text index for keyword ($text) fallback when embeddings are unavailable.
knowledgeChunkSchema.index({ sourceType: 1, subject: 1 });
knowledgeChunkSchema.index(
  { title: "text", text: "text" },
  { weights: { title: 3, text: 1 } },
);

// Single small metadata doc holding corpusVersion so caches invalidate without updating all ~623 chunk rows.
const knowledgeMetaSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "corpus" },
    corpusVersion: { type: String, required: true },
    embeddingModel: { type: String, required: true },
    embeddingDims: { type: Number, required: true },
    chunkCount: { type: Number, required: true, default: 0 },
  },
  { timestamps: true },
);

const collectionName = process.env.KNOWLEDGE_COLLECTION || "knowledgechunks";
const KnowledgeChunk = mongoose.model(
  "KnowledgeChunk",
  knowledgeChunkSchema,
  collectionName,
);
const KnowledgeMeta = mongoose.model(
  "KnowledgeMeta",
  knowledgeMetaSchema,
  `${collectionName}_meta`,
);

module.exports = {
  KnowledgeChunk,
  KnowledgeMeta,
  knowledgeChunkSchema,
  knowledgeMetaSchema,
};

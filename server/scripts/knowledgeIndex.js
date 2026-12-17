// Creates the MongoDB Atlas vector search index for PrepStack Knowledge Engine if missing,
// and waits until it becomes queryable. Never prints MONGO_URI or any credentials.
// Usage: npm run knowledge:index [-- --collection knowledgechunks --index knowledge_vector_index]
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mongoose = require('mongoose');

const KNOWLEDGE_VECTOR_INDEX_NAME = process.env.KNOWLEDGE_VECTOR_INDEX || 'knowledge_vector_index';
const KNOWLEDGE_COLLECTION_NAME = process.env.KNOWLEDGE_COLLECTION || 'knowledgechunks';
const KNOWLEDGE_VECTOR_DIMS = 768;

const KNOWLEDGE_VECTOR_INDEX_DEFINITION = {
  fields: [
    { type: 'vector', path: 'embedding', numDimensions: KNOWLEDGE_VECTOR_DIMS, similarity: 'cosine' },
    { type: 'filter', path: 'subject' },
    { type: 'filter', path: 'sourceType' },
    { type: 'filter', path: 'embeddingModel' },
  ],
};

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ensureVectorIndex(db, {
  collectionName = KNOWLEDGE_COLLECTION_NAME,
  indexName = KNOWLEDGE_VECTOR_INDEX_NAME,
  waitMs = 120000,
  pollMs = 2000,
} = {}) {
  const existingCollections = await db.listCollections({ name: collectionName }).toArray();
  if (!existingCollections.length) {
    await db.createCollection(collectionName);
  }
  const collection = db.collection(collectionName);

  const existing = await collection.listSearchIndexes(indexName).toArray();
  if (!existing.length) {
    await collection.createSearchIndex({
      name: indexName,
      type: 'vectorSearch',
      definition: KNOWLEDGE_VECTOR_INDEX_DEFINITION,
    });
    console.log(`Created vector search index "${indexName}" on "${collectionName}". Waiting until queryable...`);
  } else {
    console.log(`Vector search index "${indexName}" already exists on "${collectionName}" (status: ${existing[0].status || 'unknown'}).`);
  }

  const deadline = Date.now() + waitMs;
  while (Date.now() < deadline) {
    const indexes = await collection.listSearchIndexes(indexName).toArray();
    const idx = indexes[0];
    if (idx && (idx.queryable === true || idx.status === 'READY')) {
      console.log(`Index "${indexName}" is queryable.`);
      return idx;
    }
    await sleep(pollMs);
  }
  throw new Error(`Timed out waiting for vector index "${indexName}" to become queryable.`);
}

if (require.main === module) {
  (async () => {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error('MONGO_URI is not set.');
      process.exit(1);
    }
    const collectionName = arg('collection', KNOWLEDGE_COLLECTION_NAME);
    const indexName = arg('index', KNOWLEDGE_VECTOR_INDEX_NAME);
    try {
      await mongoose.connect(uri);
      await ensureVectorIndex(mongoose.connection.db, { collectionName, indexName });
    } catch (err) {
      console.error('knowledge:index failed:', err.message);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect().catch(() => {});
    }
  })();
}

module.exports = {
  KNOWLEDGE_VECTOR_INDEX_NAME,
  KNOWLEDGE_COLLECTION_NAME,
  KNOWLEDGE_VECTOR_DIMS,
  KNOWLEDGE_VECTOR_INDEX_DEFINITION,
  ensureVectorIndex,
};

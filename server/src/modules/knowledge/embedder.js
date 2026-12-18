// Wraps Gemini embeddings (gemini-embedding-001, 768 dims) with:
//   - separate RETRIEVAL_DOCUMENT (seeding) vs RETRIEVAL_QUERY (search) task types
//   - L2 vector normalization (needed when truncating below 3072 dims)
//   - fail-closed D10 embedding budget + isolated circuit breaker so Search never starves generation
const { GoogleGenAI } = require("@google/genai");
const { reserveBudget, hasConfiguredBudget } = require("../ai/aiBudget");

const DEFAULT_MODEL = "gemini-embedding-001";
const DEFAULT_DIMS = 768;
const DEFAULT_TIMEOUT_MS = 15_000;
const BREAKER_MS = 60_000;

let breakerOpenUntil = 0;
let warnedMissingBudget = false;
let cachedClient = null;
let cachedKey = null;

const getModel = () => process.env.EMBEDDING_MODEL || DEFAULT_MODEL;
const getDims = () => Number(process.env.EMBEDDING_DIMS) || DEFAULT_DIMS;
const getBudgetKey = () =>
  process.env.EMBEDDING_BUDGET_KEY || `gemini:${getModel()}`;

function normalizeVector(vec) {
  if (!Array.isArray(vec) || !vec.length) return [];
  let sumSq = 0;
  for (const x of vec) sumSq += x * x;
  const norm = Math.sqrt(sumSq);
  if (!norm) return vec.map(() => 0);
  return vec.map((x) => x / norm);
}

function isEmbeddingBudgetConfigured({ warn = false } = {}) {
  const ok = hasConfiguredBudget(getBudgetKey());
  if (!ok && warn && !warnedMissingBudget) {
    warnedMissingBudget = true;
    console.warn(
      `Knowledge embeddings disabled (fail closed): missing AI_BUDGETS entry for "${getBudgetKey()}"`,
    );
  }
  return ok;
}

function getClient() {
  const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedKey = apiKey;
  }
  return cachedClient;
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error(`Embedding call timed out after ${ms}ms`);
      err.status = 504;
      reject(err);
    }, ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function embedText(
  text,
  {
    taskType,
    title,
    client = getClient(),
    checkBudget = true,
    timeoutMs = Number(process.env.EMBEDDING_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS,
  } = {},
) {
  if (!text || !String(text).trim()) {
    throw new Error("Cannot embed empty text");
  }
  if (checkBudget) {
    if (!isEmbeddingBudgetConfigured({ warn: true })) {
      const err = new Error("Embedding budget is not configured");
      err.code = "EMBEDDING_BUDGET_MISSING";
      throw err;
    }
    if (Date.now() < breakerOpenUntil) {
      const err = new Error("Embedding circuit breaker is open");
      err.code = "EMBEDDING_BREAKER_OPEN";
      throw err;
    }
    const allowed = await reserveBudget(getBudgetKey());
    if (!allowed) {
      const err = new Error("Embedding budget exhausted");
      err.code = "EMBEDDING_BUDGET_SPENT";
      throw err;
    }
  }
  if (!client) {
    const err = new Error("GOOGLE_API_KEY is not configured");
    err.code = "EMBEDDING_NO_KEY";
    throw err;
  }

  const model = getModel();
  const outputDimensionality = getDims();
  const config = { taskType, outputDimensionality };
  if (taskType === "RETRIEVAL_DOCUMENT" && title) {
    config.title = String(title).slice(0, 200);
  }

  try {
    const response = await withTimeout(
      client.models.embedContent({ model, contents: String(text), config }),
      timeoutMs,
    );
    const values =
      response?.embeddings?.[0]?.values || response?.embedding?.values;
    if (!Array.isArray(values) || values.length !== outputDimensionality) {
      throw new Error(
        `Unexpected embedding length: got ${values?.length}, expected ${outputDimensionality}`,
      );
    }
    breakerOpenUntil = 0;
    return normalizeVector(values);
  } catch (err) {
    const status = err?.status || err?.statusCode;
    if (status === 429 || status >= 500) {
      breakerOpenUntil = Date.now() + BREAKER_MS;
    }
    throw err;
  }
}

const embedDocument = (text, title, opts = {}) =>
  embedText(text, { ...opts, taskType: "RETRIEVAL_DOCUMENT", title });

const embedQuery = (text, opts = {}) =>
  embedText(text, { ...opts, taskType: "RETRIEVAL_QUERY" });

const resetEmbedderState = () => {
  breakerOpenUntil = 0;
  warnedMissingBudget = false;
};

module.exports = {
  getModel,
  getDims,
  getBudgetKey,
  normalizeVector,
  isEmbeddingBudgetConfigured,
  embedDocument,
  embedQuery,
  resetEmbedderState,
};

// Pure chunker: turns CS notes, roadmaps and behavioral questions into self-contained chunks.
// Keeping Definition, Why, Example, and Failure together per topic preserves context and avoids broken code blocks.
const crypto = require("node:crypto");
const roadmapCatalog = require("../../shared/content/roadmapReadingCatalog.json");
const behavioralQuestions = require("../../shared/content/behavioralQuestions.json");
const careerTeaching = require("../../shared/content/careerTeaching.json");
const careerById = new Map(
  careerTeaching.questions.map((item) => [item.id, item]),
);
const { findTopicIdentity } = require("../learning/topicIdentity");
const dsaPreview = require("../../shared/content/dsaThinkingPreview.json");
const lldTeaching = require("../../shared/content/lldTeaching.json");
const sqlTeaching = require("../../shared/content/sqlTeaching.json");
const backendTeaching = require("../../shared/content/backendTeaching.json");
const notesTeaching = require("../../shared/content/notesTeaching.json");

const CHUNKER_VERSION = "v2";
// Static literal requires so server/test/architecture.test.js can verify module boundaries.
const NOTE_MODULES = {
  cn: require("../notes/content/cn"),
  dbms: require("../notes/content/dbms"),
  hld: require("../notes/content/hld"),
  oops: require("../notes/content/oops"),
  os: require("../notes/content/os"),
};
const NOTE_SUBJECTS = Object.keys(NOTE_MODULES);

const sha256 = (value) =>
  crypto.createHash("sha256").update(String(value)).digest("hex");

// Including title, model, dims, and taskType ensures any change to them triggers re-embedding.
const computeEmbedKey = ({
  title,
  text,
  embeddingModel,
  embeddingDims,
  taskType = "RETRIEVAL_DOCUMENT",
}) =>
  sha256(
    JSON.stringify({ title, text, embeddingModel, embeddingDims, taskType }),
  );

// Single global fingerprint of the whole corpus used for cache invalidation.
const computeCorpusVersion = (embedKeys) =>
  sha256([...embedKeys].sort().join("\n")).slice(0, 16);

function makeChunk({
  chunkId,
  sourceType,
  subject,
  sectionId,
  title,
  url,
  text,
  embeddingModel,
  embeddingDims,
}) {
  const cleanText = String(text || "").trim();
  const cleanTitle = String(title || "").trim();
  const contentHash = sha256(
    JSON.stringify({
      chunkId,
      sourceType,
      subject,
      sectionId,
      title: cleanTitle,
      url,
      text: cleanText,
    }),
  );
  const embedKey = computeEmbedKey({
    title: cleanTitle,
    text: cleanText,
    embeddingModel,
    embeddingDims,
  });
  return {
    chunkId,
    sourceType,
    subject,
    sectionId,
    title: cleanTitle,
    url,
    contentHash,
    embedKey,
    embeddingModel,
    embeddingDims,
    text: cleanText,
  };
}

function formatTopicText(prefix, topic) {
  const parts = [`${prefix} > ${topic.name}`];
  if (topic.definition) parts.push(`Definition: ${topic.definition}`);
  if (topic.why) parts.push(`Why: ${topic.why}`);
  if (topic.example) parts.push(`Example: ${topic.example}`);
  if (topic.failure) parts.push(`Failure: ${topic.failure}`);
  return parts.join("\n\n");
}

function chunkNoteSection(subjectSlug, subjectTitle, section, opts = {}) {
  const prefix = `${subjectTitle} > ${section.title}`;
  const url = `/notes/${subjectSlug}/${section.id}`;
  const chunks = [];

  if (Array.isArray(section.overview) && section.overview.length) {
    const overviewParts = [prefix, ...section.overview];
    if (Array.isArray(section.mistakes) && section.mistakes.length) {
      overviewParts.push(
        `Common mistakes:\n- ${section.mistakes.join("\n- ")}`,
      );
    }
    chunks.push(
      makeChunk({
        chunkId: `${section.id}#overview`,
        sourceType: "notes",
        subject: subjectSlug,
        sectionId: section.id,
        title: `${section.title} — Overview`,
        url,
        text: overviewParts.join("\n\n"),
        ...opts,
      }),
    );
  }

  if (Array.isArray(section.topics)) {
    section.topics.forEach((topic, idx) => {
      const slug =
        String(topic.name || `topic-${idx}`)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || `topic-${idx}`;
      const identity = findTopicIdentity(section.id, topic.name);
      const chunkId = identity
        ? identity.legacyChunkId || `topic:${identity.id}`
        : `${section.id}#${slug}-${idx}`;
      chunks.push(
        makeChunk({
          // Existing topic aliases survive insertions/reordering; new topics use their assigned ID.
          chunkId,
          sourceType: "notes",
          subject: subjectSlug,
          sectionId: section.id,
          title: `${section.title}: ${topic.name}`,
          url,
          text: formatTopicText(prefix, topic),
          ...opts,
        }),
      );
    });
  }

  return chunks;
}

function chunkRoadmap(roadmap, opts = {}) {
  const url = `/roadmaps/${roadmap.slug}`;
  return (roadmap.steps || []).map((step) => {
    const parts = [`Roadmap: ${roadmap.title} > ${step.title}`];
    if (roadmap.audience) parts.push(`Entry knowledge: ${roadmap.audience}`);
    if (step.goal) parts.push(`Goal: ${step.goal}`);
    if (Array.isArray(step.topics) && step.topics.length) {
      parts.push(`Topics:\n- ${step.topics.join("\n- ")}`);
    }
    if (Array.isArray(step.checkpoint) && step.checkpoint.length) {
      parts.push(`Checkpoint:\n- ${step.checkpoint.join("\n- ")}`);
    }
    // The reading export is separate from the frozen planner catalogue. Index
    // explanations and task scope, but not downloadable code or learner data.
    for (const topic of step.learning || []) {
      parts.push(
        `${topic.depth === "optional" ? "Optional topic" : "Topic"}: ${topic.title}\n${topic.summary}\nPractice: ${topic.practice}\nCheck: ${topic.check}`,
      );
      if (topic.instructions.length)
        parts.push(`Task steps:\n- ${topic.instructions.join("\n- ")}`);
      parts.push(
        `Reading: ${topic.reading.label} (${topic.reading.href})\n${topic.reading.focus}`,
      );
    }
    return makeChunk({
      chunkId: `roadmap-${roadmap.slug}#${step.id}`,
      sourceType: "roadmap",
      subject: roadmap.slug,
      sectionId: `${roadmap.slug}:${step.id}`,
      title: `${roadmap.title} — ${step.title}`,
      url,
      text: parts.join("\n\n"),
      ...opts,
    });
  });
}

function chunkBehavioralItem(item, opts = {}) {
  const candidate = careerById.get(item.id);
  const teaching = candidate?.title === item.question ? candidate : null;
  return makeChunk({
    chunkId: `behavioral-${item.id}`,
    sourceType: "behavioral",
    subject: "behavioral",
    sectionId: String(item.id),
    title: item.question,
    url: teaching?.url || "/behavioral",
    text: teaching?.text || `Behavioral Interview Question\n\n${item.question}`,
    ...opts,
  });
}

function buildChunks({
  embeddingModel = process.env.EMBEDDING_MODEL || "gemini-embedding-001",
  embeddingDims = Number(process.env.EMBEDDING_DIMS) || 768,
  includeDsaThinking = true,
  includeLld = true,
  includeSql = true,
  includeBackend = true,
  includeNotesTeaching = true,
} = {}) {
  const opts = { embeddingModel, embeddingDims };
  const chunks = [];

  for (const subjectSlug of NOTE_SUBJECTS) {
    const mod = NOTE_MODULES[subjectSlug];
    for (const section of mod.sections) {
      chunks.push(...chunkNoteSection(subjectSlug, mod.subject, section, opts));
    }
  }


  for (const roadmap of roadmapCatalog) {
    chunks.push(...chunkRoadmap(roadmap, opts));
  }

  for (const item of behavioralQuestions) {
    chunks.push(chunkBehavioralItem(item, opts));
  }

  // Public, authored guidance only. Personal practice drafts never enter this export.
  for (const item of careerTeaching.supplements) {
    chunks.push(
      makeChunk({
        chunkId: `behavioral-${item.id}`,
        sourceType: "behavioral",
        subject: "behavioral",
        sectionId: item.id,
        title: item.title,
        url: item.url,
        text: item.text,
        ...opts,
      }),
    );
  }

  // Owner-approved DSA guides are part of normal ingestion. An explicit false
  // remains useful for compatibility checks; no ingestion happens on startup.
  if (includeDsaThinking)
    for (const unit of dsaPreview)
      chunks.push(
        makeChunk({
          chunkId: `dsa:${unit.id}`,
          sourceType: "dsa-guide",
          subject: "dsa",
          sectionId: unit.id,
          title: unit.title,
          url: unit.url,
          text: unit.text,
          ...opts,
        }),
      );

  if (includeLld) {
    for (const unit of lldTeaching.units) {
      chunks.push(
        makeChunk({
          chunkId: `lld:${unit.id}`,
          sourceType: "lld",
          subject: "lld",
          sectionId: unit.id,
          title: unit.title,
          url: unit.url,
          text: unit.text,
          ...opts,
        }),
      );
    }
  }

  if (includeSql) {
    for (const unit of sqlTeaching.units) {
      chunks.push(
        makeChunk({
          chunkId: `sql:${unit.id}`,
          sourceType: "sql",
          subject: "sql",
          sectionId: unit.id,
          title: unit.title,
          url: unit.url,
          text: unit.text,
          ...opts,
        }),
      );
    }
  }

  if (includeBackend) {
    for (const unit of backendTeaching.units) {
      chunks.push(makeChunk({
        chunkId: `backend:${unit.id}`,
        sourceType: 'backend', subject: 'backend', sectionId: unit.id,
        title: unit.title, url: unit.url, text: unit.text, ...opts,
      }));
    }
  }
  if (includeNotesTeaching) {
    for (const unit of notesTeaching.units) {
      chunks.push(makeChunk({
        chunkId: `notes:pilot:${unit.id}`, sourceType: 'notes',
        subject: unit.subject, sectionId: unit.sectionId,
        title: unit.title, url: unit.url, text: unit.text, ...opts,
      }));
    }
  }
  return chunks;
}

module.exports = {
  CHUNKER_VERSION,
  NOTE_SUBJECTS,
  sha256,
  computeEmbedKey,
  computeCorpusVersion,
  chunkNoteSection,
  chunkRoadmap,
  chunkBehavioralItem,
  buildChunks,
};

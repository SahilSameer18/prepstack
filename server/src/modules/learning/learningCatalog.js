const crypto = require("node:crypto");
const topics = require("./topicCatalog.json");
const skillCatalog = require("./skillCatalog.json");
const roadmaps = require("../../shared/content/roadmapCatalog.json");
const { problemIdentity } = require("../sheets/problemIdentity");

const referenceKey = (ref) => `${ref.kind}:${ref.id}`;
const contentVersion = (content) =>
  crypto.createHash("sha256").update(JSON.stringify(content)).digest("hex");
// Pure builder is also used by compatibility tests. It never seeds data or changes legacy IDs.
function buildCatalog({ topicCatalog, notes, sheets, roadmapCatalog, skills, thinkingActivities = [] }) {
  const activities = new Map();
  const legacyTopics = new Map();
  const legacyChunks = new Map();
  function add(ref, title, content, url) {
    const key = referenceKey(ref);
    if (activities.has(key)) throw new Error(`Duplicate activity: ${key}`);
    activities.set(key, {
      ...ref,
      title,
      version: contentVersion(content),
      url,
    });
  }

  for (const section of topicCatalog.sections) {
    const material = notes[section.subject]?.sections.find(
      (item) => item.id === section.id,
    );
    if (!material || section.topics.length !== material.topics.length)
      throw new Error(`Unmapped notes section: ${section.id}`);
    add(
      { kind: "notes-section", id: `${section.subject}:${section.id}` },
      material.title,
      material,
      `/notes/${section.subject}/${section.id}`,
    );
    const legacyIndices = new Set();
    for (const topic of section.topics) {
      const matches = material.topics.filter(
        (item) => item.name === topic.name,
      );
      if (matches.length !== 1)
        throw new Error(
          `Reconcile renamed/duplicate topic explicitly: ${topic.id}`,
        );
      add(
        { kind: "notes-topic", id: topic.id },
        topic.name,
        matches[0],
        `/notes/${section.subject}/${section.id}`,
      );
      if (topic.legacyIndex !== null) {
        if (
          !Number.isInteger(topic.legacyIndex) ||
          topic.legacyIndex < 0 ||
          legacyIndices.has(topic.legacyIndex)
        )
          throw new Error(
            `Duplicate/invalid legacy topic index: ${section.id}`,
          );
        legacyIndices.add(topic.legacyIndex);
        legacyTopics.set(`${section.id}#topic-${topic.legacyIndex + 1}`, {
          kind: "notes-topic",
          id: topic.id,
        });
      }
      if (topic.legacyChunkId) {
        if (legacyChunks.has(topic.legacyChunkId)) throw new Error(`Duplicate legacy chunk: ${topic.legacyChunkId}`);
        legacyChunks.set(topic.legacyChunkId, { kind: 'notes-topic', id: topic.id });
      }
    }
  }
  const actualSections = Object.values(notes).reduce(
    (count, subject) => count + subject.sections.length,
    0,
  );
  if (actualSections !== topicCatalog.sections.length)
    throw new Error("Unmapped notes sections");
  for (const roadmap of roadmapCatalog)
    for (const step of roadmap.steps) {
      add(
        { kind: "roadmap-step", id: `${roadmap.slug}:${step.id}` },
        step.title,
        step,
        `/roadmaps/${roadmap.slug}#${step.id}`,
      );
    }
  for (const sheet of sheets)
    for (const topic of sheet.topics) {
      add(
        { kind: "sheet-topic", id: `${sheet.slug}:${topic.id}` },
        topic.title,
        topic,
        `/dsa/${sheet.slug}`,
      );
      for (const problem of topic.problems || topic.questions || []) {
        const id = problemIdentity(problem.link);
        // One external exercise may appear in several sheets; its identity is the existing normalized URL.
        if (!activities.has(referenceKey({ kind: "problem", id })))
          add({ kind: "problem", id }, problem.title, { link: id }, id);
      }
    }

  for (const activity of thinkingActivities) {
    add({ kind: 'thinking-task', id: activity.id }, activity.title, activity, `/dsa/practice/${activity.id}`);
  }

  const skillsById = new Map();
  for (const skill of skills) {
    if (skillsById.has(skill.id))
      throw new Error(`Duplicate skill: ${skill.id}`);
    skillsById.set(skill.id, skill);
    for (const ref of skill.resources)
      if (!activities.has(referenceKey(ref)))
        throw new Error(`Unknown skill resource: ${referenceKey(ref)}`);
  }
  const visited = new Set();
  function visit(id, chain = []) {
    if (chain.includes(id))
      throw new Error(
        `Skill prerequisite cycle: ${[...chain, id].join(" -> ")}`,
      );
    if (visited.has(id)) return;
    const skill = skillsById.get(id);
    if (!skill) throw new Error(`Unknown prerequisite: ${id}`);
    for (const prerequisite of skill.prerequisites)
      visit(prerequisite, [...chain, id]);
    visited.add(id);
  }
  for (const id of skillsById.keys()) visit(id);

  return { activities, legacyTopics, legacyChunks, skills: skillsById };
}

let cached;
function getCatalog() {
  if (!cached) {
    const notes = {
      os: require('../notes/content/os'),
      dbms: require('../notes/content/dbms'),
      cn: require('../notes/content/cn'),
      oops: require('../notes/content/oops'),
      hld: require('../notes/content/hld'),
    };
    const sheets = [
      require('../sheets/seeds/sheetSeeds/blind75').data,
      require('../sheets/seeds/sheetSeeds/neetCodeSeed').data,
      require('../sheets/seeds/sheetSeeds/striverSDESeed').data,
      require('../sheets/seeds/sheetSeeds/striverA2ZSeed').data,
      require('../sheets/seeds/sheetSeeds/loveBabbarSeed').data,
    ];
    const thinkingActivities = require('../../shared/content/dsaThinkingActivities.json').activities;
    cached = buildCatalog({
      topicCatalog: topics,
      notes,
      sheets,
      roadmapCatalog: roadmaps,
      thinkingActivities,
      skills: skillCatalog.skills.map(skill => ({
        ...skill,
        resources: [...skill.resources, ...thinkingActivities
          .filter(activity => skill.competency && activity.skills.includes(skill.competency))
          .map(activity => ({ kind: 'thinking-task', id: activity.id }))],
      })),
    });
  }
  return cached;
}

function resolveActivity(ref) {
  if (!ref || typeof ref.kind !== "string" || typeof ref.id !== "string")
    return null;
  const normalized =
    ref.kind === "problem" ? { ...ref, id: problemIdentity(ref.id) } : ref;
  return getCatalog().activities.get(referenceKey(normalized)) || null;
}

function skillsForActivity(ref) {
  return [...getCatalog().skills.values()].filter((skill) =>
    skill.resources.some(
      (resource) => referenceKey(resource) === referenceKey(ref),
    ),
  );
}

module.exports = {
  buildCatalog,
  getCatalog,
  resolveActivity,
  skillsForActivity,
  referenceKey,
  contentVersion,
};

// Offline authoring/link/identity checks; this is not a semantic correctness grader.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const catalog = JSON.parse(read('client/src/data/backend/catalog.json'));
const topics = catalog.flatMap(group => group.topics);
const target = new Set([...Array.from({ length: 19 }, (_, i) => `B${String(i + 1).padStart(2, '0')}`), 'B33', 'B34']);
const available = topics.filter(topic => topic.status === 'available');
assert.equal(topics.length, 34);
assert.equal(available.length, 21);
assert.deepEqual(new Set(available.map(topic => topic.label)), target);
assert.equal(new Set(topics.map(topic => topic.id)).size, 34);
const report = { scope: 'Static schema/source binding/identity integrity, not proof of teaching quality or every claim.', topics: [], protectedReferences: {} };
for (const topic of available) {
  if (topic.slug === 'idempotency') continue;
  const file = `client/src/data/backend/lessons/${topic.slug}.json`;
  const bytes = read(file); const lesson = JSON.parse(bytes);
  assert.equal(lesson.slug, topic.slug); assert.equal(lesson.version, topic.version);
  for (const field of ['title', 'deck', 'goal']) assert.ok(lesson[field]?.trim(), `${topic.slug}: ${field}`);
  assert.ok(lesson.sections.length >= 4);
  const ids = new Set(lesson.sections.map(section => section.id)); assert.equal(ids.size, lesson.sections.length);
  const sources = new Map(lesson.sources.map(source => [source.id, source])); assert.equal(sources.size, lesson.sources.length);
  assert.ok(sources.size > 0);
  for (const source of sources.values()) { const url = new URL(source.url); assert.equal(url.protocol, 'https:'); assert.ok(source.scope?.trim()); }
  let diagrams = 0, predictions = 0;
  for (const section of lesson.sections) {
    assert.match(section.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(section.title && section.paragraphs.length && section.paragraphs.every(p => typeof p === 'string' && p.trim()));
    assert.ok(section.sourceIds.length); for (const id of section.sourceIds) assert.ok(sources.has(id), `${topic.slug}: unknown source ${id}`);
    if (section.code) { assert.ok(section.code.label && section.code.value); }
    if (section.table) { assert.ok(section.table.headers.length); for (const row of section.table.rows) assert.equal(row.length, section.table.headers.length); }
    if (section.diagram) {
      diagrams++; assert.ok(section.diagram.title && section.diagram.stages.length >= 2);
      for (const stage of section.diagram.stages) assert.ok(stage.title && stage.detail && typeof stage.state === 'string' && stage.state.trim());
    }
    if (section.prediction) {
      predictions++; assert.equal(section.prediction.choices.filter(choice => choice.correct === true).length, 1);
      assert.ok(section.prediction.choices.length >= 2);
      for (const choice of section.prediction.choices) assert.ok(choice.text && choice.feedback);
    }
  }
  assert.ok(diagrams && predictions, `${topic.slug}: missing mechanism or prediction`);
  const task = lesson.practice;
  for (const field of ['scenario','known','unknown','question','reasoning']) assert.ok(task[field]?.trim(), `${topic.slug}: task ${field}`);
  assert.ok(task.changed.question && task.changed.answer && task.checks.length && task.mistakes.length && task.followups.length);
  assert.ok(lesson.verification.length);
  const words = JSON.stringify(lesson.sections).split(/\s+/).length;
  report.topics.push({ id: topic.id, version: lesson.version, sections: lesson.sections.length, diagramCount: diagrams, predictionCount: predictions, approximateSectionWords: words, sourceIds: [...sources.keys()], sha256: crypto.createHash('sha256').update(bytes).digest('hex') });
}
assert.equal(report.topics.length, 20);
for (const name of ['docs/content/backend/idempotency-reference.mjs','docs/content/backend/idempotency-reference.test.mjs','docs/content/backend/local-order.sql']) {
  report.protectedReferences[name] = crypto.createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex');
}
const dest = path.join(root,'docs/content/checks/backend-content-output.json');
fs.writeFileSync(dest, JSON.stringify(report,null,2)+'\n');
console.log(`PASS ${report.topics.length} new lesson records; 21/34 available identities, sections, sources, predictions, diagrams and tasks consistent.`);

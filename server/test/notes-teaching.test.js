const { test } = require('node:test');
const assert = require('node:assert/strict');
const lessons = require('../../client/src/data/notesLessons.json');
const { buildNotesTeaching } = require('../scripts/export-notes-teaching.cjs');
const teaching = require('../src/shared/content/notesTeaching.json');
const { buildChunks } = require('../src/modules/knowledge/chunker');

test('Notes teaching is reproducible and prediction fields cannot leak to Knowledge', () => {
  assert.deepEqual(buildNotesTeaching(lessons), teaching);
  const changed = structuredClone(lessons);
  for (const lesson of changed) lesson.prediction = { question: 'PRIVATE_PREDICTION_PAYLOAD', options: ['PRIVATE_CHOICE'], answer: 0, feedback: ['PRIVATE_FEEDBACK'] };
  assert.deepEqual(buildNotesTeaching(changed), teaching);
  assert.equal(teaching.units.length, 6);
  for (const unit of teaching.units) {
    assert.ok(unit.url.endsWith(`#lesson-${unit.id}`));
    assert.ok(unit.text.includes('Model assumptions:'));
  }
});

test('six additive Notes units preserve every existing Knowledge chunk identity and content', () => {
  const previous = buildChunks({ includeNotesTeaching: false });
  const current = buildChunks();
  assert.equal(current.length, previous.length + 6);
  const byId = new Map(current.map(chunk => [chunk.chunkId, chunk]));
  for (const chunk of previous) assert.equal(byId.get(chunk.chunkId).contentHash, chunk.contentHash);
  assert.equal(new Set(current.map(chunk => chunk.chunkId)).size, current.length);
});

const { it } = require('node:test');
const assert = require('node:assert/strict');
const { recommendFromHistory } = require('../src/modules/dsa-thinking/thinking.service');
const { activityHash, checkAnswers } = require('../src/modules/dsa-thinking/thinking.catalog');

const activity = (id, skill, mode = 'guided', family = skill) => ({ id, guideId: family, version: 1, mode, title: id,
  skills: [skill], questions: [{ id: 'q', skills: [skill], kind: 'number', expected: 1 }] });
const catalog = [activity('trace-a', 'T02'), activity('trace-b', 'T02'), activity('trace-repair', 'T02'),
  activity('trace-own', 'T02', 'independent'), activity('test-a', 'T11'), activity('test-b', 'T11'),
  activity('test-repair', 'T11'), activity('diagnostic-a', 'T01', 'diagnostic'), activity('diagnostic-b', 'T01', 'diagnostic')];
const record = (id, correct, day, changes = {}) => {
  const item = catalog.find(value => value.id === id);
  return { attemptId: `${id}-${day}`, activityId: id, contentVersion: 1, activityHash: activityHash(item),
    status: 'completed', completedAt: new Date(2026, 0, day).toISOString(),
    result: { assistance: 'hinted', checks: [{ questionId: 'q', correct }] }, ...changes };
};

it('routes separate recurring checked skills to different repairs with bounded reasons', () => {
  const trace = recommendFromHistory([record('trace-a', false, 1), record('trace-b', false, 2)], catalog)[0];
  const tests = recommendFromHistory([record('test-a', false, 1), record('test-b', false, 2)], catalog)[0];
  assert.equal(trace.activityId, 'trace-repair');
  assert.equal(trace.skillId, 'dsa.thinking.trace');
  assert.equal(tests.activityId, 'test-repair');
  assert.equal(tests.skillId, 'dsa.thinking.testing');
  assert.equal(trace.evidence.distinctActivities, 2);
  assert.match(trace.reason, /does not establish a lasting weakness/);
});

it('same-task retries do not inflate observations or upgrade original guided provenance', () => {
  const repeated = recommendFromHistory([record('trace-a', false, 1), record('trace-a', false, 2)], catalog)[0];
  assert.equal(repeated.kind, 'review-one-decision');
  assert.equal(repeated.evidence.distinctActivities, 1);
  const retried = record('trace-a', true, 3);
  retried.result.assistance = 'independent';
  const result = recommendFromHistory([record('trace-a', true, 1), retried], catalog)[0];
  assert.equal(result.activityId, 'trace-own');
  assert.equal(result.evidence.assistance, 'hinted');
  assert.match(result.reason, /guidance or uncertain/);
});

it('guided success chooses unseen own-approach work across an authored family', () => {
  const own = { ...catalog.find(item => item.id === 'trace-own'), guideId: 'different-guide' };
  const local = [...catalog.filter(item => item.id !== own.id), own];
  const pathways = item => ({ family: item.id.startsWith('trace-') ? 'array-state' : item.guideId });
  const result = recommendFromHistory([record('trace-a', true, 1)], local, pathways)[0];
  assert.equal(result.activityId, 'trace-own');
  const seen = { ...record('trace-own', true, 2), activityHash: activityHash(own), status: 'started' };
  assert.notEqual(recommendFromHistory([record('trace-a', true, 1), seen], local, pathways)[0].activityId, 'trace-own');
});

it('diagnostics stay optional and limited, stale or unknown history cannot imply a gap', () => {
  const initial = recommendFromHistory([], catalog)[0];
  assert.equal(initial.kind, 'starting-check');
  const diagnostic = recommendFromHistory([record('diagnostic-a', true, 1)], catalog)[0];
  assert.equal(diagnostic.kind, 'explore');
  assert.notEqual(diagnostic.activityId, 'diagnostic-b');
  assert.match(diagnostic.reason, /sampled only a few decisions/);
  const unknown = recommendFromHistory([record('trace-a', false, 1, { activityHash: 'retired' }),
    record('test-a', false, 2, { activityId: 'removed' })], catalog)[0];
  assert.equal(unknown.kind, 'starting-check');
  assert.equal(unknown.evidence.distinctActivities, 0);
});

it('a recent success prevents two older failures from becoming a repeated-gap claim', () => {
  const result = recommendFromHistory([record('trace-a', false, 1), record('trace-b', false, 2),
    record('trace-repair', true, 3)], catalog)[0];
  assert.equal(result.kind, 'own-approach');
});

it('additive coaching improves a wrong-answer explanation without rebinding saved content', () => {
  const data = require('../src/shared/content/dsaThinkingActivities.json');
  const previous = data.coaching;
  const item = activity('overlay-test', 'T02');
  item.questions[0].feedback = { correct: 'Right.', incorrect: 'Original fallback.' };
  const hash = activityHash(item);
  data.coaching = { ...previous, 'overlay-test@1': { feedback: { q: { incorrect: 'Review the boundary.', byAnswer: { 0: 'Zero skips a required value.' } } } } };
  try {
    assert.equal(checkAnswers(item, { q: 0 }, true)[0].feedback, 'Zero skips a required value.');
    assert.equal(checkAnswers(item, { q: 2 }, true)[0].feedback, 'Review the boundary.');
    assert.equal(checkAnswers(item, { q: 1 }, true)[0].feedback, 'Right.');
    assert.equal(activityHash(item), hash);
  } finally { data.coaching = previous; }
});

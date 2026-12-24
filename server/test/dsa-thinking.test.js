const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { buildThinkingCatalog, TARGET } = require('../scripts/export-dsa-thinking');
const { resolveActivity } = require('../src/modules/learning/learningCatalog');
const plan = require('../src/modules/plan/planCatalog.json');

describe('Phase 4.1 thinking reference metadata', () => {
  it('keeps the client copy equal to the validated source and exposes no draft explanations', () => {
    const expected = buildThinkingCatalog();
    assert.deepEqual(JSON.parse(fs.readFileSync(TARGET, 'utf8')), expected);
    assert.equal(expected.patterns.length, 35);
    assert.equal(expected.sheets.flatMap((sheet) => sheet.topics).length, 87);
    for (const entry of expected.patterns) {
      assert.equal(entry.when, undefined);
      assert.equal(entry.why, undefined);
      assert.equal(resolveActivity({ kind: 'dsa-guide', id: entry.guide }), null);
    }
  });

  it('keeps all prerequisite and practice destinations tied to existing identities', async () => {
    const catalog = buildThinkingCatalog();
    assert.deepEqual(catalog.patterns.map((entry) => entry.phase), catalog.patterns.map((entry) => entry.phase).sort());
    for (const [index, pattern] of catalog.patterns.entries()) {
      for (const id of pattern.prerequisites) assert.ok(catalog.patterns.findIndex((entry) => entry.id === id) < index);
    }
    const fixture = path.resolve(__dirname, '../../client/src/pages/dsaThinking/content/developmentGuide.js');
    const { default: guide } = await import(pathToFileURL(fixture).href);
    for (const entry of guide.practice) {
      assert.ok(resolveActivity(entry.ref), entry.ref.id);
      assert.ok(plan.sheets[entry.sheet]?.[entry.topic], entry.topic);
    }
    assert.ok(plan.steps.indexOf('recursion-backtracking') < plan.steps.indexOf('trees-bst'));
  });
});

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { buildThinkingCatalog, TARGET } = require('../scripts/export-dsa-thinking');
const { resolveActivity } = require('../src/modules/learning/learningCatalog');
const plan = require('../src/modules/plan/planCatalog.json');
const { loadGuides } = require('../../docs/content/checks/dsa-linear-check.cjs');

const { loadGuides: loadAdvancedGuides } = require('../../docs/content/checks/dsa-advanced-check.cjs');

describe('Phase 4.1–4.2 thinking references and development content', () => {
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

  it('resolves every linear-guide practice reference without publishing a new activity or changing the plan catalog', async () => {
    const before = JSON.stringify(plan);
    const guides = [...await loadGuides(), ...await loadAdvancedGuides()];
    assert.equal(guides.length, 35);
    assert.equal(guides.flatMap((guide) => guide.subpatterns).length, 125);
    assert.equal(new Set(guides.flatMap((guide) => guide.tasks.map((task) => task.id))).size, 105);
    for (const guide of guides) {
      assert.equal(guide.status, 'development');
      assert.equal(resolveActivity({ kind: 'dsa-guide', id: guide.id }), null);
      for (const entry of guide.practice) {
        assert.ok(resolveActivity(entry.ref), `${guide.patternId}: ${entry.ref.id}`);
        assert.ok(plan.sheets[entry.sheet]?.[entry.topic], `${guide.patternId}: ${entry.sheet}/${entry.topic}`);
      }
    }
    assert.equal(JSON.stringify(plan), before);
  });

  it('rejects stale, incomplete or prematurely released linear-guide check records', () => {
    const { checkLinearBatch } = require('../../docs/content/checks/dsa-linear-governance.cjs');
    const batch = require('../../docs/content/CONTENT_REGISTER.json').dsaThinkingLinear;
    checkLinearBatch(batch);
    const mutations = [
      data => { data.sources.sha256 = '0'.repeat(64); },
      data => { data.guides[0].version = 'unexecuted'; },
      data => { data.guides[0].claims = []; },
      data => { data.guides[0].checks.release = 'released'; },
      data => { data.guides[0].checks.independentReview = 'passed'; },
      data => { data.guides[0].sources[0].url = 'javascript:alert(1)'; },
    ];
    for (const mutate of mutations) {
      const changed = structuredClone(batch);
      mutate(changed);
      assert.throws(() => checkLinearBatch(changed));
    }
  });
});

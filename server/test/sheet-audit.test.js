const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadSheets, auditSheets, auditMapping } = require('../scripts/sheet-audit');
const baseline = require('../../docs/content/checks/dsa-phase40-audit.json');
const mapping = require('../../docs/content/dsa/topic-pattern-map.json');
const plan = require('../src/modules/plan/planCatalog.json');
const { normalizedSolves, problemIdentity } = require('../src/modules/sheets/problemIdentity');

const sheets = loadSheets();
describe('Phase 4.0 sheet baseline and topic-to-pattern map', () => {
  it('preserves every seed field, original link, topic ID and order', () => {
    assert.deepEqual(auditSheets(sheets), baseline);
    assert.ok(baseline.sheets.every((sheet) => sheet.issues.length === 0));
  });

  it('maps every existing topic to shared guides and existing practice destinations', () => {
    const before = JSON.stringify({ mapping, sheets, plan });
    const { issues, inverse } = auditMapping(mapping, sheets, plan);
    assert.deepEqual(issues, []);
    for (const pattern of mapping.patterns) {
      for (const ref of inverse[pattern.id]) {
        assert.ok(mapping.sheets[ref.sheet][ref.topic].includes(pattern.id));
        assert.ok(sheets.find((sheet) => sheet.slug === ref.sheet).topics.find((topic) => topic.id === ref.topic).problems.length);
      }
    }
    assert.equal(JSON.stringify({ mapping, sheets, plan }), before, 'audit must be read-only');
    assert.equal(mapping.status, 'planning-only', 'drafts must not look like published activities');
    assert.ok(plan.steps.indexOf('recursion-backtracking') < plan.steps.indexOf('trees-bst'));
    assert.ok(mapping.patterns.find((pattern) => pattern.id === 'tree-dfs').prerequisites.includes('recursion'));
  });

  const mutations = {
    'missing topic': (m) => { delete m.sheets['blind-75']['arrays-hashing']; },
    'unknown topic': (m) => { m.sheets['blind-75'].invented = ['hashing']; },
    'unknown sheet': (m) => { m.sheets.invented = {}; },
    'unknown pattern': (m) => { m.sheets['blind-75']['arrays-hashing'].push('invented'); },
    'duplicate association': (m) => { m.sheets['blind-75']['arrays-hashing'].push('hashing'); },
    'duplicate pattern': (m) => { m.patterns.push(structuredClone(m.patterns[0])); },
    'duplicate guide': (m) => { m.patterns[1].guide = m.patterns[0].guide; },
    'missing reasoning': (m) => { m.patterns[1].fails = ''; },
    'unknown phase': (m) => { m.patterns[1].phase = '4.9'; },
    'unknown prerequisite': (m) => { m.patterns[1].prerequisites.push('invented'); },
    'prerequisite cycle': (m) => { m.patterns[0].prerequisites.push('hashing'); },
  };
  for (const [name, mutate] of Object.entries(mutations)) {
    it(`rejects ${name}`, () => {
      const changed = structuredClone(mapping);
      mutate(changed);
      assert.ok(auditMapping(changed, sheets, plan).issues.length > 0);
    });
  }

  it('rejects an invalid URL, difficulty, resource, tags, duplicate ID and empty topic', () => {
    const changed = structuredClone(sheets);
    const problem = changed[0].topics[0].problems[0];
    Object.assign(problem, { title: '', link: 'javascript:alert(1)', difficulty: 'Expert', tags: [' '], article: '/relative' });
    changed[0].topics.push({ id: changed[0].topics[0].id, title: 'duplicate', problems: [] });
    assert.equal(auditSheets(changed).sheets[0].issues.length, 7);
  });

  it('keeps repeated occurrences and preserves the earliest solve and study day', () => {
    const report = baseline.sheets.find((sheet) => sheet.slug === 'love-babbar');
    assert.equal(report.repeatedProblems.length, 24);
    const link = report.repeatedProblems[0].identity;
    const original = [
      { link, solvedAt: '2026-12-20T01:00:00Z', studyDay: '2026-12-19' },
      { link, solvedAt: '2026-12-22T01:00:00Z', studyDay: '2026-12-21' },
    ];
    assert.deepEqual(normalizedSolves(original), [original[0]]);
    assert.equal(original.length, 2, 'reading a baseline must not remove occurrences');
    assert.deepEqual(normalizedSolves([{ link, solvedAt: null, studyDay: null }]), [{ link, solvedAt: null, studyDay: null }]);
  });

  it('normalizes known aliases but does not merge similar titles or different providers', () => {
    assert.equal(problemIdentity(' https://www.leetcode.com/problems/Two-Sum/description/?x=1 '), 'https://leetcode.com/problems/two-sum/');
    assert.notEqual(problemIdentity('https://takeuforward.org/plus/dsa/problems/two-sum'), problemIdentity('https://leetcode.com/problems/two-sum/'));
    const changed = structuredClone(sheets[0]);
    const problem = changed.topics[0].problems[0];
    changed.topics[0].problems.push({ ...problem, link: problem.link.replace(/\/$/, '') + '/?audit=1' });
    const report = auditSheets([changed]);
    assert.equal(report.sheets[0].uniqueProblems, baseline.sheets[0].uniqueProblems);
    assert.equal(report.sheets[0].entries, baseline.sheets[0].entries + 1);
  });
});

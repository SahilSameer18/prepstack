// Public reference metadata only. Draft explanations stay out of the generated index.
// Run from the root: node server/scripts/export-dsa-thinking.js
const fs = require('node:fs');
const path = require('node:path');
const mapping = require('../../docs/content/dsa/topic-pattern-map.json');
const plan = require('../src/modules/plan/planCatalog.json');
const { loadSheets, auditMapping } = require('./sheet-audit');

const TARGET = path.join(__dirname, '../../client/src/data/dsaThinkingCatalog.json');

function buildThinkingCatalog() {
  const sheets = loadSheets();
  const checked = auditMapping(mapping, sheets, plan);
  if (checked.issues.length) throw new Error(checked.issues.join('\n'));
  // A stable prerequisite-first view; never reorder the original sheet or roadmap.
  const ordered = [];
  const visited = new Set();
  function include(pattern) {
    if (visited.has(pattern.id)) return;
    for (const id of pattern.prerequisites) include(mapping.patterns.find((entry) => entry.id === id));
    visited.add(pattern.id);
    ordered.push(pattern);
  }
  [...mapping.patterns].sort((left, right) => left.phase.localeCompare(right.phase)).forEach(include);
  return {
    patterns: ordered.map(({ id, guide, title, phase, prerequisites }) => ({
      id, guide, title, phase, prerequisites,
    })),
    sheets: sheets.map((sheet) => ({
      slug: sheet.slug,
      title: sheet.name,
      topics: sheet.topics.map((topic) => ({
        id: topic.id,
        title: topic.title,
        step: plan.sheets[sheet.slug][topic.id].step,
        patterns: mapping.sheets[sheet.slug][topic.id],
      })),
    })),
  };
}

if (require.main === module) {
  fs.writeFileSync(TARGET, JSON.stringify(buildThinkingCatalog(), null, 2) + '\n');
  console.log('Wrote ' + path.relative(process.cwd(), TARGET));
}

module.exports = { buildThinkingCatalog, TARGET };

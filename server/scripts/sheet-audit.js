// Read-only sheet inventory. No seed function, database or network call is run.
// Run from the repository root: node server/scripts/sheet-audit.js [--json | --mapping]
const { createHash } = require('node:crypto');
const { problemIdentity } = require('../src/modules/sheets/problemIdentity');

const FILES = ['blind75', 'neetCodeSeed', 'striverSDESeed', 'striverA2ZSeed', 'loveBabbarSeed'];
const loadSheets = () => FILES.map((file) => require(`../src/modules/sheets/seeds/sheetSeeds/${file}`).data);
const hash = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const duplicates = (groups) => [...groups].filter(([, entries]) => entries.length > 1)
  .map(([identity, entries]) => ({ identity, entries }));
function group(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
}
function validLink(link) {
  try {
    return ['https:', 'http:'].includes(new URL(link).protocol);
  } catch {
    return false;
  }
}

function auditSheets(sheets) {
  const globalLinks = new Map();
  const reports = sheets.map((sheet) => {
    const links = new Map();
    const topicIds = new Set();
    const issues = [];
    const levels = {};
    const hosts = {};
    let entries = 0;
    let videos = 0;
    let articles = 0;
    for (const topic of sheet.topics) {
      if (!topic.id || topicIds.has(topic.id)) issues.push(`Missing or repeated topic ID: ${topic.id}`);
      topicIds.add(topic.id);
      if (!topic.problems.length) issues.push(`Empty topic: ${topic.id}`);
      topic.problems.forEach((problem, index) => {
        entries += 1;
        const location = `${sheet.slug}/${topic.id}/${index}`;
        if (!problem.title?.trim()) issues.push(`${location}: missing title`);
        if (!validLink(problem.link)) issues.push(`${location}: invalid problem URL`);
        if (!['Easy', 'Medium', 'Hard'].includes(problem.difficulty)) issues.push(`${location}: invalid difficulty`);
        const validTags = Array.isArray(problem.tags) && problem.tags.length > 0
          && problem.tags.every((tag) => typeof tag === 'string' && tag.trim());
        if (!validTags) issues.push(`${location}: invalid tags`);
        for (const field of ['video', 'article']) {
          if (problem[field] && !validLink(problem[field])) issues.push(`${location}: invalid ${field} URL`);
        }
        videos += Number(Boolean(problem.video));
        articles += Number(Boolean(problem.article));
        levels[problem.difficulty] = (levels[problem.difficulty] || 0) + 1;
        const host = validLink(problem.link) ? new URL(problem.link).hostname.replace(/^www\./, '') : 'INVALID';
        hosts[host] = (hosts[host] || 0) + 1;
        const identity = problemIdentity(problem.link);
        const entry = { topic: topic.id, index, title: problem.title, difficulty: problem.difficulty };
        group(links, identity, entry);
        group(globalLinks, identity, { sheet: sheet.slug, ...entry });
      });
    }
    return {
      slug: sheet.slug, entries, uniqueProblems: links.size, topics: [...topicIds],
      // Includes order, every original URL and all metadata. Any seed change needs review.
      dataHash: hash(sheet), levels, videos, articles, hosts,
      repeatedProblems: duplicates(links), issues,
    };
  });
  return {
    sheets: reports,
    entries: reports.reduce((total, sheet) => total + sheet.entries, 0),
    topics: reports.reduce((total, sheet) => total + sheet.topics.length, 0),
    uniqueProblems: globalLinks.size,
    // Differences are review items, not proof that either author's rating is wrong.
    difficultyDisagreements: duplicates(globalLinks).filter(({ entries }) => new Set(entries.map((entry) => entry.difficulty)).size > 1),
  };
}

function auditMapping(mapping, sheets, planCatalog) {
  const issues = [];
  const families = new Map(mapping.patterns.map((pattern) => [pattern.id, pattern]));
  const guides = new Set();
  const inverse = Object.fromEntries([...families.keys()].map((id) => [id, []]));
  if (families.size !== mapping.patterns.length) issues.push('Repeated pattern ID');
  for (const pattern of mapping.patterns) {
    if (!pattern.guide || guides.has(pattern.guide)) issues.push(`Missing or repeated guide: ${pattern.id}`);
    guides.add(pattern.guide);
    if (!['4.2', '4.3', '4.4'].includes(pattern.phase)) issues.push(`Unknown authoring phase: ${pattern.id}`);
    for (const field of ['title', 'when', 'think', 'why', 'fails']) {
      if (typeof pattern[field] !== 'string' || !pattern[field].trim()) issues.push(`Missing ${field}: ${pattern.id}`);
    }
    for (const id of pattern.prerequisites) {
      if (!families.has(id)) issues.push(`Unknown prerequisite: ${pattern.id}/${id}`);
    }
  }
  // Check prerequisite cycles without changing the source order or requiring all guides.
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) {
      issues.push(`Prerequisite cycle: ${id}`);
      return;
    }
    if (visited.has(id) || !families.has(id)) return;
    visiting.add(id);
    families.get(id).prerequisites.forEach(visit);
    visiting.delete(id);
    visited.add(id);
  }
  families.forEach((_, id) => visit(id));
  for (const sheet of sheets) {
    const topics = mapping.sheets[sheet.slug] || {};
    for (const topic of sheet.topics) {
      const ids = topics[topic.id];
      if (!Array.isArray(ids) || !ids.length) {
        issues.push(`Unmapped topic: ${sheet.slug}/${topic.id}`);
        continue;
      }
      if (new Set(ids).size !== ids.length) issues.push(`Repeated association: ${sheet.slug}/${topic.id}`);
      const step = planCatalog.sheets[sheet.slug]?.[topic.id]?.step;
      if (!planCatalog.steps.includes(step)) issues.push(`Unknown roadmap step: ${sheet.slug}/${topic.id}`);
      for (const id of ids) {
        if (!families.has(id)) issues.push(`Unknown pattern: ${sheet.slug}/${topic.id}/${id}`);
        else inverse[id].push({ sheet: sheet.slug, topic: topic.id, step });
      }
    }
    for (const id of Object.keys(topics)) {
      if (!sheet.topics.some((topic) => topic.id === id)) issues.push(`Unknown topic: ${sheet.slug}/${id}`);
    }
  }
  for (const slug of Object.keys(mapping.sheets)) {
    if (!sheets.some((sheet) => sheet.slug === slug)) issues.push(`Unknown sheet: ${slug}`);
  }
  for (const [id, destinations] of Object.entries(inverse)) {
    if (!destinations.length) issues.push(`No practice destination: ${id}`);
  }
  return { issues, inverse };
}

if (require.main === module) {
  const sheets = loadSheets();
  const report = auditSheets(sheets);
  if (process.argv.includes('--mapping')) {
    const mapping = require('../../docs/content/dsa/topic-pattern-map.json');
    const checked = auditMapping(mapping, sheets, require('../src/modules/plan/planCatalog.json'));
    console.log(JSON.stringify(checked, null, 2));
    if (checked.issues.length) process.exitCode = 1;
  } else if (process.argv.includes('--json')) console.log(JSON.stringify(report, null, 2));
  else {
    for (const sheet of report.sheets) {
      console.log(`${sheet.slug}: ${sheet.entries} entries; ${sheet.uniqueProblems} unique problems; ${sheet.topics.length} topics; ${sheet.repeatedProblems.length} repeated-link groups; ${sheet.issues.length} structural issues`);
    }
    console.log(`Total: ${report.entries} entries; ${report.topics} topics; ${report.uniqueProblems} provider-normalized problem URLs`);
    console.log('Local data only. Availability, paywalls and upstream completeness are not certified.');
  }
  if (report.sheets.some((sheet) => sheet.issues.length)) process.exitCode = 1;
}

module.exports = { loadSheets, auditSheets, auditMapping };

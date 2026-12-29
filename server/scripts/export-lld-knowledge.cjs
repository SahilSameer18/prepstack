// Public explanations only. No drafts, assignments, reference code, providers or ingestion.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '../..');
const teachingPath = path.join(root, 'server/src/shared/content/lldTeaching.json');
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// A field allowlist is intentional: new task/answer/source fields must never be
// exported just because an author adds them to a guide or worked case.
function buildLldTeaching({ guides = [], cases = [] } = {}) {
  const units = [];
  const add = (item, kind, suffix, title, paragraphs) => {
    const prose = paragraphs.filter((value) => typeof value === 'string' && value.trim());
    if (!prose.length) return;
    if (!/^lld-(guide|case)-[a-z0-9-]+$/.test(item.id) || !/^[a-z0-9-]+$/.test(item.slug)) {
      throw new Error('Invalid public LLD identity');
    }
    units.push({
      id: `${item.id}:${suffix}`,
      title: `${item.title} — ${title}`,
      url: `/lld/${kind}/${item.slug}${kind === 'cases' ? '?stage=understand' : ''}`,
      text: [`LLD: ${item.title} > ${title}`, ...prose].join('\n\n'),
    });
  };
  const sections = (item, kind, values = []) => {
    for (const section of values) {
      const identity = slugify(section.title);
      if (!identity) throw new Error('Public LLD section needs a stable title');
      add(item, kind, identity, section.title, section.paragraphs || []);
    }
  };
  for (const guide of guides) {
    add(guide, 'guides', 'overview', 'Overview', [guide.intro, guide.outcome]);
    sections(guide, 'guides', guide.sections);
  }
  for (const item of cases) {
    add(item, 'cases', 'overview', 'Overview', [item.intro]);
    sections(item, 'cases', item.stages?.understand?.sections);
  }
  if (new Set(units.map((unit) => unit.id)).size !== units.length) {
    throw new Error('Duplicate public LLD teaching identity');
  }
  return { schemaVersion: 1, units };
}

async function buildLldKnowledge() {
  const [{ guides }, { cases }] = await Promise.all([
    load('client/src/data/lld/guides.js'), load('client/src/data/lld/cases.js'),
  ]);
  return buildLldTeaching({ guides, cases });
}

if (require.main === module) {
  buildLldKnowledge().then((teaching) => {
    fs.writeFileSync(teachingPath, JSON.stringify(teaching, null, 2) + '\n');
    console.log(`Exported ${teaching.units.length} public LLD explanations. No ingestion or embeddings.`);
  }).catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { buildLldTeaching, buildLldKnowledge, teachingPath };

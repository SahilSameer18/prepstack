// Export only public explanation fields. No practice answers, predictions,
// diagrams, private drafts, source archives, reference code or ingestion.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const directory = path.join(root, 'client/src/data/backend/lessons');
const teachingPath = path.join(root, 'server/src/shared/content/backendTeaching.json');
const slugPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

function buildBackendTeaching(lessons = []) {
  const units = [];
  const seen = new Set();
  for (const lesson of lessons) {
    if (!slugPattern.test(lesson.slug) || !lesson.title?.trim()) throw new Error('Invalid Backend lesson identity');
    for (const section of lesson.sections || []) {
      if (!slugPattern.test(section.id) || !section.title?.trim()) throw new Error('Invalid Backend section identity');
      const id = `backend.${lesson.slug}:${section.id}`;
      if (id.length > 95 || seen.has(id)) throw new Error(`Invalid or duplicate Backend unit: ${id}`);
      seen.add(id);
      const prose = (section.paragraphs || []).filter(text => typeof text === 'string' && text.trim());
      if (!prose.length) throw new Error(`Empty Backend explanation: ${id}`);
      const text = [`Backend Engineering: ${lesson.title} > ${section.title}`, ...prose].join('\n\n');
      if (text.length > 7000) throw new Error(`Backend section needs a smaller teaching boundary: ${id}`);
      units.push({ id, title: `${lesson.title}: ${section.title}`, url: `/backend/lessons/${lesson.slug}#${section.id}`, text });
    }
  }
  return { schemaVersion: 1, units: units.sort((a, b) => a.id.localeCompare(b.id, 'en')) };
}

function buildBackendKnowledge() {
  const lessons = fs.readdirSync(directory).filter(file => file.endsWith('.json'))
    .map(file => JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8')));
  // An explicit, render-checked projection of the original bespoke reader.
  // It contains public lesson prose only, never its prediction/task answers.
  lessons.push(JSON.parse(fs.readFileSync(path.join(root, 'client/src/data/backend/idempotencyPublic.json'), 'utf8')));
  return buildBackendTeaching(lessons);
}

if (require.main === module) {
  const result = buildBackendKnowledge();
  fs.writeFileSync(teachingPath, JSON.stringify(result, null, 2) + '\n');
  console.log(`Exported ${result.units.length} public Backend explanations. No seed or embedding call.`);
}
module.exports = { buildBackendTeaching, buildBackendKnowledge, teachingPath };

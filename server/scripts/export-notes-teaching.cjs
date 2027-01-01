// Public causal explanations only. Prediction questions, choices and feedback
// are assessment material and must never enter Search / Ask exports.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const input = path.join(root, 'client/src/data/notesLessons.json');
const output = path.join(root, 'server/src/shared/content/notesTeaching.json');

function buildNotesTeaching(lessons) {
  const ids = new Set();
  return { units: lessons.map(lesson => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(lesson.id) || ids.has(lesson.id)) throw new Error('Invalid Notes lesson identity');
    ids.add(lesson.id);
    const subject = lesson.sectionId.split('-')[0];
    const trace = steps => steps.map((step, index) => `Step ${index}: ${step.cells.map((cell, i) => `${lesson.columns[i]}: ${cell}`).join('; ')}. ${step.explanation}`).join('\n');
    return {
      id: lesson.id, subject, sectionId: lesson.sectionId, title: lesson.title,
      url: `/notes/${subject}/${lesson.sectionId}#lesson-${lesson.id}`,
      text: [lesson.title, lesson.intro, `Model assumptions: ${lesson.assumptions}`, trace(lesson.steps), lesson.alternative.title, trace(lesson.alternative.steps), lesson.alternative.explanation, ...lesson.sources.map(source => `${source.title}: ${source.url}`)].join('\n\n'),
    };
  }) };
}

if (require.main === module) {
  const teaching = buildNotesTeaching(JSON.parse(fs.readFileSync(input, 'utf8')));
  fs.writeFileSync(output, JSON.stringify(teaching, null, 2) + '\n');
  console.log(`Exported ${teaching.units.length} public Notes explanations; predictions excluded.`);
}
module.exports = { buildNotesTeaching };

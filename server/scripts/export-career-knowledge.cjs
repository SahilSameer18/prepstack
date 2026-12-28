// Deterministic public-content export. No .env, database, private drafts or providers.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '../..');
const questionPath = path.join(root, 'server/src/shared/content/behavioralQuestions.json');
const teachingPath = path.join(root, 'server/src/shared/content/careerTeaching.json');
const load = (file) => import(pathToFileURL(path.join(root, file)).href);

async function buildCareerKnowledge() {
  const [{ behavioralQuestions }, practice, defense] = await Promise.all([
    load('client/src/data/behavioralQuestions.js'),
    load('client/src/data/behavioralPractice.js'),
    load('client/src/data/projectDefense.js'),
  ]);
  const questions = behavioralQuestions.map((question) => {
    const framework = practice.frameworkFor(question);
    return {
      id: question.id, title: question.question,
      url: `/behavioral?view=questions&question=${question.id}`,
      text: [
        question.question, `Focus: ${question.checks}`,
        `Answer structure: ${framework.name}. ${framework.use}`,
        ...framework.steps.map(([label, hint]) => `${label}: ${hint}`),
        `Fictional student/project example. Do not copy as your own experience: ${question.exampleAnswer}`,
        `Fictional workplace example. Do not copy as your own experience: ${practice.workplaceExamples[question.id]}`,
        ...practice.followUps[question.id].map((prompt) => `Authored follow-up: ${prompt}`),
        ...question.mistakes.map((mistake) => `Avoid: ${mistake}`),
      ].join('\n\n'),
    };
  });
  const projects = defense.projectDefense.map((area) => ({
    id: `defense-${area.id}`, title: `Project defense: ${area.title}`,
    url: `/behavioral?view=projects&area=${area.id}`,
    text: [area.title, ...area.prompts, `Evidence: ${area.evidence}`,
      `Fictional small-project teaching example: ${area.example}`, `Avoid: ${area.avoid}`,
      'Describe only your actual work. No production experience or invented measurement is required.',
    ].join('\n\n'),
  }));
  const guide = {
    id: 'answer-guide', title: 'Behavioral answer structures and project-defense self-review',
    url: '/behavioral?view=guide',
    text: [
      'Use true experiences. Coursework, personal projects and work can all be relevant. Do not invent metrics or claim team work as your own.',
      ...Object.values(practice.frameworks).map((framework) => `${framework.name}: ${framework.use}\n${framework.steps.map(([label, hint]) => `${label}: ${hint}`).join('\n')}`),
      'Project-defense rubric: these weights suggest practice emphasis, not employer scoring or a hiring prediction.',
      ...defense.projectDefenseRubric.map((criterion) => `${criterion.title}, ${criterion.weight}% practice emphasis: ${criterion.check}`),
    ].join('\n\n'),
  };
  return {
    bank: behavioralQuestions.map(({ id, question }) => ({ id, question })),
    teaching: { schemaVersion: 1, questions, supplements: [...projects, guide] },
  };
}

if (require.main === module) {
  buildCareerKnowledge().then(({ bank, teaching }) => {
    fs.writeFileSync(questionPath, JSON.stringify(bank, null, 2) + '\n');
    fs.writeFileSync(teachingPath, JSON.stringify(teaching, null, 2) + '\n');
    console.log(`Exported ${bank.length} shared questions and ${teaching.supplements.length} public Career supplements. No ingestion or embeddings.`);
  }).catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { buildCareerKnowledge, questionPath, teachingPath };

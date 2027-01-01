const { contentVersion } = require('../learning/learningCatalog');
const AppError = require('../../shared/http/AppError');

const COMPETENCIES = {
  T01: ['contract', 'Understand the problem contract'],
  T02: ['trace', 'Represent and trace state'],
  T03: ['decompose', 'Break a problem into smaller decisions'],
  T04: ['baseline', 'Build a correct first approach'],
  T05: ['properties', 'Identify useful input properties'],
  T06: ['selection', 'Compare valid approaches'],
  T07: ['optimization', 'Avoid repeated work safely'],
  T08: ['correctness', 'Explain why an update is safe'],
  T09: ['complexity', 'Reason about work and storage'],
  T10: ['translation', 'Translate reasoning into code decisions'],
  T11: ['testing', 'Choose tests and counterexamples'],
  T12: ['transfer', 'Adapt to a changed requirement'],
  T13: ['explanation', 'Explain a design decision'],
};

const skillId = token => COMPETENCIES[token] ? `dsa.thinking.${COMPETENCIES[token][0]}` : null;

function activities() {
  return require('../../shared/content/dsaThinkingActivities.json').activities;
}

// Coaching and pathways are additive presentation/routing overlays. They must
// not change the hash of an already published activity or its saved history.
function pathwayFor(activity) {
  return require('../../shared/content/dsaThinkingActivities.json').pathways?.[`${activity.id}@${activity.version}`] || {};
}

function coachingFor(activity) {
  return require('../../shared/content/dsaThinkingActivities.json').coaching?.[`${activity.id}@${activity.version}`] || {};
}

function activityById(id, version) {
  const activity = activities().find(item => item.id === id);
  if (!activity) throw new AppError(404, 'This reasoning activity was not found.');
  if (version !== undefined && activity.version !== version) throw new AppError(409, 'This activity changed. Start its current version instead.');
  return activity;
}

function checkAnswers(activity, answers, requireComplete = false) {
  const known = new Set(activity.questions.map(question => question.id));
  if (Object.keys(answers).some(id => !known.has(id))) throw new AppError(422, 'An answer refers to an unknown question.');
  const checks = [];
  for (const question of activity.questions) {
    const answer = answers[question.id];
    if (answer === undefined) {
      if (requireComplete) throw new AppError(422, 'Answer each question before checking this attempt.');
      continue;
    }
    const options = new Set((question.options || []).map(option => option.id));
    let correct;
    if (question.kind === 'number') {
      if (typeof answer !== 'number' || !Number.isFinite(answer)) throw new AppError(422, 'Use a finite number for this question.');
      correct = answer === question.expected;
    } else if (question.kind === 'select') {
      if (typeof answer !== 'string' || !options.has(answer)) throw new AppError(422, 'Choose one of the available answers.');
      correct = answer === question.expected;
    } else if (question.kind === 'multi' || question.kind === 'order') {
      if (!Array.isArray(answer) || new Set(answer).size !== answer.length || answer.some(value => !options.has(value))) throw new AppError(422, 'Choose valid, distinct answer options.');
      if (question.kind === 'order' && answer.length !== options.size) throw new AppError(422, 'Place each available step in the order.');
      correct = question.kind === 'order'
        ? JSON.stringify(answer) === JSON.stringify(question.expected)
        : JSON.stringify([...answer].sort()) === JSON.stringify([...question.expected].sort());
    } else throw new AppError(422, 'This question does not have a supported checker.');
    const coaching = coachingFor(activity).feedback?.[question.id];
    const incorrect = coaching?.byAnswer?.[String(answer)] || coaching?.incorrect || question.feedback.incorrect;
    checks.push({ questionId: question.id, correct, feedback: correct ? question.feedback.correct : incorrect });
  }
  return checks;
}

module.exports = { activities, activityById, checkAnswers, skillId, COMPETENCIES, pathwayFor, coachingFor, activityHash: contentVersion };

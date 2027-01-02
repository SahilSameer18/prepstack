import { activityById } from './activities';

const dimensions = [
  ['T01', 'Understand the question'], ['T02', 'Trace the steps'],
  ['T05', 'Recognize useful clues'], ['T06', 'Compare approaches'],
  ['T08', 'Check why an update is safe'], ['T11', 'Choose tests and counterexamples'],
];

export function attemptLabel(attempt) {
  if (attempt.status !== 'completed') return 'Attempted';
  if (attempt.result?.assistance === 'independent') return 'Checked independently';
  if (['hinted', 'solution-seen'].includes(attempt.result?.assistance)) return 'Checked with help';
  return 'Checked; help status unavailable';
}

// Only version-matched question checks support a dimension. An activity's broad
// skill list or a correct overall total cannot stand in for question evidence.
export function learningEvidence(attempts) {
  const ordered = [...attempts].sort((a,b) => (Date.parse(b.completedAt || b.updatedAt || b.createdAt) || 0) - (Date.parse(a.completedAt || a.updatedAt || a.createdAt) || 0));
  return dimensions.map(([skill, title]) => {
    for (const attempt of ordered) {
      const activity = activityById(attempt.activityId);
      if (!activity || activity.version !== attempt.contentVersion) continue;
      const questions = activity.questions.filter(question => (question.skills || activity.skills.slice(0,1)).includes(skill));
      const checks = questions.map(question => attempt.result?.checks?.find(check => check.questionId === question.id));
      if (!checks.some(Boolean)) continue;
      const correct = checks.every(check => check?.correct === true);
      return { skill, title, attempt, correct, label: correct ? attemptLabel(attempt) : 'Attempted; revisit this step' };
    }
    return { skill, title, label: 'Not assessed yet' };
  });
}

import data from '../../data/dsaThinkingActivities.json' with { type: 'json' };

export const reasoningActivities = data.activities;
export const activityById = id => reasoningActivities.find(activity => activity.id === id);
export const activitiesForGuide = guideId => reasoningActivities.filter(activity => activity.guideId === guideId);
export const activityHints = activity => data.coaching?.[`${activity.id}@${activity.version}`]?.hints || activity.hints;
export const activityFamily = activity => data.pathways?.[`${activity.id}@${activity.version}`]?.family || activity.guideId;

// Local feedback checks only the authored structured answer. It is not verified
// code, server evidence or proof that somebody used no outside help.
export function checkLocalAnswers(activity, answers) {
  const checks = activity.questions.map(question => {
    const value = answers[question.id];
    const correct = question.kind === 'multi'
      ? Array.isArray(value) && JSON.stringify([...value].sort()) === JSON.stringify([...question.expected].sort())
      : question.kind === 'order' ? JSON.stringify(value) === JSON.stringify(question.expected)
        : value === question.expected;
    const coaching = data.coaching?.[`${activity.id}@${activity.version}`]?.feedback?.[question.id];
    return { questionId: question.id, correct, feedback: correct ? question.feedback.correct
      : coaching?.byAnswer?.[String(value)] || coaching?.incorrect || question.feedback.incorrect };
  });
  return { correct: checks.filter(check => check.correct).length, total: checks.length, checks,
    note: 'Checked in this browser. This checks these answers, not your code or interview readiness.' };
}

export function answersComplete(activity, answers) {
  return activity.questions.every(question => {
    const value = answers[question.id];
    if (question.kind === 'number') return typeof value === 'number' && Number.isFinite(value);
    if (question.kind === 'select') return question.options.some(option => option.id === value);
    if (question.kind === 'multi' || question.kind === 'order') {
      return Array.isArray(value) && new Set(value).size === value.length
        && value.every(id => question.options.some(option => option.id === id))
        && (question.kind === 'multi' || value.length === question.options.length);
    }
    return false;
  });
}

const PREFIX = 'prepstack-thinking-draft:';
export function readDraft(activity) {
  try {
    const draft = JSON.parse(sessionStorage.getItem(PREFIX + activity.id) || 'null');
    if (draft?.version !== activity.version || !draft.answers || typeof draft.answers !== 'object' || Array.isArray(draft.answers)) return null;
    const answers = {};
    for (const question of activity.questions) {
      const value = draft.answers[question.id];
      const ids = new Set((question.options || []).map(option => option.id));
      if (question.kind === 'number' && typeof value === 'number' && Number.isFinite(value)
        || question.kind === 'select' && ids.has(value)
        || ['multi', 'order'].includes(question.kind) && Array.isArray(value) && value.length <= ids.size && new Set(value).size === value.length && value.every(id => ids.has(id))) answers[question.id] = value;
    }
    return { answers, help: ['none', 'hinted', 'solution-seen'].includes(draft.help) ? draft.help : 'none', hintCount: Number.isInteger(draft.hintCount) ? Math.max(0, Math.min(draft.hintCount, activityHints(activity).length)) : 0 };
  } catch { return null; }
}
export function saveDraft(activity, draft) {
  try {
    const keys = Object.keys(sessionStorage).filter(key => key.startsWith(PREFIX));
    if (keys.length >= 20 && !keys.includes(PREFIX + activity.id)) sessionStorage.removeItem(keys[0]);
    sessionStorage.setItem(PREFIX + activity.id, JSON.stringify({ ...draft, version: activity.version }));
    return true;
  } catch { return false; }
}

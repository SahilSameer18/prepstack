const HELP_ORDER = ['none', 'hinted', 'solution-seen'];

export function strongerHelp(previous = 'none', next = 'none') {
  return HELP_ORDER[Math.max(HELP_ORDER.indexOf(previous), HELP_ORDER.indexOf(next), 0)];
}

export function newAttempt(task, priorHelp = 'none') {
  return {
    taskId: task.id, taskVersion: task.version, method: 'self-reported',
    priorExposure: 'unknown', help: priorHelp, hintCount: 0,
    reviewed: false, assistanceAtComparison: null,
  };
}

export function assistanceFor(attempt) {
  if (attempt.help !== 'none') return attempt.help;
  return attempt.priorExposure === 'first-time' ? 'independent' : 'unknown';
}

export function nextHint(attempt, totalHints) {
  if (attempt.reviewed || attempt.hintCount >= totalHints) return attempt;
  return { ...attempt, hintCount: attempt.hintCount + 1, help: strongerHelp(attempt.help, 'hinted') };
}

export function compareAttempt(attempt) {
  if (attempt.reviewed) return attempt;
  return {
    ...attempt, reviewed: true,
    assistanceAtComparison: assistanceFor(attempt),
    help: 'solution-seen',
  };
}

// Retrying is useful practice, but cannot erase help already seen for this task.
export function retryAttempt(task, attempt) {
  return newAttempt(task, attempt.help);
}

export const obstacleHelp = {
  understanding: 'Restate the required output. Work through one small input by hand before choosing an approach.',
  approach: 'Start with a direct method you can explain. Then ask which repeated work the constraints allow you to avoid.',
  improvement: 'Name the work you repeat. Compare time and space costs before replacing the simpler method.',
  reasoning: 'State what your variables mean. For each update, explain why it cannot remove a needed answer.',
  implementation: 'Trace your variable updates on paper. Check when a value is read and when it changes.',
  testing: 'Try a smallest input, repeated values, a missing answer and a boundary value. Predict the result before running code.',
  explanation: 'Explain the assumptions, the state you keep, why updates are safe and the costs. Use your own words.',
};

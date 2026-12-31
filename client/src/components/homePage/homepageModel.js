import homeFacts from '../../data/homeFacts.json' with { type: 'json' };

export const WEEK_CHOICES = [4, 8, 12];

// Illustration only: one hour/day, five days/week, 40 minutes/problem.
export function preparationEstimate(weeks) {
  const studyDays = weeks * 5;
  const total = homeFacts.perSheet['blind-75'];
  return { studyDays, problems: Math.min(total, Math.floor(studyDays * 60 / 40)), total };
}

// Same input as the existing fixed-window guide; no lesson/answer bundle on the homepage.
export const WINDOW_VALUES = [-4, 2, -1, 3];
export function windowPreview(start) {
  const sum = WINDOW_VALUES[start] + WINDOW_VALUES[start + 1];
  const best = Math.max(...WINDOW_VALUES.slice(0, start + 1).map((value, i) => value + WINDOW_VALUES[i + 1]));
  return { sum, best };
}

// Reproduce the homepage's illustrative figures without a database or provider.
import { preparationEstimate, WEEK_CHOICES, WINDOW_VALUES, windowPreview } from '../../../client/src/components/homePage/homepageModel.js';
import { writeFileSync } from 'node:fs';

const result = {
  purpose: 'Illustrations only; not a generated plan or learner result',
  assumptions: { hoursPerDay: 1, studyDaysPerWeek: 5, minutesPerProblem: 40 },
  preparation: WEEK_CHOICES.map(weeks => ({ weeks, ...preparationEstimate(weeks) })),
  fixedWindow: {
    input: WINDOW_VALUES,
    windowSize: 2,
    steps: Array.from({ length: WINDOW_VALUES.length - 1 }, (_, start) => ({
      positions: [start, start + 1], ...windowPreview(start),
    })),
  },
};
writeFileSync(new URL('./phase91-homepage-figures.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log('Homepage figures refreshed: three preparation choices and three fixed-window states.');

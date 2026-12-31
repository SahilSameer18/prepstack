import { describe, expect, it } from 'vitest';
import { preparationEstimate, windowPreview } from './homepageModel';

describe('homepage illustrations', () => {
  it.each([
    [4, { studyDays: 20, problems: 30, total: 75 }],
    [8, { studyDays: 40, problems: 60, total: 75 }],
    [12, { studyDays: 60, problems: 75, total: 75 }],
  ])('keeps the %i-week estimate within the real sheet size', (weeks, expected) => {
    expect(preparationEstimate(weeks)).toEqual(expected);
  });

  it('keeps a negative first sum rather than inventing an empty zero-sum window', () => {
    expect(windowPreview(0)).toEqual({ sum: -2, best: -2 });
    expect(windowPreview(1)).toEqual({ sum: 1, best: 1 });
    expect(windowPreview(2)).toEqual({ sum: 2, best: 2 });
  });
});

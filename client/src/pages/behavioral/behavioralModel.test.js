import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { behavioralQuestions } from '../../data/behavioralQuestions';
import { followUps, frameworkFor, workplaceExamples } from '../../data/behavioralPractice';
import { projectDefense, projectDefenseRubric } from '../../data/projectDefense';
import { findQuestions, newStory, readView, storyText } from './behavioralModel';

describe('Behavioral practice contracts', () => {
  it('preserves the shared question IDs, text and order used by Analyzer and My Plan', () => {
    const serverBank = JSON.parse(readFileSync(new URL('../../../../server/src/shared/content/behavioralQuestions.json', import.meta.url), 'utf8'));
    expect(behavioralQuestions.map(({ id, question }) => ({ id, question }))).toEqual(serverBank);
  });

  it('has distinct authored follow-ups and a workplace example for each existing question', () => {
    expect(Object.keys(followUps)).toHaveLength(65);
    expect(Object.keys(workplaceExamples)).toHaveLength(65);
    for (const question of behavioralQuestions) {
      expect(followUps[question.id]).toHaveLength(2);
      expect(new Set(followUps[question.id]).size).toBe(2);
      expect(workplaceExamples[question.id].length).toBeGreaterThan(140);
    }
    expect(new Set(Object.values(followUps).flat()).size).toBe(130);
  });

  it('uses appropriate non-story frameworks and retains the original past-event outlines', () => {
    const get = (id) => frameworkFor(behavioralQuestions.find((question) => question.id === id));
    expect(get(1).name).toBe('Present → past → next');
    expect(get(3).name).toBe('Gap → action → progress');
    expect(get(14).name).toBe('Clarify → options → action → check');
    expect(get(49).name).toBe('Interest → evidence → fit');
    expect(get(4).steps.map(([, hint]) => hint)).toEqual(behavioralQuestions.find((question) => question.id === 4).star);
  });

  it('finds both complete additional questions and relevant older follow-ups', () => {
    expect(findQuestions('technical debt', 'All').map((question) => question.id)).toEqual([41, 56]);
    expect(findQuestions('leaving a role', 'Motivation').map((question) => question.id)).toEqual([49]);
    expect(findQuestions('technical debt', 'Personal')).toEqual([]);
    expect(findQuestions('    ', 'All')).toHaveLength(65);
    expect(findQuestions('no-such-question', 'All')).toEqual([]);
  });

  it('provides all fifteen project areas with concrete prompts, evidence, examples and limits', () => {
    expect(projectDefense).toHaveLength(15);
    expect(new Set(projectDefense.map((area) => area.id)).size).toBe(15);
    for (const area of projectDefense) {
      expect(area.prompts).toHaveLength(3);
      for (const field of ['title', 'evidence', 'example', 'avoid']) expect(area[field].length).toBeGreaterThan(10);
    }
  });

  it('starts separate empty stories and exports only the selected draft', () => {
    const first = newStory(1);
    const second = newStory(2);
    first.title = 'Setup fix';
    first.competencies.push('Teamwork');
    expect(second.title).toBe('');
    expect(second.competencies).toEqual([]);
    expect(storyText(first)).toContain('Setup fix');
    expect(storyText(first)).toContain('Skills shown: Teamwork');
    expect(storyText(second)).not.toContain('Setup fix');
    expect(readView('unknown')).toBe('questions');
    expect(readView('stories')).toBe('stories');
  });

  it('uses the dedicated technical project rubric with the agreed practice weighting', () => {
    expect(projectDefenseRubric.map((criterion) => criterion.id)).toEqual([
      'architecture', 'implementation', 'contribution', 'decisions', 'testing', 'evidence', 'communication',
    ]);
    expect(projectDefenseRubric.reduce((sum, criterion) => sum + criterion.weight, 0)).toBe(100);
    expect(projectDefenseRubric.every((criterion) => criterion.check.length > 40)).toBe(true);
  });
});

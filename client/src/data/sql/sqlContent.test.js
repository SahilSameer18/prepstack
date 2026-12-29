import { describe, expect, it } from 'vitest';
import { modules, moduleBySlug } from './modules.js';
import { examplesById, sharedNotesById } from './content.js';
import { sqlPages } from '../../seo/sqlPages.js';
import { publicSqlContent } from '../../../scripts/sql-prerender.mjs';

describe('public SQL learning content', () => {
  it('keeps the fourteen lessons reachable in prerequisite order', () => {
    expect(modules).toHaveLength(14);
    expect(new Set(modules.map((item) => item.slug)).size).toBe(14);
    for (const [index, item] of modules.entries()) {
      expect(item.order).toBe(index + 1);
      for (const slug of item.prerequisites) {
        expect(moduleBySlug[slug].order).toBeLessThan(item.order);
      }
      for (const section of item.sections) {
        if (section.caseId) expect(Object.hasOwn(examplesById, section.caseId)).toBe(true);
      }
      for (const id of item.coreRefs) {
        expect(Object.hasOwn(sharedNotesById, id)).toBe(true);
      }
      expect(sqlPages.some((page) => page.path === `/sql/learn/${item.slug}`)).toBe(true);
    }
  });

  it('prerenders public prose without adding hidden self-check answers', () => {
    const publicLesson = {
      slug: 'sentinel', goal: 'A public goal.',
      sections: [{ title: 'Public heading', paragraphs: ['Public explanation.'] }],
      checkpoint: { answer: 'HIDDEN_CHECK_ANSWER' },
      followups: [{ answer: 'HIDDEN_FOLLOWUP_ANSWER' }],
    };
    const result = publicSqlContent('/sql/learn/sentinel', [publicLesson]);
    expect(result.items).toEqual(['Public heading']);
    expect(JSON.stringify(result)).not.toContain('HIDDEN_');
    expect(publicSqlContent('/sql/learn/__proto__', [publicLesson])).toBeNull();
    expect(sqlPages.find((page) => page.path === '/sql/practice').noindex).not.toBe(true);
  });

  it('prerenders only public exercise requirements and preserves question routes', () => {
    const exercise = {
      slug: 'fixture', task: 'Find customers with no orders.',
      assumptions: ['An order has one customer.'], requirements: ['Return each customer once.'],
      hints: [{ body: 'HIDDEN_HINT' }], solution: { reasoning: ['HIDDEN_ANSWER'] },
    };
    const result = publicSqlContent('/sql/practice/fixture', [], [exercise]);
    expect(result.items).toEqual(exercise.requirements);
    expect(JSON.stringify(result)).not.toContain('HIDDEN_');
    expect(sqlPages.filter((page) => /^\/sql\/practice\/[^/]+$/.test(page.path))).toHaveLength(25);
    expect(publicSqlContent('/sql/practice/__proto__', [], [exercise])).toBeNull();
  });
});

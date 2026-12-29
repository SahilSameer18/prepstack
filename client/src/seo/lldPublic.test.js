import { describe, expect, it } from 'vitest';
import { publicLldContent } from '../../scripts/lld-prerender.mjs';
import { lldPages } from './lldPages';

describe('LLD public search pages', () => {
  it('has unique, bounded metadata for every published LLD destination', () => {
    const pages = lldPages.filter((page) => !page.noindex);
    expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
    expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
    expect(new Set(pages.map((page) => page.description)).size).toBe(pages.length);
    for (const page of pages) {
      expect(page.title.length, page.path).toBeLessThanOrEqual(60);
      expect(page.description.length, page.path).toBeGreaterThanOrEqual(110);
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
      expect(page.intro.every((text) => typeof text === 'string' && text.length), page.path).toBe(true);
      for (const link of page.links) expect(lldPages.some((target) => target.path === link.path) || link.path === '/', link.path).toBe(true);
    }
  });

  it('prerenders public explanations and contracts without task spoilers or source code', () => {
    const secret = 'MUST_NOT_APPEAR_IN_PRERENDER';
    const sections = [{ title: 'Public scope', paragraphs: ['A public contract.'], code: secret, codeId: secret, excerpt: secret, answer: secret }, { title: secret, paragraphs: [secret], reference: true }];
    const extra = { hints: [secret], checkpoint: { answer: secret }, exercise: { prompt: secret, answer: secret }, drafts: secret, source: secret, reference: secret };
    const fixtures = {
      guides: { fixture: { intro: 'Public introduction.', outcome: 'Public goal.', sections, ...extra } },
      cases: { fixture: { intro: 'Public case.', stages: { understand: { sections, task: { answer: secret, hint: secret } }, model: { sections: [{ title: secret, paragraphs: [secret] }] }, implement: { source: secret }, defend: { answer: secret } }, ...extra } },
      assignments: { fixture: { intro: 'Public assignment.', requirements: ['Reject an invalid request.'], invariants: ['Keep stock nonnegative.'], forms: { independent: { change: secret, requirements: [secret], hints: [secret], defense: [secret] } }, tests: [{ label: secret }], ...extra } },
    };
    const guide = publicLldContent('/lld/guides/fixture', fixtures);
    const worked = publicLldContent('/lld/cases/fixture', fixtures);
    const assignment = publicLldContent('/lld/practice/fixture', fixtures);
    expect(guide.intro).toContain('Public goal.');
    expect(worked.items).toEqual(['Public scope']);
    expect(assignment.items).toEqual(['Reject an invalid request.', 'Keep stock nonnegative.']);
    expect(JSON.stringify([guide, worked, assignment])).not.toContain(secret);
    expect(publicLldContent('/lld/practice', fixtures)).toBeNull();
    expect(publicLldContent('/lld/practice/missing', fixtures)).toBeNull();
    expect(publicLldContent('/other/practice/fixture', fixtures)).toBeNull();
  });
});

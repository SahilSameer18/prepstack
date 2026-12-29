import { describe, expect, it } from 'vitest';
import catalog from './catalog.json';
import { guides } from './guides';
import snippets from './snippets.json';
import designSnippets from './designSnippets.json';
import completionSnippets from './completionSnippets.json';
import { cases, CASE_STAGES } from './cases';
import { assignments } from './assignments';
import { matchDestinations, isDestinationActive } from '../destinations';
import { pageFor } from '../../seo/pages';

describe('LLD public content and navigation', () => {
  it('exposes all twelve guides, eight worked cases and ten coding assignments', () => {
    expect(catalog.guides).toHaveLength(12);
    expect(catalog.cases).toHaveLength(8);
    expect(catalog.assignments).toHaveLength(10);
    expect(catalog.assignments.every(item => item.status === 'available')).toBe(true);
    expect(guides).toHaveLength(12);
    expect(cases).toHaveLength(8);
    expect(cases.map(item => item.slug)).toEqual(['tic-tac-toe', 'parking-lot', 'splitwise', 'lru-cache', 'logging', 'elevator', 'rate-limiter', 'bookmyshow']);
    expect(catalog.cases.filter(item => item.status === 'available').map(item => item.slug)).toEqual(cases.map(item => item.slug));
    expect(assignments).toHaveLength(10);
    expect(catalog.assignments.map(item => item.slug)).toEqual(assignments.map(item => item.slug));
    expect(matchDestinations('LLD')[0].to).toBe('/lld');
    expect(isDestinationActive('/lld/guides/contracts', '/lld')).toBe(true);
    expect(isDestinationActive('/lld-other', '/lld')).toBe(false);
  });

  it('gives built lessons real metadata and source-bound examples', () => {
    for (const guide of guides) {
      const page = pageFor(`/lld/guides/${guide.slug}`);
      expect(page.noindex).not.toBe(true);
      expect(page.description.length).toBeGreaterThanOrEqual(110);
      expect(page.description.length).toBeLessThanOrEqual(160);
      for (const section of guide.sections.filter(section => section.codeId)) {
        const snippet = { ...snippets, ...designSnippets, ...completionSnippets }[section.codeId];
        expect(snippet.file).toMatch(/\.java$/);
        expect(snippet.code).not.toContain('teaching:');
      }
    }
    expect(pageFor('/lld/guides/concurrency').noindex).not.toBe(true);
    expect(pageFor('/lld/practice/inventory-reservation').noindex).not.toBe(true);
    expect(pageFor('/lld/practice').noindex).not.toBe(true);
    expect(pageFor('/lld/cases').noindex).not.toBe(true);
    expect(pageFor('/lld/cases/parking-lot').noindex).not.toBe(true);
  });

  it('keeps every case contract, reference and stage-specific draft identity distinct', () => {
    const keys = new Set();
    for (const item of cases) {
      expect(item.id).toBe(`lld-case-${item.slug}`);
      expect(item.download).toBe(cases.indexOf(item) < 4 ? '/lld/downloads/prepstack-lld-design-v1.zip' : '/lld/downloads/prepstack-lld-cases-v2.zip');
      expect(Object.keys(item.stages)).toEqual(CASE_STAGES.map(([id]) => id));
      expect(item.review).toHaveLength(7);
      expect(pageFor(`/lld/cases/${item.slug}`).noindex).not.toBe(true);
      for (const [id, stage] of Object.entries(item.stages)) {
        for (const section of stage.sections) expect(Array.isArray(section.paragraphs)).toBe(true);
        const draft = `${item.id}-${id}:v${item.version}`;
        expect(keys.has(draft)).toBe(false);
        keys.add(draft);
        expect(stage.task.prompt).toBeTruthy();
        expect(stage.task.answer).toBeTruthy();
        for (const section of stage.sections.filter(section => section.codeId)) {
          expect({ ...designSnippets, ...completionSnippets }[section.codeId].code.length).toBeGreaterThan(50);
          expect(section.reference).toBe(true);
        }
      }
    }
    expect(keys.has('lld-case-parking-lot-sample:v1')).toBe(false);
    expect(Object.keys(snippets).some(key => key in designSnippets)).toBe(false);
    expect(Object.keys(completionSnippets).some(key => key in snippets || key in designSnippets)).toBe(false);
    expect(guides.find(guide => guide.slug === 'patterns-tradeoffs').sections.filter(section => section.id)).toHaveLength(8);
  });

  it('indexes every assignment contract with its own versioned identity and public links', () => {
    const ids = new Set();
    for (const item of assignments) {
      expect(item.id).toBe(`lld-practice-${item.slug}`);
      expect(Number.isInteger(item.version) && item.version > 0).toBe(true);
      const identity = `${item.id}:v${item.version}`;
      expect(ids.has(identity)).toBe(false);
      ids.add(identity);
      expect(item.requirements.length).toBeGreaterThan(0);
      expect(item.invariants.length).toBeGreaterThan(0);
      expect(item.forms.guided).toBeTruthy();
      expect(item.forms.independent).toBeTruthy();
      for (const form of ['guided', 'independent']) {
        expect(item.downloads[form].starter).toBe(`/lld/downloads/${item.slug}-${form}-starter-v1.zip`);
        expect(item.downloads[form].reference).toBe(`/lld/downloads/${item.slug}-${form}-reference-v1.zip`);
        for (const section of item.reference[form]) {
          expect(Array.isArray(section.paragraphs)).toBe(true);
          if (section.codeId) expect(completionSnippets[section.codeId]?.code).toBeTruthy();
        }
      }
      expect(item.forms.guided.change).not.toBe(item.forms.independent.change);
      expect(item.review.reduce((sum, row) => sum + row.weight, 0)).toBe(100);
      const route = `/lld/practice/${item.slug}`;
      const page = pageFor(route);
      expect(page.path).toBe(route);
      expect(page.noindex).not.toBe(true);
      expect(pageFor('/lld/practice').links.map((link) => link.path)).toContain(route);
    }
  });
});

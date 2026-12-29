import { describe, expect, it } from 'vitest';
import catalog from './catalog.json';
import { guides } from './guides';
import snippets from './snippets.json';
import designSnippets from './designSnippets.json';
import { cases, CASE_STAGES } from './cases';
import { matchDestinations, isDestinationActive } from '../destinations';
import { pageFor } from '../../seo/pages';

describe('LLD public content and navigation', () => {
  it('exposes twelve guides and four full cases while leaving later work unavailable', () => {
    expect(catalog.guides).toHaveLength(12);
    expect(catalog.cases).toHaveLength(8);
    expect(catalog.assignments).toHaveLength(10);
    expect(catalog.assignments.every(item => item.status === 'planned')).toBe(true);
    expect(guides).toHaveLength(12);
    expect(cases.map(item => item.slug)).toEqual(['tic-tac-toe', 'parking-lot', 'splitwise', 'lru-cache']);
    expect(catalog.cases.filter(item => item.status === 'available').map(item => item.slug)).toEqual(cases.map(item => item.slug));
    expect(matchDestinations('LLD')[0].to).toBe('/lld');
    expect(isDestinationActive('/lld/guides/contracts', '/lld')).toBe(true);
    expect(isDestinationActive('/lld-other', '/lld')).toBe(false);
  });

  it('gives available guides real metadata and source-bound examples without indexing future lessons', () => {
    for (const guide of guides) {
      const page = pageFor(`/lld/guides/${guide.slug}`);
      expect(page.noindex).not.toBe(true);
      expect(page.description.length).toBeGreaterThanOrEqual(110);
      expect(page.description.length).toBeLessThanOrEqual(160);
      for (const section of guide.sections.filter(section => section.codeId)) {
        const snippet = { ...snippets, ...designSnippets }[section.codeId];
        expect(snippet.file).toMatch(/\.java$/);
        expect(snippet.code).not.toContain('teaching:');
      }
    }
    expect(pageFor('/lld/guides/concurrency').noindex).not.toBe(true);
    expect(pageFor('/lld/practice/inventory-reservation').noindex).toBe(true);
    expect(pageFor('/lld/cases').noindex).not.toBe(true);
    expect(pageFor('/lld/cases/parking-lot').noindex).not.toBe(true);
  });

  it('keeps every case contract, reference and stage-specific draft identity distinct', () => {
    const keys = new Set();
    for (const item of cases) {
      expect(item.id).toBe(`lld-case-${item.slug}`);
      expect(item.download).toBe('/lld/downloads/prepstack-lld-design-v1.zip');
      expect(Object.keys(item.stages)).toEqual(CASE_STAGES.map(([id]) => id));
      expect(item.review).toHaveLength(7);
      expect(pageFor(`/lld/cases/${item.slug}`).noindex).not.toBe(true);
      for (const [id, stage] of Object.entries(item.stages)) {
        const draft = `${item.id}-${id}:v${item.version}`;
        expect(keys.has(draft)).toBe(false);
        keys.add(draft);
        expect(stage.task.prompt).toBeTruthy();
        expect(stage.task.answer).toBeTruthy();
        for (const section of stage.sections.filter(section => section.codeId)) {
          expect(designSnippets[section.codeId].code.length).toBeGreaterThan(50);
          expect(section.reference).toBe(true);
        }
      }
    }
    expect(keys.has('lld-case-parking-lot-sample:v1')).toBe(false);
    expect(Object.keys(snippets).some(key => key in designSnippets)).toBe(false);
    expect(guides.find(guide => guide.slug === 'patterns-tradeoffs').sections.filter(section => section.id)).toHaveLength(8);
  });
});

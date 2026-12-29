import { describe, expect, it } from 'vitest';
import catalog from './catalog.json';
import { guides } from './guides';
import snippets from './snippets.json';
import { matchDestinations, isDestinationActive } from '../destinations';
import { pageFor } from '../../seo/pages';

describe('LLD public content and navigation', () => {
  it('exposes only finished guides and the clearly labelled short sample', () => {
    expect(catalog.guides).toHaveLength(12);
    expect(catalog.cases).toHaveLength(8);
    expect(catalog.assignments).toHaveLength(10);
    expect(catalog.assignments.every(item => item.status === 'planned')).toBe(true);
    expect(guides).toHaveLength(6);
    expect(catalog.cases.filter(item => item.status === 'sample').map(item => item.slug)).toEqual(['parking-lot']);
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
        expect(snippets[section.codeId].file).toMatch(/\.java$/);
        expect(snippets[section.codeId].code).not.toContain('teaching:');
      }
    }
    expect(pageFor('/lld/guides/concurrency').noindex).toBe(true);
    expect(pageFor('/lld/practice/inventory-reservation').noindex).toBe(true);
    expect(pageFor('/lld/cases').noindex).toBe(true);
    expect(pageFor('/lld/cases/parking-lot').noindex).not.toBe(true);
  });
});

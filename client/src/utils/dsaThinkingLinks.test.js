import { describe, it, expect } from 'vitest';
import { thinkingLinks, thinkingContext } from './dsaThinkingLinks';
import catalog from '../data/dsaThinkingCatalog.json' with { type: 'json' };

describe('DSA integration references', () => {
  it('resolves all 87 topics and 13 DSA steps without changing metadata', () => {
    const before = JSON.stringify(catalog);
    const steps = new Set();
    for (const sheet of catalog.sheets) for (const topic of sheet.topics) {
      expect(thinkingLinks({ sheet: sheet.slug, topic: topic.id }).map(link => link.id).sort()).toEqual([...topic.patterns].sort());
      steps.add(topic.step);
    }
    for (const step of steps) expect(thinkingLinks({ step }).length).toBeGreaterThan(0);
    expect(steps.size).toBe(12);
    expect(thinkingLinks({ step: 'interview-practice' })[0].to).toBe('/dsa/practice');
    expect(JSON.stringify(catalog)).toBe(before);
  });
  it('uses saved typed refs and refuses guessed title/URL associations', () => {
    const item = { type: 'dsa', ref: 'dsa:blind-75:arrays-hashing', title: 'Anything' };
    expect(thinkingLinks(thinkingContext(item)).some(link => link.id === 'hashing')).toBe(true);
    expect(thinkingLinks(thinkingContext({ type: 'dsa', title: 'Two Sum', link: 'https://leetcode.com/problems/two-sum/' }))).toEqual([]);
    expect(thinkingLinks({ sheet: 'unknown', topic: 'arrays-hashing' })).toEqual([]);
    expect(thinkingContext({ type: 'roadmap', ref: 'roadmap:backend', stepId: 'arrays' })).toEqual({});
    expect(thinkingContext({ type: 'roadmap', ref: 'roadmap:dsa', stepId: 'arrays-hashing' })).toEqual({ step: 'arrays-hashing' });
  });
});

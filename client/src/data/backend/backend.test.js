import { describe, it, expect } from 'vitest';
import catalog from './catalog.json' with { type: 'json' };
import { requestEvent, IDEMPOTENCY_PATH, lessonSections, sources } from './lesson';
import { pageFor } from '../../seo/pages';

describe('Backend reading foundation', () => {
  it('keeps permanent topic identities separate from display positions and release status', () => {
    const topics = catalog.flatMap(group => group.topics);
    expect(catalog).toHaveLength(8);
    expect(topics).toHaveLength(34);
    expect(new Set(topics.map(topic => topic.id)).size).toBe(34);
    const available = topics.filter(topic => topic.status === 'available');
    expect(available).toHaveLength(34);
    expect(available.some(topic => topic.id === 'backend.idempotency')).toBe(true);
    expect(topics.filter(topic => topic.status === 'outline')).toHaveLength(0);
    expect(topics.find(topic => topic.id === 'backend.search').label).toBe('B33');
    expect(topics.find(topic => topic.id === 'backend.object-storage').label).toBe('B34');
  });
  it('a lost reply changes caller knowledge without undoing the committed order', () => {
    for (const protectedRetry of [true, false]) {
      expect(requestEvent(1, protectedRetry).count).toBe(1);
      expect(requestEvent(2, protectedRetry).client).toBe('Outcome unknown');
      expect(requestEvent(2, protectedRetry).count).toBe(1);
    }
  });
  it('compares duplicate safety only when the retry creates or replays an effect', () => {
    expect(requestEvent(3, false).count).toBe(1);
    expect(requestEvent(4, false).count).toBe(2);
    expect(requestEvent(4, true).count).toBe(1);
  });
  it('has unique deep-link sections and only attributed primary source URLs', () => {
    expect(new Set(lessonSections.map(([id]) => id)).size).toBe(lessonSections.length);
    expect(sources.map(source => new URL(source.url).hostname)).toEqual(['www.rfc-editor.org', 'aws.amazon.com', 'www.postgresql.org', 'docs.stripe.com']);
  });
  it('publishes owner-reviewed explanations and keeps auxiliary views out of indexing', () => {
    for (const path of ['/backend', '/backend/curriculum', IDEMPOTENCY_PATH, IDEMPOTENCY_PATH + '/practice', IDEMPOTENCY_PATH + '/sources']) {
      expect(pageFor(path).path).toBe(path);
      expect(pageFor(path).title).not.toContain('not found');
      expect(pageFor(path).noindex).toBe(/\/(practice|sources)$/.test(path));
      expect(pageFor(path).description.length).toBeLessThanOrEqual(160);
    }
  });
});

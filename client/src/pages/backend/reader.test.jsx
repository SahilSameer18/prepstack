import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import BackendReaderLayout from './BackendReaderLayout';
import BackendTopic from './BackendTopic';
import BackendPractice from './BackendPractice';
import BackendSources from './BackendSources';
import { backendLessons } from '../../data/backend/content';
import { availableBackendTopics } from '../../data/backend/catalog';
import publicIdempotency from '../../data/backend/idempotencyPublic.json';

function render(path) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[path]}><Routes><Route path="/backend/lessons/:slug" element={<BackendReaderLayout />}><Route index element={<BackendTopic />} /><Route path="practice" element={<BackendPractice />} /><Route path="sources" element={<BackendSources />} /></Route></Routes></MemoryRouter>);
}

describe('Backend topic-aware reader', () => {
  it('keeps the original idempotency Knowledge projection grounded in rendered public prose', () => {
    const text=render('/backend/lessons/idempotency').replace(/<[^>]*>/g,' ').replaceAll('&amp;','&').replace(/\s+/g,' ');
    for(const section of publicIdempotency.sections) for(const paragraph of section.paragraphs) expect(text).toContain(paragraph);
  });
  it('renders every authored record with its own article and section anchors', () => {
    expect(Object.keys(backendLessons)).toHaveLength(33);
    for (const lesson of Object.values(backendLessons)) {
      const html = render(`/backend/lessons/${lesson.slug}`);
      expect(html).toContain(lesson.sections[0].id);
      expect(html).toContain(`href="/backend/lessons/${lesson.slug}/practice"`);
      expect(html).not.toContain('This lesson isn’t available.');
    }
  });
  it('keeps practice and source destinations attached to the chosen topic', () => {
    for (const slug of ['serialization', 'transactions', 'object-storage', 'authorization', 'sessions-and-tokens', 'webhooks', 'connection-recovery', 'configuration', 'observability', 'safe-shipping']) {
      const practice = render(`/backend/lessons/${slug}/practice`);
      expect(practice).toContain('Nothing is saved or sent.');
      expect(practice).toContain(`href="/backend/lessons/${slug}"`);
      const sources = render(`/backend/lessons/${slug}/sources`);
      expect(sources).toContain(backendLessons[slug].sources[0].url.replaceAll('&', '&amp;'));
    }
  });
  it('rejects unknown slugs before reading missing data', () => {
    for (const slug of ['does-not-exist', 'not-a-lesson']) {
      const html = render(`/backend/lessons/${slug}`);
      expect(html).toContain('This lesson isn’t available.');
      expect(html).toContain('href="/backend/curriculum"');
      expect(html).not.toContain('backend-reasoning');
    }
  });
  it('every source reference resolves within its own lesson', () => {
    for (const lesson of Object.values(backendLessons)) {
      const ids = new Set(lesson.sources.map(source => source.id));
      for (const section of lesson.sections) for (const id of section.sourceIds) expect(ids.has(id)).toBe(true);
      expect(new Set(lesson.sections.map(section => section.id)).size).toBe(lesson.sections.length);
    }
    expect(new Set(availableBackendTopics.map(topic => topic.slug)).size).toBe(34);
  });
});

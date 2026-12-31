import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import ReadingText from './ReadingText';
import { readingParagraphs, textSignature } from './readingTextModel';
import { presentationFor, topicId, outlineOf, subjectReferences } from '../../pages/csNotes/notesPresentation';
import metadata from '../../data/notesPresentation.json';
import { availablePatternIds, loadGuide } from '../../pages/dsaThinking/guideContent';

const require = createRequire(import.meta.url);
const subjects = ['os', 'dbms', 'cn', 'oops', 'hld'].map(slug => require(`../../../../server/src/modules/notes/content/${slug}`));
const sections = subjects.flatMap(subject => subject.sections);
const words = text => text.replace(/\s+/g, ' ').trim();

describe('word-preserving learning presentation', () => {
  it('splits long prose at sentence boundaries without changing words or numeric examples', () => {
    const text = 'At P99, 1.5 ms is only an assumption. '.repeat(20);
    const parts = readingParagraphs(text);
    expect(parts.length).toBeGreaterThan(1);
    expect(words(parts.join(' '))).toBe(words(text));
    expect(readingParagraphs('  first();\n  second();')).toEqual(['  first();\n  second();']);
  });

  it('preserves every authored Notes field and binds all diagrams to existing named topics', () => {
    let diagramCount = 0;
    let structured = 0;
    expect(sections).toHaveLength(66);
    for (const section of sections) {
      const view = presentationFor(section);
      expect(view.overview).toEqual([]);
      expect(Object.values(view.grouped).flat()).toHaveLength(section.diagrams?.length || 0);
      const anchors = section.topics.map(topic => topicId(topic.name));
      expect(new Set(anchors).size).toBe(anchors.length);
      diagramCount += Object.values(view.grouped).flat().length;
      for (const topic of section.topics) for (const field of ['definition', 'why', 'example', 'failure']) {
        const text = topic[field];
        expect(words(readingParagraphs(text).join(' '))).toBe(words(text));
        const layout = view.fields[topic.name]?.[field];
        if (!layout) continue;
        structured++;
        expect(layout.signature).toBe(textSignature(text));
        let cursor = 0;
        for (const span of layout.spans) {
          expect(span.start).toBeGreaterThanOrEqual(cursor);
          expect(span.end).toBeGreaterThan(span.start);
          expect(span.end).toBeLessThanOrEqual(text.length);
          cursor = span.end;
        }
        const html = renderToStaticMarkup(<ReadingText text={text} layout={layout} />);
        if (layout.spans.some(span => span.kind === 'code')) expect(html).toContain('<pre');
        if (layout.spans.some(span => span.kind === 'table')) expect(html).toContain('<table');
        if (layout.spans.some(span => span.kind === 'answer')) expect(html).toContain('<summary>Show the check</summary>');
      }
    }
    expect(diagramCount).toBe(127);
    expect(structured).toBe(130);
    expect(Object.keys(metadata)).toHaveLength(sections.length);
  });

  it('uses the actual API text when display metadata is stale, including HTML-like text', () => {
    const old = { signature: textSignature('old'), spans: [{ kind: 'code', start: 0, end: 3 }] };
    const html = renderToStaticMarkup(<ReadingText text={'New <script> is plain text.'} layout={old} />);
    expect(html).toContain('New &lt;script&gt; is plain text.');
    expect(html).not.toContain('<pre');
    const fallback = presentationFor({ id: 'unknown', topics: [{ name: 'New concept' }], diagrams: [{ caption: 'New diagram' }] });
    expect(fallback.overview).toEqual([{ caption: 'New diagram' }]);
  });

  it('keeps the outline in reading order after moving diagrams into topics', () => {
    const section = sections.find(item => item.id === 'dbms-er-model');
    const ids = outlineOf(section).flatMap(item => [item.id, ...(item.sub || []).map(sub => sub.id)]);
    expect(ids.indexOf('diagrams')).toBeLessThan(ids.indexOf('topic-from-an-er-diagram-to-tables'));
    expect(ids.indexOf('diagrams')).toBeGreaterThan(ids.indexOf('topic-relationships-degree-and-roles'));
  });

  it('preserves prose across all 35 DSA guides, variations and 105 tasks', async () => {
    expect(availablePatternIds).toHaveLength(35);
    let tasks = 0;
    for (const id of availablePatternIds) {
      const { guide } = await loadGuide(id);
      const prose = [guide.goal, guide.baseline, guide.example.prompt, guide.example.codeNote,
        ...guide.reasoning.map(item => item.text),
        ...guide.subpatterns.flatMap(item => [item.when, item.think, item.why, item.fails]),
        ...guide.tasks.flatMap(task => [task.prompt, task.answer.explanation, task.answer.next, ...task.hints.map(hint => hint.text)])];
      for (const text of prose.filter(Boolean)) expect(words(readingParagraphs(text).join(' '))).toBe(words(text));
      tasks += guide.tasks.length;
    }
    expect(tasks).toBe(105);
  });

  it('exposes subject references already present in their recorded source ledgers', () => {
    const ledgers = ['os-phase32', 'dbms-phase31', 'cn-phase33', 'oops-phase34', 'hld-phase35']
      .map(name => readFileSync(new URL(`../../../../docs/content/source-notes/${name}.md`, import.meta.url), 'utf8')).join('\n');
    for (const references of Object.values(subjectReferences)) for (const source of references) expect(ledgers).toContain(source.url);
  });
});

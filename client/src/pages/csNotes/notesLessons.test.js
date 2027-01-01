import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { lessonFor, notesLessons } from './notesLessons';

const require = createRequire(import.meta.url);
const byId = id => notesLessons.find(lesson => lesson.id === id);

describe('finite Notes teaching models', () => {
  it('binds six distinct lessons to exact existing topic identities', () => {
    expect(notesLessons).toHaveLength(6);
    expect(new Set(notesLessons.map(lesson => lesson.id)).size).toBe(6);
    for (const lesson of notesLessons) {
      const slug = lesson.sectionId.split('-')[0];
      const source = require(`../../../../server/src/modules/notes/content/${slug}.js`);
      const section = source.sections.find(section => section.id === lesson.sectionId);
      expect(section?.topics.some(topic => topic.name === lesson.topicName), lesson.id).toBe(true);
      expect(lessonFor(lesson.sectionId, lesson.topicName)).toBe(lesson);
    }
    expect(lessonFor('unknown', 'Race condition')).toBeUndefined();
    expect(lessonFor('os-synchronization', 'The problem: lost updates')).toBeUndefined();
  });

  it('keeps all states readable, finite and independently checkable', () => {
    for (const lesson of notesLessons) {
      expect(lesson.columns.length).toBeGreaterThanOrEqual(3);
      expect(lesson.assumptions.length).toBeGreaterThan(40);
      for (const trace of [lesson.steps, lesson.alternative.steps]) {
        expect(trace.length).toBeGreaterThanOrEqual(2);
        for (const step of trace) {
          expect(step.cells).toHaveLength(lesson.columns.length);
          expect(step.cells.every(cell => typeof cell === 'string' && cell.length > 0)).toBe(true);
          expect(step.explanation.length).toBeGreaterThan(12);
        }
      }
      const { options, answer, feedback } = lesson.prediction;
      expect(Number.isInteger(answer) && answer >= 0 && answer < options.length).toBe(true);
      expect(feedback).toHaveLength(options.length);
      expect(new Set(options).size).toBe(options.length);
      expect(lesson.sources.every(source => source.url.startsWith('https://'))).toBe(true);
    }
  });

  it('distinguishes stale literal writes from retained increments', () => {
    const lesson = byId('dbms-lost-update');
    const stored = lesson.steps.map(step => Number(step.cells[2].replace('₹', '')));
    expect(stored).toEqual([100, 100, 100, 100 + 10, 100 + 20]);
    const correctTotal = 100 + 10 + 20;
    expect(lesson.alternative.steps.at(-1).cells[2]).toBe(`₹${correctTotal}`);
    expect(correctTotal - stored.at(-1)).toBe(10);
    expect(lesson.assumptions).toContain('committed');
    expect(lesson.alternative.explanation).toContain('can abort');
    expect(lesson.prediction.options[lesson.prediction.answer]).toBe('₹120');
  });

  it('shows an interleaved counter losing one increment while the mutex trace retains both', () => {
    const lesson = byId('os-counter-race');
    expect(lesson.steps.map(step => Number(step.cells[2]))).toEqual([0, 0, 0, 1, 1]);
    expect(Number(lesson.alternative.steps.at(-1).cells[2])).toBe(0 + 1 + 1);
    expect(lesson.assumptions).toContain('not an executable C or C++');
  });

  it('separates application-data protection from visible connection metadata', () => {
    const lesson = byId('cn-https-flow');
    expect(lesson.steps[0].cells[0]).toContain('not sent');
    expect(lesson.steps.findIndex(step => step.cells[1] === 'Handshake completes')).toBeLessThan(
      lesson.steps.findIndex(step => step.cells[1] === 'Application data protected by TLS'));
    expect(lesson.prediction.options[lesson.prediction.answer]).toContain('IP addresses');
    expect(lesson.alternative.steps.at(-1).cells[1]).toContain('not TLS-protected');
  });

  it('preserves invariance and distinguishes a wildcard view from immutability', () => {
    const lesson = byId('java-generics-contract');
    expect(lesson.steps.at(-1).cells).toContain('Compile-time error');
    expect(lesson.alternative.steps[1].cells).toContain('Allowed');
    expect(lesson.alternative.steps.at(-1).cells).toContain('Compile-time error');
    expect(lesson.alternative.explanation).toContain('does not make the underlying list immutable');
    expect(lesson.alternative.explanation).toContain('null');
  });

  it('keeps cache and database state distinct through stale hit and ordered invalidation', () => {
    const lesson = byId('hld-cache-staleness');
    expect(lesson.steps.at(-1).cells.slice(1)).toEqual(['₹100', '₹120']);
    expect(lesson.alternative.steps.at(-1).cells.slice(1)).toEqual(['₹120', '₹120']);
    expect(lesson.alternative.explanation).toContain('delayed older reader');
    expect(lesson.assumptions).toContain('not a general freshness guarantee');
  });

  it('allows two unsafe confirmations but only one guarded committed booking', () => {
    const lesson = byId('hld-seat-reservation');
    expect(lesson.steps.at(-1).cells[2]).toBe('A and B');
    expect(lesson.alternative.steps.slice(1).every(step => step.cells[2] === 'A')).toBe(true);
    expect(lesson.assumptions).toContain('commit');
    expect(lesson.alternative.explanation).toContain('affected-row');
    expect(lesson.alternative.explanation).toContain('payment provider');
  });
});

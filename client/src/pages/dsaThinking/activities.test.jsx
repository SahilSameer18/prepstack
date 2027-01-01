import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ThinkingScene from './ThinkingScene';
import { answersComplete, checkLocalAnswers, readDraft, saveDraft, reasoningActivities, activityHints, activityById } from './activities';

afterEach(() => vi.unstubAllGlobals());

const question = (kind, expected) => ({ id: 'answer', kind, expected,
  options: [{ id: 'a', label: 'First' }, { id: 'b', label: 'Second' }],
  feedback: { correct: 'Yes.', incorrect: 'Try a small example.' } });
const activity = q => ({ id: 'unit-example', version: 1, hints: ['Read the rule.'], questions: [q] });

describe('structured reasoning checks', () => {
  it('explains a common wrong answer with progressive coaching without altering its published definition', () => {
    const item = activityById('reasoning-046');
    expect(activityHints(item)).toHaveLength(3);
    expect(item.hints).toHaveLength(1);
    expect(checkLocalAnswers(item, { best: 0 }).checks[0].feedback).toContain('An empty choice is not allowed');
    expect(checkLocalAnswers(item, { best: -7 }).checks[0].feedback).toContain('-6');
  });
  it('checks exact numbers, sets and ordered steps without accepting duplicate or unknown choices', () => {
    for (const [kind, expected, wrong] of [['number', -7, 0], ['select', 'b', 'a'], ['multi', ['a', 'b'], ['a']], ['order', ['b', 'a'], ['a', 'b']]]) {
      const item = activity(question(kind, expected));
      expect(answersComplete(item, { answer: expected })).toBe(true);
      expect(checkLocalAnswers(item, { answer: expected }).correct).toBe(1);
      expect(checkLocalAnswers(item, { answer: wrong }).correct).toBe(0);
    }
    const ordered = activity(question('order', ['a', 'b']));
    expect(answersComplete(ordered, { answer: ['a', 'a'] })).toBe(false);
    expect(answersComplete(ordered, { answer: ['a', 'unknown'] })).toBe(false);
    expect(answersComplete(activity(question('number', 0)), { answer: NaN })).toBe(false);
  });

  it('renders each authored scene and checks its published answer using the client checker', () => {
    for (const item of reasoningActivities) {
      const answers = Object.fromEntries(item.questions.map(q => [q.id, q.expected]));
      expect(answersComplete(item, answers), item.id).toBe(true);
      expect(checkLocalAnswers(item, answers).correct, item.id).toBe(item.questions.length);
      expect(renderToStaticMarkup(<ThinkingScene scene={item.scene} />), item.id).toContain('<figure');
    }
  });

  it('does not hide trailing diagram values or self-loop connections', () => {
    const values = Array.from({ length: 25 }, (_, index) => index);
    expect(renderToStaticMarkup(<ThinkingScene scene={{ kind: 'sequence', values }} />)).toContain('<strong>24</strong>');
    const graph = { kind: 'graph', nodes: [{ id: 'a', label: 'A' }], edges: [{ from: 'a', to: 'a' }] };
    expect(renderToStaticMarkup(<ThinkingScene scene={graph} />)).toContain('class="dt-self-loop"');
  });
});

describe('bounded tab drafts', () => {
  function storage() {
    const data = {};
    vi.stubGlobal('sessionStorage', { getItem: key => data[key] ?? null, setItem: (key, value) => { data[key] = value; }, removeItem: key => { delete data[key]; } });
    return data;
  }
  it('keeps valid responses and assistance but ignores stale versions and malformed answers', () => {
    const data = storage();
    const item = activity(question('order', ['a', 'b']));
    saveDraft(item, { answers: { answer: ['a', 'b'] }, help: 'solution-seen', hintCount: 1 });
    expect(readDraft(item)).toEqual({ answers: { answer: ['a', 'b'] }, help: 'solution-seen', hintCount: 1 });
    data['prepstack-thinking-draft:unit-example'] = JSON.stringify({ version: 1, answers: { answer: ['a', 'a'], unexpected: 'ignored' }, hintCount: 999 });
    expect(readDraft(item)).toEqual({ answers: {}, help: 'none', hintCount: 1 });
    expect(readDraft({ ...item, version: 2 })).toBeNull();
  });
  it('lets practice continue when storage access is denied', () => {
    vi.stubGlobal('sessionStorage', { getItem() { throw new Error('Blocked'); }, setItem() { throw new Error('Blocked'); } });
    expect(readDraft(activity(question('number', 0)))).toBeNull();
    expect(saveDraft(activity(question('number', 0)), { answers: {} })).toBe(false);
  });
});

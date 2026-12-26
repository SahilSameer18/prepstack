import { describe, expect, it } from 'vitest';
import guide from './content/developmentGuide';
import { assertGuide } from './guideValidation';
import { catalog, browseTopics, topicsForPattern, THINKING_TOPICS, TOPIC_GROUPS, areasForGuide, topicGuidePath, legacyBrowseContext, searchThinking } from './thinkingCatalog';
import { LEGACY_TOPIC_AREAS } from './thinkingTopics';
import { availablePatternIds, loadGuide, loadTask } from './guideContent';
import linear from './content/linear/manifest.json' with { type: 'json' };
import advanced from './content/advanced/manifest.json' with { type: 'json' };
const manifest = [...linear, ...advanced];
import { assistanceFor, compareAttempt, newAttempt, nextHint, retryAttempt, strongerHelp } from './practiceAttempt';
import { helpForTask, rememberHelp } from './previewSession';
import { practiceSets, practiceQueue } from './practiceSets';

const pattern = catalog.patterns.find((entry) => entry.id === guide.patternId);
const task = guide.tasks[0];

describe('topic-first presentation and shared content', () => {
  it('keeps all 35 guides reachable without copying authored content', () => {
    expect(THINKING_TOPICS).toHaveLength(15);
    expect(new Set(THINKING_TOPICS.map(area => area.id)).size).toBe(15);
    const reachable = new Set(['foundations']);
    for (const area of THINKING_TOPICS) {
      expect(new Set(area.groups).size).toBe(area.groups.length);
      for (const id of area.groups) {
        expect(TOPIC_GROUPS[id]).toBeDefined();
        for (const link of TOPIC_GROUPS[id].links) {
          reachable.add(link.guide);
          expect(areasForGuide(link.guide)).toContain(area);
        }
      }
    }
    expect([...reachable].sort()).toEqual(catalog.patterns.map(pattern => pattern.id).sort());
  });

  it('resolves every topic variation link to a real authored variation', async () => {
    for (const group of Object.values(TOPIC_GROUPS)) {
      for (const link of group.links) {
        const { guide } = await loadGuide(link.guide);
        expect(guide).toBeDefined();
        if (link.variation) expect(guide.subpatterns.some(unit => unit.id === link.variation)).toBe(true);
      }
    }
    const ref = TOPIC_GROUPS['string-windows'].links[0];
    const path = topicGuidePath(ref, 'strings');
    expect(path).toBe('/dsa/thinking/fixed-window?area=strings#subpattern-fixed-anagram');
    expect(topicGuidePath(ref, 'https://outside.test')).not.toContain('outside');
  });

  it('preserves all 87 old section links with an explicit reviewed mapping', () => {
    for (const sheet of catalog.sheets) for (const section of sheet.topics) {
      expect(Object.hasOwn(LEGACY_TOPIC_AREAS, section.id)).toBe(true);
      const reply = legacyBrowseContext(new URLSearchParams({ view: 'topics', sheet: sheet.slug, topic: section.id }));
      expect(reply.invalid).toBe(false);
      expect(reply.sheet.slug).toBe(sheet.slug);
      expect(reply.areas.map(area => area.id).sort()).toEqual([...LEGACY_TOPIC_AREAS[section.id]].sort());
    }
    expect(legacyBrowseContext(new URLSearchParams('sheet=blind-75&topic=matrix')).invalid).toBe(true);
    expect(legacyBrowseContext(new URLSearchParams('sheet=unknown&topic=arrays')).areas).toEqual([]);
    expect(legacyBrowseContext(new URLSearchParams('sheet=love-babbar&topic=matrix')).areas[0].id).toBe('matrices-grids');
    expect(legacyBrowseContext(new URLSearchParams('sheet=blind-75&topic=two-pointers')).areas).toHaveLength(2);
  });

  it('searches topics and shared approaches without duplicate guide results or mutation', () => {
    const before = JSON.stringify([catalog, THINKING_TOPICS, TOPIC_GROUPS]);
    expect(searchThinking('  DYNAMIC programming ').topics[0].id).toBe('dynamic-programming');
    const pointers = searchThinking('two pointers').guides;
    expect(pointers.some(entry => entry.guide === 'inward-pointers')).toBe(true);
    expect(new Set(pointers.map(entry => entry.guide)).size).toBe(pointers.length);
    expect(searchThinking('fast slow').guides[0].variation).toBe('slow-fast-entry');
    expect(searchThinking('not-a-real-pattern-999')).toEqual({ topics: [], guides: [] });
    expect(searchThinking('')).toEqual({ topics: [], guides: [] });
    expect(JSON.stringify([catalog, THINKING_TOPICS, TOPIC_GROUPS])).toBe(before);
  });
});

describe('DSA thinking content and navigation', () => {
  it('covers all tasks in neutral sets and validates query-selected queues', () => {
    const known = new Set(manifest.flatMap(entry => entry.taskIds));
    const covered = new Set(practiceSets.flatMap(entry => entry.taskIds));
    expect(covered).toEqual(known);
    for (const set of practiceSets) for (const id of set.taskIds) expect(known.has(id)).toBe(true);
    expect(practiceQueue('invalid', 'dev-dsa-check-046')).toBeNull();
    expect(practiceQueue('rehearsal', 'invalid')).toBeNull();
    expect(practiceQueue('rehearsal', 'dev-dsa-check-046').nextPath).toContain('?set=rehearsal');
    expect(practiceQueue('rehearsal', 'dev-dsa-check-088').nextPath).toBeNull();
  });
  it('resolves shared development guides and keeps planned and missing destinations distinct', async () => {
    expect((await loadGuide(guide.patternId)).guide.id).toBe(pattern.guide);
    expect((await loadGuide('heaps')).status).toBe('ready');
    expect((await loadGuide('not-a-pattern')).status).toBe('missing');
    expect((await loadTask(task.id)).task.version).toBe(task.version);
    expect((await loadTask('not-a-task')).status).toBe('missing');
  });

  it('validates all 35 guides and resolves 105 stable neutral tasks without changing content', async () => {
    expect([...availablePatternIds].sort()).toEqual(manifest.map((entry) => entry.patternId).sort());
    const ids = new Set();
    let units = 0;
    for (const entry of manifest) {
      const reply = await loadGuide(entry.patternId);
      expect(reply.status).toBe('ready');
      const before = JSON.stringify(reply.guide);
      expect(assertGuide(reply.guide, reply.pattern)).toBe(reply.guide);
      units += reply.guide.subpatterns.length;
      expect(reply.guide.tasks.map((task) => task.id)).toEqual(entry.taskIds);
      for (const task of reply.guide.tasks) {
        expect(ids.has(task.id)).toBe(false);
        ids.add(task.id);
        const resolved = await loadTask(task.id);
        expect(resolved.guide.id).toBe(reply.guide.id);
        expect(resolved.task).toEqual(task);
      }
      expect(JSON.stringify(reply.guide)).toBe(before);
    }
    expect(units).toBe(125);
    expect(ids.size).toBe(105);
    expect((await loadTask('dev-dsa-check-106')).status).toBe('missing');
  });

  for (const [name, mutate] of Object.entries({
    duplicate: (data) => data.subpatterns.push(structuredClone(data.subpatterns[0])),
    explanation: (data) => { data.subpatterns[0].why = ''; },
    result: (data) => { data.subpatterns[0].example.expected = ''; },
    trace: (data) => { data.subpatterns[0].example.trace.steps[0].focus = [-1]; },
  })) {
    it(`rejects a subpattern with invalid ${name}`, async () => {
      const reply = await loadGuide('hashing');
      const changed = structuredClone(reply.guide);
      mutate(changed);
      expect(() => assertGuide(changed, reply.pattern)).toThrow('Invalid thinking guide');
    });
  }

  it('keeps all topic destinations bidirectional and search/filter reads non-mutating', () => {
    const before = JSON.stringify(catalog);
    expect(browseTopics()).toHaveLength(87);
    for (const sheet of catalog.sheets) for (const topic of sheet.topics) {
      for (const id of topic.patterns) {
        expect(topicsForPattern(id).some((entry) => entry.sheet === sheet.slug && entry.id === topic.id)).toBe(true);
      }
    }
    expect(browseTopics({ sheet: 'blind-75', topic: 'two-pointers' })).toHaveLength(1);
    expect(browseTopics({ query: '  TWO POINTERS ' }).length).toBeGreaterThan(0);
    expect(browseTopics({ sheet: 'unknown' })).toEqual([]);
    expect(browseTopics({ topic: 'unknown' })).toEqual([]);
    expect(JSON.stringify(catalog)).toBe(before);
  });

  it('puts prerequisites before their dependents without changing the roadmap', () => {
    for (const [index, entry] of catalog.patterns.entries()) {
      for (const id of entry.prerequisites) expect(catalog.patterns.findIndex((candidate) => candidate.id === id)).toBeLessThan(index);
    }
  });

  const mutations = {
    identity: (data) => { data.id = 'invented'; },
    version: (data) => { data.version = ''; },
    release: (data) => { data.status = 'published'; },
    prerequisite: (data) => { data.prerequisites.pop(); },
    reasoning: (data) => { data.reasoning.pop(); },
    trace: (data) => { data.example.trace.steps[0].focus = [100]; },
    columns: (data) => { data.example.trace.steps[0].cells.pop(); },
    partial: (data) => { data.partial.answer = 10; },
    source: (data) => { data.sources[0].url = 'javascript:alert(1)'; },
    practice: (data) => { data.practice[0].ref.kind = 'invented'; },
    duplicateTask: (data) => { data.tasks.push(structuredClone(data.tasks[0])); },
    rubric: (data) => { data.tasks[0].answer.rubric = []; },
  };
  it('accepts the complete fixture', () => expect(assertGuide(guide, pattern)).toBe(guide));
  for (const [name, mutate] of Object.entries(mutations)) {
    it(`rejects an invalid ${name}`, () => {
      const changed = structuredClone(guide);
      mutate(changed);
      expect(() => assertGuide(changed, pattern)).toThrow('Invalid thinking guide');
    });
  }
});

describe('self-check provenance and help exposure', () => {
  it('defaults to unknown exposure and records no test-checked or mastery claim', () => {
    const attempt = newAttempt(task);
    expect(assistanceFor(attempt)).toBe('unknown');
    expect(attempt.method).toBe('self-reported');
    expect(attempt).not.toHaveProperty('score');
    expect(attempt).not.toHaveProperty('outcome');
    expect(assistanceFor({ ...attempt, priorExposure: 'first-time' })).toBe('independent');
  });

  it('reveals bounded hints without mutating state or allowing weaker help claims', () => {
    const first = newAttempt(task);
    let next = first;
    for (let index = 0; index < 20; index += 1) next = nextHint(next, task.hints.length);
    expect(next.hintCount).toBe(task.hints.length);
    expect(assistanceFor(next)).toBe('hinted');
    expect(first.hintCount).toBe(0);
    expect(strongerHelp('solution-seen', 'hinted')).toBe('solution-seen');
  });

  it('freezes pre-feedback assistance but retains solution exposure on retries', () => {
    const compared = compareAttempt(newAttempt(task));
    expect(compared.assistanceAtComparison).toBe('unknown');
    expect(compared.help).toBe('solution-seen');
    expect(compareAttempt(compared)).toBe(compared);
    expect(nextHint(compared, 4)).toBe(compared);
    const retried = retryAttempt(task, compared);
    expect(retried.reviewed).toBe(false);
    expect(assistanceFor({ ...retried, priorExposure: 'first-time' })).toBe('solution-seen');
  });

  it('keeps separate task exposure in memory across route remounts', () => {
    const id = 'unit-only-preview-task';
    expect(helpForTask(id)).toBe('none');
    rememberHelp([id], 'solution-seen');
    rememberHelp([id], 'hinted');
    expect(helpForTask(id)).toBe('solution-seen');
    expect(helpForTask('unit-only-other-task')).toBe('none');
  });
});

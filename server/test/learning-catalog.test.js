const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildCatalog, getCatalog, resolveActivity, contentVersion } = require('../src/modules/learning/learningCatalog');
const topicCatalog = require('../src/modules/learning/topicCatalog.json');
const baseline = require('../../docs/research/data/phase-0-baseline.json');
const register = require('../../docs/content/CONTENT_REGISTER.json');
const { previewPlannerEvidence, legacyKey } = require('../src/modules/learning/plannerEvidence');
const { baseId } = require('../src/modules/plan/planGenerator');
const { buildChunks } = require('../src/modules/knowledge/chunker');

function fixture() {
  return {
    topicCatalog: { sections: [{ subject: 'example', id: 'example-first', topics: [{ id: 'permanent-topic', name: 'Original name', legacyIndex: 0 }] }] },
    notes: { example: { sections: [{ id: 'example-first', title: 'First', topics: [{ name: 'Original name', definition: 'Original content' }] }] } },
    sheets: [], roadmapCatalog: [],
    skills: [{ id: 'first', prerequisites: [], resources: [{ kind: 'notes-topic', id: 'permanent-topic' }] }],
  };
}

describe('Shared content identity and prerequisites', () => {
  it('preserves all baseline sections and maps every topic and all nine roadmap paths', () => {
    const catalog = getCatalog();
    assert.equal(catalog.legacyTopics.size, 426);
    assert.equal(catalog.legacyChunks.size, 426);
    const chunkIds = new Set(buildChunks().map(chunk => chunk.chunkId));
    for (const alias of catalog.legacyChunks.keys()) assert.ok(chunkIds.has(alias), `Unknown knowledge alias: ${alias}`);
    assert.equal(topicCatalog.sections.length, 66);
    const currentIds = new Set(topicCatalog.sections.map(section => section.id));
    for (const section of baseline.sectionManifests) assert.ok(currentIds.has(section.id));
    assert.deepEqual(register.sectionAdditions.map(section => section.sectionId).sort(),
      ['oops-exceptions-resources', 'oops-generics']);
    assert.equal([...catalog.activities.values()].filter(a => a.kind === 'roadmap-step').length, 83);
    for (const section of topicCatalog.sections) {
      const current = require(`../src/modules/notes/content/${section.subject}`).sections.find(s => s.id === section.id);
      const registered = register.sections.find(s => s.sectionId === section.id);
      assert.equal(contentVersion(current), registered.contentVersion || baseline.sectionManifests.find(s => s.id === section.id).sha256);
      assert.ok(resolveActivity({ kind: 'notes-section', id: `${section.subject}:${section.id}` }));
      section.topics.forEach(topic => {
        if (topic.legacyIndex === null) {
          assert.equal(topic.legacyChunkId, null);
          assert.ok(register.contentAdditions.some(addition => addition.canonicalTopicId === topic.id));
          assert.ok(chunkIds.has(`topic:${topic.id}`));
        } else {
          assert.equal(catalog.legacyTopics.get(`${section.id}#topic-${topic.legacyIndex + 1}`).id, topic.id);
        }
      });
    }
  });

  it('keeps assigned IDs through explicit renames, reordering and content versions', () => {
    const data = fixture();
    const before = buildCatalog(data).activities.get('notes-topic:permanent-topic');
    data.topicCatalog.sections[0].topics[0].name = 'Renamed topic';
    data.notes.example.sections[0].topics[0].name = 'Renamed topic';
    const after = buildCatalog(data).activities.get('notes-topic:permanent-topic');
    assert.equal(after.id, before.id);
    assert.notEqual(after.version, before.version);
    data.topicCatalog.sections[0].topics.push({ id: 'second-topic', name: 'Second topic', legacyIndex: null });
    data.notes.example.sections[0].topics.unshift({ name: 'Second topic' });
    const changed = buildCatalog(data);
    assert.equal(changed.legacyTopics.get('example-first#topic-1').id, 'permanent-topic');
    assert.equal(changed.legacyTopics.size, 1);
  });

  it('rejects unmapped text, duplicate IDs and invalid prerequisite edges', () => {
    let data = fixture();
    data.notes.example.sections[0].topics[0].name = 'Unannounced rename';
    assert.throws(() => buildCatalog(data), /Reconcile/);
    data = fixture(); data.topicCatalog.sections.push(data.topicCatalog.sections[0]);
    assert.throws(() => buildCatalog(data), /Duplicate/);
    data = fixture(); data.skills[0].prerequisites = ['missing'];
    assert.throws(() => buildCatalog(data), /Unknown prerequisite/);
    data = fixture(); data.skills[0].prerequisites = ['first'];
    assert.throws(() => buildCatalog(data), /cycle/);
    data = fixture(); data.skills[0].resources[0].id = 'missing';
    assert.throws(() => buildCatalog(data), /Unknown skill resource/);
  });

  it('resolves normalized external problems without changing existing sheet identifiers', () => {
    const first = resolveActivity({ kind: 'problem', id: 'https://leetcode.com/problems/two-sum/' });
    assert.equal(resolveActivity({ kind: 'problem', id: 'https://leetcode.com/problems/TWO-SUM' }).id, first.id);
    assert.equal(resolveActivity({ kind: 'made-up', id: 'two-sum' }), null);
    assert.equal(resolveActivity({ kind: 'sheet-topic', id: 'blind-75:arrays-hashing' }).id, 'blind-75:arrays-hashing');
    assert.equal(getCatalog().skills.get('dbms.composite-indexes').prerequisites[0], 'dbms.btree-indexes');
  });
});

describe('Legacy planner evidence compatibility', () => {
  const item = { ref: 'notes:dbms:dbms-introduction', type: 'notes' };
  const attempt = { key: baseId(item), kind: 'task', day: '2026-12-20', at: new Date('2026-12-20T12:00:00Z'), complete: true, outcome: 'independent', tested: true };
  const plan = { _id: 'legacy-plan', items: [item], learningAttempts: [attempt] };

  it('keeps saved section/split history unchanged across every revised subject', () => {
    for (const section of topicCatalog.sections) {
      const savedItem = {
        type: 'notes',
        ref: `notes:${section.subject}:${section.id}`,
        part: { n: 1, of: 2 },
        locked: true,
        date: '2026-12-20',
        plannedMinutes: 17,
      };
      const savedAttempt = { ...attempt, key: legacyKey(savedItem), quizScore: 4 };
      const saved = {
        _id: 'saved-' + section.id,
        items: [savedItem],
        learningAttempts: [savedAttempt],
        completed: [savedAttempt.key],
        quizScores: { [section.id]: 4 },
      };
      const snapshot = structuredClone(saved);
      const result = previewPlannerEvidence(saved);
      assert.deepEqual(saved, snapshot);
      assert.equal(result.observations.length + result.skipped.length, 1);
      for (const observation of result.observations) {
        assert.equal(observation.activityVersion, 'legacy-unknown');
        assert.equal(observation.method, 'self-reported');
        assert.equal(observation.outcome, 'unevaluated');
      }
    }
  });

  it('matches existing split, normalized URL and milestone keys', () => {
    for (const candidate of [item, { ref: null, link: 'https://leetcode.com/problems/TWO-SUM' }, { ref: 'roadmap:backend', stepId: 'database-design', milestoneId: 'topic-2-practice', part: { n: 2, of: 3 } }]) {
      assert.equal(legacyKey(candidate), baseId(candidate));
    }
  });
  it('is repeatable, leaves history untouched and never invents checked competence', () => {
    const original = structuredClone(plan);
    const first = previewPlannerEvidence(plan);
    assert.deepEqual(first, previewPlannerEvidence(plan));
    assert.deepEqual(plan, original);
    assert.equal(first.observations.length, 1);
    assert.equal(first.observations[0].method, 'self-reported');
    assert.equal(first.observations[0].assistance, 'unknown');
    assert.equal(first.observations[0].outcome, 'unevaluated');
    assert.equal(first.observations[0].activityVersion, 'legacy-unknown');
    assert.equal(previewPlannerEvidence({ ...plan, items: [item, { ...item, part: { n: 2, of: 2 } }], learningAttempts: [attempt, attempt] }).observations.length, 1);
  });
  it('retains unmapped, missing and invalid-time attempts in the source module', () => {
    for (const changed of [{ ...plan, items: [] }, { ...plan, learningAttempts: [{ ...attempt, at: 'invalid' }] }, { ...plan, _id: null }]) {
      const result = previewPlannerEvidence(changed);
      assert.equal(result.observations.length, 0);
      assert.equal(result.skipped.length, 1);
    }
  });
});

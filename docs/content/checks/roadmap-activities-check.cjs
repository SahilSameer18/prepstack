// Read-only checks for authored roadmap activities. No environment, DB or provider.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../../..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

function validateActivities(activities, curriculum = read('docs/content/roadmap-curriculum.json')) {
  assert.equal(activities.schemaVersion, 1);
  assert.equal(activities.status, 'owner-approved-for-production');
  assert.equal(activities.review.publication, 'owner-approved-for-production');
  assert.equal(activities.publicationApproval.approvedBy, 'owner');
  assert.equal(activities.publicationApproval.independentReviewClaim, false);
  assert.equal(activities.review.independent, 'pending');
  assert.equal(activities.review.progressWrites, false);
  assert.deepEqual(Object.keys(activities.paths).sort(), curriculum.paths.map(item => item.id).sort());
  const sources = new Map(activities.sources.map(source => [source.id, source]));
  assert.equal(sources.size, activities.sources.length, 'duplicate source ID');
  for (const source of sources.values()) {
    assert.equal(new URL(source.url).protocol, 'https:');
    assert.ok(source.title && source.readScope && source.accessedAt, `source metadata: ${source.id}`);
  }
  const guides = new Set(read('client/src/data/dsaThinkingCatalog.json').patterns.map(item => `/dsa/thinking/${item.id}`));
  const prompts = new Set();
  for (const route of curriculum.paths) {
    const guidance = activities.pathGuidance?.[route.id];
    assert.ok(guidance?.outcome && guidance.audience && guidance.startLabel, `entry guidance: ${route.id}`);
    assert.ok(!Object.hasOwn(guidance, 'packet'), 'owner excluded downloadable starter files');
    const [startStep, startGroup] = guidance.start.split('/');
    assert.equal(startStep, route.milestones[0].id, `start step: ${route.id}`);
    const first = route.milestones[0].groups.find(group => group.depth !== 'optional');
    assert.equal(startGroup, first.id, `start group: ${route.id}`);
    assert.ok(activities.paths[route.id][guidance.start].instructions?.length >= 2, `first task needs steps: ${route.id}`);
    for (const bridge of guidance.bridges) {
      assert.ok(bridge.label && bridge.href.startsWith('/') && !bridge.href.startsWith('//'), `unsafe bridge: ${route.id}`);
      const [pathname, fragment] = bridge.href.split('#');
      if (pathname.startsWith('/roadmaps/')) {
        const target = curriculum.paths.find(path => path.id === pathname.split('/')[2]);
        assert.ok(target && (!fragment || target.milestones.some(step => step.id === fragment)), `missing bridge: ${bridge.href}`);
      } else assert.ok(guides.has(pathname), `missing guide bridge: ${bridge.href}`);
    }
    if (guidance.readingOrder) {
      const ids = route.milestones.map(step => step.id);
      assert.deepEqual([...guidance.readingOrder].sort(), [...ids].sort(), `reading order: ${route.id}`);
      for (const step of route.milestones) for (const needed of step.prerequisites) {
        assert.ok(guidance.readingOrder.indexOf(needed) < guidance.readingOrder.indexOf(step.id), `reading prerequisite: ${step.id}`);
      }
    }
    const groups = route.milestones.flatMap(step => step.groups.map(group => `${step.id}/${group.id}`));
    const authored = activities.paths[route.id];
    assert.deepEqual(Object.keys(authored).sort(), groups.sort(), `coverage: ${route.id}`);
    for (const [key, activity] of Object.entries(authored)) {
      assert.equal(activity.evaluation, 'manual-self-check');
      assert.ok(activity.summary?.length >= 25, `plain explanation: ${route.id}/${key}`);
      assert.ok(activity.practice.length >= 35 && activity.check.length >= 35, `empty activity: ${route.id}/${key}`);
      assert.ok(!prompts.has(activity.practice), `duplicate practice: ${route.id}/${key}`);
      prompts.add(activity.practice);
      assert.ok(activity.learn.label && activity.learn.focus, `reading scope: ${key}`);
      assert.ok(activity.sourceRefs.length > 0);
      for (const id of activity.sourceRefs) assert.ok(sources.has(id), `unknown source: ${id}`);
      if (activity.learn.href.startsWith('/')) assert.ok(guides.has(activity.learn.href), `invalid guide: ${key}`);
      else {
        assert.equal(new URL(activity.learn.href).protocol, 'https:');
        assert.ok(activity.sourceRefs.some(id => sources.get(id).url === activity.learn.href), `unattributed destination: ${key}`);
      }
    }
    for (const key of activities.learnerCorrection.previousGroupIds[route.id]) assert.ok(authored[key], `lost original group: ${route.id}/${key}`);
    const topics = new Set(route.milestones.flatMap(step => step.groups.flatMap(group => group.topics)));
    for (const topic of activities.learnerCorrection.previousTopicEntries[route.id]) assert.ok(topics.has(topic), `lost topic: ${route.id}/${topic}`);
    if (route.status === 'expansion-curriculum-candidate') {
      const projects = activities.candidateProjects[route.id];
      assert.deepEqual(Object.keys(projects), route.milestones.map(step => step.id), `projects: ${route.id}`);
      for (const project of Object.values(projects)) {
        assert.ok(project.brief.length > 45 && project.deliverables.length > 0 && project.checks.length > 0);
        assert.equal(project.rubric.length, 3);
        assert.equal(project.estimate, null, 'do not invent calibrated time');
        assert.equal(project.evaluation, 'manual-self-check');
        assert.ok(project.toolPolicy.includes('local or mocked'));
      }
      for (const step of route.milestones) {
        const project = projects[step.id];
        const required = step.groups.filter(group => group.depth !== 'optional');
        const optional = step.groups.filter(group => group.depth === 'optional');
        assert.deepEqual(project.deliverables, required.map(group => authored[`${step.id}/${group.id}`].practice));
        assert.deepEqual(project.checks, required.map(group => authored[`${step.id}/${group.id}`].check));
        assert.deepEqual(project.optionalDeliverables, optional.map(group => authored[`${step.id}/${group.id}`].practice));
        assert.deepEqual(project.optionalChecks, optional.map(group => authored[`${step.id}/${group.id}`].check));
      }
    }
  }
  assert.equal(Object.keys(activities.clarifications).length, 6);
  for (const correction of curriculum.contentCorrections) {
    const key = `${correction.path}/${correction.milestone}`;
    assert.ok(activities.clarifications[key]?.length > 60, `missing clarification: ${key}`);
    for (const id of activities.clarificationSources[key]) assert.ok(sources.has(id));
    assert.ok(Object.keys(activities.topicCorrections[key] || {}).length > 0, `missing corrected overview: ${key}`);
  }
  return { paths: curriculum.paths.length, groups: prompts.size, sources: sources.size,
    candidateProjects: Object.values(activities.candidateProjects).reduce((sum, entries) => sum + Object.keys(entries).length, 0) };
}

if (require.main === module) {
  const activities = read('docs/content/roadmap-activities.json');
  const result = validateActivities(activities);
  const mutations = [
    copy => { delete copy.paths.frontend['javascript-core/functions-and-scope']; },
    copy => { copy.paths.frontend['javascript-core/functions-and-scope'].learn.href = 'javascript:alert(1)'; },
    copy => { copy.paths.frontend['javascript-core/functions-and-scope'].sourceRefs = ['missing']; },
    copy => { copy.review.publication = 'published'; },
    copy => { copy.review.progressWrites = true; },
    copy => { delete copy.candidateProjects['data-engineering']['de-01']; },
    copy => { delete copy.clarifications['dsa/dynamic-programming']; },
    copy => { delete copy.pathGuidance['java-spring'].outcome; },
    copy => { copy.pathGuidance.backend.packet = { files: [] }; },
    copy => { copy.paths.frontend['javascript-core/functions-and-scope'].summary = ''; },
  ];
  for (const mutate of mutations) {
    const copy = structuredClone(activities);
    mutate(copy);
    assert.throws(() => validateActivities(copy));
  }
  console.log(JSON.stringify({ ...result, rejectedMutations: mutations.length, result: 'pass; not independent content or learner validation' }, null, 2));
}

module.exports = { validateActivities };

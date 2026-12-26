// Checks curriculum structure, not learner mastery or independent technical review.
// Does not load an environment file, database, provider, or runtime curriculum consumer.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '../../..');
const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const baseline = readJson('docs/content/checks/roadmap-phase80-baseline.json');
const skills = new Set(readJson('server/src/modules/learning/skillCatalog.json').skills.map(skill => skill.id));
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const candidates = ['data-engineering', 'qa-test-automation', 'ai-application-engineering',
  'cybersecurity-foundations', 'platform-sre', 'mlops-ml-engineering', 'forward-deployed-engineering'];

function checkGraph(nodes, label) {
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    assert.ok(nodes.has(id), `${label}: missing prerequisite ${id}`);
    assert.ok(!visiting.has(id), `${label}: cycle at ${id}`);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const prerequisite of nodes.get(id)) visit(prerequisite);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of nodes.keys()) visit(id);
}

function validate(curriculum) {
  assert.equal(curriculum.schemaVersion, 1);
  assert.equal(curriculum.phase, '8.1');
  assert.equal(curriculum.status, 'owner-approved-for-production');
  assert.equal(curriculum.publicationApproval.approvedBy, 'owner');
  assert.equal(curriculum.publicationApproval.independentReviewClaim, false);
  assert.equal(curriculum.paths.length, 16);
  const sources = new Set(curriculum.sources.map(source => source.id));
  assert.equal(sources.size, curriculum.sources.length, 'duplicate source');
  for (const source of curriculum.sources) {
    assert.equal(new URL(source.url).protocol, 'https:');
    assert.ok(source.readScope && source.accessedAt, `source scope: ${source.id}`);
  }
  const checkSources = refs => {
    assert.ok(refs?.length, 'missing source support');
    for (const id of refs) assert.ok(sources.has(id), `unknown source ${id}`);
  };
  const foundations = new Map(curriculum.foundations.map(item => [item.id, item.prerequisites]));
  assert.equal(foundations.size, curriculum.foundations.length, 'duplicate foundation');
  checkGraph(foundations, 'foundations');
  for (const item of curriculum.foundations) {
    checkSources(item.sourceRefs);
    for (const id of item.sharedSkillRefs) assert.ok(skills.has(id), `unknown shared skill ${id}`);
  }
  const actualExisting = curriculum.paths.filter(item => item.status === 'existing-draft-overlay');
  assert.deepEqual(actualExisting.map(item => [item.id, item.milestones.map(step => step.id)]),
    baseline.paths.map(item => [item.slug, item.steps.map(step => step.id)]), 'legacy identities/order');
  assert.deepEqual(curriculum.paths.filter(item => item.status === 'expansion-curriculum-candidate').map(item => item.id), candidates);
  assert.equal(new Set(curriculum.paths.map(item => item.id)).size, 16);
  for (const route of curriculum.paths) {
    assert.ok(slug.test(route.id) && route.goal, `path identity/goal: ${route.id}`);
    assert.ok(['A', 'B', 'C', 'D', 'E', 'F'].includes(route.batch));
    assert.ok(route.optionalDepth?.length && route.experiencedFollowUps?.length, `depth choices: ${route.id}`);
    assert.ok(fs.existsSync(path.join(root, 'docs/content', route.researchRecord)), route.researchRecord);
    checkSources(route.sourceRefs);
    for (const entry of route.entryRequirements) assert.ok(foundations.has(entry.foundation) && entry.bridge, `entry bridge: ${route.id}`);
    const graph = new Map(route.milestones.map(step => [step.id, step.prerequisites]));
    assert.equal(graph.size, route.milestones.length, `duplicate milestone: ${route.id}`);
    checkGraph(graph, route.id);
    const ids = [...graph.keys()];
    for (const step of route.milestones) {
      assert.ok(slug.test(step.id) && step.title && step.goal, `milestone identity/goal: ${route.id}`);
      checkSources(step.sourceRefs);
      for (const prerequisite of step.prerequisites) {
        assert.ok(ids.indexOf(prerequisite) < ids.indexOf(step.id), `forward prerequisite: ${route.id}/${step.id}`);
        if (step.depth === 'required') assert.equal(route.milestones.find(item => item.id === prerequisite).depth, 'required', 'required work depends on optional work');
      }
      assert.ok(step.groups.length > 0);
      assert.equal(new Set(step.groups.map(group => group.id)).size, step.groups.length, `duplicate group: ${route.id}/${step.id}`);
      for (const group of step.groups) {
        assert.ok(slug.test(group.id) && group.title);
        assert.ok(['required', 'optional'].includes(group.depth));
        assert.ok(group.topics.length > 0 && group.topics.every(topic => typeof topic === 'string' && topic.trim()));
        assert.equal(new Set(group.topics).size, group.topics.length, `duplicate topic: ${route.id}/${step.id}/${group.id}`);
        for (const id of group.entryRequirements || []) assert.ok(foundations.has(id));
      }
      const original = baseline.paths.find(item => item.slug === route.id)?.steps.find(item => item.id === step.id);
      if (original) {
        assert.equal(step.legacyStepId, original.id);
        assert.equal(step.legacyTopicsHash, original.topicsHash, 'legacy topic mapping');
        assert.equal(step.estimatePolicy, 'retain-existing');
      } else {
        assert.equal(step.legacyStepId, null);
        assert.equal(step.estimatePolicy, 'unestimated-until-practice-authored');
        assert.equal(step.activityStatus, 'proposed-not-executed');
      }
    }
  }
  const fde = curriculum.paths.find(item => item.id === 'forward-deployed-engineering');
  assert.ok(!fde.entryRequirements.some(entry => ['ai-applications', 'ml-evaluation'].includes(entry.foundation)), 'blanket FDE AI prerequisite');
  const aiBranch = fde.milestones.flatMap(step => step.groups).find(group => group.id === 'ai-workflow');
  assert.equal(aiBranch.depth, 'optional');
  assert.deepEqual(aiBranch.entryRequirements, ['ai-applications']);
  for (const correction of curriculum.contentCorrections) {
    const route = curriculum.paths.find(item => item.id === correction.path);
    assert.ok(route?.milestones.some(item => item.id === correction.milestone), 'unknown correction target');
    checkSources(correction.sourceRefs);
    assert.equal(correction.stage, '8.3-before-release');
  }
}

function main() {
  const curriculum = readJson('docs/content/roadmap-curriculum.json');
  validate(curriculum);
  // Deliberate corruptions demonstrate that the structural checks can fail.
  const mutations = [
    data => data.paths[0].milestones[0].groups.push(data.paths[0].milestones[0].groups[0]),
    data => data.paths[0].milestones[1].prerequisites.push('missing-step'),
    data => data.foundations[0].prerequisites.push(data.foundations[1].id),
    data => data.paths[0].milestones[0].prerequisites.push(data.paths[0].milestones.at(-1).id),
    data => data.paths[0].sourceRefs.push('unknown-source'),
    data => data.foundations[0].sharedSkillRefs.push('invented-mastery'),
    data => data.paths[0].milestones.pop(),
    data => data.paths.at(-1).entryRequirements.push({ foundation: 'ai-applications', bridge: 'Wrong blanket requirement' }),
    data => { data.paths[0].milestones[0].legacyTopicsHash = 'changed'; },
    data => { data.paths.at(-1).status = 'published'; },
  ];
  for (const mutate of mutations) {
    const altered = structuredClone(curriculum);
    mutate(altered);
    assert.throws(() => validate(altered), 'corruption was accepted');
  }
  // Publication changes readers/routes and the Knowledge manifest, never planner history.
  const publishedReaders = new Set(['client/src/app.routes.jsx', 'client/src/pages/roadmaps/RoadmapDetail.jsx', 'server/src/modules/knowledge/knowledge-manifest.json']);
  for (const [file, expected] of Object.entries(baseline.sourceHashes)) {
    if (publishedReaders.has(file)) continue;
    const text = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
    const actual = crypto.createHash('sha256').update(JSON.stringify(text)).digest('hex');
    assert.equal(actual, expected, `runtime drift: ${file}`);
  }
  const milestones = curriculum.paths.flatMap(item => item.milestones);
  const groups = milestones.flatMap(item => item.groups);
  const registered = readJson('docs/content/CONTENT_REGISTER.json').roadmapCurriculum;
  const content = fs.readFileSync(path.join(root, registered.curriculum), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(registered.contentHash, crypto.createHash('sha256').update(content).digest('hex'), 'draft register drift');
  assert.equal(registered.topicGroups, groups.length);
  assert.equal(registered.sourceRecords, curriculum.sources.length);
  assert.equal(registered.existingPaths, 9);
  assert.equal(registered.candidatePaths, 7);
  assert.equal(registered.existingMilestones, 83);
  assert.equal(registered.candidateMilestones, milestones.length - 83);
  assert.equal(registered.namedTopicEntries, groups.reduce((sum, group) => sum + group.topics.length, 0));
  assert.equal(registered.sharedDraftFoundations, curriculum.foundations.length);
  assert.equal(registered.progressMigration, false);
  assert.equal(registered.runtimeConsumption, true);
  assert.equal(registered.knowledgePublication, true);
  assert.equal(registered.checks.independentReview, 'pending');
  assert.equal(registered.checks.release, 'owner-approved-for-production');
  console.log(JSON.stringify({ paths: curriculum.paths.length, existingMilestones: 83,
    candidateMilestones: milestones.length - 83, groups: groups.length,
    namedTopicEntries: groups.reduce((sum, group) => sum + group.topics.length, 0),
    sources: curriculum.sources.length, foundations: curriculum.foundations.length,
    rejectedMutations: mutations.length, protectedSources: Object.keys(baseline.sourceHashes).length - publishedReaders.size,
    result: 'pass; structure and protected planner sources, no mastery or independent-review claim' }, null, 2));
}

if (require.main === module) main();
module.exports = { validate };

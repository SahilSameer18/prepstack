// Read-only audit by default. --capture creates the original baseline once; never overwrites it.
// No database, environment file, model provider or learner records are loaded.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '../../..');
const baselineFile = path.join(__dirname, 'roadmap-phase80-baseline.json');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const hash = (value) => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const watched = [
  'client/src/data/roadmaps.js', 'client/src/data/planChoices.json',
  'client/src/pages/roadmaps/RoadmapDetail.jsx', 'client/src/pages/roadmaps/roadmapLinks.js',
  'client/src/app.routes.jsx', 'server/src/shared/content/roadmapCatalog.json',
  'server/src/modules/plan/planCatalog.json', 'server/src/modules/plan/roadmapMilestones.js',
  'server/src/modules/plan/planGenerator.js', 'server/src/modules/plan/planAdjust.js',
  'server/src/modules/plan/plan.model.js', 'server/src/modules/learning/topicCatalog.json',
  'server/src/modules/learning/skillCatalog.json', 'server/src/modules/knowledge/knowledge-manifest.json',
];

function checkSavedPlans(data) {
  const generator = require('../../../server/src/modules/plan/planGenerator');
  const { previewChange } = require('../../../server/src/modules/plan/planAdjust');
  for (const road of data.roadmapCatalog) {
    const generated = generator.generatePlan({ generationVersion: 2, goalType: 'role',
      roadmapSlug: road.slug, style: 'one-topic', startDate: '2026-11-17', weeks: 2,
      hoursByWeekday: Array(7).fill(0.5), restDay: null, subjects: [] }, data);
    assert.ok(generated.items.length > 1, road.slug);
    const completed = { ...generated.items[0], doneAt: '2026-11-17T08:00:00Z' };
    const locked = { ...generated.items[1], locked: true, day: '2026-11-19' };
    assert.ok(completed.part && locked.part, `${road.slug}: fixture must exercise split work`);
    const stored = { input: generated.input, startDate: generated.startDate,
      deadline: generated.deadline, coverage: generated.coverage,
      items: [completed, locked, ...generated.items.slice(2)] };
    const original = structuredClone(stored);
    const changedCatalog = structuredClone(data);
    changedCatalog.roadmapCatalog.find(item => item.slug === road.slug).steps[0].topics.unshift('Later curriculum addition');
    const result = previewChange(stored, changedCatalog, '2026-11-18', { type: 'rebuild' }).plan;
    assert.deepEqual(stored, original, `${road.slug}: preview mutated input`);
    assert.deepEqual(result.items.find(item => item.key === completed.key), completed, `${road.slug}: completed history`);
    const kept = result.items.find(item => item.key === locked.key);
    for (const field of ['key', 'ref', 'stepId', 'milestoneId', 'part', 'day', 'locked', 'plannedMinutes']) {
      assert.deepEqual(kept[field], locked[field], `${road.slug}: locked ${field}`);
    }
    assert.ok(!result.items.some(item => item.title.includes('Later curriculum addition')), `${road.slug}: snapshot`);
    assert.equal(new Set(result.items.map(item => item.key)).size, result.items.length, `${road.slug}: duplicate keys`);
  }
  return data.roadmapCatalog.length;
}

async function audit() {
  const { roadmaps } = await import(pathToFileURL(path.join(root, 'client/src/data/roadmaps.js')).href);
  const { loadPlanData, getPlanChoices } = require('../../../server/src/modules/plan/planData');
  const { buildRoadmapCatalog } = require('../../../server/scripts/build-plan-catalogs');
  const data = loadPlanData();
  const manifest = JSON.parse(read('server/src/modules/knowledge/knowledge-manifest.json'));
  assert.deepEqual(data.roadmapCatalog, JSON.parse(JSON.stringify(await buildRoadmapCatalog())));
  assert.deepEqual(JSON.parse(read('client/src/data/planChoices.json')), JSON.parse(JSON.stringify(getPlanChoices())));
  assert.equal(new Set(roadmaps.map(road => road.slug)).size, roadmaps.length);
  let notesLinks = 0;
  let sheetLinks = 0;
  const paths = roadmaps.map(road => {
    assert.equal(new Set(road.steps.map(step => step.id)).size, road.steps.length, road.slug);
    const steps = road.steps.map(step => {
      assert.ok(manifest.chunkIds.includes(`roadmap-${road.slug}#${step.id}`), `${road.slug}/${step.id}: Knowledge ID`);
      for (const entry of step.practice || []) {
        const [group, id] = entry.target.split(':');
        if (entry.kind === 'notes') {
          assert.ok(data.notes[group]?.some(section => section.id === id), `${road.slug}/${step.id}: ${entry.target}`);
          notesLinks++;
        } else {
          assert.equal(entry.kind, 'sheet');
          assert.ok(data.sheets[group]?.topics.some(topic => topic.id === id), `${road.slug}/${step.id}: ${entry.target}`);
          sheetLinks++;
        }
      }
      const projected = data.roadmapCatalog.find(item => item.slug === road.slug).steps.find(item => item.id === step.id);
      assert.ok(projected.from > 0 && projected.to >= projected.from, `${road.slug}/${step.id}: estimate`);
      return {
        id: step.id, topics: step.topics.length, topicsHash: hash(step.topics),
        estimate: { text: step.time, from: projected.from, to: projected.to, unit: projected.unit },
        practice: step.practice || [], resources: step.resources.map(resource => resource.url),
        projectHash: hash(step.project), checkpointHash: hash(step.checkpoint),
      };
    });
    return { slug: road.slug, numericAlias: `/roadmaps/${roadmaps.indexOf(road)}`, duration: road.duration, steps };
  });
  const snapshot = {
    summary: {
      paths: paths.length, steps: paths.reduce((sum, road) => sum + road.steps.length, 0),
      topicSummaries: paths.flatMap(road => road.steps).reduce((sum, step) => sum + step.topics, 0),
      stepsWithPractice: paths.flatMap(road => road.steps).filter(step => step.practice.length).length,
      notesLinks, sheetLinks,
      resourceEntries: paths.flatMap(road => road.steps).reduce((sum, step) => sum + step.resources.length, 0),
      uniqueResourceUrls: new Set(paths.flatMap(road => road.steps.flatMap(step => step.resources))).size,
    },
    paths,
    sourceHashes: Object.fromEntries(watched.map(file => [file, hash(read(file).replace(/\r\n/g, '\n'))])),
  };
  if (process.argv.includes('--capture')) {
    fs.writeFileSync(baselineFile, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
  }
  const baseline = JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
  // Numeric legacy routes depend on roadmap array order. Positional topic IDs need a later migration decision.
  assert.deepEqual(paths.map(road => [road.slug, road.numericAlias, road.steps.map(step => step.id)]),
    baseline.paths.map(road => [road.slug, road.numericAlias, road.steps.map(step => step.id)]));
  const changed = watched.filter(file => baseline.sourceHashes[file] !== snapshot.sourceHashes[file]);
  const preservationScenarios = checkSavedPlans(data);
  console.log(JSON.stringify({ ...snapshot.summary, preservationScenarios, catalogAndPracticeReferences: 'pass',
    legacyIdentities: 'pass', changedSinceBaseline: changed }, null, 2));
  if (changed.length) console.log('Review changes against the original baseline; this check does not certify a migration.');
}

audit().catch(error => { console.error(error.message); process.exitCode = 1; });

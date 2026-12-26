const { it } = require('node:test');
const assert = require('node:assert/strict');
const { buildReadingCatalog } = require('../scripts/build-roadmap-reading.cjs');
const reading = require('../src/shared/content/roadmapReadingCatalog.json');
const planner = require('../src/shared/content/roadmapCatalog.json');
const directory = require('../../client/src/data/roadmapDirectory.json');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

it('public reading export matches all 16 paths while the planner preserves its nine paths', async () => {
  assert.deepEqual(reading, await buildReadingCatalog());
  const { roadmapCatalog } = await import(pathToFileURL(path.join(__dirname, '../../client/src/data/roadmapCatalog.js')).href);
  assert.deepEqual(directory, roadmapCatalog.map(({ slug, title, desc, level, duration, planningSupported, steps, guidance }) =>
    JSON.parse(JSON.stringify({ slug, title, desc, level, duration, planningSupported, audience: guidance.audience, stepCount: steps.length }))));
  assert.equal(reading.length, 16);
  assert.equal(planner.length, 9);
  assert.deepEqual(reading.slice(0, 9).map(path => [path.slug, path.steps.map(step => step.id).sort()]), planner.map(path => [path.slug, path.steps.map(step => step.id).sort()]));
  assert.equal(reading.reduce((sum, path) => sum + path.steps.length, 0), 127);
  assert.ok(reading.find(path => path.slug === 'dsa').steps.find(step => step.id === 'dynamic-programming').topics.some(topic => topic.includes('number of ways')));
});

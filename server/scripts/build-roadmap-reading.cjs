// Export the public reading curriculum without changing planner inputs/history.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const target = path.join(__dirname, '../src/shared/content/roadmapReadingCatalog.json');
const directoryTarget = path.join(__dirname, '../../client/src/data/roadmapDirectory.json');

async function buildReadingCatalog() {
  const source = pathToFileURL(path.join(__dirname, '../../client/src/data/roadmapCatalog.js')).href;
  const { roadmapCatalog } = await import(source);
  return roadmapCatalog.map(roadmap => ({
    slug: roadmap.slug,
    title: roadmap.title,
    audience: roadmap.guidance.audience,
    start: roadmap.guidance.startLabel,
    steps: roadmap.steps.map(step => ({
      id: step.id,
      title: step.title,
      goal: step.goal,
      topics: [...new Set([...step.topics, ...step.groups.flatMap(group => group.topics)])],
      checkpoint: step.checkpoint,
      learning: step.groups.map(group => ({
        title: group.title,
        summary: group.activity.summary,
        topics: group.topics,
        practice: group.activity.practice,
        check: group.activity.check,
        instructions: group.activity.instructions || [],
        reading: group.activity.learn,
        depth: group.depth,
      })),
    })),
  }));
}

if (require.main === module) buildReadingCatalog().then(async data => {
  fs.writeFileSync(target, JSON.stringify(data, null, 2) + '\n');
  const source = pathToFileURL(path.join(__dirname, '../../client/src/data/roadmapCatalog.js')).href;
  const { roadmapCatalog } = await import(source);
  const directory = roadmapCatalog.map(({ slug, title, desc, level, duration, planningSupported, steps, guidance }) => ({
    slug, title, desc, level, duration, planningSupported, audience: guidance.audience, stepCount: steps.length,
  }));
  fs.writeFileSync(directoryTarget, JSON.stringify(directory, null, 2) + '\n');
  console.log(`Exported ${data.length} reading paths; planner catalogues unchanged.`);
}).catch(error => { console.error(error.message); process.exitCode = 1; });

module.exports = { buildReadingCatalog, target, directoryTarget };

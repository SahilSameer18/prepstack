// Public, development-only presentation data. No environment, learner records or providers.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const target = path.join(root, 'client/src/data/roadmapPreview.json');

function buildRoadmapPreview() {
  const curriculum = JSON.parse(fs.readFileSync(path.join(root, 'docs/content/roadmap-curriculum.json'), 'utf8'));
  const foundations = new Map(curriculum.foundations.map(item => [item.id, item.title]));
  const sources = new Map(curriculum.sources.map(item => [item.id, { title: item.title, url: item.url }]));
  return {
    marker: 'development-roadmap-curriculum-v1',
    glossary: curriculum.glossary,
    paths: curriculum.paths.map(item => ({
      slug: item.id,
      title: item.title,
      goal: item.goal,
      candidate: item.status === 'expansion-curriculum-candidate',
      entryRequirements: item.entryRequirements.map(entry => ({ title: foundations.get(entry.foundation), bridge: entry.bridge })),
      backgroundReading: [...new Set(item.sourceRefs.map(id => sources.get(id).url))]
        .map(url => [...sources.values()].find(source => source.url === url)),
      milestones: item.milestones.map(step => ({
        id: step.id, title: step.title, goal: step.goal, depth: step.depth,
        prerequisites: step.prerequisites,
        proposedCheck: step.proposedCheck || null,
        groups: step.groups.map(group => ({
          id: group.id, title: group.title, topics: group.topics, depth: group.depth,
          prerequisites: (group.entryRequirements || []).map(id => foundations.get(id)),
        })),
      })),
    })),
  };
}

function render() {
  return JSON.stringify(buildRoadmapPreview(), null, 2) + '\n';
}

if (require.main === module) {
  fs.writeFileSync(target, render());
  console.log('Exported development roadmap preview; runtime planner catalogs unchanged.');
}

module.exports = { buildRoadmapPreview, render, target };

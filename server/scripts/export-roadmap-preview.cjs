// Owner-approved public presentation data. No environment, learner records or providers.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const target = path.join(root, 'client/src/data/roadmapPreview.json');

function buildRoadmapPreview() {
  const curriculum = JSON.parse(fs.readFileSync(path.join(root, 'docs/content/roadmap-curriculum.json'), 'utf8'));
  const activities = JSON.parse(fs.readFileSync(path.join(root, 'docs/content/roadmap-activities.json'), 'utf8'));
  require('../../docs/content/checks/roadmap-activities-check.cjs').validateActivities(activities, curriculum);
  const foundations = new Map(curriculum.foundations.map(item => [item.id, item.title]));
  const sources = new Map(curriculum.sources.map(item => [item.id, { title: item.title, url: item.url }]));
  return {
    marker: 'roadmap-curriculum-v1',
    glossary: curriculum.glossary,
    paths: curriculum.paths.map(item => ({
      slug: item.id,
      title: item.title,
      goal: item.goal,
      guidance: activities.pathGuidance[item.id],
      candidate: item.status === 'expansion-curriculum-candidate',
      optionalDepth: item.optionalDepth,
      experiencedFollowUps: item.experiencedFollowUps,
      entryRequirements: item.entryRequirements.map(entry => ({ title: foundations.get(entry.foundation), bridge: entry.bridge })),
      backgroundReading: [...new Set(item.sourceRefs.map(id => sources.get(id).url))]
        .map(url => [...sources.values()].find(source => source.url === url)),
      milestones: item.milestones.map(step => ({
        id: step.id, title: step.title, goal: step.goal, depth: step.depth,
        prerequisites: step.prerequisites,
        proposedCheck: step.proposedCheck || null,
        clarification: activities.clarifications[`${item.id}/${step.id}`] || null,
        topicCorrections: activities.topicCorrections[`${item.id}/${step.id}`] || {},
        project: activities.candidateProjects[item.id]?.[step.id] || null,
        groups: step.groups.map(group => ({
          id: group.id, title: group.title, topics: group.topics, depth: group.depth,
          prerequisites: (group.entryRequirements || []).map(id => foundations.get(id)),
          activity: activities.paths[item.id][`${step.id}/${group.id}`],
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
  console.log('Exported public roadmap curriculum; planner catalogues unchanged.');
}

module.exports = { buildRoadmapPreview, render, target };

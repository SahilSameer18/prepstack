import { roadmaps } from './roadmaps.js';
import curriculum from './roadmapPreview.json' with { type: 'json' };

export const roadmapGlossary = curriculum.glossary;

// Public reading uses the approved curriculum. Planner inputs and saved snapshots
// still use roadmaps.js; publishing a path does not create a new scheduling goal.
export const roadmapCatalog = curriculum.paths.map(path => {
  const original = roadmaps.find(item => item.slug === path.slug);
  return {
    ...original,
    slug: path.slug,
    title: path.title,
    desc: original?.desc || path.goal,
    planningSupported: Boolean(original),
    entryRequirements: path.entryRequirements,
    optionalDepth: path.optionalDepth,
    steps: path.milestones.map(milestone => {
      const previous = original?.steps.find(step => step.id === milestone.id);
      return {
        ...milestone,
        ...previous,
        groups: milestone.groups,
        clarification: milestone.clarification,
        topics: previous
          ? previous.topics.map((topic, index) => milestone.topicCorrections[index] || topic)
          : milestone.groups.flatMap(group => group.topics),
        checkpoint: previous?.checkpoint || milestone.project.checks,
        project: previous?.project || milestone.project,
      };
    }),
  };
});

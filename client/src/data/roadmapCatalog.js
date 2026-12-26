import { roadmaps } from './roadmaps.js';
import curriculum from './roadmapPreview.json' with { type: 'json' };

export const roadmapGlossary = curriculum.glossary;

// Public reading evolves separately from planner inputs and saved snapshots.
// Original slugs, step/group IDs and source order remain available for old links.
export const roadmapCatalog = curriculum.paths.map(path => {
  const original = roadmaps.find(item => item.slug === path.slug);
  const guidance = path.guidance || {
    outcome: path.goal,
    audience: path.entryRequirements.map(entry => entry.title).join(' · '),
    startLabel: `Begin with ${path.milestones[0].title}.`,
    bridges: [],
  };
  const steps = path.milestones.map(milestone => {
    const previous = original?.steps.find(step => step.id === milestone.id);
    return {
      ...previous,
      ...milestone,
      desc: previous?.desc || milestone.goal,
      topics: previous
        ? previous.topics.map((topic, index) => milestone.topicCorrections[index] || topic)
        : milestone.groups.flatMap(group => group.topics),
      checkpoint: previous?.checkpoint || milestone.project?.checks || [],
      project: previous?.project || milestone.project,
    };
  });
  return {
    ...original,
    slug: path.slug,
    title: path.title,
    desc: guidance.outcome,
    guidance,
    planningSupported: Boolean(original),
    entryRequirements: path.entryRequirements,
    optionalDepth: path.optionalDepth,
    // This is reading order only. It never rewrites a planner catalogue or item.
    steps: guidance.readingOrder
      ? guidance.readingOrder.map(id => steps.find(step => step.id === id))
      : steps,
  };
});

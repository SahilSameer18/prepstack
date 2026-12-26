// URL fragments select presentation only; they never become progress or planner keys.
export function resolvePreviewSelection(roadmap, hash) {
  let fragment;
  try {
    fragment = decodeURIComponent(hash.replace(/^#/, ''));
  } catch {
    fragment = '';
  }
  const [stepId, groupId] = fragment.split('/');
  const milestone = roadmap.milestones.find(step => step.id === stepId) || roadmap.milestones[0];
  const group = milestone.groups.find(item => item.id === groupId) || null;
  return { milestone, group };
}

export function previewFragment(stepId, groupId) {
  return `#${stepId}${groupId ? `/${groupId}` : ''}`;
}

export function topicDefinitions(group, glossary) {
  const text = `${group.title} ${group.topics.join(' ')}`;
  const words = text.toLowerCase().split(/[^a-z/]+/);
  return Object.entries(glossary).filter(([term]) =>
    words.includes(term.toLowerCase()) || words.includes(`${term.toLowerCase()}s`));
}

// Optional branches stay explorable without interrupting the core route.
export function nextCoreItem(items, currentId) {
  const index = items.findIndex(item => item.id === currentId);
  return index < 0 ? null : items.slice(index + 1).find(item => item.depth !== 'optional') || null;
}

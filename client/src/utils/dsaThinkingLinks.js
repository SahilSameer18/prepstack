import catalog from '../data/dsaThinkingCatalog.json' with { type: 'json' };

// Associations suggest candidates at topic level, never the answer to a problem.
export function thinkingLinks({ sheet, topic, step } = {}) {
  if (!sheet && step === 'interview-practice') return [{
    id: 'rehearsal', label: 'Mixed practice and optional interview rehearsal', to: '/dsa/practice',
  }];
  const topics = sheet
    ? catalog.sheets.find(entry => entry.slug === sheet)?.topics.filter(entry => entry.id === topic) || []
    : step ? catalog.sheets.flatMap(entry => entry.topics.filter(topic => topic.step === step)) : [];
  const ids = new Set(topics.flatMap(entry => entry.patterns));
  return catalog.patterns.filter(entry => ids.has(entry.id)).map(entry => ({
    id: entry.id, label: entry.title, to: `/dsa/thinking/${entry.id}`,
  }));
}

export function thinkingContext(item) {
  if (item?.type === 'dsa') {
    const ref = /^dsa:([^:]+):([^:]+)$/.exec(item.ref || '');
    return ref ? { sheet: ref[1], topic: ref[2] } : { sheet: item.sheet, topic: item.topicId };
  }
  if (item?.type === 'roadmap' && item.ref === 'roadmap:dsa') return { step: item.stepId };
  return {};
}

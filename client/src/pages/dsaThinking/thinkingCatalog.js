import catalog from '../../data/dsaThinkingCatalog.json';

export { catalog };
export const guidePath = (patternId) => `/dsa/thinking/${encodeURIComponent(patternId)}`;
export const practicePath = (taskId) => `/dsa/practice/${encodeURIComponent(taskId)}`;

export function topicsForPattern(patternId) {
  return catalog.sheets.flatMap((sheet) => sheet.topics
    .filter((topic) => topic.patterns.includes(patternId))
    .map((topic) => ({ ...topic, sheet: sheet.slug, sheetTitle: sheet.title })));
}

export function browseTopics({ sheet = '', topic = '', query = '' } = {}) {
  const search = query.trim().toLowerCase();
  return catalog.sheets.filter((entry) => !sheet || entry.slug === sheet)
    .flatMap((entry) => entry.topics
      .filter((entryTopic) => !topic || entryTopic.id === topic)
      .filter((entryTopic) => `${entry.title} ${entryTopic.title}`.toLowerCase().includes(search))
      .map((entryTopic) => ({ ...entryTopic, sheet: entry.slug, sheetTitle: entry.title })));
}

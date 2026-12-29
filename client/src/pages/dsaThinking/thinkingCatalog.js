import catalog from '../../data/dsaThinkingCatalog.json' with { type: 'json' };
import linearManifest from './content/linear/manifest.json' with { type: 'json' };
import advancedManifest from './content/advanced/manifest.json' with { type: 'json' };
import { THINKING_TOPICS, TOPIC_GROUPS, LEGACY_TOPIC_AREAS } from './thinkingTopics';

export { catalog, THINKING_TOPICS, TOPIC_GROUPS };
// Keep JSON metadata outside the lazy loader: Vite strips its import attributes during preload rewriting.
export const guideManifest = [...linearManifest, ...advancedManifest];
export const guidePath = (patternId) => `/dsa/thinking/${encodeURIComponent(patternId)}`;
export const practicePath = (taskId) => `/dsa/practice/${encodeURIComponent(taskId)}`;
export const topicPath = (area) => `/dsa/thinking?area=${encodeURIComponent(area)}`;

export function topicGuidePath(reference, area = '') {
  const topic = THINKING_TOPICS.find(entry => entry.id === area);
  const context = topic ? `?area=${encodeURIComponent(topic.id)}` : '';
  const anchor = reference.variation ? `#subpattern-${encodeURIComponent(reference.variation)}` : '';
  return guidePath(reference.guide) + context + anchor;
}

export function areasForGuide(guideId) {
  return THINKING_TOPICS.filter(area => area.groups.some(id =>
    TOPIC_GROUPS[id].links.some(link => link.guide === guideId)
  ));
}

// Keep old sheet bookmarks useful without restoring the old sheet-browsing interface.
export function legacyBrowseContext(params) {
  const sheetId = params.get('sheet');
  const topicId = params.get('topic');
  const legacy = params.has('view') || Boolean(sheetId || topicId);
  const sheet = catalog.sheets.find(entry => entry.slug === sheetId);
  const sections = browseTopics({ sheet: sheetId || '', topic: topicId || '' });
  const invalid = Boolean((sheetId && !sheet) || (topicId && !sections.length));
  const ids = !invalid && topicId ? LEGACY_TOPIC_AREAS[topicId] || [] : [];
  return { legacy, invalid, sheet, areas: THINKING_TOPICS.filter(area => ids.includes(area.id)) };
}

const searchText = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function searchThinking(query) {
  const words = searchText(query).split(/\s+/).filter(Boolean);
  const matches = value => words.every(word => searchText(value).includes(word));
  if (!words.length) return { topics: [], guides: [] };
  const references = Object.values(TOPIC_GROUPS).flatMap(group =>
    group.links.map(link => ({ ...link, family: group.title }))
  );
  return {
    topics: THINKING_TOPICS.filter(topic => matches(`${topic.title} ${topic.description}`)),
    // One result per canonical guide, even when many topics reference it.
    guides: catalog.patterns.flatMap(pattern => {
      const reference = references.find(link => link.guide === pattern.id && matches(`${link.label} ${link.family}`));
      if (!reference && !matches(`${pattern.title} ${pattern.id}`)) return [];
      return [{ guide: pattern.id, label: reference?.label || pattern.title, variation: reference?.variation }];
    }),
  };
}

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

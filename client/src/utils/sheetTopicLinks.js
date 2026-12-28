// Topic IDs are stable sheet identities. They never replace problem/progress keys.
export function sheetTopicPath(slug, topic) {
  const base = `/dsa/${encodeURIComponent(slug)}`;
  return topic ? `${base}?topic=${encodeURIComponent(topic)}` : base;
}

export function findSheetTopic(topics, topicId) {
  return topicId ? topics.findIndex((topic) => topic.id === topicId) : -1;
}

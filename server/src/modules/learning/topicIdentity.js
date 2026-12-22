const catalog = require('./topicCatalog.json');

// Assigned identity is independent of the current title position in a lesson.
const sections = new Map(catalog.sections.map(section => [section.id, section.topics]));

function findTopicIdentity(sectionId, name) {
  return sections.get(sectionId)?.find(topic => topic.name === name) || null;
}

module.exports = { findTopicIdentity };

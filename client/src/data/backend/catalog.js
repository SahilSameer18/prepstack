import catalog from './catalog.json' with { type: 'json' };

export const backendGroups = catalog;
export const backendTopics = catalog.flatMap(group => group.topics.map(topic => ({ ...topic, groupId: group.id, groupTitle: group.title })));
export const availableBackendTopics = backendTopics.filter(topic => topic.status === 'available');
export const backendTopicPath = slug => `/backend/lessons/${slug}`;
export const firstBackendTopicPath = () => backendTopicPath(availableBackendTopics[0].slug);

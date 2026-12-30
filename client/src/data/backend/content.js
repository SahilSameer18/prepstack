// Topic prose is loaded only by the lazy Backend reader, never by global navigation/SEO.
const modules = import.meta.glob('./lessons/*.json', { eager: true, import: 'default' });
export const backendLessons = Object.fromEntries(Object.values(modules).map(lesson => [lesson.slug, lesson]));

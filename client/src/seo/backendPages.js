import { availableBackendTopics, backendTopicPath } from '../data/backend/catalog.js';
// Phase 14.1 reading is accessible; search-engine publication waits for release review.
const base = { kind: 'static', noindex: true, parent: { name: 'Backend Engineering', path: '/backend' } };
export const backendPages = [
  ['/backend', 'Backend Engineering', 'Understand what your backend is really doing.', 'Follow requests, inspect failures and explain backend decisions. Read worked lessons and explore the remaining course outline.'],
  ['/backend/curriculum', 'Backend Engineering Curriculum', 'One path. The full service in view.', 'Explore eight backend learning groups: available worked lessons, practice and technical sources, with clear outlines for the remaining topics.'],
  ['/backend/lessons/idempotency', 'Idempotency and Safe Retries', 'The order exists. The reply never arrived.', 'Understand lost replies, duplicate protection, atomic local work and recovery across a payment-provider boundary with a clear worked example.'],
  ['/backend/lessons/idempotency/practice', 'Practise Idempotency Decisions', 'What can you safely do next?', 'Explain how to recover an uncertain payment without creating another charge. Compare your reasoning with an ungraded guide and changed conditions.'],
  ['/backend/lessons/idempotency/sources', 'Idempotency Technical Sources', 'Know which promise you are relying on.', 'Read the primary HTTP, AWS, PostgreSQL and Stripe sources behind the idempotency lesson, with provider-specific assumptions and limits.'],
].map(([path, title, h1, description]) => ({ ...base, path, title: `${title} | PrepStack`, h1, description, intro: [description], links: [{ path: '/backend/curriculum', label: 'Backend curriculum' }, { path: '/backend/lessons/idempotency', label: 'Read idempotency' }] }));

for (const topic of availableBackendTopics.filter(item => item.slug !== 'idempotency')) {
  const path = backendTopicPath(topic.slug);
  const description = `Study ${topic.title.toLowerCase()} with worked examples, failure traces, practice and primary technical sources.`;
  for (const [suffix, label] of [['', ''], ['/practice', 'Practice: '], ['/sources', 'Sources: ']]) {
    const rawTitle = `${label}${topic.title}`;
    const pageTitle = rawTitle.length <= 48 ? `${rawTitle} | PrepStack` : `${rawTitle.slice(0, 45).trimEnd()}… | PrepStack`;
    backendPages.push({ ...base, path: path + suffix, title: pageTitle, h1: topic.title,
      description: description.length <= 160 ? description : `Study ${topic.title.toLowerCase()} with clear examples, failure cases and sources.`,
      intro: [topic.question, topic.scope], links: [{ path, label: topic.title }, { path: '/backend/curriculum', label: 'Backend curriculum' }] });
  }
}

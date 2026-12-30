// Phase 14.1 reading is accessible; search-engine publication waits for release review.
const base = { kind: 'static', noindex: true, parent: { name: 'Backend Engineering', path: '/backend' } };
export const backendPages = [
  ['/backend', 'Backend Engineering', 'Understand what your backend is really doing.', 'Follow requests, inspect failures and explain backend decisions. Read the first lesson on idempotency and explore the course outline.'],
  ['/backend/curriculum', 'Backend Engineering Curriculum', 'One path. The full service in view.', 'Explore eight backend learning groups and 34 topic outlines. Idempotency is the first complete lesson; other lessons are being prepared.'],
  ['/backend/lessons/idempotency', 'Idempotency and Safe Retries', 'The order exists. The reply never arrived.', 'Understand lost replies, duplicate protection, atomic local work and recovery across a payment-provider boundary with a clear worked example.'],
  ['/backend/lessons/idempotency/practice', 'Practise Idempotency Decisions', 'What can you safely do next?', 'Explain how to recover an uncertain payment without creating another charge. Compare your reasoning with an ungraded guide and changed conditions.'],
  ['/backend/lessons/idempotency/sources', 'Idempotency Technical Sources', 'Know which promise you are relying on.', 'Read the primary HTTP, AWS, PostgreSQL and Stripe sources behind the idempotency lesson, with provider-specific assumptions and limits.'],
].map(([path, title, h1, description]) => ({ ...base, path, title: `${title} | PrepStack`, h1, description, intro: [description], links: [{ path: '/backend/curriculum', label: 'Backend curriculum' }, { path: '/backend/lessons/idempotency', label: 'Read idempotency' }] }));

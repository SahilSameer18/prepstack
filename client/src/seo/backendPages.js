import { availableBackendTopics, backendTopicPath } from '../data/backend/catalog.js';
import cases from '../data/backend/serviceCaseCatalog.json' with { type:'json' };
// Owner reviewed all Backend notes and explicitly approved publication.
// Explanations are indexable; auxiliary practice/source views remain noindex.
const base = { kind: 'static', noindex: false, parent: { name: 'Backend Engineering', path: '/backend' } };
export const backendPages = [
  ['/backend', 'Backend Engineering', 'Understand what your backend is really doing.', 'Follow requests, inspect failures and explain backend decisions. Read worked lessons, trace decisions and practise changed conditions.'],
  ['/backend/curriculum', 'Backend Engineering Curriculum', 'One path. The full service in view.', 'Explore 34 backend topic families in eight learning groups, with worked lessons, practice and technical sources.'],
  ['/backend/lessons/idempotency', 'Idempotency and Safe Retries', 'The order exists. The reply never arrived.', 'Understand lost replies, duplicate protection, atomic local work and recovery across a payment-provider boundary with a clear worked example.'],
  ['/backend/lessons/idempotency/practice', 'Practise Idempotency Decisions', 'What can you safely do next?', 'Explain how to recover an uncertain payment without creating another charge. Compare your reasoning with an ungraded guide and changed conditions.'],
  ['/backend/lessons/idempotency/sources', 'Idempotency Technical Sources', 'Know which promise you are relying on.', 'Read the primary HTTP, AWS, PostgreSQL and Stripe sources behind the idempotency lesson, with provider-specific assumptions and limits.'],
].map(([path, title, h1, description]) => ({ ...base, noindex:/\/(practice|sources)$/.test(path), path, title: `${title} | PrepStack`, h1, description, intro: [description], links: [{ path: '/backend/curriculum', label: 'Backend curriculum' }, { path: '/backend/lessons/idempotency', label: 'Read idempotency' }] }));

for (const topic of availableBackendTopics.filter(item => item.slug !== 'idempotency')) {
  const path = backendTopicPath(topic.slug);
  const description = `Backend guide: ${topic.title.toLowerCase()}. Follow service decisions, failure recovery, worked examples, practical checks and primary technical sources.`.slice(0,160);
  for (const [suffix, label] of [['', ''], ['/practice', 'Practice: '], ['/sources', 'Sources: ']]) {
    const rawTitle = `${label || 'Backend: '}${topic.title}`;
    const pageTitle = rawTitle.length <= 48 ? `${rawTitle} | PrepStack` : `${rawTitle.slice(0, 45).trimEnd()}… | PrepStack`;
    backendPages.push({ ...base, noindex:Boolean(suffix), path: path + suffix, title: pageTitle, h1: topic.title,
      description,
      intro: [topic.question, topic.scope], links: [{ path, label: topic.title }, { path: '/backend/curriculum', label: 'Backend curriculum' }] });
  }
}
backendPages.push({ ...base, noindex:true, path:'/backend/practice', title:'Backend Service Work | PrepStack', h1:'Investigate. Change. Verify recovery.', description:'Investigate eight backend service cases using tickets, contracts, invented logs and local starter tests. Explain and verify your recovery decisions.', intro:['Eight connected service investigations with local starter files and self-review.'], links:[{path:'/backend/curriculum',label:'Backend curriculum'}] });
for(const item of cases) backendPages.push({ ...base, noindex:true, path:`/backend/practice/${item.slug}`, title:`${item.title.length > 45 ? item.title.slice(0,42)+'…' : item.title} | PrepStack`, h1:item.title, description:`Investigate a backend service boundary with supplied evidence, local starter tests and explained self-review. ${item.title}`.slice(0,160), intro:[item.summary], links:[{path:'/backend/practice',label:'All service cases'}] });

import catalog from '../data/lld/catalog.json' with { type: 'json' };

const available = catalog.guides.filter((guide) => guide.status === 'available');
const titles = [
  'Requirements: Scope and Acceptance | PrepStack',
  'Entities, Values and Invariants | PrepStack',
  'Responsibilities in Low-Level Design | PrepStack',
  'Method Contracts and Repeated Requests | PrepStack',
  'Validation and Safe State Changes | PrepStack',
  'Dependency Injection and Testability | PrepStack',
  'State Machines and Valid Transitions | PrepStack',
  'SOLID Principles with Practical Contracts | PrepStack',
  'Eight Design Patterns and Their Trade-offs | PrepStack',
  'Concurrency, Atomicity and Safe State | PrepStack',
  'Refactoring Without Changing Behavior | PrepStack',
  'Deliver a Clear Low-Level Design Interview | PrepStack',
];
const descriptions = [
  'Learn to turn a vague software problem into clear requirements, acceptance rules and a small testable scope, with Java parking examples.',
  'Understand entities, value objects, identity, equality and invariants through a small Java parking model, worked traces and practical self-checks.',
  'Learn to assign responsibilities, keep state private and avoid conflicting copies of data through a small Java low-level design example.',
  'Define method inputs, results, rejections and repeated-operation behavior with a tested Java interface and clear parking ticket examples.',
  'Learn boundary validation, domain rules and safe state changes with exact integer arithmetic, overflow checks and executable Java examples.',
  'Learn dependency injection without a framework: supply a Java Clock, define exact expiry rules and test time boundaries without sleeping.',
  'Model valid transitions, guards, turns and terminal states through a tested Java game, with simple explanations and a changed-requirement exercise.',
  'Understand all five SOLID principles through concrete contracts, discount policies, behavioral substitution and practical Java design trade-offs.',
  'Compare eight design patterns with simpler alternatives, original Java examples, failure modes and practical questions about when each earns its place.',
  'Trace lost updates, protect compound rules and test selected conflicts with Java monitors, bounded barriers and clear local consistency limits.',
  'Improve Java design while preserving observable behavior. Compare quote policies and LRU implementations using the same explicit contract checks.',
  'Practice a clear design interview loop: clarify requirements, model rules, implement a thin slice, test failures and defend one changed requirement.',
];
const childLinks = available.map((guide) => ({
  path: `/lld/guides/${guide.slug}`,
  label: guide.title,
}));
const base = {
  kind: 'index',
  parent: { name: 'LLD & Machine Coding', path: '/lld' },
  changefreq: 'monthly',
};

export const lldPages = [
  {
    ...base,
    path: '/lld',
    title: 'LLD & Machine Coding: Java Foundations | PrepStack',
    description:
      'Learn low-level design through twelve clear guides and four worked Java cases, with explicit rules, tested references and practical self-review.',
    h1: 'Learn to design software.',
    intro: [
      'Turn a real problem into clear rules, a small model and code you can explain. Twelve guides and four worked cases are available.',
    ],
    links: [
      { path: '/lld/guides', label: 'Explore the foundations' },
      { path: '/lld/cases', label: 'Explore worked cases' },
    ],
    parent: { name: 'Home', path: '/' },
  },
  {
    ...base,
    path: '/lld/guides',
    title: 'Low-Level Design Foundation Guides | PrepStack',
    description:
      'Browse low-level design foundations: requirements, entities, invariants, responsibilities, contracts, validation and testability in simple English.',
    h1: 'Build a foundation.',
    intro: [
      'Learn one idea, see an example, then try a small change. All twelve foundation guides are available.',
    ],
    links: childLinks,
  },
  ...available.map((guide, index) => ({
    ...base,
    path: `/lld/guides/${guide.slug}`,
    title: titles[index],
    description: descriptions[index],
    h1: guide.title,
    intro: [guide.summary],
    links: [
      { path: '/lld/guides', label: 'All foundation guides' },
      { path: '/lld/cases/tic-tac-toe', label: 'Try the first worked case' },
    ],
  })),
  {
    ...base,
    path: '/lld/cases/parking-lot/sample',
    title: 'Parking Allocation: A Java Design Example | PrepStack',
    description:
      'Trace vehicle entry, full-lot rejection and repeated exit in a small Java parking model. Explore ownership, invariants and a final-spot race.',
    h1: 'A spot for one car.',
    intro: [
      'A short teaching example of allocation, not the complete Parking Lot case. Follow one normal request before exploring concurrent entry.',
    ],
    noindex: true,
    links: [
      { path: '/lld/guides/contracts', label: 'Read the entry and exit contract' },
      { path: '/lld/guides/entities-values-invariants', label: 'Understand invariants' },
    ],
  },
  {
    ...base,
    path: '/lld/cases',
    title: 'Worked Low-Level Design Case Studies | PrepStack',
    h1: 'Design real systems.',
    description: 'Study Tic-Tac-Toe, Parking Lot, expense sharing and LRU through clear contracts, object models, tested Java references and case-specific self-review.',
    intro: ['Four worked cases are available. Start with Tic-Tac-Toe or choose the problem you want to understand.'],
    links: catalog.cases.filter((item) => item.status === 'available').map((item) => ({ path: `/lld/cases/${item.slug}`, label: item.title })),
  },
  ...catalog.cases.filter((item) => item.status === 'available').map((item) => ({
    ...base,
    path: `/lld/cases/${item.slug}`,
    title: `${item.title}: Worked Java Design Case | PrepStack`,
    h1: item.title,
    description: `Work through ${item.title}: explicit contracts, object models, tested Java, failure cases and alternatives. Change a requirement and defend your design.`,
    intro: [item.summary, 'Understand, model, implement and test, then change and defend. References run locally; this is not an automatic assessment.'],
    links: [{ path: '/lld/cases', label: 'All worked cases' }, { path: '/lld/guides', label: 'Foundation guides' }],
  })),
  // Assignments remain future work, not indexable completed lessons.
  ...[
    [
      '/lld/practice',
      'Machine Coding Curriculum',
      'Machine-coding assignments are coming soon. Foundation Java examples are available to run locally.',
    ],
  ].map(([path, title, intro]) => ({
    ...base,
    path,
    title: `${title} | PrepStack`,
    h1: title,
    description: intro,
    intro: [intro],
    noindex: true,
    links: childLinks,
  })),
];

import catalog from '../data/lld/catalog.json' with { type: 'json' };

const available = catalog.guides.filter((guide) => guide.status === 'available');
const availableCases = catalog.cases.filter((item) => item.status === 'available');
const availableAssignments = catalog.assignments.filter((item) => item.status === 'available');
const assignmentDescriptions = {
  'snake-ladder': 'Build a Java Snake and Ladder game with explicit turns, movement rules and terminal states. Test deterministic rolls and a changed task.',
  'expense-tracker': 'Practice a Java expense tracker with exact money, validation and consistent totals. Define rejected changes and test boundary cases locally.',
  'parking-lot': 'Build a Java parking lot with clear allocation, ticket and exit rules. Test full capacity, repeated requests and a changed requirement.',
  splitwise: 'Practice Java expense sharing with exact amounts, balances and repeat handling. Test rejected updates and explain a changed requirement.',
  'kv-ttl': 'Build a Java key-value store with explicit expiry rules and an injected clock. Test time boundaries, updates and a changed requirement.',
  logging: 'Practice a Java logging pipeline with levels, formatting and output sinks. Define failures, test behavior and explain a changed requirement.',
  'inventory-reservation': 'Build Java inventory reservations with explicit stock and hold rules. Test expiry, repeated operations and conflicting local requests.',
  'rate-limiter': 'Practice a Java rate limiter with exact time and capacity boundaries. Inject a clock, test repeated requests and compare a changed policy.',
  'job-scheduler': 'Build a Java job scheduler with clear ordering, cancellation and run rules. Test deterministic time and explain a changed requirement.',
  'pub-sub': 'Practice Java publish and subscribe with explicit delivery and listener rules. Test failures, repeated operations and a changed requirement.',
};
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
      'Learn low-level design through twelve guides, eight worked Java cases and ten coding assignments, with clear contracts and practical self-review.',
    h1: 'Learn to design software.',
    intro: [
      'Turn a real problem into clear rules, a small model and code you can explain. Explore twelve guides, eight worked cases and ten coding assignments.',
    ],
    links: [
      { path: '/lld/guides', label: 'Explore the foundations' },
      { path: '/lld/cases', label: 'Explore worked cases' },
      { path: '/lld/practice', label: 'Try a coding assignment' },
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
    description: 'Study eight Java design cases, from games and parking to logging, elevators, rate limits and seat bookings, with clear contracts and self-review.',
    intro: ['Eight worked cases are available. Start with Tic-Tac-Toe or choose the problem you want to understand.'],
    links: availableCases.map((item) => ({ path: `/lld/cases/${item.slug}`, label: item.title })),
  },
  ...availableCases.map((item) => ({
    ...base,
    path: `/lld/cases/${item.slug}`,
    title: `${item.title}: Worked Java Design Case | PrepStack`,
    h1: item.title,
    description: `Work through ${item.title}: explicit contracts, object models, tested Java, failure cases and alternatives. Change a requirement and defend your design.`,
    intro: [item.summary, 'Understand, model, implement and test, then change and defend. References run locally; this is not an automatic assessment.'],
    links: [{ path: '/lld/cases', label: 'All worked cases' }, { path: '/lld/guides', label: 'Foundation guides' }],
  })),
  {
    ...base,
    path: '/lld/practice',
    title: 'Java Machine Coding Assignments | PrepStack',
    h1: 'Build, test and explain.',
    description: 'Practice ten Java machine-coding assignments with clear contracts, guided and independent tasks, local tests and honest manual self-review.',
    intro: ['Choose one of ten versioned coding assignments. Start untimed, test your own implementation locally and explain a changed requirement.'],
    links: availableAssignments.map((item) => ({ path: `/lld/practice/${item.slug}`, label: item.title })),
  },
  ...availableAssignments.map((item) => ({
    ...base,
    parent: { name: 'Machine Coding Assignments', path: '/lld/practice' },
    path: `/lld/practice/${item.slug}`,
    title: `${item.title}: Java Machine Coding | PrepStack`,
    h1: item.title,
    description: assignmentDescriptions[item.slug],
    intro: [item.summary, 'Read the public contract, write and test your own code locally, then use the manual self-review. This is practice, not verified learner evidence.'],
    links: [{ path: '/lld/practice', label: 'All coding assignments' }, { path: '/lld/guides', label: 'Foundation guides' }],
  })),
];

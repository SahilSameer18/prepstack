import catalog from '../data/lld/catalog.json' with { type: 'json' };

const available = catalog.guides.filter((guide) => guide.status === 'available');
const titles = [
  'Requirements: Scope and Acceptance | PrepStack',
  'Entities, Values and Invariants | PrepStack',
  'Responsibilities in Low-Level Design | PrepStack',
  'Method Contracts and Repeated Requests | PrepStack',
  'Validation and Safe State Changes | PrepStack',
  'Dependency Injection and Testability | PrepStack',
];
const descriptions = [
  'Learn to turn a vague software problem into clear requirements, acceptance rules and a small testable scope, with Java parking examples.',
  'Understand entities, value objects, identity, equality and invariants through a small Java parking model, worked traces and practical self-checks.',
  'Learn to assign responsibilities, keep state private and avoid conflicting copies of data through a small Java low-level design example.',
  'Define method inputs, results, rejections and repeated-operation behavior with a tested Java interface and clear parking ticket examples.',
  'Learn boundary validation, domain rules and safe state changes with exact integer arithmetic, overflow checks and executable Java examples.',
  'Learn dependency injection without a framework: supply a Java Clock, define exact expiry rules and test time boundaries without sleeping.',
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
      'Learn low-level design through clear rules, Java examples and practical self-checks. Start with six foundation guides and a parking allocation example.',
    h1: 'Learn to design software.',
    intro: [
      'Turn a real problem into clear rules, a small model and code you can explain. Six foundation guides and a short teaching example are available.',
    ],
    links: [
      { path: '/lld/guides', label: 'Explore the foundations' },
      { path: '/lld/cases/parking-lot', label: 'Parking allocation example' },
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
      'Learn one idea, see an example, then try a small change. Six guides are available; later guides are coming soon.',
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
      { path: '/lld/cases/parking-lot', label: 'Parking allocation example' },
    ],
  })),
  {
    ...base,
    path: '/lld/cases/parking-lot',
    title: 'Parking Allocation: A Java Design Example | PrepStack',
    description:
      'Trace vehicle entry, full-lot rejection and repeated exit in a small Java parking model. Explore ownership, invariants and a final-spot race.',
    h1: 'A spot for one car.',
    intro: [
      'A short teaching example of allocation, not the complete Parking Lot case. Follow one normal request before exploring concurrent entry.',
    ],
    links: [
      { path: '/lld/guides/contracts', label: 'Read the entry and exit contract' },
      { path: '/lld/guides/entities-values-invariants', label: 'Understand invariants' },
    ],
  },
  // The shells are useful for navigation, but do not advertise unfinished cases as indexable lessons.
  ...[
    [
      '/lld/cases',
      'LLD Design Case Studies',
      'Browse the case-study curriculum and the available short parking allocation example.',
    ],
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

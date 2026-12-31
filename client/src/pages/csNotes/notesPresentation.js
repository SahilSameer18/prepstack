import metadata from '../../data/notesPresentation.json';

export const topicId = name => 'topic-' + String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function presentationFor(section) {
  const layout = metadata[section.id];
  const topics = new Set(section.topics.map(topic => topic.name));
  const grouped = {};
  const overview = [];
  for (const diagram of section.diagrams || []) {
    const target = layout?.diagrams[diagram.caption];
    if (topics.has(target)) (grouped[target] ||= []).push(diagram);
    else overview.push(diagram); // Older/newer API payloads stay fully readable.
  }
  return { fields: layout?.fields || {}, grouped, overview };
}

export function outlineOf(section) {
  const view = presentationFor(section);
  const firstDiagramTopic = section.topics.find(topic => view.grouped[topic.name]?.length)?.name;
  return [
    ...(view.overview.length ? [{ id: 'diagrams', label: 'Section diagrams' }] : []),
    { id: 'topics', label: 'Topics', sub: section.topics.flatMap(topic => [
      { id: topicId(topic.name), label: topic.name },
      ...(!view.overview.length && topic.name === firstDiagramTopic ? [{ id: 'diagrams', label: 'Diagram' }] : []),
    ]) },
    { id: 'mistakes', label: 'Common mistakes' },
    { id: 'questions', label: 'Interview questions' },
    { id: 'quiz', label: 'Check yourself' },
    { id: 'keep-going', label: 'Keep going' },
  ];
}

// Subject-level reading links already recorded in the technical source ledgers.
// These are refreshers, not a claim that each link verifies every topic in a section.
export const subjectReferences = {
  os: [{ title: 'OSTEP: processes', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf' }, { title: 'OSTEP: threads', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf' }],
  dbms: [{ title: 'Database System Concepts: introduction', url: 'https://www.db-book.com/slides-dir/PDF-dir/ch1.pdf' }, { title: 'Database System Concepts: relational model', url: 'https://www.db-book.com/slides-dir/PDF-dir/ch2.pdf' }],
  cn: [{ title: 'RFC 1122: Internet communication layers', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' }, { title: 'RFC 8200: IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' }],
  oops: [{ title: 'Java Language Specification: classes', url: 'https://docs.oracle.com/javase/specs/jls/se25/html/jls-8.html' }, { title: 'Java Language Specification: interfaces', url: 'https://docs.oracle.com/javase/specs/jls/se25/html/jls-9.html' }],
  hld: [{ title: 'Google SRE: service-level objectives', url: 'https://sre.google/sre-book/service-level-objectives/' }, { title: 'Google SRE: monitoring distributed systems', url: 'https://sre.google/sre-book/monitoring-distributed-systems/' }],
};

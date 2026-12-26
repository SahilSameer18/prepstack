import { destinations } from '../../data/resume/handbook';

const legacySections = { example: 'examples', habits: 'basics', tools: 'templates' };
const basicIds = ['one-page', 'bullet-formula', 'file-format', 'ats', 'links-profiles'];
const sectionIds = ['contact', 'education', 'skills', 'experience', 'projects', 'honors'];

// Old /resume#example, #habits and #tools bookmarks still open their material.
// An explicit hash wins so an old anchor also works from a query-based view.
export function resolveResumeSection(search, hash = '') {
  const anchor = hash.replace(/^#/, '');
  if (legacySections[anchor]) return legacySections[anchor];
  if (basicIds.includes(anchor)) return 'basics';
  if (sectionIds.includes(anchor)) return 'sections';
  if (destinations.some(item => item.id === anchor)) return anchor;
  const section = new URLSearchParams(search).get('section');
  return destinations.some(item => item.id === section) ? section : 'basics';
}

export function resumeToText(example) {
  return [example.name, example.contact, ...example.sections.flatMap(section => [
    '', section.title.toUpperCase(), ...section.lines,
  ])].join('\n');
}

export function filterExamples(examples, stage, role) {
  // There is guidance, not a falsely relabelled complete example, for 3–4 YOE.
  return examples.filter(example => (stage === 'all' || example.stage === stage)
    && (role === 'all' || example.roles.includes(role)));
}

const cleanPhrase = value => value.trim().replace(/\s+/g, ' ').replace(/[.;]+$/, '');

// Only join the learner's own phrases. Never infer tools, numbers or outcomes.
export function buildBullet({ contribution = '', method = '', purpose = '', measured = '' }) {
  const action = cleanPhrase(contribution);
  if (!action) return '';
  const parts = [action];
  if (cleanPhrase(method)) parts.push(`using ${cleanPhrase(method)}`);
  if (cleanPhrase(purpose)) parts.push(`to ${cleanPhrase(purpose)}`);
  const result = cleanPhrase(measured);
  return `${parts.join(' ')}${result ? `; ${result}` : ''}.`;
}

export const templateFile = (id, extension) => `/resume-templates/prepstack-${id}.${extension}`;

const prose = (values = []) => values.filter((value) => typeof value === 'string' && value.trim());
const publicSections = (sections = []) => sections.filter((section) => !section.reference);

// Use named public fields only. Task forms, hints, answers, references, code and
// learner drafts must not silently enter the crawler's copy as content grows.
export function publicLldContent(pagePath, { guides = {}, cases = {}, assignments = {} } = {}) {
  const parts = (pagePath || '').split('/').filter(Boolean);
  if (parts[0] !== 'lld' || parts.length !== 3) return null;
  const slug = parts[2];
  if (parts[1] === 'guides' && guides[slug]) {
    const guide = guides[slug];
    const sections = publicSections(guide.sections);
    return {
      intro: prose([guide.intro, guide.outcome, ...sections.flatMap((section) => section.paragraphs || [])]),
      heading: 'In this guide',
      items: sections.map((section) => section.title),
    };
  }
  if (parts[1] === 'cases' && cases[slug]) {
    const item = cases[slug];
    const sections = publicSections(item.stages?.understand?.sections);
    return {
      intro: prose([item.intro, ...sections.flatMap((section) => section.paragraphs || [])]),
      heading: 'Understand the public contract',
      items: sections.map((section) => section.title),
    };
  }
  if (parts[1] === 'practice' && assignments[slug]) {
    const item = assignments[slug];
    return {
      intro: prose([item.intro]),
      heading: 'Requirements and invariants',
      items: prose([...(item.requirements || []), ...(item.invariants || [])]),
    };
  }
  return null;
}

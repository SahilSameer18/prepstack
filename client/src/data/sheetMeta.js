// Static presentation data for each DSA sheet (badge, accent colour, source link). Unknown slugs get the default.
const SHEET_META = {
  'blind-75': {
    description: '75 LeetCode problems grouped by topic for interview practice. Use them to compare approaches, explain your reasoning and revisit problems you found difficult.',
    badge: '75 Problems',
    badgeColor: 'text-info bg-info-solid/10 border-info-solid/20',
    accentColor: 'var(--data-blue)',
    sourceName: 'LeetCode Discuss',
    sourceUrl: 'https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions'
  },
  'neetcode-150': {
    description: '150 LeetCode problems grouped by topic. Practise choosing an approach and checking its assumptions. Videos and articles are linked where available.',
    badge: '150 Problems',
    badgeColor: 'text-violet bg-violet-solid/10 border-violet-solid/20',
    accentColor: 'var(--data-purple)',
    sourceName: 'NeetCode.io',
    sourceUrl: 'https://neetcode.io/practice'
  },
  'striver-sde': {
    description: 'Striver\'s SDE sheet as published on takeUforward: handpicked problems in parts, each with its practice page and, for most, his video lecture and an article. A structured path for systematic interview prep.',
    badge: 'Pattern Practice',
    badgeColor: 'text-brand bg-brand/10 border-brand/20',
    accentColor: 'var(--brand)',
    sourceName: 'takeUforward',
    sourceUrl: 'https://takeuforward.org/prep-hub/strivers-180-master-dsa-patterns'
  },
  'striver-a2z': {
    description: 'Striver\'s A-to-Z practice problems, from basic exercises to advanced topics, in his module order. Each problem links to its practice page, with videos and articles where available.',
    badge: 'Beginner Friendly',
    badgeColor: 'text-ok bg-ok-solid/10 border-ok-solid/20',
    accentColor: 'var(--data-green)',
    sourceName: 'takeUforward',
    sourceUrl: 'https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet'
  },
  'love-babbar': {
    description: 'Love Babbar\'s DSA sheet, based on the GeeksforGeeks list. Questions are grouped by topic, with articles where available. Repeated problem links count once within this sheet.',
    badge: 'Topic Practice',
    badgeColor: 'text-pink bg-pink-solid/10 border-pink-solid/20',
    accentColor: 'var(--data-pink)',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/dsa/dsa-sheet-by-love-babbar/'
  },
};

export const getSheetMeta = (slug) =>
  SHEET_META[slug] || {
    description: 'DSA problems grouped by topic for practice and revision.',
    badge: 'Practice Sheet',
    badgeColor: 'text-muted bg-ink/5 border-ink/10',
    accentColor: 'var(--brand)',
    sourceName: 'Official Source',
    sourceUrl: '#'
  };

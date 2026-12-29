import { modules } from '../data/sql/modules.js';

const base = {
  kind: 'index',
  parent: { name: 'SQL', path: '/sql' },
  changefreq: 'monthly',
};
const lessonLinks = modules.map((item) => ({
  path: `/sql/learn/${item.slug}`,
  label: item.title,
}));

export const sqlPages = [
  {
    ...base,
    path: '/sql',
    title: 'Learn SQL: Think in Tables | PrepStack',
    h1: 'Read the data. Think in tables.',
    description: 'Learn SQL through fourteen clear modules with PostgreSQL examples, input tables, checked results and questions that explain common mistakes.',
    intro: ['Start with reading rows, then work through joins, windows, safe changes and transactions. Run the worked examples locally.'],
    links: [{ path: '/sql/learn', label: 'Start learning SQL' }],
  },
  {
    ...base,
    path: '/sql/learn',
    title: 'SQL Learning Path: Fourteen Modules | PrepStack',
    h1: 'One clear path. Start here.',
    description: 'Follow fourteen SQL lessons from SELECT and NULL to joins, window functions, query plans and safe transactions, with checked PostgreSQL examples.',
    intro: ['Follow the modules in order or choose the idea you need. Each lesson includes worked data, a checkpoint and a changed requirement.'],
    links: lessonLinks,
  },
  ...modules.map((item) => ({
    ...base,
    parent: { name: 'SQL learning path', path: '/sql/learn' },
    path: `/sql/learn/${item.slug}`,
    title: `${item.title} | PrepStack`,
    h1: item.title,
    description: `Study ${item.title.toLowerCase()} with clear PostgreSQL examples, checked query results, common mistakes and interview follow-ups.`,
    intro: [item.goal],
    links: [{ path: '/sql/learn', label: 'All SQL lessons' }],
  })),
  {
    ...base,
    path: '/sql/practice',
    noindex: true,
    title: 'SQL Practice: What Is Available | PrepStack',
    h1: 'Make the query make sense.',
    description: 'Use worked SQL examples and changed requirements in the learning path now. The separate SQL exercise collection is not available yet.',
    intro: ['The learning modules are available. Standalone SQL exercises are a separate, unfinished batch.'],
    links: [{ path: '/sql/learn', label: 'Open the learning path' }],
  },
];

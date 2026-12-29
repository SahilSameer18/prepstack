import { modules } from '../data/sql/modules.js';
import practiceCatalog from '../data/sql/practiceCatalog.json' with { type: 'json' };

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
    title: 'SQL Practice: 25 Original Exercises | PrepStack',
    h1: 'Make the query make sense.',
    description: 'Practise 25 original PostgreSQL exercises, from filtering and joins to safe writes and transactions, with sample data, hints and local downloads.',
    intro: ['Choose one of eight foundation, nine intermediate and eight advanced questions. Work locally and compare your results.'],
    links: practiceCatalog.map((item) => ({ path: `/sql/practice/${item.slug}`, label: item.title })),
  },
  ...practiceCatalog.map((item) => ({
    ...base,
    parent: { name: 'SQL practice', path: '/sql/practice' },
    path: `/sql/practice/${item.slug}`,
    title: `${item.title} | PrepStack`,
    h1: item.title,
    description: `Practise SQL with ${item.title.toLowerCase()}: sample data, expected results, progressive hints, local files and explained solutions.`,
    intro: [item.summary, 'Use PostgreSQL locally. Self-review is not automatic grading or saved completion.'],
    links: [{ path: '/sql/practice', label: 'All SQL exercises' }],
  })),
];

import { availableBackendTopics, backendTopicPath } from './backend/catalog.js';
import backendCases from './backend/serviceCaseCatalog.json' with { type:'json' };
import { modules as sqlModules } from './sql/modules.js';
import sqlPracticeCatalog from './sql/practiceCatalog.json' with { type: 'json' };
import lldCatalog from './lld/catalog.json' with { type: 'json' };
import roadmapCatalog from "./roadmapDirectory.json" with { type: 'json' };
import thinkingCatalog from './dsaThinkingCatalog.json' with { type: 'json' };

// Only implemented public destinations have links. Unbuilt modules stay Upcoming.
export const NAVIGATION_GROUPS = [
  { name: "DSA", links: [
    { label: "DSA Thinking", to: "/dsa/thinking", description: "Learn how to approach a problem", aliases: "patterns problem solving how to solve problems pattern recognition" },
    { label: "DSA Sheets", to: "/dsa", description: "Practise curated problems" },
  ] },
  { name: "Learn", links: [
    { label: "CS Notes", to: "/notes", description: "Understand core CS concepts", aliases: "computer science fundamentals database indexes DBMS networking operating systems" },
    { label: "Roadmaps", to: "/roadmaps", description: "Choose your learning path" },
    { label: "SQL", to: "/sql", description: "Learn with worked SQL queries" },
    { label: "LLD & Machine Coding", to: "/lld", aliases: "low level design OOD Java machine coding", description: "Design and build small apps" },
    { label: "Backend Engineering", to: "/backend", description: "Think in any language" },
  ] },
  { name: "Practice", links: [
    { label: "DSA reasoning practice", to: "/dsa/practice", description: "Try guided questions or a mixed set", aliases: "guided mixed structured activities independent reasoning" },
    { label: "SQL practice", to: "/sql/practice", description: "Write queries and inspect the results", aliases: "queries exercises PostgreSQL" },
    { label: "LLD practice", to: "/lld/practice", description: "Build from a clear problem and contract", aliases: "low level design machine coding assignments Java" },
    { label: "Backend service work", to: "/backend/practice", description: "Investigate failures and explain your decisions", aliases: "backend engineering connected practice incidents investigations" },
    { label: "DebugLab", description: "Practise finding and fixing bugs" },
  ] },
  { name: "Career", links: [
    { label: "Role Analyzer", to: "/analyzer", description: "Compare your resume with a job" },
    { label: "Project Ideas", to: "/ai-projects", aliases: "AI projects", description: "Find an idea for your stack" },
    { label: "Behavioral Prep", to: "/behavioral", description: "Practise explaining your work" },
    { label: "Resume Guide", to: "/resume", description: "Write a clear, focused resume" },
  ] },
];

// Sheets must not also appear active while reading Thinking or doing its practice.
export function isDestinationActive(pathname, destination) {
  if (destination === "/dsa") {
    return (pathname === "/dsa" || pathname.startsWith("/dsa/")) &&
      !/^\/dsa\/(thinking|practice)(\/|$)/.test(pathname);
  }
  if (destination === "/dsa/thinking" && /^\/dsa\/practice(\/|$)/.test(pathname)) return true;
  return pathname === destination || pathname.startsWith(destination + "/");
}

// Practice routes are nested under their learning module. The most specific
// registered destination owns the top-level highlight, so only one group wins.
export function activeNavigationGroup(pathname) {
  let selected;
  for (const group of NAVIGATION_GROUPS) {
    for (const link of group.links) {
      if (link.to && (pathname === link.to || pathname.startsWith(link.to + '/'))
        && (!selected || link.to.length > selected.to.length)) {
        selected = { name: group.name, to: link.to };
      }
    }
  }
  return selected?.name;
}

// Every page someone might want to reach, so a few letters find it (the 404 "Jump to" box and the Ctrl+K box share this list).
export const DESTINATIONS = [
  { label: "My plan", to: "/my-plan" },
  ...NAVIGATION_GROUPS.flatMap(group => group.links.filter(link => link.to)),
  ...thinkingCatalog.patterns.map(pattern => ({
    label: `DSA Thinking: ${pattern.title}`,
    to: `/dsa/thinking/${encodeURIComponent(pattern.id)}`,
    aliases: pattern.id.replaceAll('-', ' '),
  })),
  { label: 'DSA Thinking: Start learning', to: '/dsa/thinking/start', aliases: 'basics refresh starting check' },
  { label: 'DSA saved practice', to: '/dsa/thinking/progress', aliases: 'reasoning attempt history' },
  ...[["Blind 75", "blind-75"], ["NeetCode 150", "neetcode-150"], ["Striver SDE", "striver-sde"], ["Striver A2Z", "striver-a2z"], ["Love Babbar", "love-babbar"]]
    .map(([name, slug]) => ({ label: `DSA sheet: ${name}`, to: `/dsa/${slug}` })),
  ...[["Operating Systems", "os"], ["DBMS", "dbms"], ["Computer Networks", "cn"], ["OOP in Java", "oops"], ["System Design", "hld"]]
    .map(([name, slug]) => ({ label: `Notes: ${name}`, to: `/notes/${slug}` })),
  ...roadmapCatalog.map((r) => ({ label: `Roadmap: ${r.title}`, to: `/roadmaps/${r.slug}` })),
  ...lldCatalog.guides.filter(guide => guide.status === 'available').map(guide => ({ label: `LLD: ${guide.title}`, to: `/lld/guides/${guide.slug}` })),
  ...lldCatalog.cases.filter(item => item.status === 'available').map(item => ({ label: `LLD: ${item.title}`, to: `/lld/cases/${item.slug}` })),
  ...lldCatalog.assignments.filter(item => item.status === 'available').map(item => ({ label: `LLD practice: ${item.title}`, to: `/lld/practice/${item.slug}` })),
  ...sqlModules.map(item => ({ label: `SQL: ${item.title}`, to: `/sql/learn/${item.slug}`, aliases: item.slug.replaceAll("-", " ") })),
  ...sqlPracticeCatalog.map(item => ({ label: `SQL exercise: ${item.title}`, to: `/sql/practice/${item.slug}`, aliases: item.skills.join(' ') })),
  ...availableBackendTopics.map(topic => ({ label: `Backend: ${topic.title}`, to: backendTopicPath(topic.slug), aliases: `${topic.slug.replaceAll('-', ' ')} ${topic.slug === 'idempotency' ? 'duplicate protection lost response recovery' : ''}` })),
  ...backendCases.map(item => ({ label:`Backend case: ${item.title}`, to:`/backend/practice/${item.slug}`, aliases:item.slug.replaceAll('-', ' ') })),
  { label: "Dashboard", to: "/dashboard" },
  { label: "Profile", to: "/profile" },
  { label: "Privacy policy", to: "/privacy" },
  { label: "Terms of use", to: "/terms" },
];

// Words typed -> the matching pages (every word must appear in the label)
export const matchDestinations = (query, limit = 6) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length ? DESTINATIONS.filter((d) => words.every((w) => `${d.label} ${d.aliases || ""}`.toLowerCase().includes(w))).slice(0, limit) : [];
};

# Roadmap source notes: Frontend Development (11 Nov 2026)

Facts are restated in our own words. All pages below loaded (HTTP 200) on 11 Nov 2026 and `npm run check:links` showed no broken link for this roadmap. Where a fetch tool gave only a summary of a long page, the claim is marked in `SOURCES.md` as "summary". Time ranges, goals and checkpoints are our estimates and opinions, not facts from the pages.
Status: read by us; two AI reviewers (not an outside reader) read the steps against this file. Written for a non-technical reader (owner rule, 11 Nov 2026).

## Steps (topics follow the headings and sections of the pages listed under each step)

### internet-web-fundamentals: Internet & Web Fundamentals
- Pages used: How the web works – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works>; Overview of HTTP – MDN <https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview>
- In-app practice: cn:cn-key-flows, cn:cn-http-https-tls, cn:cn-dns-email
- Time 8 to 12 hours: our estimate
- Project: Frontend

### html-basics: HTML Basics
- Pages used: Structuring content with HTML – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content>; Accessibility on the web – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility>
- Time 10 to 20 hours: our estimate
- Project: Frontend

### css-advanced: CSS Advanced
- Pages used: CSS layout – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout>; Basic concepts of flexbox – MDN <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox>; CSS styling basics – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics>
- Time 25 to 40 hours: our estimate
- Project: Frontend

### javascript-core: JavaScript Core
- Pages used: Dynamic scripting with JavaScript – MDN <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting>; The Modern JavaScript Tutorial <https://javascript.info/>
- In-app practice: cn:cn-http-https-tls
- Time 40 to 60 hours: our estimate
- Project: Frontend

### react-basics: React Basics
- Pages used: Quick Start – React docs <https://react.dev/learn>; Thinking in React – React docs <https://react.dev/learn/thinking-in-react>
- Time 25 to 40 hours: our estimate
- Project: React

### react-advanced: React Advanced
- Pages used: Built-in React Hooks – React docs <https://react.dev/reference/react/hooks>; Installation – React Router docs <https://reactrouter.com/start/data/installation>; React Testing Library – Testing Library docs <https://testing-library.com/docs/react-testing-library/intro/>
- Time 30 to 45 hours: our estimate
- Project: React

### css-frameworks: CSS Frameworks
- Pages used: Installing Tailwind CSS with Vite – Tailwind docs <https://tailwindcss.com/docs/installation>; Responsive design – Tailwind docs <https://tailwindcss.com/docs/responsive-design>; Dark mode – Tailwind docs <https://tailwindcss.com/docs/dark-mode>
- Time 10 to 20 hours: our estimate
- Project: React

### nextjs: Next.js
- Pages used: Getting Started – Next.js docs <https://nextjs.org/docs/app/getting-started>; Learn Next.js <https://nextjs.org/learn>
- Time 30 to 45 hours: our estimate
- Project: Next.js

### production-deployment: Production & Deployment
- Pages used: Vercel Documentation <https://vercel.com/docs>; Understanding GitHub Actions – GitHub docs <https://docs.github.com/en/actions/get-started/understand-github-actions>; Web Vitals – web.dev <https://web.dev/articles/vitals>
- In-app practice: cn:cn-system-design-concepts, cn:cn-http-https-tls
- Time 15 to 25 hours: our estimate
- Project: Next.js

## Not read, unverified, or removed
- Kaggle and Khan Academy style JS-rendered pages were not used. javascript.info was read for its contents page only.
- Removed resources: freeCodeCamp, W3Schools, roadmap.sh, CS50 web, Flexbox Froggy / CSS Grid Garden (games, not re-read), Kevin Powell and other YouTube channels/playlists, Scrimba, Odin Project, Kent C. Dodds hooks article (404), reactrouter.com/en/main (404), styled-components (not re-read), Next.js YouTube video.
- Next.js: "SSR and static rendering" are not named on the pages read (the getting-started index lists server and client components, fetching, caching, revalidating, route handlers, deploying); the step uses those names. Next.js docs pages carry no licence line.
- Core Web Vitals thresholds (2.5 s, 200 ms, 0.1) are on the web.dev page but are not repeated in the step.
- Vercel, Next.js, React, Tailwind, GitHub docs: copyright notices, no open licence stated; restated only.

## Terms of use
MDN: Creative Commons. Wikipedia: CC BY-SA 4.0. OWASP: CC BY-SA 4.0. Python docs: PSF licence. scikit-learn: BSD. FastAPI: MIT. Other sites: copyright notices with no open licence; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P01 — [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/)**: Module outline: web standards, HTML/CSS/JS, accessibility, Git and extensions; not every linked chapter.
- **P02 — [MDN JavaScript fundamentals](https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/)**: JavaScript topic outline and learning outcomes; source selection, not executed exercises.
- **P06 — [Thinking in React](https://react.dev/learn/thinking-in-react)**: Component hierarchy, state selection and data flow; no sample execution.
- **P07 — [React Effects guidance](https://react.dev/learn/you-might-not-need-an-effect)**: External-system synchronization versus derived state/event handling; not an API-version compatibility check.
- **P23 — [TypeScript Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)**: Basic types, arrays/objects, functions and unions; not full advanced type-system coverage.
- **P26 — [Next.js React Foundations](https://nextjs.org/learn/react-foundations)**: HTML/CSS/JS prerequisites and progression through React to framework use; no requirement that all frontend roles use Next.js.

### Resulting curriculum decisions

- Replace broad JavaScript summaries with nine explicit groups; keep variables/types, scope/closures, DOM/events and asynchronous work distinct.
- Separate React state/derived values from Effects. Add accessibility/testing and a TypeScript bridge without making every optional framework a beginner prerequisite.
- CSS Frameworks and Next.js are optional branches in this draft, not prerequisites for basic production delivery.

The [Frontend Development draft](../roadmap-curriculum.json) uses design key `frontend` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.

Additional exact wording checks (same access date):

- **P35 — [Web Vitals](https://web.dev/articles/vitals)**: Loading/interactivity/layout-stability metrics and lab/field distinction; no app performance measurement.

The structured overlay records wording corrections for 8.3; unchanged runtime summaries are not claimed fixed by this research phase.

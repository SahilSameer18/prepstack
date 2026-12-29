# PrepStack — Global Navigation, Onboarding & Dashboard Fix

**29 December scope sync:** the active destination map excludes standalone JavaScript & TypeScript and Interview Simulations, removed with Phases 13 and 12/12A. Phase 14 Backend Engineering is language-independent. The owner subsequently authorised the matching navbar change. The shared desktop/mobile destination map now removes those two retired labels and describes Backend Engineering as language-independent. Existing styles, animations and routes remain intact. The approved [Phase 14 outline](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14) has eight pillars / 32 topics; its lessons remain unbuilt.


**Publication update — 26 December 2026:** the owner approved all implemented content for production. DSA Thinking is now a public header/footer/search destination; the production preview/Upcoming hold for this implemented module is superseded. Its 35 guides and 105 manual tasks retain existing IDs and help semantics. Other unbuilt tools remain Upcoming. No new presentation redesign is included. [Current execution](../../BUILD_CHECKLIST.md#current-execution) and [release verification](../../TESTING.md#production-publication-readiness--26-december-2026) control current status; dated draft-only statements below are historical.

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Status:** Navigation N1–N4 technically complete locally, 26 December 2026; owner review/publication, live/device checks and broader onboarding/dashboard proposals remain pending
**Baseline:** GitHub commit `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`
**Owner principle:** Make everything easy to understand. Nobody should feel confused or lost.
**Execution:** current navigation update N1–N4 in BUILD_CHECKLIST.md; remaining shared content experience in Phase 9, retrieval in 10C and dashboard in 10D. Homepage/onboarding redesign remains separate.

## 1. Executive decision

PrepStack must feel like one preparation platform rather than a directory of unrelated tools. Organize destinations around learner intentions, preserve existing routes and progress, and make the next action clear. Do not replace the deterministic planner, build a second recommendation engine, introduce a mandatory onboarding questionnaire, or add paid infrastructure. This document supplements the 16-phase master roadmap; it does not renumber it or authorize publication.

Success means a first-time learner can explain where they are, what they can do, why it matters, and how to continue without assistance. An experienced learner should still be able to jump directly to a specific topic or tool. Premium visual design should reinforce clarity rather than compete with content.

## 2. Evidence and research

### Repository evidence

The preceding audit inspected the following files at the pinned revision. Reopen them at implementation because local work may be newer.

- [Navbar](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/components/Navbar.jsx): four primary links (My plan, DSA Sheets, Roadmaps, Role Analyzer); Explore contains CS Notes, AI Projects, Behavioral Prep, Resume Guide. Desktop navigation appears at xl; smaller widths use a collapsible menu. Escape and outside-click handling exist.
- [MainLayout](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/layout/MainLayout.jsx): shared navbar, footer, command palette, route transition and suspense fallback.
- [Routes](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/app.routes.jsx): public DSA, notes, roadmaps, behavioral and plan preview; protected study, projects, analyzer, dashboard, profile and resume. DSA Thinking is development-only at this revision.
- [Dashboard](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/pages/Dashboard/UnifiedDashboard.jsx): shared planner model, four tabs, eager reads, activity-dependent greeting and first-step card.
- [Command palette](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/components/CommandPalette.jsx): local destinations plus semantic search, 450 ms debounce, four-character threshold, abort controller, keyboard interaction.
- [FirstStepCard](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/components/plan/FirstStepCard.jsx): shared plan creation guidance.
- [Onboarding tests](https://github.com/SahilSameer18/prepstack/blob/ff346855/client/e2e/onboarding.spec.js): plan-first homepage, return destinations, new/returning users, service failure, small screens and authentication scenarios. These definitions were inspected, not executed during this audit.
- [Product charter](https://github.com/SahilSameer18/prepstack/blob/ff346855/direction/whole/PREPSTACK_PRODUCT_CHARTER.md), [Master roadmap](https://github.com/SahilSameer18/prepstack/blob/ff346855/direction/whole/PREPSTACK_MASTER_ROADMAP.md), [Module implementation plans](https://github.com/SahilSameer18/prepstack/blob/ff346855/direction/whole/MODULE_IMPLEMENTATION_PLANS.md): central planner, dashboard next action, Phase 9 content experience, Phase 10D adaptive work, broader homepage/onboarding explicitly deferred.

### External research checked for this document

| Source | Design implication |
|---|---|
| [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) | Use familiar words, clear status, reversible actions, consistent controls and contextual guidance. |
| [NN/g complex applications](https://www.nngroup.com/articles/usability-heuristics-complex-applications/) | Make common destinations recognizable while retaining shortcuts for experienced users. |
| [W3C disclosure navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) | Use ordinary links and disclosure buttons, not application-menu roles for normal site navigation; test keyboard and assistive technology behavior. |
| [W3C tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) | Associate tabs with panels and support appropriate focus and activation behavior. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Target AA, including focus visibility, reflow and target sizing. Prefer 44px primary touch controls as a product standard; AA minimum target criterion is 24px with exceptions. |

These sources support design principles, not proof that the proposed four-category navigation is optimal for PrepStack. Validate labels and journeys with learners. No competitor hands-on comparison or new live visual audit was performed for this document.

## 3. Findings and priorities

| ID | Finding | Priority | Evidence status |
|---|---|---|---|
| NAV-01 | CS Notes hidden in Explore while Role Analyzer is primary | P1 | Confirmed structure; usability impact hypothesis |
| NAV-02 | Flat feature-first navigation will become crowded | P1 | Design risk |
| NAV-03 | Navbar, footer and search maintain destinations separately | P1 | Source observation; inventory before refactor |
| ONB-01 | First-step card on DSA tab depends on unrelated project/report reads | P0 guidance | Confirmed conditional; reproduce |
| ONB-02 | No-plan default is DSA rather than goal-neutral guidance | P1 | Confirmed behavior; proposed change |
| DASH-01 | My Plan and Dashboard expose overlapping study entry points | P1 | Confirmed shared component, not duplicate scheduler |
| DASH-02 | DSA, project and report reads start on dashboard mount | P1 | Confirmed; measure cost before optimizing |
| DASH-03 | URL tab updates replace history despite comment about Back | P2 | Confirmed code; desired history policy needs decision |
| SEARCH-01 | Previous semantic results may remain selectable for new query | P1 | Source-level race risk; reproduce with delayed requests |
| UX-01 | Future cross-module evidence and consistent orientation | P1 | Planned capability, not current defect |

## 4. Non-negotiable product rules

1. One scheduler, one source of plan truth, one shared evidence contract.
2. Public content remains public; no unnecessary account gates. Preserve existing protected tool boundaries until explicitly reviewed.
3. Never display unreleased modules as working features. Development-only DSA Thinking remains gated until publication checks pass.
4. Keep canonical URLs, deep links, content IDs, progress, saved reports, history, privacy and legal pages intact.
5. Preserve accessible theme, keyboard shortcuts, authentication return paths and error recovery.
6. One primary next action per screen; advanced controls available on demand.
7. No fabricated readiness scores, progress, recommendations or AI-generated evidence.
8. No mandatory AI call, new paid service or background AI dependency for navigation or onboarding.
9. Do not sacrifice accessibility or loading performance for animation.
10. Preserve original master plan and prior corrective plans. Record any approved supersession explicitly.

## 5. Target information architecture

### Navigation phase 1 — final map

The owner started phase 1 of the four-part navigation update on 25 December 2026. This section owns the destination map. [Current execution](../../BUILD_CHECKLIST.md#current-execution) alone tracks implementation. These navigation phases are small delivery slices, not replacements for the original master phase identifiers; 12/12A and 13 were subsequently removed from active scope. The earlier Learn/Practice/Career-only arrangement is superseded by this map; current and future DSA destinations stay together.

Desktop: **My Plan · DSA · Learn · Practice · Career · Search**, plus a direct **Dashboard** entry when signed in and **Account** (or existing sign-in controls). Mobile uses the same order and labels in the existing menu. The logo retains its Home destination. No new global sidebar or mobile bottom bar in this update.

| Area | Destination | Short description | Existing route | Availability / access |
|---|---|---|---|---|
| My Plan | My Plan | Organise preparation around your available time | `/my-plan`; study at `/my-plan/study` | Public builder/preview; personal study requires sign-in |
| DSA | DSA Thinking | Learn how to approach unfamiliar coding problems | `/dsa/thinking` | Local development: **Preview** link. Production: text under **Upcoming**, without a link, until publication is approved |
| DSA | DSA Sheets | Find practice problems and track your progress | `/dsa` | Existing public reading route; saving progress requires sign-in |
| Learn | CS Notes | Understand OS, DBMS, Networks, Java OOP and System Design | `/notes` | Existing public route |
| Learn | Roadmaps | Find what to learn and in which order | `/roadmaps` | Existing public route; replacement previews remain local and clearly separate |
| Learn | SQL | Learn SQL through explanations, worked queries and exercises | Not assigned | **Upcoming** |
| Learn | LLD & Machine Coding | Learn design concepts, study cases and practise implementation | Not assigned | **Upcoming** |
| Learn | Backend Engineering | Learn how to think like a backend engineer, in any language | Not assigned | **Upcoming Phase 14**; distinct from the existing Backend roadmap; no Phase 13 prerequisite |
| Practice | DebugLab | Practise finding and fixing bugs | Not assigned | **Upcoming** |
| Career | Role Analyzer | Compare a job description with your resume evidence | `/analyzer` | Existing protected route |
| Career | Project Ideas | Find a worthwhile project and an approach to building it | `/ai-projects` | Existing protected route; blueprint upgrade remains later scope |
| Career | Behavioral Prep | Prepare clear answers about your experiences | `/behavioral` | Existing public route |
| Career | Resume Guide | Present your genuine experience clearly | `/resume` | Existing protected route; no access-policy change |
| Dashboard | Dashboard | Return to your work and saved material | `/dashboard` | Direct entry when signed in; existing dashboard remains unchanged |
| Account | Profile | Manage your profile and account | `/profile` | Existing protected route; preserve theme, security and sign-out controls |
| Search | Search | Find available modules and published content | Existing search control | No separate route or automatic AI call is added |

“Existing route” means confirmed in the local route definitions, not a fresh live-site verification. Guides, sheet details, Notes subjects/sections, individual Roadmaps, saved ideas and reports retain their existing nested URLs. Existing `/dsa/thinking/:patternId`, `/dsa/practice` and `/dsa/practice/:taskId` routes remain unchanged. Independent DSA practice belongs to DSA Thinking, not a duplicate entry under Practice.

### Learning and practice within SQL and LLD

SQL and LLD are teaching-and-practice modules, not question banks. SQL Phase 5.0 research/audit and its UI are approved; the existing eight DBMS SQL topics stay intact, and 14 learning modules / 25 exercises remain unimplemented. Follow the [canonical five-subphase SQL plan](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#sql-phase-5). Phase 6 is complete and owner-approved for release: 12 guides / eight cases / ten assignments. Their single navigation homes are under **Learn**; Practice is a tab inside each module, not a second top-level home. Preserve shared navbar/theme/animations, content depth, identities and progress; do not add a live SQL destination before implementation.

### Upcoming and preview rules

- Group unreleased destinations under one **Upcoming** heading within the relevant menu, with short visible descriptions. Do not repeat badges on every future row, promise dates or use “Planned” in learner-facing navigation.
- Upcoming rows are descriptive text, not links, disabled launch buttons, `#` targets or invented routes. The Practice menu itself can open to show its Upcoming section even before a practice module is released.
- Local DSA Thinking has a working Preview entry. Its production route currently renders NotFound; never expose that as a working link. The eventual publication must enable route, navigation, search eligibility and metadata together under the existing release gates.
- Navigation is public; protected destinations continue through the existing sign-in/return flow. Do not request private data just to display the menu.
- Upcoming entries are not selectable working results in command search or the 404 destination list. Future routes are chosen when those modules are implemented. Footer updates preserve legal, social and contact destinations.
- Preserve canonical links and saved data. Navigation grouping never implies progress synchronisation or mandatory module integration. Project Ideas stays independently useful; My Plan owns all scheduling.
- Active highlights distinguish DSA Thinking/practice from DSA Sheets, and keep Roadmaps separate. Visiting `/dsa/thinking/...` must not highlight DSA Sheets merely because both start with `/dsa`.

### Release-aware navigation map

Use the single table above for desktop, mobile, footer subsets and local search. Phase 1 changed documentation only. N2/N3 are now implemented locally: header/mobile entry points, footer/search alignment and verified existing sign-in return behaviour. [Verification](../../TESTING.md#navigation-phases-2-and-3--26-december-2026) records focused tests and screenshot inspection. Retain the original hover/active and dropdown movement; the added nested mobile height animation was removed after owner feedback. N4 local verification is now complete: [final results and limits](../../TESTING.md#navigation-phase-4--26-december-2026). Owner review/publication and live/device checks remain separate. Only available entries carry working destinations. Retain current route guards and production draft gates.

### Desktop behavior

- Keep brand, My Plan, DSA, Learn, Practice, Career, search and account controls. Show Dashboard directly when signed in; do not hide it only inside the account menu.
- Disclosure menus show only relevant released links. Use ordinary links, `aria-expanded`, `aria-controls`, active route state and Escape/focus restoration.
- One menu open at a time. Close on route changes and outside interaction; no hover-only access.
- Do not use a permanent global sidebar unless usability tests justify it. A module may have its own contextual sidebar without repeating global navigation.
- Breadcrumbs on deep content pages: e.g. Learn > CS Notes > DBMS > Transactions. Provide Back to plan when entered from a study activity; preserve context without unsafe external return URLs.

### Mobile behavior

Retain the existing hamburger and mirror the final map above. A future bottom bar is separate research, outside this four-phase update. Account, search and signed-in Dashboard remain reachable. Respect safe-area insets, zoom, landscape and keyboard overlays. In focused study, minimize chrome without trapping users; offer explicit exit and preserve progress. Prefer 44px touch targets and readable text; never rely on icons alone.

## 6. Shared destination registry

Inspect `client/src/data/destinations`, Navbar, Footer, routes, SEO and command palette before creating any new registry. Extend existing destination data if suitable. Proposed fields: stable destination ID, label, description, canonical route, group, aliases, access policy, release availability, optional icon key and order. Keep React components separate from plain metadata. Route access remains enforced by existing route and server authorization, not by registry visibility.

Derive navigation and local search from the registry; footer can select an intentional subset. Avoid exposing private report IDs or user data in global metadata. Add tests that every enabled destination resolves, every protected destination retains auth behavior, aliases resolve to the same canonical route, and preview-only routes never appear in production. Validate route parameters and return paths. Preserve SEO metadata and public indexing rules.

## 7. Onboarding and learner journeys

### Guest journey

Homepage explains the product in one plain sentence, offers Build my study plan as the primary action and a visible Explore learning alternative. Allow users to open notes, sheets or roadmaps without an account. Preserve the current weeks selection and plan preview. Do not introduce a modal that blocks reading.

### Optional goal selection (separate approved redesign)

- Get my first software engineering job.
- Switch to a better role.
- Prepare for an upcoming interview.
- Learn at my own pace.

Map supported goals to existing planner configuration. For interview deadlines or independent learning, use supported preview inputs or direct content browsing; do not imply unsupported planner modes exist. Ask only for necessary information. Reuse My Plan goal and availability; do not create a second onboarding profile. Provide Skip and Back. Show what fits and what does not before saving. Request sign-in only when saving or accessing an existing protected tool. Restore preview and return destination safely after authentication.

### Returning journeys

| Situation | First useful action |
|---|---|
| Active plan | Continue today's activity |
| Paused plan | Resume or inspect plan; no silent rescheduling |
| No plan, existing progress | Continue learning or create a plan |
| New account | Build a plan or explore learning |
| Finished today's work | Show completion and optional review, not forced extra work |
| Missed days | Open existing recovery preview |
| Rest day | Respect rest; optional activity clearly marked |
| Service unavailable | Explain what cannot load; retain available learning links |

### Guidance failure fix ONB-01

Separate greeting classification from next-step eligibility. A confirmed no-plan response is sufficient to offer plan creation even if project/report reads fail. If plan state is unknown, show neutral guidance such as Open My Plan and retry, not a false claim that no plan exists. Never treat failed reads as zero progress. Keep returning/new greeting neutral until supported. Add tests for all combinations of plan status, report failure, project failure, DSA failure and retry. Existing test that expects no first-step card on reports failure must be reconciled with the new intended behavior rather than deleted silently.

## 8. Dashboard design (Phase 10D)

Dashboard is a read-oriented overview, not another planner. Preserve the existing embedded MyPlanStudy until a migration decision is approved. Canonical study workspace should own task execution, completion, review, recovery and plan settings. The proposed Dashboard Overview links to that workspace; preserve legacy embedded access during migration until approved replacement passes checks. Do not add a second workspace, task state or scheduler.

### Proposed hierarchy

1. Greeting and one authoritative next action.
2. Current preparation summary: scheduled/completed activities, due reviews and time, only where data is reliable.
3. Continue learning: verified recent activity or explicitly saved destination; omit if no trustworthy history.
4. Optional attention items: selected role gaps, saved ideas and evidence requiring reinforcement, each with a clear source and link.
5. Detailed DSA, projects and reports views remain available; do not delete useful existing metrics.

Example (illustrative, not actual user data): Today's study session — 3 activities, 75 minutes — Continue studying. This week — 8 of 12 scheduled activities. Reviews due — 3. Recent learning — Database Transactions. The Dashboard should not equate completion with mastery.

### State and evidence contract

Reuse planner and shared evidence adapters from Phase 2A/10D. Derive display from authoritative plan/task IDs, dates, time estimates, status and evidence provenance. Distinguish self-report, automated verification and human evaluation. No independent readiness percentage. Do not expose raw resume content or private reports in shared caches. Respect account isolation, deletion and logout invalidation.

### Loading optimization DASH-02

Measure initial request count, time to useful action, transferred bytes and error rates. Fetch essential plan summary first; load detailed DSA/projects/reports on demand or reuse cached results if safe. Preserve greeting correctness without blocking useful action on unrelated reads. Deduplicate concurrent requests, handle abort/unmount and account changes, retry only failed sections. Avoid a new backend aggregator unless measurement shows a need. Test cold starts and slow connections. No new paid cache or service.

### History DASH-03

Choose explicit behavior: recommended user-initiated tab switches push history, while default/invalid-tab normalization replaces it. Verify Back, Forward, refresh, direct links and unrelated query parameters. If owner prefers replacement, update comments and tests accordingly. Use correct tab semantics, focus and panel relationships; if lazy panels are slow, consider manual activation with Enter/Space.

## 9. Search and discovery (Phase 10C)

Retain local instant destination search, Ctrl/Cmd+K and visible search button. Improve aliases such as operating systems/OS, database/DBMS and common plain-language intents. Group results by Learn, Practice, Career and pages; show title, context and source. Semantic results should only include verified released content. Ask PrepStack is an explicit optional action, not an automatic AI call. Keep local search usable if semantic search fails or quota is exhausted.

### SEARCH-01 reproduction and repair

1. Open palette; search query A and wait for semantic results.
2. Change to query B; before debounce completes press Enter or inspect visible results.
3. Simulate delayed A response arriving after B; close and reopen while request is pending.
4. Verify only results matching current normalized query and request generation are selectable.

Implementation: tag semantic state with query and monotonically increasing request identity; abort on query change/close; clear or hide stale results immediately; ignore late responses even if cancellation is ineffective. Reset active selection when result list changes. Do not let a stale error overwrite a newer success. Preserve local results during loading and show understandable search status. Enter must select a current item or explicitly request search, never navigate to stale content. Add tests with fake timers and deferred promises, including short queries, rapid edits, keyboard, network failure and logout. Maintain quota protections and measure calls per search session.

## 10. Shared learning navigation (Phase 9)

Each module should answer: where am I, what am I learning, what is the next step, and how do I return? Standardize page heading, breadcrumb, current topic, optional progress, previous/next, and return-to-plan action. Keep reading space uncluttered. Avoid repeating the same list in the sidebar and main area. Preserve module-specific needs such as traces, quizzes, code, roadmap milestones and assessment answer hiding.

Use the existing renderer and activity identity contracts. Do not introduce a third content store. If the user arrives from My Plan, carry a validated internal activity reference and return context; never auto-complete a task just because a page opened. On refresh or direct access, handle missing context gracefully. Support deep links and old bookmarks.

## 11. Reconcile companion fixes

| Companion | Boundary |
|---|---|
| `CS_NOTES_FIX_PLAN.md` | Owns teaching quality, content units and notes lesson design. Global navigation supplies orientation, not another notes renderer. |
| `dsa thinking fix.md` | Owns reasoning sequence, Java examples and practice. Global navigation exposes it only after release gates. |
| `ROADMAP_UX_REFINEMENT.md` | Owns single roadmap learning path and topic detail. Global navigation links to it; no second roadmap graph. |
| `MY_PLAN_FLAGSHIP_FIX_PLAN.md` | Owns scheduling, evidence, recovery and adaptation. Dashboard reads and links; no competing engine. |

Reopen actual current companion files before implementation and record conflicts in a decision log. This document does not claim a fresh line-by-line comparison of all four files.

## 12. Visual design constitution

Use PrepStack's existing design tokens, typography, light/dark themes and brand. Prefer calm surfaces, clear hierarchy, readable line lengths, meaningful spacing and restrained motion. Premium means precision and consistency, not decorative cards everywhere. One prominent action per view; avoid identical emphasis on every feature. No auto-playing distracting animation, heavy 3D background in study screens or animation-dependent controls. Respect reduced motion. Test contrast, focus, zoom and high contrast modes. Any landing-page studio redesign is separate from this functional plan.

## 13. Implementation file map

| Existing area | Proposed change |
|---|---|
| `client/src/components/Navbar.jsx` | Intent-based groups, active state, accessible disclosure behavior |
| `client/src/components/Footer.jsx` | Shared destination metadata, intentional subset |
| `client/src/data/destinations` | Inspect and extend canonical registry |
| `client/src/app.routes.jsx` | Preserve routes, auth and production gates; add aliases only when approved |
| `client/src/layout/MainLayout.jsx` | Shared landmarks, focus, optional focused-study shell |
| `client/src/components/CommandPalette.jsx` | Query identity, cancellation, grouped search |
| `client/src/pages/Dashboard/UnifiedDashboard.jsx` | Decouple guidance, optimize reads, canonical next action |
| `client/src/components/plan/FirstStepCard.jsx` | Contextual guidance and unknown-state handling |
| `client/src/pages/MyPlan.jsx`, `MyPlanStudy.jsx` | Preserve planner ownership and return context |
| `client/src/pages/Home.jsx`, `components/homePage/` | Only approved homepage/onboarding redesign |
| `client/e2e/onboarding.spec.js` | Extend existing scenarios, preserve auth and return behavior |

Confirm exact paths and current architecture at execution. Prefer additive changes and small commits. No backend migration is presumed necessary for navigation.

## 14. Phase placement and execution gates

| When | Work | Gate |
|---|---|---|
| Current maintenance (optional) | Reproduce ONB-01, SEARCH-01; small correctness fixes; baseline capture | Regression tests; no broad redesign |
| Phase 8 completion | Preserve roadmap integration and stable links | Roadmap gates unchanged |
| Phase 9 | Registry, navigation categories, breadcrumbs, content orientation, mobile comparison | Route parity, accessibility and learner tests |
| Phase 10C | Knowledge search integration and verified result grouping | Query correctness, access and quota tests |
| Phase 10D | Dashboard summary, planner next action, evidence, recovery links and data loading | Planner/evidence contracts and existing flagship fix gates |
| Separate owner approval | Homepage and broader onboarding redesign | Explicit schedule decision; no compulsory tour |
| Phases 11–14 | Register released modules | Each module passes its own publication gate |
| Phase 15 | Full ecosystem journey validation | Cross-module regression, learner comparison and cost review |

Do not execute all sections now. Major My Plan work remains in 10D. Repair module discoverability and confusing replacement entry points within the approved corrective slice; they do not wait for the Phase 9 taxonomy redesign. Preserve approved master execution order and complete one active implementation slice at a time. Proposed effort: baseline/correctness 2–4 focused days; Phase 9 navigation 4–7; Phase 10C search refinement 2–4 beyond existing scope; Phase 10D dashboard 4–7; separately approved onboarding 3–6; final verification 3–5. These are planning estimates, not additive commitments or deadlines; avoid double-counting existing phase work.

## 15. Verification matrix

| Scenario | Expected outcome |
|---|---|
| Guest opens DBMS topic | Reads without forced signup; clear orientation |
| Guest previews 12-week plan | Duration retained through signup and return |
| Guest opens protected tool | Safe login return path; no access bypass |
| New user with failed reports API | Useful plan guidance remains when plan state confirmed |
| Active/paused/no-plan/unknown | Accurate action and status; no false zero or schedule mutation |
| Dashboard opens on plan tab | Essential action loads; measured unnecessary reads reduced |
| Browser Back/Forward | Matches documented tab history policy |
| Rapid search A to B | No stale result navigation |
| Semantic search outage | Local destination search remains available |
| Development-only content | No production links or searchable results |
| Keyboard navigation | All destinations reachable; Escape and focus restoration work |
| 320/375/390px and desktop | No unintended horizontal scrolling or clipped controls |
| 200% zoom, reduced motion, themes | Readable content, visible focus, usable controls |
| Screen reader | Landmarks, headings, disclosure state, tabs and search announced correctly |
| Logout/account switch | No prior account data or cached private results exposed |
| Study return and refresh | Stable task identity; no accidental completion |
| Existing URLs and progress | No regression, loss or duplicate records |

Run existing unit/integration/e2e suites plus targeted tests. Use Playwright for actual desktop/mobile journeys, screenshots and network assertions. Automated accessibility checks supplement manual keyboard and screen-reader checks; they do not certify WCAG compliance. Record commit, environment, command, result and limitations. Do not mark tests passed until executed.

## 16. Learner validation

Use the existing `docs/research/STUDENT_CHECK.md` pilot as the starting point. Recruit a small consented group (proposed 5–8 initially) including beginners, placement students and returning/job-switch learners. Avoid coaching before observation. Give realistic tasks: find DBMS notes; learn sliding window; locate backend roadmap; preview a plan; resume today's task; find a report; recover from missed days; search a concept on mobile. Ask learners to explain their next step and where they would return. Record task success, time, wrong turns, requests for help, confidence and confusion points. Compare baseline and revised design using equivalent tasks; do not claim statistical significance from a small sample.

Proposed directional gates: at least 80% complete core navigation tasks unassisted, at least 80% identify the next action, no critical blocked journeys, no regression in returning-user shortcuts. Establish baseline first and adjust targets with owner approval. Test labels with card sorting or tree testing before committing to the proposed taxonomy. Protect participant privacy; do not collect unnecessary personal details.

## 17. Rollout, rollback and cost

Pin latest commit, inventory routes and screenshot baseline. Work on a dedicated branch per phase slice. Keep route and data compatibility; avoid destructive migrations. Use existing feature gating where suitable, preview with synthetic accounts, and obtain owner approval before production release. Roll back UI changes without deleting user progress. Monitor errors, request volume, loading time and search quota; do not add paid dependencies. If a new design performs worse, restore baseline and record the finding rather than force adoption.

## 18. Definition of done

- Every released module has a clear canonical destination and accurate access policy.
- Users can find core learning, practice and career tools without memorizing product terminology.
- My Plan remains the sole scheduling/adaptation authority.
- Dashboard offers accurate, useful guidance despite unrelated service failures.
- Search never selects outdated results and remains useful without AI.
- Guest access, auth return paths, deep links, history, progress and privacy remain intact.
- Desktop/mobile, keyboard, screen-reader and reduced-motion journeys verified.
- Learner tests demonstrate improvement over baseline or document remaining issues.
- Master roadmap and companion plans reconciled; no unauthorized scope expansion.
- Evidence, test results, release decision and rollback recorded.

## 19. Limitations and open decisions

The original research proposal used a source audit and external usability/accessibility references; it did not include a learner experiment or authenticated competitor benchmark. Navigation N1 fixed the destination map. N2/N3 implemented it; N4 completed local verification and four behaviour fixes. [TESTING.md](../../TESTING.md#navigation-phase-4--26-december-2026) records 20 Chrome journeys, client/auth tests, production-bundle gates and inspected screenshots. This evidence covers navigation only. Owner review, physical-device/cross-browser/screen-reader checks, live deployment and learner validation remain pending. Broader onboarding, dashboard redesign and a mobile bottom bar are outside this implementation. No production data changed.

**Permanent principle: Powerful underneath. Simple on the surface.**

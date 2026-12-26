# PrepStack — Roadmap UX Refinement

## Current release decision — 26 December 2026

The owner reviewed and approved publication of all implemented paths. Delivery 4 production-code integration is complete locally: all 16 paths share the canonical directory/detail reader; preview URLs are aliases. Existing planner data/progress remain intact. Earlier DEV-only and publication-hold requirements below are superseded for this approved release. Independent review/toolchain execution and deployed availability are separate, unclaimed checks. [Current execution](../../BUILD_CHECKLIST.md#current-execution) and [verification](../../TESTING.md#production-publication-readiness--26-december-2026) govern the next step: discuss Phase 8A visuals before implementation.

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Placement:** remaining authoring in 8.3, compatible integration in 8.4 and verification in 8.5; no extra numbered phase
**Scope:** Roadmap module, with integration boundaries for My Plan and Knowledge
**Status:** Owner approved the concept and delivery phases 2–3 on 26 December 2026. Catalogue/navigation and all-path local activity authoring are implemented. Delivery 4 integration/release preparation, actual-screen acceptance, full specialist project execution/review and publication remain pending. [Current verification](../../TESTING.md#roadmaps-delivery-phase-3--26-december-2026).

## 1. Product philosophy

PrepStack should make interview preparation easy to understand, even for someone starting from zero. A learner should never have to understand the architecture of PrepStack to use it.

Every screen must answer four questions:
- Where am I?
- What should I learn?
- Why should I learn it?
- What should I do next?

Prefer clarity over feature visibility. Complexity belongs in the backend, not in the learner's experience. Use simple English, progressive disclosure, predictable navigation and one obvious primary action per state.

## 2. Context and scope

The earlier review identified a main milestone list and a desktop Steps sidebar displaying the same milestones in RoadmapDetail.jsx. This is presentation duplication, not necessarily duplicated data. The roadmap upgrade plan also describes list and graph views, Explore, My Path, Interview Focus, topic details and My Plan integration.

The current checklist records 8.2 complete locally and 8.3 pending. Its development preview already has one milestone navigation, selected content, topic groups and deep links. Production still uses the earlier presentation. Inspect the current branch and implementation before changing anything. Do not assume the earlier UI still exists unchanged.

### Preserve
- Completed Phase 8.0–8.3 work wherever implemented and correct.
- Researched curriculum, milestone/topic identities, prerequisites, resources, exercises and checkpoints.
- Existing progress, user data, routes, permissions and integrations.
- Shared skill graph and future visual graph capability.
- Existing design system, responsive behavior and working tests.

### Change
- Duplicate navigation and unnecessary parallel representations.
- Unclear learning order, competing actions and overly dense screens.
- Roadmap-to-My Plan handoff and topic-level resource presentation.

### Out of scope
- Rebuilding the curriculum or replacing the backend without evidence of need.
- Adding new roadmaps, AI features or a second scheduling engine.
- Redesigning unrelated PrepStack modules.

## 3. Audit before implementation

Read direction/module/ROADMAP_MODULE.md, direction/module/MY_PLAN_MODULE.md, the current whole-product phase plan, docs/content/source-notes/roadmap-phase81.md and docs/content/roadmap-curriculum.json where present. Inspect current roadmap routes, components, API contracts, data models, progress ownership, tests and mobile layouts. Locate renamed files if paths have changed.

Record a matrix: feature | planned | implemented | verified | retain/change | affected files. Check guest and signed-in states. Identify the exact Phase 8.2/8.3 changes already shipped. Capture baseline screenshots and test results. Do not overwrite newer work based on the earlier review.

## 4. Target information architecture

```text
Roadmaps catalogue
  -> Roadmap overview and learning path
      -> Selected milestone
          -> Selected topic: Learn / Practice / Check
      -> Optional visual map (same curriculum)
      -> Create or open My Plan
```

One curriculum, one set of stable identities, one authoritative progress model. Multiple presentations are allowed only when they serve distinct learner needs. Do not show two competing full learning paths together. Offer one default learner-facing roadmap per role/path. Keep replacement previews explicitly separated during development; transition through canonical routes with old anchors/progress preserved. Graph/list are views of the same curriculum, not separate roadmaps.

## 5. Roadmaps catalogue

Each card should show the roadmap name, plain-language outcome, intended learner level, and an estimated effort with its basis where available. Use one primary action: Explore roadmap or Continue learning, depending on state. Avoid competing buttons and unexplained badges. Provide search/filter only where useful, with clear empty states. Do not invent time estimates or difficulty labels when curriculum metadata is missing.

## 6. Roadmap detail — desktop

```text
Roadmaps / Backend Development
Backend Development
Learn to build, secure and deploy backend applications.
[Continue learning]       [Create study plan]

[Learning path | Visual map (only when available)]

Learning path                  Selected milestone
01 Foundations                 04 Database Design
02 Node.js                     What you will learn and why
03 APIs                        1. SQL fundamentals
04 Database Design (selected)  2. Schema design
05 Security                    3. Indexes
...                            [Start next topic]
```

Illustrative labels only; use actual curriculum content and order.

- Left: one compact milestone navigation, with selected state and meaningful progress where available.
- Right: selected milestone content, not another full roadmap list.
- Open the first appropriate milestone for a new learner; resume the last meaningful location for a returning learner when available.
- Show a short outcome, ordered topic groups and a clear next action.
- Completed milestones remain accessible. Do not silently lock topics unless a documented prerequisite policy requires it.
- Keep navigation visible when practical without introducing nested scroll traps.
- Remove the redundant Steps sidebar if it still exists; reuse its navigation logic if helpful.
- Primary action depends on state: Start learning, Continue learning or Review roadmap. Create study plan is secondary unless the user is explicitly in a planning flow.

## 7. Mobile experience

Show the roadmap overview and one milestone list. Selecting a milestone opens its content as a dedicated view or equivalent responsive panel with a clear Back to learning path action. Selecting a topic opens its detail. Preserve selection and scroll position on return. Avoid side-by-side columns, tiny graph nodes, horizontal overflow and stacked duplicate navigation. Ensure browser back, refresh and deep links work.

## 8. Topic experience

Every topic should use a predictable structure, with optional sections omitted when unavailable:

| Section | Learner question |
| --- | --- |
| What is it? | What does this mean in simple English? |
| Why learn it? | Why is it useful? |
| What to learn | Which concepts matter, and in what order? |
| Learn | Which relevant resource should I use? |
| Practice | What should I actually do? |
| Check understanding | How do I know I understand it? |
| Next topic | Where do I go after this? |

Example: Database indexes — explain the concept with a book-index analogy, then link the appropriate database documentation, provide a query comparison exercise, and ask why indexes can improve reads while adding write overhead.

Keep the first view concise. Expand advanced explanations, extra resources and optional projects on demand. Associate resources with relevant topics instead of forcing learners to search a detached resource list. Preserve milestone-level projects/checkpoints where they genuinely span multiple topics. Clearly distinguish required and optional content only when the curriculum supports that distinction. Do not fabricate resources, exercises or completion criteria.

## 9. Visual graph and view consolidation

The learning path is the default. The visual map is an optional alternative view, not a second curriculum or a simultaneous panel. Only expose the switch when the graph is implemented and usable. Both views must share identities, prerequisites, selection and progress. Selecting a graph node opens the same topic/milestone detail. Provide an accessible list alternative and a clear return action.

- Explore: default roadmap experience; avoid an unnecessary separate tab.
- My Path: connect to the authoritative personalized plan/progress rather than introducing another planner.
- Interview Focus: a simple goal filter or clearly labelled focus mode, if supported by real curriculum metadata. Never silently hide foundational prerequisites. Provide Reset/Show full roadmap.
- Topic drawer: retain if useful on desktop; use a full-width detail experience on small screens. Avoid nested drawers.

Do not implement Phase 8A early solely to satisfy this fix. Preserve its future compatibility.

## 10. Integration boundaries

| Module | Responsibility |
| --- | --- |
| Roadmaps | What to learn, in what order, and why |
| My Plan | What to study today, time allocation, revision and recovery |
| Knowledge | Existing reusable learning explanations and resources |
| Skill graph | Shared concept relationships and prerequisites |

Roadmap -> Create study plan -> preview existing planning workflow -> confirm -> My Plan. Reuse the existing plan if one already exists; never silently replace it. Return links should preserve roadmap context. If an integration is not yet implemented, do not display a dead or misleading action.

Audit current progress ownership before choosing an implementation. Reuse the existing authoritative service and stable IDs; avoid new independent progress tables or conflicting completion rules. Guest exploration should remain possible wherever currently supported. Do not mark topics complete merely because they were opened.

## 11. UX states and language

- New learner: explain the outcome and show Start learning.
- Returning learner: show Continue learning and the relevant next topic.
- Completed roadmap: offer Review roadmap or an existing relevant next step.
- Loading: stable skeleton without layout jumps.
- Error: plain-language explanation, retry and a safe back action.
- Empty or unavailable content: explain what is missing; never show broken controls.
- Signed-out action requiring an account: explain why and preserve intended destination.

Use familiar terms: Learning path, Topic, Practice, Check understanding, Continue learning. Avoid exposing internal terms such as curriculum node, graph traversal or deterministic planner. Use short sentences and comfortable spacing. Do not rely on color alone for selection or progress. Support keyboard navigation, visible focus, semantic headings, accessible labels and reduced motion.

## 12. Implementation sequence

### A — Baseline and reconciliation
Complete the audit in section 3. Identify affected files and update the plan to reflect actual completion. Establish regression tests before changing behavior.

### B — Remove duplication
Refactor the roadmap detail into one milestone navigation and one selected-content area. Preserve data contracts and deep links. Verify desktop and mobile navigation.

### C — Improve learning flow
Implement or refine milestone selection, topic ordering, topic-level resources and next actions using existing curriculum. Handle incomplete metadata safely. Reuse existing components before creating new ones.

### D — Simplify integrations and views
Consolidate redundant tabs, verify My Plan and Knowledge handoffs, and ensure shared progress. If the visual graph is not ready, keep it deferred to its planned phase.

### E — Verification and documentation
Run relevant tests, compare baseline and final screenshots, conduct learner walkthroughs and update roadmap documentation. Record any deferred work and reasons. Do not mark the phase complete until gates pass.

## 13. Acceptance criteria and test matrix

| Scenario | Required result |
| --- | --- |
| New learner opens a roadmap | Understands outcome and sees an obvious starting action |
| Desktop milestone selection | Only one full milestone list; selected content changes correctly |
| Mobile milestone/topic navigation | Clear back action; no overflow or duplicate lists |
| Returning learner | Correct resume location and progress, where supported |
| Direct link / refresh / browser back | Correct selection and navigation state |
| Topic resources and practice | Correctly associated content; no invented or broken links |
| Completion | Explicit action and existing completion semantics preserved |
| List / graph switch, if available | Same identities, selection and progress |
| Interview focus, if available | Clear filter state, reset and prerequisite visibility |
| Create/open My Plan | Existing planning workflow; no duplicate plan or silent overwrite |
| Guest and authenticated users | Correct access, no cross-user data exposure |
| Loading, empty, error states | Understandable messages and recovery actions |
| Keyboard and screen reader | Logical order, accessible names, visible focus |
| Existing curriculum and tests | No unintended data loss or regression |

Run existing unit, integration and browser tests as applicable. Add focused tests for selection, responsive navigation, deep links, progress consistency and integration handoffs. Test all available roadmap routes with representative detailed checks for different curriculum structures. Check at mobile (360–390px), tablet and desktop widths and both themes where supported.

### Learner usability gate
Use a small formative test with 3–5 learners if available, including beginners. Without coaching, ask them to find a roadmap, identify the first topic, find a resource, locate practice, return to the path and find how to create a study plan. Proposed target: at least 80% of participants complete each core task unaided; investigate every repeated confusion point. Record observations, not invented results. If no learners are available, document that limitation and perform a structured walkthrough instead; do not claim user validation.

## 14. Definition of done

- [ ] Current branch and Phase 8.2/8.3 completion reconciled.
- [ ] Duplicate milestone presentation removed wherever present.
- [ ] One clear learning path and one meaningful next action per state.
- [ ] Curriculum, stable IDs, progress and existing integrations preserved.
- [ ] Topic content is easy to understand and resources are easy to locate.
- [ ] Desktop/mobile, accessibility and regression checks pass.
- [ ] No new unnecessary paid service, AI dependency or independent planner.
- [ ] Existing plans updated to reflect the corrective work and remaining phases.
- [ ] Changed files, test results, screenshots, limitations and deferred work documented.

## 15. Placement in the master plan

Fold remaining corrections into 8.3/8.4/8.5. Preserve the technically verified 8.2 preview and its history. The corrective screen review comes first under BUILD_CHECKLIST.md; it is not authorisation to rebuild navigation or publish draft curricula. 8A follows stable list/link behaviour.

## Final directive

Make PrepStack powerful underneath and simple on the surface. Do not add a view, button, tab or workflow merely because it is technically possible. Every visible element must help the learner understand, act or progress. When two elements serve the same purpose, consolidate them. When a feature is advanced, reveal it only when it becomes useful.

## Four delivery phases — owner review sequence

**Current update:** delivery 3 local authoring/reader integration is complete: 272 activities, 44 candidate project briefs, six teaching corrections and seven discoverable DEV candidates. Original roadmap/planner/Knowledge sources remain unchanged. Scope is authored guidance and representative checks, not execution of all specialist projects. Delivery 4 is the next approval decision. The initial approval sequence below is retained as history.

These are delivery batches over the existing Phase 8/8A plan, not a renumbering of completed 8.0–8.2 work or a replacement master roadmap. The owner approved [this concept](roadmap-approved-design.png) and authorised delivery phase 2. Phases 1–2 are now complete locally; BUILD_CHECKLIST.md remains the execution authority for further work.

| Delivery phase | Scope | Approval / exit |
| --- | --- | --- |
| 1 — Design approval | Reconcile the current screens and show branded catalogue, desktop detail/sidebar and mobile concepts with real curriculum text. | Owner approves the screens; generated concept images do not establish implemented behavior, accessibility or responsive correctness. |
| 2 — Catalogue and navigation | Implement approved screens for the nine existing paths; consolidate duplicate learner entry points and preserve routes/anchors. | Focused navigation, keyboard and layout checks with actual screenshots. |
| 3 — Curriculum and expansion batches | Complete actionable topic/resource/project/checkpoint authoring for existing paths and develop the seven expansion candidates in the module companion's prerequisite-led batches C–F. Preserve optional scheduling and truthful availability. | Per-path source/content/link/compatibility records; unsupported planner goals stay unavailable. Candidates are published individually only after verification and release approval. |
| 4 — Integration and release preparation | Verify the complete delivered scope, responsive states, history/progress compatibility and supported integrations; reconcile docs and publication status. | Required final checks and a precise release handoff. Unready entries remain explicitly pending. |

The seven candidates remain in scope: Data Engineering and QA/Test Automation first; AI Application Engineering next; priority Forward Deployed Engineering after its relevant software foundations (AI branch after AI foundations); Cybersecurity Foundations, Platform/SRE and MLOps/ML Engineering follow their own prerequisites. This is authoring order, not a claim of mandatory whole-roadmap prerequisites. See [delivery batches](../../direction/module/ROADMAP_MODULE.md#delivery-batches).

Phase 8A's visual graph remains approved future scope over the same curriculum; the current design approval concerns the default list/detail experience. Review its presentation after list/link stability. Do not silently remove it, make it the default, or treat it as a second curriculum or an automatic blocker before Phase 7.

## UI reference research — awaiting owner review

This section records the research before design approval; it is not publication approval. The owner subsequently approved [the concept](roadmap-approved-design.png) and the catalogue/navigation implementation in delivery phase 2. An earlier unapproved HTML exploration was moved to `.tmp/roadmap-ui-prototype-unapproved.html`; it is not the approved design or production code.

### Evidence and limits

Public first-party page content, exposed controls and indexed design references were inspected. Live browser inspection was unavailable; competitor layout at specific widths, animation, sticky positioning and mobile interaction were not verified. Pinterest search and idea pages could not be accessed. Do not claim Pinterest findings or measured usability improvements. Gallery descriptions express their authors' intentions, not demonstrated learner outcomes.

| Reference | Observed information / reference purpose | PrepStack recommendation (not a competitor fact) |
| --- | --- | --- |
| [roadmap.sh catalogue](https://roadmap.sh/roadmaps/) and [Frontend](https://roadmap.sh/frontend) | Catalogue separates role, skill and beginner destinations; detail exposes a purpose and progress action. Interactive map behavior was not verified. | Make choosing a path easy; do not require beginners to interpret a large dependency graph first. |
| [Master.dev paths](https://master.dev/learn/) and [Beginner](https://master.dev/learn/beginner/) | Frontend Masters URLs redirected here during research. Paths describe outcomes and durations; detail separates ordered core coursework from optional electives and explains transitions. | Explain readiness, order and optional depth. Course duration is not a job-readiness promise. |
| [Codecademy catalogue](https://www.codecademy.com/catalog) and [Front-End Engineer](https://www.codecademy.com/learn/paths/front-end-engineer-career-path) | Comparable level/time/type metadata; detail exposes prerequisites and a numbered syllabus with explicit expansion. | Use a small metadata set and progressive disclosure; nine paths do not need a large filter system. |
| [Scrimba Frontend path](https://scrimba.com/frontend-path-c0j) | Audience, build outcomes and module purposes are explicit. Public content includes lesson titles and module metadata. | State what learners will build and why each step matters. Only show completion counts backed by real tracking. |
| [Neoteric Pathways on Dribbble](https://dribbble.com/shots/16936683-eLearning-Pathways-Dark-Theme-UI-by-Neoteric) | Indexed dark catalogue and path-detail references. | Explore restrained surfaces and a clear path/content hierarchy; do not copy unrelated global navigation or cosmetic progress. |
| [Imad Oualla Roadmap LMS](https://dribbble.com/shots/26256219-Roadmap-LMS-Dashboard) | Indexed visual roadmap dashboard reference. | Explore numbered sequencing; badges, points and a large canvas are not required for PrepStack. |
| [SkillUp by Victor](https://dribbble.com/shots/26419238-SkillUp-Clean-Minimal-Course-Dashboard-UI) | Course dashboard concept with sidebar and progress emphasis. | Compare spacing and hierarchy without copying statistics panels that do not help choose or follow a path. |
| [Cadence by Muhammad Bilal](https://dribbble.com/shots/27682863-Learning-Path-Dashboard-for-a-Design-Course-Platform) | Author describes distinct current, completed and upcoming path states. | Give the selected step a clear visual state. Do not infer completion or lock optional topics without a product rule. |
| [Metalab: Pitch](https://www.metalab.com/work/pitch) and [research process](https://www.metalab.com/blog/ux-research-how-why) | Product/brand case and a research process that starts with understanding the user problem. | Seek a cohesive, recognizable product rather than imitate a studio's marketing site. |
| [Instrument services](https://www.instrument.com/services) | Brand, marketing and product are distinct offerings linked through a brand system. | Keep PrepStack's identity consistent while giving learning screens a quieter density than promotional pages. |
| [Clay portfolio](https://clay.global/work) | Work spans branding, websites and digital product design systems. | Treat catalogue, detail and mobile as one designed system; the portfolio is not evidence for a particular educational sidebar. |
| [Work & Co](https://work.co/) | Homepage uses an explicit introduction and index to its work/services. | Explore editorial hierarchy and direct labels; do not transplant an agency homepage into a curriculum. |
| [W3C disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) | Buttons toggle content with Enter/Space and expose expanded state. | Use semantic controls for topic groups and the mobile step picker; verify focus and visibility during implementation. |

### Proposed visual direction

**A crafted learning library, followed by a focused curriculum workspace.** Preserve PrepStack's amber identity, existing fonts and useful motion. Proposed measurements below are design starting points, not verified accessibility or usability results.

- **Catalogue:** compact introductory heading, a plain explanation and a small numbered path motif. Bring actual paths into the first viewport. Group the nine existing paths under simple headings without hiding them behind tabs. Use a consistent two-column desktop card grid, one column on phones. Each card has the role, one concrete outcome, readiness, a few representative technologies and one Explore action. Avoid invented estimates, decorative charts and a wall of Coming soon cards. Keep seven expansion candidates unpublished.
- **Path detail:** short title/outcome/readiness header; one ordered step navigator at left and the selected step at right. A numbered vertical connector can provide orientation without a zoomable graph. Do not repeat the entire path in a right sidebar or in the main panel.
- **Step content:** a concrete goal, named topic groups and precise technical topics. For example, JavaScript Core contains Variables and data types, Control flow, Functions and scope, Arrays and objects, DOM, Events and forms, Async JavaScript, APIs and errors, and Debugging and modules. Show concise topic previews; expand a group for its full scope. Keep verified step-wide resources clearly labelled as step resources until group-specific associations are authored. End with checks and the existing mini-project, progressively disclosed where lengthy.
- **Sidebar:** approximately 260–280px wide on a desktop, text labels beside step numbers, amber selection plus a non-colour indicator. Expand only the selected step's topic groups. No duplicated global navigation and no decorative checkmarks. Keep all learning steps available; reading a page must not mean completing it.
- **Mobile/tablet:** collapse the side column when content becomes cramped, not by device name alone. Use a labelled All steps control with the current position; reveal an inline ordered list and return to selected content on selection. Preserve the same content order and stable links. No tiny graph, hover-only navigation or stacked sticky bars.
- **Typography and surfaces:** retain current Geist; start with roughly 16px body text and comfortable line height, visible secondary text, subtle borders and restrained corner rounding. Keep the reading column around 65–75 characters where appropriate. Do not use tiny uppercase labels as the main explanation.
- **Motion:** retain the established navigation animation; use short selection/disclosure transitions and a reduced-motion alternative. No scroll hijacking, automatic camera movement or delays before content becomes usable.
- **Truthful actions:** Explore roadmap, Open resource and View next step are safe presentation actions. Continue learning needs a reliable saved location. My Plan is an optional scheduling handoff and remains the only scheduler. Do not add a competing Start button to every topic.

### Next review artifact

The catalogue/desktop/mobile concept was shown and approved. Delivery phase 2 implements that direction with real preserved content, the actual existing navbar/theme/Reveal motion, one sidebar, native mobile All steps control and compact group disclosures. Current-path preview URLs alias the canonical detail in DEV. Draft groups stay DEV-only; production renders original topic text until delivery 3 verifies its replacement. All 83 existing steps and source bodies remain intact. See the [actual checks and screenshot paths](../../TESTING.md#roadmaps-delivery-phase-2--26-december-2026). Owner acceptance of implemented screens and publication remain separate from concept approval. Next: author precise destinations and develop the seven candidate batches in delivery phase 3 when authorised.

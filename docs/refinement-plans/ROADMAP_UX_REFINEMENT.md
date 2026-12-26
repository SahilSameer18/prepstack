# PrepStack — Roadmap UX Refinement

## Phase 8A — approved visual map and refinement

**26 December 2026:** Phase 8A is implemented locally for all **16 roadmaps / 127 existing milestones / 290 topic groups** using the same content, routes and IDs. Bare roadmap routes open Map; Read steps opens the existing reader. Legacy fragment-only URLs still open their original step/topic directly. Selecting a node never changes saved progress.

The owner approved the map/detail desktop and inline-detail mobile concept, then requested a more distinctive presentation and explicitly authorised design changes. Taste and [Anthropic frontend-design guidance](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) informed the refinement: real roadmap content, intentional hierarchy, restrained surfaces, meaningful motion and no decorative dashboard metrics. The existing PrepStack type, amber palette and navbar remain authoritative.

Desktop uses a compact connected route for paths without optional branches and a core route with a separate branch lane where branches exist. Mobile keeps one vertical core path, details beneath the selection and optional extensions in a separate section. Topic previews and descriptions come from existing authored data. Solid connections mean suggested reading order; the detail panel lists actual prerequisites. No false completion, lock, mastery or progress state is shown.

**Owner follow-up:** the owner found the initial UI flat, including the button. The final refinement separates map/node/detail surfaces, adds restrained selected-node elevation, and reuses PrepStack's existing amber button highlight/hover/press treatment. Global styles and navbar are unchanged.

The four approved slices are complete locally: **8A.1** screen/interaction agreement; **8A.2** shared map projection and component; **8A.3** existing reader/URL/history/focus integration; **8A.4** focused verification and documentation. This is the approved interactive reading map, not a new personalised skill graph, curriculum editor or progress system.

The owner authorised refinement after rejecting the first plain-box presentation and requested limited testing. Navbar, global CSS/animations, curriculum, planner catalogues, saved progress and Knowledge content are unchanged. No package, backend, AI call, database write, deployment or embedding refresh is needed for this UI-only change. Independent learner/physical-device review and owner acceptance of the final look remain separate.

[Actual checks](../../TESTING.md#phase-8a-interactive-visual-roadmaps--26-december-2026) and [Current execution](../../BUILD_CHECKLIST.md#current-execution) supersede older Phase 8A proposal/approval wording below.

## Current direction — approved and implemented locally

**26 December 2026:** the owner approved the revised desktop/mobile screens and all-sixteen content corrections. Owner-approved correction is complete locally: **16 roadmaps / 127 steps / 290 topic groups / 1,231 named topic entries**. The connected step path, visible topics, entry guidance and Learn / Do / Check tasks replace the confusing presentation. All original 272 group IDs and 83 original milestone IDs remain; the nine planner catalogues, saved progress, Today, navbar and animations are preserved. Seven expansion readers remain reading paths, not new planner goals.

The owner rejected the added downloads/local API starter feature; it is removed. Do not add such features without discussion. Ordinary manual practice and official resources remain. Independent specialist review, learner comprehension, physical-device review and live deployment are separate; local checks do not prove those outcomes.

The [research audit](../content/source-notes/roadmap-learner-audit.md) records the original 272-group / 1,135-entry baseline; current coverage is 290 groups / 1,231 entries. [Final verification](../../TESTING.md#roadmap-learner-correction--26-december-2026) records checks and limits. [Current execution](../../BUILD_CHECKLIST.md#current-execution) remains authoritative.

**Implementation amendment:** supplied inputs below mean small inline fictional assumptions or official resources, not generated downloadable fixtures, starter applications, services or runners. No Java code examples were added. Manual outcomes are not automatic grades or saved completion. The connected reader is implemented; additional graph features beyond the implemented Phase 8A reading map need a separate scope discussion. Earlier proposal/approval wording below records the design rationale and is superseded by this checkpoint.

## Consolidated authority and approval boundary

[Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. Preserve sixteen phases, approved scope, technical depth and existing functionality. Optional integrations require a learner benefit; My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately. Owner approval for this roadmap correction does not approve unrelated modules or establish independent review.

## 1. What a roadmap should do

A roadmap is a clear route from an entry point to an observable capability. A learner should be able to answer:

1. Is this path for me, and what should I know first?
2. Where do I start today?
3. What are the main steps, and which topics belong to this step?
4. What should I read, then actually do?
5. How can I check the result, and where do I go next?

It is not a full lecture course, an enormous tool checklist, a second daily planner or a guarantee of employment. Keep technical terms and depth, explain them simply, and place advanced follow-ups after a usable core. Fewer steps do not prove weak coverage; many labels do not prove depth.

### Research supporting the direction

| Source actually inspected | What it supports | What it does not prove |
|---|---|---|
| [MDN beginner entry](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started) and [curriculum](https://developer.mozilla.org/en-US/curriculum/) | Separate setup/first action, fundamentals and extensions | That PrepStack should copy every module or its exact layout |
| [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course) | Explicit readiness and a first runnable result before advanced subjects | That a course outline certifies PrepStack's exercises |
| [Docker container learning path](https://docs.docker.com/learn/paths/get-started-with-docker-containers/) | Ordered steps, concrete actions and an understandable next destination | A universally ideal topic count or time estimate |
| [GOV.UK accordion guidance](https://design-system.service.gov.uk/components/accordion/) | Do not hide essential information; avoid nested disclosures | That every optional explanation must stay open |
| [GOV.UK task-order pattern](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) | Make task order and true state understandable | A need to lock learning or import transaction-style completion rules |
| [WAI disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) and [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Keyboard/expanded semantics and readable narrow-screen flow | A claim that the proposed UI is already accessible without testing |
| [roadmap.sh frontend page](https://roadmap.sh/frontend) | First-party reference for role context and related skills | A universal syllabus; its authenticated/canvas interactions were not audited |

These are complementary examples and standards, not a claim that a particular mockup has won a learner experiment. Exact topic gaps/source mappings are in the evidence report.

## 2. Confirmed problems to fix

| Priority | Finding | Correction |
|---|---|---|
| High | Default compact topic rows hide all essential topic names and activities | Show the ordered topic names and short explanations immediately |
| High | A beginner has no dependable first action | Visible audience/readiness line and a precise first task/resource/result |
| High | Seven new paths have shorter outlines and no inherited step-wide resource arrays | Deepen specific gaps; surface their existing group resources; do not invent duplicate resource lists |
| High | Some outcomes promise implementation while activities only specify/design it | Retain the design, add the bounded run/check task or narrow the outcome |
| High | Optional whole steps appear on the normal next-step chain | Clearly label branches and provide a next core step; exploration remains open |
| High | Some readings do not teach the assigned topic | Map the relevant chapter and explain exactly what to read/use |
| Medium | Some specialist entries use vague readiness text | Provide a short concrete bridge; do not demand completion of whole other roadmaps |
| Medium | Concept mockups implied completion states the reader does not own | Show selection/position; display completion only from an existing authoritative record |

Preserve useful lessons/topics. Fix wording, ordering and actions in place before adding new headings. No fixed minimum of ten steps or hundred topics is imposed.

## 3. One information structure

```text
Roadmaps catalogue (all 16 paths)
  → Chosen roadmap: audience + outcome + starting action
      Connected major steps (one navigation)
        → Selected step: visible numbered topic groups
            → Short explanation + exact reading + practice + self-check
        → Next core step
      Optional branches, clearly labelled and independently explorable
```

There are two canonical page types: `/roadmaps` and `/roadmaps/:slug`. Topic selection stays in the current reader using stable fragments. No new Explore/My Path/Interview Focus tabs, graph/list switch, second roadmap directory, separate prerequisite page or compulsory onboarding questionnaire is proposed. The connected path replaces the current plain sidebar; accessible ordered markup supplies its semantics rather than exposing another competing view.

### How much hierarchy the learner sees

**Path → major step → topic group.** Specific concepts appear as a visible list inside the selected step/group, not a fourth nested navigation tree. For example: Java & Spring Boot → Java Language Basics → Variables and types. An author can map deeper concepts internally without displaying the data model.

**Beginner-friendly is not the same as zero prerequisites.** Frontend or introductory Java can start with setup. MLOps or FDE must state their entry knowledge clearly and offer precise bridges; they must not pretend that advanced integration work is a first programming exercise. Keep all sixteen approved paths and their technical depth.

## 4. Catalogue — what it should look like

Keep the approved PrepStack branding, typography, two-column desktop cards, one-column mobile cards and existing theme/animations. The catalogue's job is to help someone choose a direction, not expose the whole syllabus.

Each card shows:

- Path name and one plain-language capability/outcome.
- A readable audience line, such as “Start with basic computer skills” or “Needs Python and SQL basics.” These are authored expectations, not inferred skill scores.
- Step count and one **Explore roadmap** action.

Show all sixteen paths in the existing catalogue. Do not invent duration estimates, automatic Continue actions, completed percentages, role-demand rankings or professional readiness badges. Existing estimates are historical guidance with a basis/limits, not promises; recalibration is separate from changing saved plan minutes. A simple catalogue search can be considered only if it solves an observed findability problem; it is not needed for this corrective baseline.

## 5. Desktop detail — what appears first

Two regions only: a compact connected major-step path on the left, readable selected-step content on the right. The selected group's entire topic list is not duplicated inside the sidebar.

```text
Roadmaps / Java & Spring Boot
Java & Spring Boot
Build and test a small Java web API.
For: learners starting Java. Before Spring: complete the Java/build-tool foundations.

START HERE: Set up Java and run your first program.      [Open the first task]

CONNECTED PATH                       SELECTED STEP
01 Java Language Basics              01 / Java Language Basics
02 Collections and errors            Begin with a small program before learning objects.
03 Concurrency foundations           You are viewing step 1 of 9.
04 Maven and JUnit
05 Spring Core and Boot              Learn in this order
06 REST API                          1. Setup and first run — check your tools and run a small program.
07 Spring Data JPA                   2. Variables and types — store a value and understand its type.
08 Spring Security                   3. Decisions and loops — choose and repeat work.
09 Testing and packaging             4. Methods — split work into named operations.
                                     5. Arrays and strings — work with several values and text.
                                     6. Objects and interfaces — model a small feature.

                                     Selected topic: Setup and first run
                                     Learn: Dev.java first-code setup section
                                     Do: follow setup; run, change and rerun the supplied first task.
                                     Check: explain the change and identify where output appeared.
                                     [Next topic: Variables and types →]
```

This is a proposed learner-facing example, not the current content or a new Java code example. Display titles can improve while IDs remain stable. Reading order changes, such as early Maven/JUnit before deep concurrency, require an explicit dependency/compatibility mapping; the nine-step mockup does not silently apply them.

### Always visible

Audience and essential prerequisites, step outcome, first action, topic names/order, selected state, and the next core destination. When the selected step itself has an optional prerequisite, explain that locally. A newcomer must not open several panels to discover the syllabus.

### Available on selection

A short concept explanation, why it matters, exact resource with reading scope, a small practice task, expected artifact/observation, and a self-check. Render the chosen group's useful content inline; keep other topic names/explanations visible. Avoid moving keyboard focus on every disclosure click or scrolling the page unexpectedly.

### Can stay collapsed

Extra examples, advanced follow-ups, secondary resources and lengthy milestone project detail. Preserve existing Step overview and project material; consolidate repeated descriptions under a clearly secondary label rather than deleting it. Do not place essential topic names, the only resource or the only first task behind nested accordions.

### Visuality that teaches

Use connecting lines/numbers for sequence, restrained optional branches and small relevant diagrams when a concept benefits from them—for example Browser → Request → API → Database. No infinite canvas, mandatory dragging/zooming, giant graph of every subtopic or decorative illustration on every row. A line indicates suggested order unless an actual dependency is verified; it is not proof of mastery or a hard lock.

## 6. Mobile detail

Use one column with the same content. Keep the path name, audience/outcome and first action visible on initial entry. Provide one labelled **All steps** disclosure or full-width path region, not a tiny desktop graph squeezed onto a phone. Opening it shows connected major steps with readable labels and touch targets. After selection, return focus to the selected step heading and preserve the ability to return to the path.

Topic names remain visible beneath the step heading, with the current topic's content below. An explicit Back/All steps action, URL fragment, refresh and browser Back keep context. Avoid an overview list plus an always-open duplicate list plus a modal. Prerequisite information expands in place; it is not a third destination. Handle 320px-equivalent reflow, zoom/font scaling, landscape, sticky-header offsets and reduced motion.

## 7. What each topic needs — an authoring contract, not seven panels

| Field | Beginner-friendly example / rule |
|---|---|
| Name | “Variables and data types,” not just “Types” |
| Meaning and purpose | One or two short sentences; define technical terms at first use |
| Learn in order | Explicit named concepts, with required versus follow-up depth |
| Before this | Only genuine needed knowledge; give a working bridge, not “finish another roadmap” |
| Reading | Relevant chapter/anchor plus what to focus on; a catalogue requires an explicit route through it |
| Practice | Supplied input/starter where needed, a clear action, and an observable artifact |
| Check | Expected result or evidence and one failure/boundary case; manual self-check is labelled |
| Next | Next topic/core step; optional branches do not intercept the core route |

Render related fields as a small readable section, not an accordion for every field. Use short wording without deleting technical concepts. No full DSA lecture course, mandatory video series, new Java examples, paid provider or cloud account is required by this planning task. Required specialist exercises stay runnable with free/local fixtures where practical. Mock behavior is labelled; it does not count as real model/service experience.

## 8. All-sixteen correction scope

Exact present/under-specified/missing evidence and proposed sequences are recorded in the [audit](../content/source-notes/roadmap-learner-audit.md). This table is the proposed delivery scope, not a claim these changes already exist.

| Path | First clear action | Main correction / depth to add or expose |
|---|---|---|
| Frontend | Edit and inspect a supplied local page | Expose existing JS topics; clarify CSS fundamentals title; introduce simple checks early; keep Next/CSS framework branches optional |
| Backend | Run a local JSON endpoint after a short JS readiness task | Concrete language bridge; runtime wording; matched persistence reading; build/check access controls rather than drawing only |
| Full Stack MERN | Submit one note through browser → API → database | One growing local app; explicit short prerequisites; upload/local-storage and state-library choices; cross-layer failure checks |
| Java & Spring Boot | Set up Java and run/change the first program | Ordered language/OOP topics; earlier build/test feedback; executable REST/JPA checks; focused fetch/transaction/migration depth |
| DSA | Trace one small problem and derive a baseline | Visible reasoning/language bridge; core/follow-up distinction; preserve recursion-before-trees and shared Thinking/sheet content |
| Android | Run a first simple app after setup readiness | First result before coroutine depth; actual persistence/network/recreation checks; optional Firebase/store branch |
| Data Analytics | Answer one question from a supplied small table | Explain row grain; novice Python/pandas start; timely SQL bridge; expected totals/joins/uncertainty and reproducible report |
| Machine Learning | Load a small dataset and explain a baseline | Concrete Python/maths bridge; retain leakage-safe evaluation; real inference/release check; optional deep learning |
| DevOps & Cloud | Save a local change and run/debug a small service | Concrete terminal/Git start; execute local CI/recovery tasks; reconcile paper cloud goals; optional cloud/IaC |
| Data Engineering | Parse a supplied feed and produce valid/rejected rows | Local setup; pagination, repeat safety and checkpoint recovery; bounded late/delete/schema-change cases |
| QA & Test Automation | Test a supplied form/requirement manually | Correct test-design readings; visible test levels; reproducible failure/trace; small exploratory/requirement-review examples |
| AI Application Engineering | Inspect fixed responses for a supplied task | Explain tokens/context with matching reading; build baseline once; prompt/control concepts; honest mock versus real-model evidence |
| Cybersecurity Foundations | Inspect a supplied disposable users/services fixture | Explicit authorization/update checks; synthetic event packet; actual restore; bounded account/session review after exact-source authoring |
| Platform Engineering & SRE | Run a service, find a request/log and stop a disposable dependency | Build/release/restore rather than specify only; collect telemetry; bounded overload/recovery; platform versus SRE emphasis |
| MLOps / ML Engineering | Reproduce one small evaluated baseline | Load actual trusted artifact; run release gate/promote/rollback; slice/outcome linkage and monitoring timeline |
| Forward Deployed Engineering | Read a fictional customer packet, then map records through local fixtures | Concrete discovery inputs; implemented integration/acceptance/recovery; solo handover limits; optional AI remains optional |

Do not add a full separate course for each prerequisite, remove published paths or equalize the number of topics artificially. Preserve all existing content through an explicit keep/reveal/clarify/add/reorder/optional disposition. A topic moved in reading keeps a stable identity/alias; any genuine split has an old-to-new content mapping before implementation.

## 9. Progress, content and integration safety

- Keep canonical slugs, old numeric aliases, all existing step/group fragments and malformed-link fallbacks. Any new setup subtask maps beneath the appropriate existing step; do not invent a second route hierarchy casually.
- Preserve the original nine-path planner catalogue, saved curriculum snapshots, item keys, completions, review dates, locks, pause/resume history and Today. Reading changes must not reinterpret historical tasks or estimates.
- The current reader has no independent topic-completion API. Use truthful selected/viewing state. Do not add completion checkmarks, Continue/resume persistence, scores or mastery percentages without an existing proven source and an approved mapping. A reviewed My Plan task is not automatically a whole skill mastered.
- Read all sixteen paths publicly. Seven expansion paths remain readable without forcing unsupported planner goals. My Plan alone schedules. No automatic plan creation, rebuild or cross-module data transfer.
- Reuse content/resources where helpful without requiring every module to integrate. Keep FDE's AI branch optional, mock-only AI exercises honestly labelled and core learning independent of paid services.
- Later approved authoring updates generated presentation/reading/SEO/Knowledge copies together. Preserve chunk IDs where the source identity is unchanged; record old/new corpus hashes. Live embedding/Atlas writes remain a separate dry-run/quota-aware operation, never a surprise startup task.

## 10. Proposed corrective order — within existing Phase 8 / 8A

These are work batches, not new master phases or a reset of technically completed work. The approved reader/content batches are implemented locally; see the current checkpoint above.

1. **Agree on this learner contract and the revised screens.** Review Java's beginner start and one specialist path (Data Engineering) at desktop/mobile sizes. Confirm one connected major-step navigation and visible topic names; remove the earlier mockup's nested topic sidebar and unsupported completion ticks. This is a review artifact, not a requirement to stop all later content authoring for individual learner pilots.
2. **Repair coverage and activities across all sixteen in coherent batches.** A: Frontend/Backend/MERN/Java; B: DSA/Android/Analytics/ML/DevOps; C: DE/QA; D: AI Apps/FDE; E: Security/Platform/MLOps. Use each audit ledger: reveal existing concepts, fill specific setup/exercise/topic gaps, assign exact reading and verify the bounded outcomes. One connected practical case per path; advanced branches retained. No copying vendor lessons, arbitrary topic quota or bloat.
3. **Implement the approved reader and Phase 8A visual path.** Reuse existing components/contracts, keep two canonical page types and all stable links/progress. Start labels, topic visibility and optional/core Next behavior come before decorative motion. Preserve theme/navbar/animations and avoid a new graph dependency unless the final structure actually requires it.
4. **Verify complete scope and update the current docs.** Check all paths/steps/groups, content-resource fit, first-task execution and expected output, progress/history preservation, responsive/keyboard/focus/error states and generated corpus parity. Run relevant tests once per meaningful completed batch and full release checks at integration. Record technical/content/learner/live status separately. Deployments and Atlas refresh follow existing owner-managed steps.

## 11. Acceptance checks for later implementation

- Every path shows who it is for, a precise starting action and an honest outcome before a learner opens a group.
- Every selected step exposes its ordered topic names and concise explanations; essential material is not blank until clicked.
- Every required topic has a matching reading scope, a feasible action and a concrete check; conceptual/design work is not presented as executed software.
- All sixteen audit ledgers are resolved as retained, deepened, added, clarified or intentionally optional, with reasons. Do not claim all 1,135 entries independently reviewed from a link/schema check.
- Optional steps have clear labels and do not intercept the core Next action. All topics remain accessible; prerequisites guide without unexplained locks.
- Desktop has one major-step path plus one content region; mobile reflows without a required pan/zoom canvas. Keyboard, focus restoration, screen-reader labels, contrast, zoom and reduced motion are checked.
- Canonical/direct/legacy/malformed links, refresh/Back, signed-out reading and existing guarded actions remain correct. Both themes and 320/390/768/1024/1440px-equivalent layouts are exercised with real content.
- Existing plans/history/progress and Today remain unchanged. No unsupported seven-goal scheduling or automatic completion slips in through visual work.
- Preserve original technical depth/content and source attribution. Execute relevant local exercises during authoring; independently reviewed/learner-tested/live status is reported only when it actually happened.
- Owner sees real implemented screenshots compared with the approved proposal. Automated tests do not establish comprehension; record actual walkthrough/learner observations when available without inventing a score or mandatory external-review pause.

## 12. Approval boundary and current evidence

Historical research checkpoint before subsequent owner approval and implementation: research and this correction plan were complete as a proposal. Existing publication approval remains valid. No application code, curriculum JSON, generated export, database, embedding, live service, Java sample or dependency was changed during this research task. No full server/client suite is run for Markdown-only research. Document links, all-sixteen inventory reconciliation and diff scope are checked; limitations and individual source scopes remain in the audit.

## Historical delivery and visual-reference record

The following dated records explain earlier approvals and implementation history. They do not override the current correction proposal above, reset publication approval or authorise a competing map/list interface.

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

# PrepStack — Projects & Project Workspace Master Plan

## Current execution and refinement boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

**Version 1.1 | Research date: 21 December 2026 | Owner: Sahil / PrepStack**
**Status:** Phase 10B research and implementation companion. Scope is proposed.
**Companions:** [Master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md), [Roadmaps](ROADMAP_MODULE.md), [My Plan](MY_PLAN_MODULE.md) and [Practice & Skill Assessment](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md).

The [current execution checklist](../../BUILD_CHECKLIST.md#current-execution) records approved work. Phase 10B’s initial proposal preserves the generator and adds reviewed/on-demand blueprints, saved history and export. Private workspace, milestone tracking, GitHub monitoring and planner imports are retained as deferred scope, with a separate phase-entry decision; none is a dependency of standalone use.

> Help a learner choose a project they can realistically finish, build and test it in stages, explain their decisions, and retain honest evidence of what they did. The workspace makes the next step and the remaining uncertainty visible.

## Contents

1. Recommendation and existing baseline
2. Research method and limits
3. Competitors and workspace patterns
4. Public reviews, counterevidence and gap register
5. Learning principles and product positioning
6. Scope, requirements and release slices
7. Project selection and blueprint design
8. Workspace UX and learner journeys
9. Milestones, scope changes and My Plan integration
10. Feedback, assessment and proof of work
11. Original project blueprints and acceptance fixtures
12. Portfolio, resume and interview handover
13. Architecture, contracts and migration
14. AI, repository integration, privacy, reliability and cost
15. Implementation order within the sixteen-phase plan
16. Test matrix and real-learner pilot
17. Metrics, release decisions and open questions
18. Source and resource index

---

## 1. Recommendation and existing baseline

### 1.1 Build the missing journey around the generator

PrepStack already documents an AI project-idea generator. Extend the path from that idea into **a versioned brief → a few meaningful milestones → a working artifact and tests → feedback → explanation and a truthful case study**. Keep manual/custom projects and reviewed blueprints usable without paid AI. Retain planner/assessment integration designs as deferred options; the standalone generator/blueprint does not require them.

The workspace should be a learning coordination surface, not a second calendar or a mandatory cloud IDE. Learners can code locally and attach appropriate references and outcomes. My Plan remains responsible for dates, capacity, reviews, recovery and confirmed schedule changes. Assessment remains responsible for interpreting evidence. A finished checklist, a GitHub URL and a deployment screenshot each support different claims; none alone proves independent skill.

### 1.2 Baseline confirmed from supplied documents

The local [project routes](../../server/src/modules/project/project.routes.js) expose idea generation, listing, detail and deletion. The [project model](../../server/src/modules/project/project.model.js) stores owner-scoped ideas. [My Plan](../../server/src/modules/plan/planGenerator.js) already schedules project activities from role roadmaps. Scheduling milestones from this workspace requires its own adapter. Confirm deployed behavior and compatibility at the implementation baseline.

| Existing/documented asset | Retain | Proposed extension |
|---|---|---|
| Project generation accepts technology stack, domain, complexity and constraints | Existing entry and stored ideas; current validation and access rules | Optional goal, available effort and desired learning outcomes; do not require resume input |
| Generated descriptions/tags/timelines/STAR bullets | Preserve original generated output and provenance | Treat these as suggestions; separately confirm scope and create evidence-based final case study |
| Configurable provider fallback, timeouts, circuit breaker, free-tier quotas and concurrency protection | Existing budget authority and error semantics | Workspace core has no generation dependency; optional transformations share existing limits |
| Saved ideas and project-count dashboard | Old records remain accessible and counted as ideas | Distinguish idea, started workspace, implemented work and evaluated evidence |
| Roadmap skills/checkpoints and role requirements | Canonical skill/activity IDs and prerequisites | Approved project-to-outcome mappings; no duplicate stack-specific project copies for equivalent work |
| My Plan optional practice, splitting, protected commitments, recovery and preview/confirm | One scheduler with actual remaining-day capacity | Schedulable project milestone parts and outcome sync |
| Shared assessment/evidence contract | Completion, implementation, transfer and defense separate; method/version/date | Project-specific rubric and artifact references through existing adapters |
| Account ownership/deletion and private-data boundaries | Existing authorization/deletion lifecycle | Include workspace drafts, artifacts and downstream private projections |

Exact models, routes, saved-idea formats, runtime versions, quota values and UI must be checked at the baseline commit. Do not hardcode historical provider names or quotas from README into new architecture. Existing generated “recruiter-ready” wording should not become a verified-quality label. A generated idea is not a completed or independently assessed project.

### 1.3 What learners should gain

- A suitable starting project rather than an endless list of ideas.
- Clear minimum scope, prerequisites, expected effort and optional depth.
- A small next step with a definition of done and a way to ask for useful help.
- A manageable return after being blocked or absent.
- A distinction between features built, tests reported, criteria reviewed and skills not yet assessed.
- A case study and interview narrative grounded in actual work, without fabricated metrics or employer promises.

Primary users remain placement students, job switchers and returning learners. FDE and other intermediate specializations can reuse this structure once their foundations, tasks and reviewers are ready. This report introduces no new demand ranking or claim that a particular project guarantees interviews.

---

## 2. Research method and limits

### 2.1 Evidence types

- **C:** official product page/help or public interface; establishes advertised/shown capability, not independent effectiveness.
- **R:** public user experience/opinion; self-selected and identity/purchase/affiliation often unverified.
- **S:** research on learning/feedback/assessment; population and outcome limits apply.
- **T:** primary implementation/reference documentation.
- **P:** proposed PrepStack behavior; requires code audit, review and learner validation.
- **B:** supplied PrepStack documentation; current implementation not independently verified.

Nine learning products and one adjacent work-management product were selected for relevance: CodeCrafters, Frontend Mentor, Hyperskill, The Odin Project, roadmap.sh Projects, GreatFrontEnd Projects, devChallenges, Boot.dev, Codecademy Projects/Workspaces and GitHub Projects. This is not a traffic-ranked or exhaustive “top ten.” They serve different audiences and cannot be ranked by raw project counts.

### 2.2 What was examined

Public challenge catalogs and briefs, stage/progression descriptions, feedback/submission guidance, workspace privacy/options, official integration documentation and selected public learner discussions. Searches included direct product reviews and problems around setup, vague instructions, tutorial dependence, project scope, useful feedback and portfolio sameness. Positive, negative and mixed examples were retained; sparse areas are explicitly recorded.

No paid subscriptions, authenticated competitor sessions, actual test submissions or benchmark comparison were performed. Some page opens failed; search-retrieved reports remain valid leads with their retrieval limits stated. Some indexed content is historical or cached. Exact pricing, current tier entitlements, private functionality and resolved-defect status require rechecking before implementation. A missing feature in public evidence is not proof of product absence.

### 2.3 Avoiding misleading conclusions

Provider testimonials are not independent reviews. An affiliated launch post with positive replies doesn't establish educational efficacy. A request for code review after a challenge demonstrates a feedback need, not necessarily a platform defect. Complaints about an AI bootcamp must not be generalized to all Hyperskill self-paced projects. Reviews of GreatFrontEnd Interviews are not automatically reviews of the separate Projects product. A claim that a project led to a job is anecdotal, not a hiring guarantee or causal result.

No PrepStack user interviews, support records, session analytics or first-party review corpus were available. The earlier friends' feedback was not supplied verbatim. Public evidence informs design questions; the learner pilot must determine whether these needs occur in PrepStack.

---

## 3. Competitors and workspace patterns

### 3.1 Public comparison matrix

| Product / evidence | Display and learning workflow | Useful pattern for PrepStack | Limit / unverified question |
|---|---|---|---|
| **CodeCrafters** [C01] | Challenge overview, ordered stages, local editor/repo, push-to-test, results and hints/examples | Break difficult systems into resumable stages with observable behavior | Testing/authorship/independent learning are different; full private runner/current tier not audited |
| **Frontend Mentor** [C02–C04] | Filtered challenges and briefs, design/product variants, repository/live links, retrospective, feedback and currently advertised AI reviews | Separate brief, deliverable, reflection and feedback; original design decisions where task calls for them | Current AI accuracy not independently assessed; historical reviews may predate AI/product challenges |
| **Hyperskill** [C05–C06] | Project stages linked to concepts, knowledge map and study plan, gradually extending previous code | Bring prerequisite learning close to the current build step | Exact personal estimation/adaptation and code-review validity unverified; regular projects and bootcamp separate |
| **The Odin Project** [C07] | Free curriculum with practical projects and community support; portfolio/career lessons | Independent building within a coherent curriculum, documentation use and finishing | Self-directed work can require a bridge; response time and job claims not independently established |
| **roadmap.sh Projects** [C08–C09] | Project catalogs by role/difficulty, written requirements, solution submissions/community feedback prompts | Connect roadmap learning to small concrete builds and scope | Public submissions don't prove evaluated quality; distribution and turnaround of feedback not established |
| **GreatFrontEnd Projects** [C10–C11] | Project/design challenges, difficulty/level, component tracks leading to larger libraries/pages | Reuse small components within meaningful larger deliverables | Interviews reviews cannot validate Projects; exact review depth and ongoing support not fully inspected |
| **devChallenges** [C12] | Challenges organized by responsive, JS, frontend-library and backend/full-stack paths; free/premium tasks | Clear brief and role/skill filtering with technology choice | Robust current product-specific review set and assessment process not established |
| **Boot.dev** [C13] | Guided curriculum projects plus explicit personal-project work and repository artifacts | Progress from guided practice to independent decisions, not permanent tutorial following | Project difficulty and learner expectations vary; platform/curriculum outcomes aren't proof of independent skill |
| **Codecademy** [C14–C15] | Practice vs portfolio projects, guidance/effort labels, browser Workspaces, sharing/privacy options | Make guidance level explicit; permit experimentation and personal variations | Browser execution infrastructure is a substantial separate capability; it is not required to ship PrepStack workspace |
| **GitHub Projects (adjacent)** [C16] | Board/table/roadmap over issues and pull requests, custom fields and multiple views | Reference artifacts/tasks where learners already build | General work management doesn't supply pedagogy or skill evidence by itself; avoid recreating its breadth |

### 3.2 What to borrow from stages, without copying infrastructure

CodeCrafters publicly describes stages, working in one's preferred local setup and tests triggered by push [C01]. Hyperskill connects stages to relevant topics and progressively extends prior code [C05]. Both show why the next outcome should be small enough to start and concrete enough to check. PrepStack can adopt this task structure while retaining local work and existing evidence adapters. A custom multi-language runner is neither a prerequisite nor approved by this report.

Every milestone should answer: what changes, how to know it works, which prerequisite to revisit, what counts as help, what can be deferred and what to do when blocked. A prerequisite is not an instruction to consume an entire unrelated course before touching the project.

### 3.3 Frontend Mentor and GreatFrontEnd: briefs and product decisions

Frontend Mentor's current public catalog distinguishes design challenges from product challenges without supplied designs [C02–C03]. Its submission guidance includes repository/live references and a retrospective about decisions, difficulties and feedback needs [C04]. GreatFrontEnd Projects shows component tracks and project levels [C10–C11]. These support two useful modes: implementing a given original/authorized brief and making selected product decisions independently.

Do not equate screenshot similarity with overall quality. Include behavior, accessibility, error/empty/loading states, tests and explanation as appropriate to scope. Don't require a professional paid design file or public deployment to prove early-stage learning. PrepStack should use its own briefs/assets, not recreate proprietary competitor pages or lift their challenge content.

### 3.4 Curriculum-to-independent transition

Boot.dev's personal-project page explicitly frames work with less hand-holding [C13]. Codecademy labels practice projects differently from independent portfolio projects, and offers workspace experimentation [C14–C15]. The Odin Project provides projects in a broader curriculum and career context [C07]. Use this distinction in PrepStack: a guided build, independent extension and bounded unseen change request are different learning activities, even if they share one repository.

Learners may need more or less support per milestone. Asking for help should remain acceptable. Log the support in evidence; don't turn it into an opaque penalty. A repository that runs after AI help can still be a useful artifact, while independent explanation/change ability remains a separate check.

### 3.5 Workspace versus project-management product

GitHub Projects already supports configurable boards and issue/PR-linked tracking [C16]. PrepStack's initial workspace should focus on the brief, next milestone, blocker, decision notes, acceptance evidence and planner handoff. Use a simple list by default. No sprint points, extensive custom fields, team permissions, real-time multiplayer or second calendar unless actual learner tasks justify them.

A later optional repository integration may reduce copy/paste, but manual links are sufficient for a first useful workflow. It must not automatically convert commits or green CI into skill mastery.

---

## 4. Public reviews, counterevidence and gap register

### 4.1 Selected review register

Fourteen discussion/editorial sources are included. Each row summarizes one source; multiple comments in one thread are not counted as independent studies. Reports are not representative ratings. Preserve response/correction context and historical product edition.

| ID / source | Public experience, paraphrased | Implication and qualification |
|---|---|---|
| **R01 — CodeCrafters stage-improvement forum, Dec 2024–Feb 2025** | Mixed praise for local/git workflow and confusion about stage wording/setup; reported test/code mismatch; team replies offer clarification | Make setup versus task explicit, pin instructions, show stale-test/infrastructure state; no claim all stages are defective |
| **R02 — non-beginner resource discussion, Aug 2026** | Learner seeks real builds with hints; commenter values stages and tests over tutorial lists | Supports demand for bounded independent work; one recommendation, affiliation/actual usage unknown |
| **R03 — Frontend Mentor learner, Jan 2024 thread** | Learner likes receiving designs/tasks without hand-holding and seeks additional projects | Some learners prefer autonomy; not evidence all beginners want it |
| **R04 — Frontend internship portfolio discussion, Aug 2024** | Learner asks whether challenge projects count; self-described experienced respondents value being able to explain decisions; one reports personal interview benefit | Ownership/defense useful to investigate; identities and hiring outcomes unverified, not general hiring policy |
| **R05 — Kevin Powell editorial, undated relative publication** | Praises challenge sites for overcoming idea block, suggests extending generic tasks before portfolio use | Expert commentary, not controlled employer evidence; customization should demonstrate decisions, not guarantee novelty |
| **R06 — Hyperskill premium discussion, Nov 2025 with later comments** | Some users report unclear project wording, changed content quality and frustration with AI emphasis | Review clarity and support choices; subjective authorship guesses are not factual proof about content origin |
| **R07 — Hyperskill project-choice discussion, Dec 2023** | Learners discuss doing needed projects versus more practice; one values extra projects to reinforce terse theory | Avoid forcing every project; allow meaningful targeted repetition and coverage |
| **R08 — The Odin Project stuck/progress discussion, Feb 2022** | Learner says debugging blocks can last days and estimates were optimistic | Add blocker triage, smaller reproduction and recovery; individual experience not platform-wide defect |
| **R09 — The Odin Project AI-reliance discussion, Apr 2026** | Learner understands helped code but struggles to begin independently and feels discouraged | Scaffold initiation and independent small changes without shaming; self-report not a causal experiment on AI |
| **R10 — roadmap.sh-inspired CLI learner, Oct 2024** | Completed first small task and seeks external feedback | Completing brief doesn't eliminate need for review; not proof platform feedback unavailable |
| **R11 — devChallenges solution review request, Jan 2023** | Learner says app works but wants feedback on React/code quality | Distinguish functional acceptance from maintainability/idioms; historical single request |
| **R12 — Boot.dev learner discussion, Nov 2025** | Mixed positive structure and report that leaning on tutor speeds completion while language specifics remain difficult; recommends personal projects | Show support and require relevant explanation/change evidence; no inference every tutor user learns less |
| **R13 — Boot.dev review thread, 2025 comments** | Commenter values beginner structure/gamification, also finds project difficulty variable and uses help | Support level and prerequisite fit need choice; dates span thread/comments, not one tested release |
| **R14 — Codecademy/career discussion, Aug 2022** | Learner asks whether certificate/projects suffice; comments disagree and advocate personal extensions | Shows expectations gap, not evidence of actual employer screening requirements or degree policy |

Full-page opens succeeded for R01, R06 and R12; other reports were examined in search-retrieved text in this pass. Some attempted full-page opens failed. Direct URLs and date context are in section 18. Independent reviews of the current Frontend Mentor AI reviewer, current devChallenges evaluation and GreatFrontEnd Projects specifically were sparse. Broader GreatFrontEnd review threads predominantly concern Interviews/mixed products and are not used to conclude Projects quality. An AI-bootcamp complaint was excluded from evidence about ordinary Hyperskill self-paced projects.

### 4.2 Gap-to-requirement matrix

| Need / evidence | Proposed response | Validation |
|---|---|---|
| Idea block [R03, R05] | Small curated selection with why it fits goal/prerequisites/effort; preserve custom idea | Learner selects sensible scope and explains trade-off without endless browsing |
| Setup/task confusion [R01, R06] | Separate environment checklist from milestone acceptance, versioned instructions | Fresh learner can identify first build action and reproduce author's sample |
| Completion without ownership [R09, R12] | Record help and ask for a small independent explanation/change | Ability observed on bounded new change, not inferred from green checklist |
| Stuck for days [R08] | Blocker card: expected/actual/minimal repro/what tried; hint ladder; fallback prerequisite | Learner can obtain actionable next step without restarting whole project |
| Need useful code feedback [R10, R11] | State review scope, request one concrete concern; rubric and ungraded states | Feedback identifies supported issue and next action, accepts alternatives |
| Generic portfolio uncertainty [R04, R05, R14] | One justified extension, decision log, limitations and evidence-backed case study | Learner can explain contribution; no duplicate generic claims/fake metrics |
| Guidance varies by learner [R03, R07, R13] | Guided/brief-led/custom modes with optional support per milestone | Learner can change support without losing work or falsifying evidence |
| Time/scoping friction [R08; My Plan baseline] | Effort ranges, bounded core/extension scope and preview changes | No hidden project growth or duplicated scheduled hours |
| Review capacity uncertain [sparse evidence] | Useful self-review and optional human review without promises | Progress possible while review pending; label method and review queue |

### 4.3 What remains hypothesis

Personalization from canonical skill gaps, cross-roadmap credit, a My Plan-linked project, and a documented defense may be valuable together. Competitors already offer many individual features. This research does not prove PrepStack's integration is unique or superior. The workspace needs first-party observation of project choice, initiation, a blocked step, scope reduction and return after absence.

---

## 5. Learning principles and product positioning

### 5.1 Evidence from research

A 2024 meta-analysis of project-based learning and computational thinking reports benefits across its included student experiments/quasi-experiments [S01]. A 2025 programming-scaffolding meta-analysis abstract reports positive effects with differences by learner/setting [S02]. These provide reasons to test structured projects and support, but are not direct evidence of job-switcher interview outcomes or PrepStack effectiveness. Population, intervention, duration and assessment differ; effect sizes are not transferable product promises.

The earlier assessment research also established useful bounded principles: actionable feedback, worked-example/problem-solving progression, retrieval/transfer distinctions and validation of intended score interpretation. Reuse those contracts and sources rather than invent a “portfolio readiness” score. No rule says every learner should build entirely unaided or that every tutorial harms learning.

### 5.2 Product loop

1. Choose a meaningful outcome with a feasible core.
2. Check prerequisites and environment; offer a bridge where needed.
3. Implement a small milestone, using appropriate help.
4. Check observable behavior, explain decisions and note uncertainty.
5. Fix issues, then perform a matched independent change when relevant.
6. Summarize actual contribution, tests, trade-offs and limitations.
7. Reuse evidence in My Plan and interview preparation with explicit scope.

**Separate states:** idea generated; scope confirmed; implementation reported; artifact submitted; criterion checked; explanation demonstrated; fresh change assessed; case study exported. None should silently stand for all the others.

### 5.3 Positioning

“Build a project you can finish and explain” is a useful proposed promise if the workflow delivers it. “Recruiter-approved”, “production-ready”, “guaranteed unique”, “ATS optimized”, “verified engineer” or “guaranteed job” are unsupported. Prefer concrete descriptions of checked behavior and review method. Students can build useful projects with familiar ideas; novelty is not a necessary substitute for correctness, ownership or depth.


## 6. Scope, requirements and release slices

### 6.1 First release

Preserve Quick Idea and saved ideas. Independently review and build [Community Equipment Checkout](#111-family-a--community-equipment-checkout) before publishing it as the first blueprint. The learner can open its brief, confirm the minimum scope, see the next milestone, save progress and a blocker note, and record a simple acceptance self-check. Keep the workspace private and label the learner's results as self-reported.

The workspace can ship before scheduling. Once the Phase 10B planner adapter passes its checks, let the learner preview and confirm one eligible milestone through My Plan. The first blueprint's 6–9 hours is an author estimate to check with an independent build and learner observations. The other blueprint families are expansion candidates.

### 6.2 Mode and state

The first release uses the reviewed brief in a private workspace. Custom scope authoring, independent extensions and formal review states below are future options.

| Mode | Scope source | Support | Evidence interpretation |
|---|---|---|---|
| Guided build | Reviewed brief + optional examples/hints | Scaffold selected steps | Built with recorded support; independent scope not assumed |
| Brief-led build | Reviewed requirements, choices left open | Docs and optional help | Conditions/declarations visible; artifact checked only by named method |
| Custom project | Learner-confirmed own/generated/imported idea | Editable milestone proposal | Personal/unreviewed content status, no implicit curriculum approval |
| Independent extension | Bounded changed requirement | Declared support condition | New observation of limited transfer/defense; no whole-role verdict |

Workspace lifecycle: draft → scoped → active → paused / blocked where needed → implementation reported → review/defense pending → archived/finished. Model operational status separately from evidence state; a blocked milestone may have valuable partial evidence. Don't make a complex mandatory workflow the price of saving a note.

### 6.3 Requirements and acceptance

Apply the relevant checks when each feature ships. Planner, feedback, artifact and handover requirements cover future slices as well as the first workspace.

| ID | Requirement | Acceptance condition |
|---|---|---|
| PW01 | Old project ideas preserved | All prior ideas readable; no forced conversion or new generated claims |
| PW02 | Useful free entry | Reviewed brief and manual workspace usable without external paid service/AI |
| PW03 | Clear minimum scope | Core/optional/deferred visible; user can state what finish means |
| PW04 | Actionable milestones | Each core milestone has deliverable, acceptance, effort range and dependencies |
| PW05 | One calendar | Project submits candidates to My Plan; dates only from existing scheduler |
| PW06 | Safe scope changes | Diff, impact on dependencies/evidence/plan, confirmed revision; history preserved |
| PW07 | Honest evidence | Method/version/date and assessed dimension visible; unknown not scored |
| PW08 | Blocker recovery | Save minimal context, get structured next options, preserve partial work |
| PW09 | Artifact reference integrity | Version/snapshot scope stated; link presence doesn't prove ownership or quality |
| PW10 | Truthful handover | Final narrative and bullets use learner-confirmed work and measured/qualified claims |
| PW11 | Private by default | No automatic repo/code/notes publication, ingestion or AI transmission |
| PW12 | Resilience | Save/reload/conflict/AI failure doesn't lose work or mark criteria passed |
| PW13 | Coherent integrations | Canonical IDs, shared assessment/evidence/budget, no duplicate milestones/credit |
| PW14 | Accessible focus | Keyboard, small laptop and mobile planning flows; minimal required fields |

### 6.4 Deliberate deferrals

Defer custom briefs, feedback requests, formal project defense, private case-study export and additional blueprints until the first workspace is tested with learners. Public sharing, team features, repository ingestion, hosted execution and AI code review require their own approvals and release checks.

---

## 7. Project selection and blueprint design

### 7.1 Selection inputs

Use the user's chosen role/roadmap, relevant canonical skills, prior *appropriately scoped* evidence, preferred stack, real available effort, support preference and environment constraints. Ask only missing critical inputs. Existing My Plan can supply availability, but ask permission/confirm purpose before using private analyzer context. Never require raw resume or work documents.

Offer at most a few clearly differentiated options initially, not dozens of indistinguishable generated cards. Each shows learning outcomes, prerequisites, approximate active effort and basis, setup requirements, free/local path, minimum deliverable, review method and what it does not assess. Stack preference is not competence; an unverified skill mapping remains unknown.

### 7.2 Transparent recommendation policy

Filter approved blueprints by prerequisite fit/bridge, access, environment, time scale and user goal. Distinguish hard prerequisites from optional advantages. Prefer meaningful coverage of an observed/selected goal gap without sacrificing feasibility; use stable tie-breaks and a concise reason. No arbitrary “97% match”. If no reviewed option fits, say so and offer smaller/custom scope with its unreviewed status. Let learner choose interest even when it differs from recommendation; explain missing prerequisites.

Example: “Fits your selected SQL outcome, runs with synthetic local data and has a small core. API deployment is optional and not included in your current estimate.” Do not claim job-market prevalence without dated relevant evidence.

### 7.3 Blueprint contract

A reviewed blueprint needs: stable ID/version; intended learner/outcomes and prerequisites; original problem/user scenario; constraints; core acceptance; optional extensions; milestone DAG; effort components and minimum useful segment; artifact/evaluation/defense requirements; hints and teaching references; environment/operating costs; data/rights/privacy notes; known exclusions; independent reviewer and freshness metadata.

A generator/custom idea may propose these fields but cannot set its own approval status. Preserve original output as source. Validate structure and canonical IDs, then let learner edit/confirm the personal brief. Global curriculum publication requires separate content review. “Unreviewed” does not mean unusable; it describes the reliability and scope of advice/assessment.

### 7.4 Personalization that means something

A useful variant changes user constraints, data shape, failure handling, accessibility need or stakeholder requirement and documents why. Adding a random project name, stack badges or unnecessary microservices does not create meaningful differentiation. Reuse canonical outcomes and project family while versioning actual differences. Equivalent work across two roadmaps counts once; different requirements require explicit additional criteria.

Learner interest matters, and a familiar CRUD or UI project may be appropriate. Encourage one justified extension after the core works rather than mandatory novelty/scale. Template license and attribution preserved. An original brief must still be checked for feasibility, ambiguity and hidden paid dependencies.

---

## 8. Workspace UX and learner journeys

**Deferred scope:** retain this research; implementation is outside the standalone idea/blueprint slice and needs its own approved phase entry.

### 8.1 Information architecture

Reuse the existing Projects section. Distinguish **Ideas**, **My workspaces** and **Reviewed blueprints** without making three separate products. Saved old ideas remain intact. Default personal workspace has Overview, Milestones, Evidence & feedback and Case study; decisions/blockers live near the relevant milestone rather than in obligatory extra tabs. Use My Plan link for scheduling.

A summary shows core acceptance progress and review status separately, not a large mastery percentage. Counts have a defined denominator/version. Dates carry “from My Plan” or “personal target, unscheduled”; never imply a hand-typed workspace target is a scheduled commitment.

### 8.2 Choose and scope

```text
PROJECT BRIEF · Community Equipment Checkout
Practice inventory state and input validation with synthetic examples.
Core estimate: 6–9 active hours · author estimate, not a deadline
Prerequisites: basic functions, collections and local file handling

Core
  Record checkout, reject unavailable quantity, return once
  Save/reload local state; test the specified cases
  Explain two design decisions and one limitation

Later, optional
  API or UI adapter · multiple users · hosted deployment

[View requirements] [Adjust personal scope] [Create workspace]
```

Illustrative blueprint; only display approved content as reviewed after review. Preview scope and support, include local/free requirements and no requirement to publicize code. Learner can create a custom workspace by entering a problem/outcome and minimal deliverable, then add optional fields later.

### 8.3 Default workspace

```text
Community Equipment Checkout                    Active · Saved
Next: Validate a checkout against available quantity
Core milestones: 1/4 implementation reported
Reviewed criteria: 0 · not yet evaluated

Milestone 2 · Minimum working flow
  Deliverable: one successful checkout and clear failure result
  Done when: positive quantity; known item; stock never negative
  Effort left: your estimate / rough author range

[Continue locally] [Record progress] [I'm blocked]

My Plan: next session Thursday · 35 min         [View plan]
Scope: core v2 · optional deployment deferred   [View changes]
```

“Continue locally” opens instructions/references or safe external link; it must not claim to reopen a local IDE unless a real integration exists. A button label must match what it actually does. On no integration, use “Open milestone”/“Copy setup notes”. No decorative inactive controls.

### 8.4 Blocked flow

Ask for expected result, actual result, minimal reproducible context and what was tried—progressive disclosure, not mandatory essay. Warn against pasting credentials or real personal data in plain language. Offer: inspect acceptance example; revisit a prerequisite; identify smaller reproducible case; show conceptual hint; ask a specific reviewer question; reduce scope via preview. Advanced AI help remains optional and privacy-aware.

Record blocker category only if useful: setup, specification, concept, bug, scope, time or external service. It is not a skill failure. Help should target the question; don't replace the whole repository. If a learner cannot produce minimal repro yet, provide a short template/example. Recovery after an absence starts with last meaningful state, the next small action and actual capacity, not guilt/streak loss.

### 8.5 Record progress and evidence

```text
MILESTONE CHECK
What changed?            [short note]
Acceptance checked       [select only the criteria you checked]
Result                    met / partial / not checked / blocked
Reference                 optional repo path+commit, demo or local note
How checked?              local tests reported / self-check / review pending
Help used                 docs / hints / AI / collaborator / other / not recorded

[Save progress] [Request focused feedback]
```

Use existing evidence types instead of new incompatible enums. Store method and source accurately. A learner checking boxes produces reported completion, not independently verified implementation. Partial evidence can be saved before milestone completion. Don't require a public demo at every stage or force a secret/private repository to be public.

### 8.6 Scope editing

Show original/core/extension tasks and dependencies. Common changes: defer optional deployment, choose an equivalent resource, split a large milestone, change stack, swap data context, add small extension. Explain what stays valid, what needs new checks and which current My Plan sessions are affected. A proposal can be saved as a draft without changing active scope.

If a milestone already scheduled is removed, retire it from the new scope rather than deleting history. Saved plan continues to reference its pinned scope until a compatible confirmed plan revision is applied; show this pending mismatch clearly and block contradictory writes. Prefer one coordinated preview/confirm transaction where current architecture supports it; otherwise use explicit, recoverable two-step state. No hidden automatic rescheduling.

### 8.7 Feedback and finish

Before feedback request, ask a specific concern, relevant artifact/version and support used. Show expected review type and availability: authored self-check immediate, AI advisory if enabled, human queue if staffed. Pending review should not block unrelated learning.

A finish checklist covers the declared core, run instructions, evidence method, known limitations, what learner can explain and any unassessed claims. A learner can archive a partial project with honest status. Final case study can be drafted even if no public deployment exists. “Implementation reported complete; defense unassessed” is valid and more useful than falsely certifying the whole project.

### 8.8 Empty/error/mobile states

Define: no saved idea, legacy idea without structured brief, no reviewed match, unavailable paid resource, incomplete setup, no plan, no time this week, pending scope/plan mismatch, private/unreachable repo, stale artifact, review delayed, AI quota/outage, two-tab conflict, offline draft, archived project and deleted source reference. Each needs a useful action and preserved work. Mobile supports planning/notes/self-check; long local coding can be desktop-recommended without preventing access to the brief. Keyboard, zoom and screen-reader flows required.

---

## 9. Milestones, scope changes and My Plan integration

**Deferred scope:** retain this research; implementation is outside the standalone idea/blueprint slice and needs its own approved phase entry.

### 9.1 Decomposition policy

Milestones should produce something inspectable: a contract/sample result, minimal working flow, negative tests, durable state, demo/defense. “Learn React”, “finish backend” and “make production ready” are too vague. Limit initial core to a few milestones, with optional depth collapsed. A milestone can have meaningful parts if dependency and acceptance remain clear; don't chop a 45-minute coherent debugging task into fake 5-minute ticks just to fit.

Separate effort for setup, learning bridge, implementation, verification, feedback fixes and explanation. Track author estimate, learner override and optionally reported actual effort. Estimates are ranges and basis, not measured forecasts without data. External review waiting is calendar latency, not active study minutes; schedule learner review/rework time separately when known.

### 9.2 Candidate contract and ownership

Start with a single eligible milestone in the existing planner preview. Verify capacity, existing progress and retry behavior before enabling it. The more extensive candidate and sync behavior below applies to later integration slices.

Project workspace proposes canonical activity ID, project/scope/milestone revision, prerequisites, remaining effort, minimum segment, splittability, acceptance/outcome target and reason. Existing scheduler decides dates and capacity alongside DSA, CS and reviews. Same project activity appearing in roadmap and workspace is deduplicated, not scheduled twice.

Starting a workspace is not permission to rewrite My Plan. “Add to plan” previews impact, omitted work and forecast using existing service. If no capacity exists, offer smaller scope/later completion or unscheduled self-study. Don't silently consume protected buffer or drop review obligations. Use audited current cap/rounding semantics; don't create a new project time allocator.

### 9.3 Progress synchronization

Saving a project session updates remaining work and reported progress through validated existing paths. Last scheduled part alone can satisfy implementation completion only when declared acceptance status is consistent; final part isn't proof of quality if acceptance remains unchecked. Shared assessment events record evaluated criteria separately. Record actual work once even if entered through Today, workspace and external link return. Idempotency ties source event to canonical task/owner/revision.

A failure of a fresh change check doesn't erase the original working artifact or historical completion. It may create a new recommendation. Auto-sync only trusted/proven data types; manual external report remains labeled. Deleting an artifact link doesn't erase historical assessment, but changes what can currently be inspected and may limit public sharing.

### 9.4 Example capacity scenario

Project core estimate 6–9 active hours; learner has 6 hours/week total and already studies DSA/CS. My Plan must allocate from actual remaining capacity after its policy, not assume all six hours are project time. Show that the project may span multiple weeks and which extras are deferred. A reference milestone range is not a promise to finish by a particular date.

If missed sessions or a discovered bug add work, user can adjust remaining effort, propose scope reduction or seek a later date through preview. A failed test is not permission to double next day's workload. Keep immutable history and locked sessions. A short interview sprint may prioritize explaining the existing project rather than starting a larger new one.

### 9.5 Version changes

Blueprint update never silently alters a learner's active brief. Offer a reviewed migration diff: corrected requirement, new criteria, affected evidence and estimated remaining work. Learner can keep a safe prior snapshot or accept changes; serious incorrect guidance requires clear notification and scoped invalidation. Unsupported claims are withdrawn without deleting legitimate work. Canonical activity equivalence needs explicit mapping; renaming a task is not proof it is the same outcome.

---

## 10. Feedback, assessment and proof of work

**Deferred scope:** retain this research; implementation is outside the standalone idea/blueprint slice and needs its own approved phase entry.

### 10.1 Criterion rubric

Use the shared assessment framework. Example criterion anchors: not demonstrated / partial / demonstrated / not evaluated, with task-specific examples. Record self-review or evaluator method. Unknown is not failure and pending review is not success. Avoid one total score across unrelated projects.

| Dimension | Possible evidence | Not enough alone |
|---|---|---|
| Requirements | Stated user need, acceptance/constraints, explicit excluded scope | AI-generated feature list |
| Implementation | Defined working behavior demonstrated against checked cases | Repo URL, commits count or UI screenshot |
| Verification | Meaningful negative cases, regression test, clear expected vs actual | Test badge without suite/version context |
| Engineering decisions | Explained alternatives, appropriate data/state boundaries, limitations | Framework name or needless infrastructure |
| Debugging | Reproduction, cause, fix and regression evidence | “It works now” without explanation |
| Defense | Learner explains selected decisions/edge cases under stated support | Polished generated README |
| Transfer | Small new constraint/change implemented/explained with known support | Renamed tutorial or identical rebuild |
| Ownership | Declared contribution, collaborators/templates/AI use, scoped observed explanation | Automatic authorship assertion from GitHub or code style |

### 10.2 Evidence trust

Reference link recorded ≠ content retrieved; content retrieved ≠ tests executed; CI result observed ≠ independent authorship; rubric review ≠ guaranteed production safety. Store method, artifact snapshot/ref, content/rubric version, evaluated criteria, support/exposure and date. Never use public stars, commit streaks, line count or deployment URL as a skill score.

MVP supports reported local checks and self-review with reviewed criteria. A human reviewer can evaluate a bounded artifact and explanation if available. AI feedback is provisional advice tied to actual submitted context and rubric, never “verified”. Future trusted CI/runner integration requires its own adapter, provenance and security review. No inference of independent authorship when external help is unknown.

### 10.3 Feedback ladder and alternatives

First state what was checked, what remains unknown and one concrete issue/next step. Point to relevant submitted fragment/result or criterion, not generic best-practice essays. Offer conceptual hint, stronger hint or example on demand and record support. Allow several valid architectures, query patterns and tooling choices. Don't demand a favorite framework unless it is the declared outcome.

Use a dispute/report path for flawed requirements or evaluator mistakes. Preserve submitted version and append corrected evaluation with reason. Infrastructure problems have “could not evaluate” status, not low skill. Pause unsupported recommendation/public claim when a criterion is disputed. Human/AI review outages don't block existing authored self-check or local work.

### 10.4 Change requests and project defense

After core, offer one small bounded extension: handle a rejected input consistently, support a new CSV column mapping, add an empty state, explain why an alternative data model was rejected, or reproduce/fix a seeded issue when that module is ready. Specify starting artifact, allowed help, environment, effort and acceptance. Don't make an unseen task so broad that it mainly tests unrelated prerequisites.

Defense prompts should ask for concrete examples from the learner's work: what failed, how verified, which trade-off chosen and what still doesn't work. A prepared written answer can be self-reported evidence; observed independent explanation under a rubric is different. No mandatory webcam, voice recording or intrusive authorship surveillance.

### 10.5 Shared learning reuse

Roadmap checkpoint can display relevant project criterion evidence without duplicating it. Role Analyzer may refer to learner-approved actual project facts when a future feature is explicitly implemented, but its resume evidence match and competency evidence remain separate. Standalone simulation integration is removed with Phases 12/12A. Existing project defense remains within Career; no module may silently ingest private repo/source or claim knowledge of unseen code. Learning records never enter a shared public retrieval index.


## 11. Original project blueprints and acceptance fixtures

These briefs were written for this report. They are examples for content review and pilot selection, not completed production lessons or copies of competitor tasks. Three families illustrate reuse; only one should be fully authored first. Core estimates below are planning proposals; independent review and observed learner effort still required.

### 11.1 Family A — Community Equipment Checkout

**Learner:** programming foundation / early application builder. **Goal:** implement state transitions and input validation, test edge cases, explain a small design. **Data:** synthetic item inventory and fictional borrower aliases only.

**Core:** list equipment, record positive-quantity checkout when available, reject unknown item/invalid quantity/insufficient stock, return each checkout at most once, preserve data locally with documented restart behavior. Choice of CLI or suitable existing UI environment; don't require building both. No real personal data, accounts, payment, public availability guarantee or multi-user booking system.

| Milestone | Output and acceptance | Author effort range |
|---|---|---:|
| A1: brief and setup | Define state/contract, run simple local example, choose persistence approach | 60–90 min |
| A2: minimum flow | Successful checkout/return; stock never below zero; duplicate return doesn't add stock again | 120–180 min |
| A3: negative cases and persistence | Test invalid/unknown/insufficient inputs and restart behavior; show expected/actual | 120–180 min |
| A4: explain and hand over | Setup/run README, limitations, short demo and two decisions; one bounded change proposal | 60–90 min |
| **Total core** | Four dependent milestones; active work only | **360–540 min (6–9 h)** |

These ranges include the listed learning/check work but not indefinite review waiting or optional extensions. If prerequisite bridge needed, add separately and show new total. Use coherent minimum session lengths; A2 can be split into approved meaningful parts without marking entire feature complete.

**Acceptance examples:** initial stock 2; checkout quantity 1 → available 1; reject quantity 2 while only 1 available with no mutation; first return → 2; repeated return does not exceed 2. Explicitly decide result shape and persisted operation identity. An input-validation rejection should not consume an ID/stock unless contract deliberately states otherwise.

**Optional extensions:** accessible UI, API adapter, concurrency/transaction reasoning, deployment or inventory audit report. Each is separate scope with prerequisites and estimate. A single-user local solution cannot be described as a tested multi-user service. Defense: explain duplicate-return handling, what happens after crash, and why chosen state/persistence fits core.

### 11.2 Family B — Workshop Data Quality Briefing

**Learner:** analyst / data-engineering foundation. **Goal:** turn messy synthetic event records into a reproducible quality report. **Core:** validate IDs and non-negative integer duration, classify invalid/duplicate records, retain first valid occurrence per ID, summarize accepted minutes and document policy. Local CSV and script/notebook sufficient; no cloud or real attendance data.

Use this deliberately small fixture before larger reviewed variants:

| Row | event_id | minutes | Classification |
|---:|---|---|---|
| 1 | e1 | 15 | accepted |
| 2 | e2 | 30 | accepted |
| 3 | e2 | 30 | duplicate of first valid ID |
| 4 | e3 | -5 | invalid |
| 5 | e4 | ten | invalid |
| 6 | e5 | 0 | accepted |
| 7 | empty | 20 | invalid |

Expected report: **7 input rows; 3 accepted; 1 duplicate; 3 invalid; 45 accepted minutes**. Classification order: validate required ID and integer/non-negative value first, then apply duplicate rule to valid IDs. A malformed early row must not reserve its ID. Preserve row numbers/reasons; don't silently drop invalid data. Count conservation: accepted + duplicate + invalid = input rows.

**Milestones:** agree policy/schema → parse/classify with exact fixture → run larger edge cases and reproduce report → explain assumptions and a change request. The fixture is not enough to prove a robust CSV parser. Additional author QA includes blank lines/headers, whitespace policy, invalid then valid same ID, conflicting valid duplicate values, encoded delimiters/quoted fields and deterministic rerun. State whether rerun reads source fresh versus writes a persistent ingestion store; those are different tasks.

**Extension:** configurable mapping for another synthetic source, date/time fields with explicit zone policy, aggregate quality dashboard. Broader ETL/ML claims require additional reviewed outcomes. Defense: why first-valid wins, what information is lost, and what would change under a latest-valid policy.

### 11.3 Family C — Client Onboarding Import Adapter (conditional specialization)

**Learner:** intermediate backend/data learner, with optional FDE orientation. **Goal:** translate simulated stakeholder requirements into a bounded integration and handover. This is not professional client experience or a beginner shortcut.

**Scenario:** two fictional organizations export the same entity in different CSV schemas. Build a local import preview using synthetic records and explicit config mappings. Produce accepted/rejected rows with reasons; no writes until an explicit confirmation in the simulated workflow. Include unsupported-field behavior, duplicate policy, bounded error recovery, tests and a short stakeholder-facing explanation. Use mocked/local data and stub services. AI is optional; do not invent a need for an LLM when deterministic mapping suffices.

**Milestones:** discovery questions + acceptance contract; normalize two provided formats; validate/preview; confirm/retry semantics within local scope; test failure cases; demonstrate a new mapping/change request; write handover and limitations. Domain/security/reviewer prerequisites required. A full backend deployment/AI evaluation extension waits for appropriate later phases.

**Evidence:** requirements clarified, meaningful tests, handling of partial failure, chosen data policy and explanation of new requirement. Do not infer “enterprise production-ready”, real-client success or FDE employability. The existing roadmap master plan's FDE support-workflow capstone remains a separate approved-content candidate; this adapter can be a smaller bridge if reviewed, not a replacement without reconciliation.

### 11.4 Author fixture checks run for this report

The following reference checks were executed locally during report preparation. They validate arithmetic, the synthetic classification policy and an illustrative dependency graph only. They do not execute learner code or validate a production project/task bank.

```python
milestones = {'A1': (60,90), 'A2': (120,180),
              'A3': (120,180), 'A4': (60,90)}
assert sum(x[0] for x in milestones.values()) == 360
assert sum(x[1] for x in milestones.values()) == 540

def validate_dag(deps):
    done, active = set(), set()
    def visit(node):
        if node in active:
            raise ValueError('cycle')
        if node in done:
            return
        active.add(node)
        for parent in deps[node]:
            if parent not in deps:
                raise ValueError('missing prerequisite')
            visit(parent)
        active.remove(node)
        done.add(node)
    for node in deps:
        visit(node)

validate_dag({'A1': [], 'A2': ['A1'], 'A3': ['A2'], 'A4': ['A3']})
for invalid in ({'A1':['A2'],'A2':['A1']}, {'A1':['missing']}):
    try:
        validate_dag(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError('invalid graph accepted')

rows = [('e1','15'), ('e2','30'), ('e2','30'), ('e3','-5'),
        ('e4','ten'), ('e5','0'), ('','20')]
seen = set()
counts = dict(accepted=0, duplicate=0, invalid=0, minutes=0)
for raw_id, raw_minutes in rows:
    event_id = raw_id.strip()
    try:
        minutes = int(raw_minutes)
    except ValueError:
        counts['invalid'] += 1
        continue
    if not event_id or minutes < 0:
        counts['invalid'] += 1
    elif event_id in seen:
        counts['duplicate'] += 1
    else:
        seen.add(event_id)
        counts['accepted'] += 1
        counts['minutes'] += minutes
assert counts == dict(accepted=3, duplicate=1, invalid=3, minutes=45)
assert counts['accepted']+counts['duplicate']+counts['invalid'] == len(rows)
```

The small int conversion above is a fixture reference, not a fully specified public parser (e.g. exact accepted numeric syntax is a production contract choice). Do not ship it as an all-purpose ingestion validator. A1–A4 are illustrative IDs; map real activities to canonical registry IDs at implementation.

---

## 12. Portfolio, resume and interview handover

### 12.1 Case study contract

Generate a private draft from confirmed project facts and selected evidence: problem/context, minimum scope, learner contribution, collaborators/templates/AI assistance, design decisions and alternatives, implementation result, testing method/data, limitation, artifact references and next change. Let learner edit and approve. Rendering should work deterministically without AI.

“Built a local checkout tool with duplicate-return checks using synthetic fixtures” is defensible if actually done. “Scaled to 10,000 users” is unsupported unless measured under a stated method; test traffic is not real customers. Do not fabricate percentages, usage, revenue, latency, adoption, stakeholder feedback, team leadership or professional experience. If no performance measurement exists, omit improvement metric instead of filling a placeholder as fact.

### 12.2 Resume bullets

Existing idea generator's STAR suggestions can remain in original history labeled generated suggestions. Final bullets should draw from actual learner-confirmed outcomes, with visible source facts and editable text. A title/domain doesn't make a student project professional client work. Avoid auto-writing to a resume or passing project details to Role Analyzer without user action/consent. If evidence is self-reported, don't add “verified” in exports.

### 12.3 Sharing

Private Markdown/text export is a follow-up after the workspace pilot. Public gallery, profile and external publishing require separate approval and an explicit preview of the shared fields. Keep private links, notes and feedback owner-scoped. Provide local-demo or description alternatives for portfolio work.

### 12.4 Interview preparation

Offer a concise project discussion card: goal, why chosen approach, hardest bug, how tested, limitation and one future change. Behavioral prompts can reference actual decisions, with no invented STAR story. A module-local project-defense prompt can ask follow-ups using approved summary and declared context. Sharing summary does not grant access to the full private repo or all saved notes. Preserve revision/date so old coaching isn't presented as current artifact review.

---

## 13. Architecture, contracts and migration

### 13.1 Single ownership map

```text
Reviewed blueprint registry      Existing saved/custom/generated idea
             \                              /
               validated personal scope draft
                            |
               confirmed workspace + milestones
                  /             |             \
       artifact refs      decisions/blockers   schedulable activities
             |                  |                    |
       assessment adapters + evidence        existing My Plan
             |                              preview -> confirm
             +---- scoped result / next check ------+
                            |
                  private case study/export
```

Blueprint/content registry owns canonical task/outcome/source versions. Workspace owns the learner's chosen scope, milestone progress, decisions, blockers and artifact references. Assessment owns evaluated criteria and provenance. My Plan owns schedule/review dates and feasibility. Existing generator owns idea requests/output and its quota accounting. Dashboard consumes projections rather than creating new truth.

Use the existing app stack and module conventions; exact files/models/endpoints require baseline audit. Don't introduce a graph database, vector store or microservice solely for these relations. User-private workspace artifacts remain outside shared retrieval indexes. Current source-protection and account deletion policies continue to apply.

### 13.2 Illustrative model, to map into existing schemas

```ts
type ProjectScope = {
  id: string; workspaceId: string; revision: number;
  source: { kind: 'reviewed_blueprint' | 'saved_idea' | 'custom';
            sourceId?: string; sourceVersion?: string };
  approval: 'reviewed_template' | 'personal_unreviewed';
  outcomeIds: string[]; prerequisiteIds: string[];
  milestones: Array<{
    id: string; canonicalActivityId?: string;
    title: string; dependencyIds: string[];
    core: boolean;
    acceptanceCriterionIds: string[];
    effort: { lowMinutes: number; highMinutes: number; basis: string };
    splittable: boolean; minimumSegmentMinutes?: number;
  }>;
  exclusions: string[]; confirmedAt?: string;
};
type Workspace = {
  id: string; ownerId: string; version: number;
  originalIdeaRef?: string;
  activeScopeRevision: number;
  pendingScopeRevision?: number;
  state: 'draft' | 'active' | 'paused' | 'archived' | 'finished';
  milestoneProgressRefs: string[];
  artifactRefs: string[]; decisionRefs: string[]; blockerRefs: string[];
  planBinding?: { planId: string; boundScopeRevision: number };
};
type ArtifactReference = {
  id: string; ownerId: string; workspaceId: string;
  scopeRevision: number;
  kind: 'repo_link' | 'demo_link' | 'local_report' | 'text_note';
  locatorOrTextRef: string;
  snapshotRef?: string; recordedAt: string;
  observationMethod: 'user_supplied' | 'authorized_metadata' | 'reviewed';
  visibility: 'private';
};
```

Conceptual names are proposals, not existing database collections. Reuse shared IDs and type vocabulary, validate mappings and add only missing fields. Approval is inherited only for unchanged reviewed template content; learner edits/custom generated acceptance don't become globally reviewed. `reviewed` artifact method must point to an actual authorized review, not be a client flag.

Store project completion separately from evidence per existing contract. A milestone can be implementation-reported complete with rubric pending. Evidence includes criterion/outcome IDs, method, result, artifact/scope/content/rubric/evaluator version, support/exposure and time. Appending a correction doesn't rewrite prior submission. Workspace projections can reference ledger records, not duplicate editable mastery numbers.

### 13.3 Integration intents

| Action | Required behavior |
|---|---|
| Convert saved idea | Preserve original; validate personal scope; idempotent create returns same workspace for same request key |
| Create custom | Minimum meaningful fields, canonical mapping where justified; unknown skill/outcome allowed as personal note without false coverage |
| Confirm scope | Expected workspace/scope versions, DAG/acceptance/effort validation, visible plan impact |
| Record progress | Owner, milestone/scope revision, source-event key; no trusted assessment method accepted from client |
| Add artifact | Validate bounded safe locator/text and visibility; no automatic server fetch/execution |
| Request evaluation | Shared adapter/rubric flow; exact submitted snapshot/scope; pending/error/review states explicit |
| Schedule | Existing My Plan preview/confirm; canonical candidate dedupe and concurrency checks |
| Export | Owner-selected facts/fields, private preview, factual/provenance labels preserved |
| Delete | Existing account/workspace deletion policy, remove dependent private references/caches; external repo untouched |

No actual API route names are prescribed before audit. Reuse current endpoint patterns, validation, auth, pagination and transaction conventions.

### 13.4 Consistency and edits

Use optimistic version checks and idempotent source events for create/convert/save/progress/evaluation delivery. Multi-tab editing returns conflict with recoverable draft rather than silent loss. Pin artifact and scope versions for evaluation. Scope edit and plan binding need a documented atomic or recoverable staged transition; until confirmed, existing saved plan is still authoritative. Do not leave an active plan pointing to deleted milestones.

For manual artifact links, a commit/ref is a declared locator, not proof content was fetched. Mutable branch/live demo links need “recorded at / current content may differ” labeling. If authorized ingestion is later added, record actual immutable provider identity/revision and checked files, with access revocation behavior. Public/private status changes never authorize ongoing access automatically.

### 13.5 Legacy migration and rollback

Inventory current idea storage, generator output shape, dashboard metrics and account-deletion paths. Keep old ideas read-only compatible; adding workspace fields is opt-in/non-destructive. A safe wrapper may reference original idea and a new personal scope; don't bulk-generate milestones or mastery evidence for all saved ideas.

Define alias/content mappings before migration, flag unresolved IDs explicitly and do not double-count old ideas as completed projects. Use idempotent bounded migrations if required, with fixture/count checks and reversibility. Feature flag allows return to old idea UI without losing new workspace notes/progress. Export remains available where feasible. Blueprint correction or evidence supersession should be additive, not destructive record replacement.

---

## 14. AI, repository integration, privacy, reliability and cost

### 14.1 AI boundaries

Reuse existing generator/provider configuration and global budgets. Optional AI operations: convert an idea into a draft brief, suggest a smaller milestone or a conceptual hint, summarize learner-confirmed facts, propose provisional rubric feedback. No AI call required to open workspace, edit task, record progress, show authored acceptance or export a factual template.

Validate model output against bounded schema/canonical IDs and allowed source references. AI cannot approve blueprint/rubric, fabricate test results, mark mastery, mutate plan or publish portfolio. A prompt mentioning “all tests passed” isn't evidence. Advice based on partial code must state scope/uncertainty. If quota/outage occurs, preserve inputs and provide deterministic templates or manual editing; failed AI operation should follow existing quota/accounting semantics. Do not create a second fallback chain.

Private artifacts/text require appropriate explicit consent before external AI processing. Default to selected minimal snippets and redact obvious secrets where possible, but don't promise perfect redaction. Private source, feedback or untrusted repo instructions cannot override system actions, authorization or publication rules. No auto-install or execution of commands found in READMEs.

### 14.2 Repository integration ladder

If learners need artifact references after the first workspace pilot, start with a user-supplied repo or demo link and optional commit/path text. Validate the reference as text and let the learner open it directly. Fetching, cloning and execution require separate approval.

**Later optional read-only integration:** separate authorized design, minimum permissions and selected repositories, explicit selected content, provider rate limits, bounded reads and user-visible checked revision. GitHub official guidance recommends minimum required permissions [T01]. Metadata may support artifact references, not automatic quality/authorship claims. Evaluate whether integration saves enough learner effort to justify operational cost.

**Later CI/events:** only after security/operational review; validate webhook delivery using provider's established method, deduplicate event IDs and handle out-of-order/revoked access. A green user-controlled CI status is not independent verification of intended suite or authorship. If the product needs stronger trust, specify who controls tests/evaluator before changing labels.

No GitHub write permission, PR creation, repo creation or deployment required in this plan. Any future external write/publish is a distinct explicit user action. Do not request broad personal tokens to make a simple workspace function.

### 14.3 URL, content and execution boundaries

No arbitrary URL fetch means fewer avoidable ingestion risks in the first release. If later preview/import fetch is implemented, apply a separately reviewed approach with destination/network controls, redirect policy, time/size limits and content handling; OWASP's SSRF prevention guidance is a relevant defensive reference [T02]. Client URL regex alone is not the whole protection. No active HTML rendering of learner notes; sanitize/escape with the existing safe renderer.

Do not execute submitted code, run learner SQL against app data, install packages or build repositories on the application server. Hosted evaluation/deployment is outside scope and prohibited by the current upgrade policy without a separate approved architecture. Reference checks in this report execute only author-controlled fixture logic. Public deployment and tests run by the learner remain reported outcomes unless a trusted method actually evaluates them.

### 14.4 Privacy and lifecycle

Workspace private by default; no public gallery in MVP. Owner-scoped authorization covers scope, artifacts, notes, evaluations, exports and draft IDs. No raw resumes or real client/college personal data. Prefer synthetic data and avoid storing copied private source by default. Notes may accidentally contain secrets: guide input, bound content, secure storage/access and avoid sensitive logs; don't claim scanning guarantees.

Account deletion includes new records and private cache/index projections under existing policy. Revoking integration stops access and invalidates dependent access credentials/caches; retain only permitted minimal provenance or remove according to retention policy. Deleting a PrepStack workspace does not delete a user's GitHub repository. Explain these differences accurately. Later collaboration requires separate permissions and deletion/share design; don't smuggle team visibility into personal workspaces.

### 14.5 Reliability and performance

Autosave uses clear local/synced/pending/error states, bounded drafts, safe logout and retry/conflict recovery. Saved note/progress acknowledgment reflects durable writes. An AI or review outage doesn't block ongoing local work; an unreachable repo is not a skill downgrade. An absent external service can be replaced with authored local fixture if the learning goal permits, through scope/version preview.

Measure current free-tier costs before quotas or latency promises. Use existing database/module conventions, bounded histories, pagination, public blueprint cache by version, private summaries by owner/version and no N+1 per milestone/evidence row. Heavy editor/runtime bundles are unnecessary for MVP. Track actual request/storage/optional AI costs and p50/p95 latency; protect flagship features' budgets. Shared provider budget authority must remain singular.

### 14.6 Accessibility

Apply existing WCAG target and test real flows: keyboard/focus, labels/error messages, readable dependency lists, no color-only status, zoom/reflow, mobile planning and low-resolution laptop view. Provide written alternative to forced voice/video; permit local artifact descriptions where deployment inaccessible. A diagram cannot be the only way to inspect prerequisites. Complexity/support labels should help choose tasks, not stigmatize learners.


## 15. Implementation order within the sixteen-phase plan

### 15.1 Preserve master sequencing

The master roadmap runs Phase 0–15, including the baseline. Phase 10B owns the first blueprint and workspace and uses the shared Phase 2A contracts. Visual-roadmap and Analyzer integrations depend on Phases 8A and 10A respectively. Use the existing planner preview for optional milestones when the Phase 10B adapter is ready. Deeper shared evidence and adaptive behavior follow their relevant Phase 10D gates.

| Existing phase | Project/workspace contribution |
|---|---|
| 0 baseline / 1 governance | Current idea/storage/UI/test audit, preservation rules, scope/reviewer decisions |
| 2 shared foundation | Canonical project/activity/outcome IDs, shared evidence, version/alias contracts |
| 3–6 CS / DSA / SQL / LLD-machine work | Review subject-specific milestone/check content as each subject is ready |
| 7 career | Evidence-based project narrative and truthful resume/behavioral handover |
| 8 roadmaps | Role/skill project recommendations and approved outcome mapping |
| 9 content UX | Reusable learning and accessibility patterns |
| 10B Project Ideas | Quick Idea parity, reviewed blueprint, private workspace and optional milestone preview adapter |
| 10D My Plan and dashboard | Deeper evidence feedback and adaptive project suggestions as verified activities become available |
| 11 DebugLab | Optional project debugging/change-request adapters after its gates; project defense stays in Career |
| 14 Backend Engineering | Optional tasks from the [eight-pillar/32-topic backend outline](../whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14), with verified concrete implementation variants; no Phase 13 dependency |
| 15 integrated validation | Whole journey, migration, capacity, accessibility, privacy, cost and learner pilot |

Shared UI/contracts can be prototyped before later subjects are available, but unsupported content must not appear as shipped. The three prior research reports and this one have architectural alignment, not a completed repository-wide conflict audit. Reconcile individual field names, UI assumptions, quotas and source IDs into the actual implementation checklist before coding.

### 15.2 Build in slices

| Slice | Deliverable | Exit gate |
|---|---|---|
| A: audit | Real commit/file/schema map, idea lifecycle, old exports/dashboard, planner/evidence boundaries and baseline tests | Owner agrees retain/extend decisions; unknowns recorded |
| B: one reviewed blueprint | Independently build Community Equipment Checkout, review requirements and prerequisites, and record actual effort and edge cases | Reviewer signoff, runnable acceptance examples and a free local path |
| C: one private workspace | Preserve Quick Idea and saved ideas. Add the brief, next milestone, progress, blocker note and self-check. | Durable owner-scoped saves, accessible controls and accurate self-reported progress |
| D: learner pilot | Observe learners starting the first milestone, recording a blocker and returning after a break | Record setup friction, workload and blockers before expanding |
| E: optional planner preview | Preview one eligible milestone through My Plan and add it only after confirmation | Capacity, existing progress, pending edits and retries stay consistent |
| F: feedback and handover | Consider custom briefs, review requests, evidence sync and private case-study export after the pilot | Scope justified by learner findings, with privacy and evidence checks for released features |
| G: selected expansion | Additional reviewed families, conditional FDE bridge/other roles | Evidence/review capacity, actual demand and prerequisites justify it |
| H: optional integrations | Authorized repo reads/CI, public sharing or team functions | Separate need, security, permissions, cost and operations review |

Don't commit a precise launch date from research alone. Authoring/review, integration and migration can dominate effort. Estimate per slice after audit; reserve time for at least two rounds of observation/fixes and a longer return-to-project pilot. One useful reviewed vertical slice is preferable to broad unfinished content.

### 15.3 Operational ownership

Name owner for blueprint quality, template rights, task/rubric corrections, support queue and dependency freshness. Review when a runtime/linked resource breaks, a serious ambiguity or incorrect fixture appears, or user study shows systematic misunderstanding. Publish checked date and version for reviewed content. A reviewer shortage is an explicit scope/release constraint; do not advertise human feedback SLA without staffing. A community marketplace requires moderation/abuse/privacy policies before launch and remains deferred.

---

## 16. Test matrix and real-learner pilot

### 16.1 Automated/technical checks

| Area | Required scenario |
|---|---|
| Preservation | Old idea still readable; conversion doesn't overwrite generated source or inflate completed-project metric |
| Scope validation | Missing prerequisite, cycle, duplicate activity, negative/invalid effort, unmet acceptance, no-fit content; clear rejection/unknown |
| Edits | Add/defer/remove milestone, changed stack/acceptance, blueprint update and repeated confirmation; history/ref integrity |
| Plan consistency | Scope edit with scheduled milestone, stale preview, protected dates, paused plan/sprint, no capacity and optional practice; no silent writes |
| Progress/evidence | Partial segment, repeated events from Today/workspace, same project in two roadmaps, self-report vs review, disputed/corrected criterion |
| Trust | Forged reviewed flag, CI status, generated test claim, mutable link and unobserved artifact; no elevated evidence label |
| Persistence | Autosave/network loss/reload/two-tab conflict, session expiry, interrupted submit; recover draft and don't claim unsaved success |
| Authorization | Cross-user workspace/scope/artifact/export/evaluation, account deletion/caches, no private data in shared retrieval |
| Content/rendering | Bounded input, safe Markdown/links, no active HTML/commands, malicious instructions remain data |
| Integration (future) | Revoked/restricted repo, changed privacy, provider rate limit, duplicate/out-of-order delivery and invalid webhook; safe status and no unintended write |
| AI | Quota/outage/malformed output, invented links/skill IDs, private snippet consent, unsupported metrics; deterministic fallback |
| Export | Only selected confirmed facts/fields; status and limitations preserved, no private link leak or fake metric |
| Accessibility | Keyboard, screen reader, 200% zoom/reflow, readable states without color, mobile planning and 1366×768 laptop |
| Performance | Long history, large brief limits, many milestones, bounded caches, no per-keystroke AI or N+1 row fetch |
| Rollback | Existing generator and saved ideas remain usable, new legitimate notes/evidence retained, old read paths survive |

Extend actual existing app tests and module-boundary checks, with reproducible fixture/version inputs. Report commands/results after implementation. This report did not execute PrepStack app tests. Simulated learner/project events check mechanics and consistency, not learning outcomes.

### 16.2 Content and feedback QA

Independent reviewer checks each published blueprint for feasible minimal scope, correct samples/acceptance, prerequisites, paid-service dependencies, valid alternatives, source/rights, accessibility and task-level evidence interpretation. Execute reference cases and deliberately flawed variants where applicable. A text-only rubric needs anchors and examples; no automatic success from keyword overlap.

Optional AI review needs a permissioned benchmark with valid alternative approaches, partial artifacts, missing context, wrong tests, fabricated claims and prompt-injection attempts. Compare proposed findings to qualified human review, inspect false reassurance/false criticism and unsupported line references. If quality insufficient, keep AI advisory or disable it. A polished model explanation is not a correctness benchmark.

### 16.3 Learner study tied to My Plan

Start with about five moderated sessions, including placement students and job switchers. Observe whether learners can start the first milestone, get past a blocker and resume after a break. Include someone with limited tooling or a constrained laptop/mobile workflow. Obtain consent and use synthetic data. Test the planner and export rows below only when the relevant features are available.

| Study task | Observe | Diagnostic question |
|---|---|---|
| Choose a project | Scope/prerequisite understanding, option overload, interest | Is fit clear or is more choice causing delay? |
| Preview project in My Plan | Time/omission interpretation and forecast | Does learner understand how project competes with DSA/CS time? |
| Start first milestone | Setup friction, first action, help needed | Missing foundation, unclear instruction or workspace navigation? |
| Hit a seeded, safe blocker | Expected/actual explanation, hint choice and next step | Does help enable understanding or merely a copied finish? |
| Reduce weekly time / change desired scope | Defer optional work, understand dependency and calendar impact | Clearer choices, constrained roadmap/scope editing, or both? |
| Return after missed sessions | Resume state, backlog/workload and confidence | Can learner find manageable next action without moderator? |
| Record acceptance and artifact | Distinguish report from actual review/verification | Is the evidence UI overstating what was demonstrated? |
| Explain one decision / small change | Ownership and appropriately scoped transfer | Can learner use the work beyond reproducing instructions? |
| Export case study | Remove unsupported claims, choose privacy/links | Do they understand what will be shared and what facts support it? |

Record task success/blocked, hesitation, first wrong turn, help given, exact statement with permission, expected/actual consequence and competing explanations. Ask “What would you do next?” before teaching UI. Collect actual friends' feedback if offered; don't invent or generalize it. Avoid leading “wouldn't this feature help?” questions.

At follow-up, capture which milestone was actually reached, active time if voluntarily reported, blockers and abandoned/deferred scope, support used and one bounded explanation/change observation. Missing follow-up is missing data, not failure. Compare with existing idea-generator-only journey or current learner process on comparable scope where feasible; small self-selected samples support usability/design conclusions, not causal job outcomes. Don't deliberately remove essential support to create a control.

### 16.4 Stop conditions

Block rollout for data/history loss, unauthorized access/publication, wrong acceptance/reference, implicit plan mutation, duplicate time/credit, falsely verified evidence, fabricated resume claims, inaccessible core flow or free-tier cost regression that damages flagship functions. Disable specific affected tasks/adapters while preserving safe learning. Follow existing owner/independent-review release governance; proposals in this report do not pre-approve deployment.

---

## 17. Metrics, release decisions and open questions

### 17.1 Metrics with honest interpretation

| Metric | Meaning | Caution |
|---|---|---|
| Idea-to-start | Learner chooses feasible core and begins meaningful milestone | Opening empty workspace isn't implementation |
| Scope comprehension | Correctly identifies core, optional/deferred and prerequisites | Acceptance clicks aren't comprehension |
| First useful action / return | Steps/help/time to begin or resume actual work | Faster isn't always better if understanding lost |
| Blocker recovery | Identifies issue and proceeds with appropriate help | Copy-paste completion isn't independent ability |
| Core completion | Defined core acceptance reported/checked under method | Keep reported and reviewed separate; don't compare arbitrary project sizes |
| Evidence quality | Criteria with valid method/version/artifact scope and supported claims | More links/commits aren't stronger evidence |
| Defense / change | Rubric outcome on specific explanation or bounded new requirement | Not universal skill or employment readiness |
| Plan integrity | Capacity/lock/history invariants, dedupe and coherent scope binding | Zero observed defects doesn't eliminate risk |
| Review usefulness | Supported actionable finding followed by meaningful correction | User liking feedback doesn't establish correctness |
| Export integrity | Facts traceable, unsupported claims removed, privacy selected | Generated wording isn't evidence |
| Cost/reliability | Actual per-workspace request/storage/optional AI usage, latency, lost/conflicted saves | Normalize by scope and workload |

Avoid optimizing number of generated ideas, total tasks, hours in app, public stars or portfolio size. Set numeric adoption/usability targets after baseline. Known critical data/trust failures are release blockers. Predeclare pilot questions and include negative findings. Record estimated-vs-observed effort by task/support condition, without presenting biased optional time reports as calibrated personal forecasts.

### 17.2 Release checklist

- [ ] Baseline commit/schema/routes/tests and old behavior inspected.
- [ ] One reviewed original blueprint and free/manual flow ready; no hidden paid prerequisite.
- [ ] Minimum scope, acceptance, effort and valid alternatives clear.
- [ ] Workspace preserves original ideas/history and supports safe save/reload/conflict.
- [ ] Workspace progress is labeled as self-reported. Verify owner access, privacy and deletion.
- [ ] When optional scheduling ships, verify preview, confirmation, capacity and retry behavior.
- [ ] Apply artifact, review, export and consent checks when those features ship.
- [ ] AI optional, bounded, labeled and uses existing budgets/fallbacks.
- [ ] Local reference fixtures/content independent review and relevant app checks recorded.
- [ ] End-to-end learner pilot or explicitly limited experimental release; owner approves evidence and open issues.

### 17.3 Open decisions and assumptions

Confirm legacy idea compatibility at the baseline commit. Record an independent build's effort, setup friction and acceptance results before publishing the blueprint. Decide whether to add scheduling after confirming the candidate adapter and capacity checks. Use the workspace pilot to decide which follow-up features solve an observed problem.

This plan assumes interview/placement learning remains PrepStack's goal, preserves existing generation and stack, and favors a small reviewed workflow before broad catalog expansion. It has not reconciled every field/route with the code or merged all four research documents into a final checklist. No current/future product rating or superiority score is justified from this evidence alone.

---

## 18. Source and resource index

Research retrieval date: 21 December 2026. Public page/search snapshots may be cached. Product counts, prices and plan entitlements can change; they are not used as outcome rankings. References support limited associated claims, not all future design decisions.

### Official product references

- **C01 — CodeCrafters challenge workflow:** https://app.codecrafters.io/concepts/overview — stages, local work, push-to-test and help. Public marketing entry: https://codecrafters.io/ (specific challenge catalogs/entitlements require recheck).
- **C02 — Frontend Mentor:** https://www.frontendmentor.io/ — current advertised feedback/review and design/product workflow.
- **C03 — Frontend Mentor challenges:** https://www.frontendmentor.io/challenges — briefs, level/filter and design/product choices; pricing/count not treated as durable fact.
- **C04 — Frontend Mentor submission and reflection:** https://www.frontendmentor.io/guides/how-to-submit-solutions and https://www.frontendmentor.io/guides/write-an-effective-retrospective — artifact/retrospective guidance, not effectiveness study.
- **C05 — Hyperskill teaching approach:** https://hyperskill.org/how-we-teach — project stages, related topics, knowledge map/study plan.
- **C06 — Hyperskill onboarding:** https://support.hyperskill.org/hc/en-us/articles/8770808176404-Getting-started-with-Hyperskill — project-based course structure; no assumption that all courses/bootcamps are identical.
- **C07 — The Odin Project:** https://www.theodinproject.com/about and https://www.theodinproject.com/paths/full-stack-javascript/courses/getting-hired — curriculum projects, support and career/portfolio context; provider outcomes language not adopted as guarantee.
- **C08 — roadmap.sh projects:** https://roadmap.sh/projects and https://roadmap.sh/projects?g=devops — catalog structure/role filtering; examples do not authorize copying/rehosting.
- **C09 — roadmap.sh submission example:** https://roadmap.sh/projects/photo-showcase — bounded project requirements and community submission invitation; independent quality/response not established.
- **C10 — GreatFrontEnd Projects:** https://www.greatfrontend.com/projects — separate project challenge product.
- **C11 — GreatFrontEnd component tracks:** https://www.greatfrontend.com/projects/tracks — staged component libraries/marketing-page work.
- **C12 — devChallenges catalog:** https://devchallenges.io/challenges-dashboard — category/level/free-premium structure and stack choice.
- **C13 — Boot.dev independent project:** https://www.boot.dev/courses/build-personal-project-2 — personal build with reduced guidance; full authenticated course not tested.
- **C14 — Codecademy projects:** https://www.codecademy.com/projects — practice/portfolio guidance and effort labels.
- **C15 — Codecademy Workspaces:** https://www.codecademy.com/pages/workspaces — browser experimentation, sharing/privacy and moving course work; capabilities not replicated by this plan.
- **C16 — GitHub Projects:** https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects — adjacent planning/view/issue integration reference, not learning evidence.

### Public reviews and learner/editorial reports

- **R01 — CodeCrafters stage improvement:** https://forum.codecrafters.io/t/shell-help-us-improve-cz2-handle-invalid-commands/3691 — Dec 2024–Feb 2025 thread, mixed praise/confusion and team responses; full page retrieved. Current resolution status not verified.
- **R02 — non-beginner learning resources:** https://www.reddit.com/r/learnprogramming/comments/1vxt7ju/ — Aug 25 2026 thread; asks for real builds/hints, stage/test recommendation. Search-retrieved, affiliation unverified.
- **R03 — Frontend Mentor task style:** https://www.reddit.com/r/Frontend/comments/1afqsjd/ — Jan 31 2024 post with later replies, preference for design/tasks without hand-holding. Search-retrieved; current catalog differs.
- **R04 — project acceptability/defense:** https://www.reddit.com/r/Frontend/comments/1epr3m3/ — Aug 11 2024, personal opinions about interview discussion and challenge projects. Search-retrieved; hiring identities/outcomes unverified.
- **R05 — Kevin Powell editorial:** https://kevin-powell.kit.com/posts/the-problem-with-frontend-mentor-and-other-similar-sites — value of challenge sites and extending common builds; relative publication age only, not a representative employer study.
- **R06 — Hyperskill premium feedback:** https://www.reddit.com/r/Hyperskill/comments/1p8gytx/ — Nov 28 2025 thread with later comments; full page retrieved, subjective quality/clarity reports. Not bootcamp review evidence.
- **R07 — Hyperskill project choice:** https://www.reddit.com/r/Hyperskill/comments/18tluee/ — Dec 2023-era thread about extra versus necessary practice; search-retrieved. No outcome experiment.
- **R08 — Odin blocked progress:** https://www.reddit.com/r/theodinproject/comments/sxyixq/ — Feb 21 2022, slow debugging and optimism; search-retrieved historical individual experience.
- **R09 — Odin AI dependence / starting work:** https://www.reddit.com/r/theodinproject/comments/1skhowm/ — Apr 13 2026; search-retrieved account. Not proof of a causal AI effect or medical finding.
- **R10 — roadmap-inspired first CLI feedback:** https://www.reddit.com/r/learnpython/comments/1g91fh6/ — Oct 2024; search-retrieved. Feedback request, not established lack of platform support.
- **R11 — devChallenges code review request:** https://www.reddit.com/r/webdev/comments/10nixyh/ — Jan 28 2023; search-retrieved, desire for quality feedback beyond working UI.
- **R12 — Boot.dev learner discussion:** https://www.reddit.com/r/learnprogramming/comments/1p5k9f7/ — Nov 24 2025 thread, varied help/independent practice experiences; full page retrieved.
- **R13 — Boot.dev mixed review:** https://www.reddit.com/r/learnprogramming/comments/1l5mvbm/ — 2025 thread/comments (including Sept 24 2025 comment), positive structure and variable difficulty; search-retrieved.
- **R14 — Codecademy project/career expectations:** https://www.reddit.com/r/FullStack/comments/x0wzgc/ — Aug 29 2022 with later replies; search-retrieved and conflicting opinions. No hiring guarantee or degree-policy conclusion adopted.

**Excluded/context-only leads:** broad GreatFrontEnd thread https://www.reddit.com/r/webdev/comments/15bltby/ is not reliable evidence specifically about Projects; Hyperskill AI-bootcamp review is a different offering; affiliated roadmap.sh launch thread https://www.reddit.com/r/devops/comments/1g19yc4/ is not an independent review study. Sparse current review coverage remains an explicit gap.

### Learning research

- **S01 — Zhang, Guan & Hu (2024), The efficacy of project-based learning in enhancing computational thinking among students: A meta-analysis of 31 experiments and quasi-experiments:** https://doi.org/10.1007/s10639-023-12392-2 — project-learning/CT evidence in included student settings; no direct PrepStack/job effect.
- **S02 — Chen et al. (online 2025), Exploring the Impact of Scaffolding in Programming on Students' Computational Thinking:** https://doi.org/10.1177/07356331251386618 — abstract consulted; full article restricted in retrieval. Don't imply full methodological review or transfer effect size to adult users.
- **Inherited assessment references (consulted in prior module research, not independently re-reviewed in full here):** Shute (2008), https://doi.org/10.3102/0034654307313795 ; Pan & Rickard (2018), https://pubmed.ncbi.nlm.nih.gov/29733621/ ; AERA/APA/NCME testing standards, https://www.testingstandards.net/open-access-files.html . See companion Practice & Skill Assessment plan for scoped interpretation.

### Integration and accessibility references

- **T01 — GitHub App least permissions:** https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app — future authorized integration must request only required access; permissions read from official docs before implementation.
- **T02 — OWASP SSRF prevention:** https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html — defensive reference if later URL fetch/import is added. MVP does not perform arbitrary server fetch.
- **T03 — GitHub webhook delivery validation:** https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries — established integration validation; no webhook implementation supplied or approved here.
- **T04 — WCAG 2.2:** https://www.w3.org/TR/WCAG22/ — accessibility design/test reference; actual conformance not assessed.

### PrepStack inputs and source-of-truth boundaries

- Supplied README (“Pasted text.txt”), AI-Powered Project Generation section: existing inputs/output/quota/provider protections; actual deployed values need code check.
- Content Upgrade Master Plan v2 rev 3 (“Pasted text(1).txt”): phase order, registry/evidence/planner ownership, no untrusted server execution, preservation and review gates; read during preceding module research.
- [Roadmaps companion](ROADMAP_MODULE.md) covers project-to-skill relationships and conditional FDE research.
- [My Plan companion](MY_PLAN_MODULE.md) covers capacity, recovery and evidence integration.
- [Practice & Skill Assessment companion](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) covers evidence, evaluator trust and corrections.
- Public research used the supplied documentation. Local spot checks covered the project routes, idea model and roadmap project activities. Deployed behavior, authenticated competitor workflows and learner outcomes still need separate verification.

### Maintenance

Recheck public product behavior and entitlements before consequential comparisons. Capture original source/date, reviewed slice, interpretation and uncertainty; note responses and resolved issues. Maintain source → requirement → implementation → observed test/learner evidence. Audit contradictory companion assumptions against current code before merging into execution checklist. Save null/negative learner findings and update scope instead of asserting the original research was perfect.

**Recommended first implementation.** Preserve Quick Idea, publish one independently reviewed blueprint and give learners a private workspace to see the next milestone, save progress and note a blocker. Add optional My Plan scheduling when the adapter is ready and let pilot findings guide expansion.

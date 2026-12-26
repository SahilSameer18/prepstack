# Phase 8.1 — research and curriculum structure

## Delivery 3 authoring update — 26 December 2026

The historical research and draft counts below are retained. [Authored activity data](../roadmap-activities.json) now supplies **272 group reading/practice/self-check entries across 16 paths / 127 milestones**, **44 candidate milestone project briefs**, required/optional project boundaries and six explicit teaching clarifications/corrected local overviews. This is local authoring and UI integration, not a claim that every project was executed or that the curriculum is published. Existing nine-path data, IDs, estimates, resource/project bodies and saved-plan authority remain unchanged; corrected overview wording is in the DEV overlay only. Phase 4 must reconcile release projections before publication.

Source records in the activity data contain **81 attributed entries** reused from the earlier research and fresh 26 December checks. They record actual access scope, including indexes versus full sections, redirects and tool/version limits. Fresh reads covered MDN's JavaScript/function/HTML/layout learning structure, React external-system Effects, Node event-loop navigation, Express error handling, MongoDB modeling, Kotlin/Android state/layout guidance, Python/pandas, PostgreSQL tutorials, TypeScript, Next.js, Docker, Git/GitHub, Maven/JUnit, Spring Security, LibreOffice pivots, Matplotlib/PyTorch entry guides, OWASP upload controls and the [expanded specialist references](roadmap-expansion-phase81.md). Links are not copied lessons or evidence that every linked chapter was read. New exercises and project briefs are PrepStack-authored; they are not copied vendor exercises.

Additional precise references checked after the expansion review:

| Source | Scope and limit |
| --- | --- |
| [Microsoft Learn: fact tables](https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables) | Visible measures, dimension-key and grain explanations despite an authorization banner. Concepts only; use local tables. Fabric is not required. |
| [Microsoft Learn: incremental loading](https://learn.microsoft.com/en-us/azure/data-factory/tutorial-incremental-copy-overview) | Visible watermark/change-tracking overview despite an authorization banner. Azure implementation is not assigned; local fixtures are the core. |
| [Airflow backfill](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html) | Reprocessing past logical dates and dry-run/concurrency scope. Optional tool, no DAG or destructive tutorial reset run. |
| [Google ML monitoring](https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring) | Input/feature validation, serving skew and real-world outcomes. No model-training or monitoring deployment claimed. |
| [NIST CSF](https://www.nist.gov/cyberframework) | Risk-management framework and quick-start entry points; not a professional qualification. |

Corrections are now explicit in the local reader: Effects synchronize external systems; OAuth/OpenID Connect/token purposes differ; SameSite is not a complete CSRF/access policy; statistical inference needs a stated model and assumptions; DP includes counting/feasibility; recursive sorting/heapsort follow their prerequisites. Legacy source text and saved snapshots have not been silently migrated. Independent review and release remain held.

The [read-only validator](../checks/roadmap-activities-check.cjs) checks complete identities, source attribution, safe reading links, manual/ungraded status, required versus optional deliverables, 44 projects, six corrections and seven rejected corruptions. [Representative examples](../checks/roadmap-activities-examples.py) run ten Python/SQLite checks; [versioned results](../checks/roadmap-activities-examples.results.json) explicitly do not certify all projects or toolchains. No Java examples, paid API, cloud provisioning, new scheduler, progress store or production Knowledge ingestion was added. [Current test evidence](../../../TESTING.md#roadmaps-delivery-phase-3--26-december-2026) distinguishes automated rendering/compatibility from content/human/publication review.

Research access: **24 December 2026 (UTC)**. Local research and structural self-check complete for nine existing roadmaps and seven expansion candidates. No revised roadmap screens, new live routes, full courses, exercises, planner goals, progress migration or Knowledge publication are claimed. Independent review and approved publication remain pending. [Scope and batches](../../../direction/module/ROADMAP_MODULE.md#delivery-batches).

## Deliverables and authority

- [Structured draft curriculum](../roadmap-curriculum.json): one design overlay for the milestone list and future graph. It is outside app imports. There are **127 milestones: 83 retained existing IDs and 44 candidate milestones**, **272 named topic groups** and **1,135 topic entries**. Entries count repeated learning concepts across contexts, not unique skills, implemented lessons or a learner's task queue.
- Existing path research is appended to the nine `roadmap-<slug>.md` source records. The [expansion research](roadmap-expansion-phase81.md) contains all seven candidate maps, source scopes, public reports and limitations. **49 primary-source records / 48 distinct URLs** support the research scopes; several are curriculum indexes or overview sections, not full-document verification.
- Fifteen draft shared foundations describe entry knowledge and bridges. They do not create fifteen production skills. Only the already existing `dbms.relational-model` skill is referenced where appropriate; absent skill mappings are not fabricated.
- [Version-bound register](../CONTENT_REGISTER.json) records the draft hash, counts, no runtime consumption/migration and review/release hold. Existing Notes/DSA topic and claim records remain unchanged.

The existing nine-path source data remains `client/src/data/roadmaps.js`. Do not change that authority merely because this draft exists. Phase 8.2 establishes a compatible presentation contract; 8.3 assigns exact topic resources and original activities; 8.4 reconciles runtime planner/Knowledge projections. Do not import the overlay as a second live progress authority.

## Coverage and dispositions

| Batch | Path | Milestones | Groups | Disposition / important distinction |
|---|---|---:|---:|---|
| A | Frontend | 9 | 27 | Retain; explicit JS topics, accessibility/testing, React reasoning; TypeScript/framework depth visible. |
| A | Backend | 8 | 18 | Retain; JS bridge, API/data/access boundaries, existing MongoDB/Mongoose and relational foundations. |
| A | Full Stack MERN | 9 | 21 | Retain MERN; reuse foundations, focus on browser/API/data integration; alternative storage is a branch. |
| A | Java & Spring Boot | 9 | 18 | Retain; Java before Spring, SQL bridge, persistence/security/testing boundaries. |
| A | DSA | 13 | 26 | Retain Java-first pattern reasoning; no full DSA lecture course. |
| B | Android | 8 | 18 | Retain; Kotlin/coroutine/lifecycle foundations, state/data boundaries; Firebase optional. |
| B | Data Analytics | 9 | 18 | Retain; data grain, SQL/statistics, uncertainty and communication, not pipeline operations. |
| B | Machine Learning | 9 | 19 | Retain; maths/Python bridge, leakage-safe evaluation, optional deep learning. |
| B | DevOps & Cloud | 9 | 18 | Retain; Linux/network/Git before advanced tools; provider/orchestration branches explicit. |
| C | Data Engineering | 6 | 12 | Candidate career path; reliable data ingestion/transform/quality/recovery, distinct from analytics. |
| C | QA & Test Automation | 6 | 12 | Candidate career path; risk/test design and diagnosis before tool automation. |
| D | AI Application Engineering | 6 | 12 | Candidate career path; application contracts, retrieval/evaluation and failure boundaries, not model research. |
| E | FDE/FDSE | 8 | 17 | Candidate specialisation; discovery through handover. Conventional integration core; AI branch optional. |
| F | Cybersecurity Foundations | 6 | 12 | Candidate defensive foundation; analyst/AppSec specialisations need further role-specific scope. |
| F | Platform/SRE | 6 | 12 | Candidate shared specialisation; platform-user workflow and service reliability remain distinct emphases. |
| F | MLOps/ML Engineering | 6 | 12 | Candidate shared foundation; model/evaluation/inference versus pipeline/release/operations emphases remain separate. |

Candidate dispositions are curriculum recommendations for the approved research scope, not owner publication approval, job-demand rankings or guaranteed entry-level career outcomes. No candidate is silently dropped. New milestone keys are design identities, not existing saved task IDs or URLs. Candidate estimates remain unassigned until useful practice/rubrics exist.

## Clear topic structure

Every milestone has a goal, prerequisite milestones, named groups and technical topic names. Groups distinguish required and optional depth. Every path also has entry bridges and experienced follow-up questions/cases. The shared glossary explains terms such as DOM, API, closure, invariant, idempotency, RAG and SLO without replacing their names with vague phrases. The future screen should reveal only the selected path/group, not display 1,135 entries as one checklist.

For example, JavaScript Core now has nine proposed groups: variables/data types; control flow; functions/scope; arrays/objects; DOM; events/forms; asynchronous JavaScript; APIs/errors; debugging/modules. The old seven broad strings remain untouched in runtime data until their compatible presentation is implemented. Reading these headings is not a solve, quiz score or evidence of mastery.

## Prerequisite and overlap decisions

- DSA recursion/backtracking precedes trees, recursive traversal and DP reasoning. Initial sorting/search covers iterative foundations; recursive sorting/heapsort follow-ups require the relevant later foundations. Do not make a beginner implement a recursive sort before learning recursion merely because a broad old step mentions it.
- Frontend React follows JavaScript. Next.js and CSS-framework work are optional branches; neither blocks a basic tested release. Effects synchronize external systems, rather than being the default home for derived values/event work. [React guidance](https://react.dev/learn/you-might-not-need-an-effect).
- Backend supplies a JS/async bridge; Full Stack explicitly requires programming/web/Git foundations. A framework installer is not a programming foundation. [Node prerequisites](https://nodejs.org/learn/getting-started/how-much-javascript-do-you-need-to-know-to-use-nodejs), [Full Stack Open prerequisites](https://fullstackopen.com/en/part0/general_info/).
- Android has language/coroutine and lifecycle bridges before complex state/data work. Firebase is not required to make a useful app. ML has maths/Python bridges; split/validation boundaries precede fitted preprocessing. Deep learning is optional for a classical-model baseline. [Android curriculum](https://developer.android.com/courses/android-basics-compose/course), [ML prework](https://developers.google.com/machine-learning/crash-course/prereqs-and-prework), [leakage guidance](https://scikit-learn.org/stable/common_pitfalls.html).
- Data Engineering reuses SQL/Python/data concepts but adds pipeline re-run, quality and consumer-contract outcomes. QA reuses programming/browser/API concepts but adds risk selection and meaningful failure evidence. Core activities need not wait for Phase 5 exercises or DebugLab; attach them when available.
- Platform/SRE reuses DevOps. MLOps/MLE reuses ML evaluation, relevant pipeline knowledge and deployment. FDE needs relevant integration/testing/delivery and communication, not full ML/MLOps/Kubernetes. Only FDE's AI-focused group requires the AI Application foundation. [Platform white paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/), [FDE research and limits](roadmap-expansion-phase81.md#7-forward-deployed-engineering-fde--fdse--priority-specialisation-batch-e).

The checker verifies both milestone graphs and the shared-foundation graph, including missing references, cycles and forward prerequisite order. Core milestones do not depend on optional milestones. These are explicit curriculum choices, not an empirically validated universal learning order or a graded prerequisite diagnostic. Bridges refer to relevant knowledge; completing a whole unrelated roadmap is not required.

## Learner and interview evidence

These are attributed, selected reports, not a representative survey. They guide the activity design; primary technical documentation verifies technical points.

| Evidence | What was read | Resulting design decision | Limit |
|---|---|---|---|
| [r/learnprogramming: tutorial dependence](https://www.reddit.com/r/learnprogramming/comments/1lkesc0/stuck_in_tutorial_hell_how_do_i_start_building_my/) | Fearless-Cod4221's opening account of following tutorials but struggling to begin independently; selected decomposition/project replies. | Original small briefs, decomposition and a fresh change request after a guided example. | Self-report and selected replies; no measured effectiveness or verified user identity. |
| [r/androiddev: learning Compose](https://www.reddit.com/r/androiddev/comments/12dxfil/how_did_you_learn_jetpack_compose/) | Creepy-Ad-8735's opening difficulty and selected hands-on/state-organization replies. | Small UI/state tasks before a larger data/network app; keep lifecycle explanations explicit. | Historical, self-selected discussion; no claim that every suggested resource is complete/current. |
| [r/devops: where to start](https://www.reddit.com/r/devops/comments/1rxlar5/where_do_i_start/) | The_Honoured_Drunk's prerequisite-recursion difficulty; selected foundation/container replies. | Bounded entry bridges and local service failure drills rather than requiring every tool first. | Relative dates/index metadata differ; no exact publication date or market/job-access claim adopted. |
| [Seven candidate reports](roadmap-expansion-phase81.md#public-learner-and-practical-reports--separate-evidence) | Seven separately attributed records for DE, QA, AI Apps, security, SRE, ML operations and FDE. | Re-runs/data quality, test determinism, retrieval versus answer checks, small defensive labs, incident context and handover. | Some are employer/provider promotional accounts; disclosed in the individual record. |
| [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing) | Clarification, problem-solving/design, code/testing, role-dependent algorithms/data/ML/networking examples. | Add explain/implement/test/diagnose follow-ups, not just recognize a term. | One employer's representative guide; not interview-frequency data or a universal 0–4 YOE hiring rubric. |

All links above were read on 24 December 2026. The same report may inform several paths; that is not a separate learner sample per roadmap. Earlier source-note research remains historical. No new real-student study, demand sample or comparative outcome test was performed in 8.1.

## Corrections and remaining authoring work

The overlay records six explicit corrections assigned to 8.3 before release: React Effects; OAuth/OpenID Connect and JWT qualifications; SameSite cookie limits; p-values/confidence assumptions; DP counting/feasibility as well as optimization; and sorting follow-up prerequisites. These are not silently called fixed in unchanged runtime summaries. Additional read checks are in the affected existing source notes. External resources that redirected, failed or showed only an index are recorded at that actual scope; no inaccessible page is claimed read.

Exact group-level learning destinations, licensing/access/version checks, original task text, sample execution and rubric validation follow in 8.3. Source indexes help choose coverage but do not establish every answer or every tool version. Specialist independent review remains a release gate. The teacher's prior Notes review does not cover this draft. No new hiring-readiness percentage, calibrated completion date, hosted judge, paid API/cloud requirement or employer-success promise was added.

## Verification and handoff

Run `node docs/content/checks/roadmap-phase81-check.cjs` for the draft schema/coverage, sources, goals, prerequisites, legacy mapping, register hash and review/release boundaries. Ten deliberate corruptions must be rejected: duplicate group, missing prerequisite, cycle, forward dependency, unknown source/skill, lost legacy milestone, blanket FDE AI requirement, changed legacy topic mapping and false published status. These structural mutations do not prove teaching completeness.

Run `node docs/content/checks/roadmap-phase80-check.cjs` for the unchanged nine-path baseline and nine pure saved-plan preservation scenarios. It checks completed split history, locked split work, immutable preview inputs, unique keys and saved curriculum after a simulated content edit. All 14 watched runtime/projection sources remain unchanged; no learner data was accessed.

[TESTING.md](../../../TESTING.md#phase-81-roadmap-research-and-topic-structure) records actual checks and limits. No new browser run is required for unchanged screens. No Knowledge rebuild/re-seed or embedding is needed for an unpublished overlay outside the corpus. The default 666 chunks and gated DSA preview are preserved. Next: **8.2 shared topic-group/list/detail presentation**, followed by exact activity authoring in 8.3 and runtime integration in 8.4.

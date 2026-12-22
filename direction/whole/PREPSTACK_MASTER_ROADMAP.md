# PrepStack Master Roadmap
Version 3.3 | Dependency-driven execution and approved feature scope

## Execution rules
[Current execution](../../BUILD_CHECKLIST.md#current-execution) records the next decision and approved work. This roadmap defines phase dependencies and release gates.

Use the [phase table](#phases-and-references) for main deliverables and source documents. Use the [execution overlay](#flagship-execution-overlay) for detailed subphases and their benchmark fixtures. Record actual results in [project status](../../PROJECT_STATUS.md) and [testing](../../TESTING.md).

One active primary implementation slice at a time for solo development; verification runs throughout. Time boxes are planning proposals, not promises. At five focused days/week, pilot actual throughput before committing dates. Do not waive gates to meet dates. Preserve older plans and record supersession explicitly. A standalone DebugLab prototype may run after Phase 2A with owner approval and available capacity. Product integration follows Phase 11A and requires the Phase 10D evidence contract; final stack curriculum order remains fixed.

Phase numbers identify workstreams. Ship a reviewed batch once its own prerequisites and release gates are met. The broader homepage and onboarding redesign remains deferred. Phase 9 covers the learning experience inside the product.

## Phases and references

| Phase | Dependency | Deliverable / exit evidence | Initial planning window | Plans and evidence |
|---|---|---|---|---|
| 0 Baseline | approval | deployed revisions, live auth and My Plan smoke, manifests, test baseline, backup/restore, cost, learner pilot started once the live journey works | 1 week | [Current execution](../../BUILD_CHECKLIST.md#current-execution), [handoff](../../docs/HANDOFF.md), [learner pilot](../../docs/research/STUDENT_CHECK.md), [test evidence](../../TESTING.md) |
| 1 Governance | 0 local baseline; live work deferred by owner | topic/claim register, source registry, correction triage, reviewer availability recorded and a review process for each release batch | setup complete 22 Dec 2026 | [Governance standard](CONTENT_GOVERNANCE_STANDARD.md), [content register](../../docs/content/CONTENT_REGISTER.json), [source register](../../docs/content/SOURCES.md), [review checklist](../../docs/content/REVIEW_CHECKLIST.md), [verification](../../TESTING.md#phase-1-content-governance) |
| 2 Shared foundation | 0–1 | stable IDs, typed refs, compatibility/migration tests | completed locally 22 Dec 2026 | [Implemented contract](../../docs/ENGINEERING.md#shared-learning-foundation--phases-2-and-2a), [verification](../../TESTING.md#phases-2-and-2a-shared-foundation), [coverage matrix](CONTENT_COVERAGE_MATRIX.md), [upgrade protection](UPGRADE_PROTECTION_POLICY.md) |
| 3 CS notes | 1–2 | all 426 topics accounted for, claims/examples/reviews | estimate after inventory | [Core notes plan](MODULE_IMPLEMENTATION_PLANS.md#core-notes-phase-3), [content depth audit](../../docs/research/CONTENT_DEPTH_AUDIT.md), [source notes](../../docs/content/source-notes/), [lesson template](../../docs/content/NOTES_TEMPLATE.md) |
| 4 DSA | 2 and relevant prerequisites for each batch | sheet audit, first verified lesson wave, Java tests and transfer exercises. The full plan targets 34 lessons across three waves. | pilot then estimate | [DSA scope](MODULE_IMPLEMENTATION_PLANS.md#dsa-phase-4), [lesson plan](../../docs/plans/DSA_LESSONS_PLAN.md), [problem and sheet plan](../../docs/plans/DSA_PROBLEMS_PLAN.md), [assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) |
| 5 SQL | 3 DBMS, 2 | 14 modules, 25 tested exercises | pilot then estimate | [SQL scope](MODULE_IMPLEMENTATION_PLANS.md#sql-phase-5), [DBMS source batches](../../docs/content/source-notes/), [assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) |
| 6 LLD/machine | 3 OOP, 2 | 8 cases, 10 assignments, runnable tests | pilot then estimate | [LLD and machine coding scope](MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6), [OOP and LLD source notes](../../docs/content/source-notes/os-oops-phase1.md) |
| 7 Career | 2 | stable 50+15, resume examples, defense, privacy | pilot then estimate | [Career scope](MODULE_IMPLEMENTATION_PLANS.md#career-preparation-phase-7), [behavioral source notes](../../docs/content/source-notes/behavioral.md), [Role Analyzer and Career companion](../module/PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md) |
| 8 Roadmaps | 2 and verified content available for the release | preserve nine paths and existing progress, validate stable IDs and prerequisites, and link to available material | pilot then estimate | [Roadmaps companion](../module/ROADMAP_MODULE.md), [coverage matrix](CONTENT_COVERAGE_MATRIX.md) |
| 9 Content UX | 2 and a verified content batch | learning views released as content is verified, with accessibility and existing renderer parity | pilot then estimate | [Content experience scope](MODULE_IMPLEMENTATION_PLANS.md#content-experience-phase-9-and-adaptive-phase-10), [assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md), [design research](../ui/PrepStack_Design_Research_and_Creative_Direction.md) |
| 10 Adaptive | 2A and verified activities. Each integration needs its own relevant release inputs. | evidence adapter, scheduling regressions, comparison with the Phase 0 learner baseline | pilot then estimate | [10A–10D execution references](#flagship-execution-overlay), [My Plan companion](../module/MY_PLAN_MODULE.md), [assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) |
| 11 DebugLab integration | 2A and the 10D evidence contract | v5 integration gates, local verified exercises | separate v5 estimate | [DebugLab v5 delivery plan](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md), [DebugLab research companion](../module/PREPSTACK_DEBUGLAB_RESEARCH_MASTER_PLAN.md) |
| 12 Simulations | relevant modules, 10 | rubrics, authored follow-ups, feedback | pilot then estimate | [Interview Simulations companion](../module/PREPSTACK_INTERVIEW_SIMULATIONS_MASTER_PLAN.md), [simulation scope](MODULE_IMPLEMENTATION_PLANS.md#simulations-phase-12), [assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) |
| 13 JS/TS | earlier core phases accepted | detailed syllabus, verified flagship | estimate at entry | [Final curriculum scope](MODULE_IMPLEMENTATION_PLANS.md#final-curriculum-expansions-phases-1314), [frontend roadmap sources](../../docs/content/source-notes/roadmap-frontend.md) |
| 14 Backend | 13 | detailed syllabus, verified flagship | estimate at entry | [Final curriculum scope](MODULE_IMPLEMENTATION_PLANS.md#final-curriculum-expansions-phases-1314), [backend roadmap sources](../../docs/content/source-notes/roadmap-backend.md) |
| 15 Integrated validation | all release scopes | end-to-end regression, reviews, cost, rollback | estimate at entry | [Validation scope](MODULE_IMPLEMENTATION_PLANS.md#f09-competitive-validation-and-learner-pilot-phases-0-10-15), [release gates](#explicit-common-gates-12), [testing](../../TESTING.md), [upgrade protection](UPGRADE_PROTECTION_POLICY.md) |

## Verification workload
Phases 1, 2 and 2A are complete locally; [verification](../../TESTING.md#phases-2-and-2a-shared-foundation) records their limits. The owner approved Java first for DSA and confirmed no independent reviewers are available. Drafting and technical self-checks can proceed; independent review stays pending and new/materially changed technical curriculum remains subject to the governance release gates. The foundation does not certify all 426 topics. Phase 3 CS Notes is next; live Phase 0 checks remain deferred.

426 topics × illustrative 35 minutes = 248.5 hours before rewrites, new content and independent review. Six topics/day = 71 working days (~14.2 five-day weeks). Account for the full CS Notes curriculum. Measure source, execution and review effort as work progresses and update the estimate with contingency. A standalone single-lesson pilot is optional. Release reviewed batches as they meet the content gates.

## First five working days (proposed)

The [Phase 0 baseline record](../../docs/research/PHASE_0_BASELINE.md) captures the local work on 22 December 2026. The owner accepted deferring live checks and real-user observation while the deployed backend is suspended. Use the [checklist](../../BUILD_CHECKLIST.md#current-execution) for the current completion state.

1. Record the repository SHA and live frontend/backend revisions. Verify sign-in, preview, save, and opening Today on the live site. Log release blockers.
2. Inventory content, routes, contracts, and anonymized progress fixtures. Rehearse restore in an isolated environment.
3. Capture test and cost baselines. Once the live journey works, start the [two-week My Plan pilot](../../docs/research/STUDENT_CHECK.md) with both placement students and job switchers. Review follow-up results during later phases.
4. Reconcile the older plans in 0A and record the benchmark baselines in 0B. Start the correction and claim ledger.
5. Verify a representative claim or example per subject. Record reviewer availability and approve the next batch. Keep production migrations and bulk edits outside this baseline.

## Phase entry/exit and change control
Entry: owner, dependencies, exact files, baseline, acceptance tests, risks, estimate and rollback. Exit: all 12 common gates in master plan and protection policy, evidence links, unresolved issues classified, independent review where required, explicit owner approval. If blocked, stop release, resolve or defer scope transparently; never silently remove content. Weekly review: completed evidence, next slice, blockers, cost, scope changes, learner impact. Decision log includes date, alternatives, reason, owner and affected documents.

## Document placement proposal
The charter, roadmap, protection policy, coverage matrix, governance standard, master upgrade plan, and module plans live in `direction/whole/`. The [Direction index](../README.md) links these with the existing plans and research.

## Flagship execution overlay
Phase numbers above remain stable; these subphases are required scope additions, not a second roadmap. Reconcile existing 2027 master plan before approving sequence. One primary slice at a time; estimates after baseline.

| Slice | Dependency | Exit evidence | Plans and evidence |
|---|---|---|---|
| 0A Product reconciliation | Phase 0 inventory | historical proposals mapped to existing capabilities and active phases. Use the approved feature allocation below for Coach, Campus and core Autopilot. | [Product charter](PREPSTACK_PRODUCT_CHARTER.md), [older plans](../before/README.md), [product status](../../PROJECT_STATUS.md) |
| 0B Benchmark baseline | Phase 0 verification and inventory | planner tests, current Analyzer and Knowledge evidence, project benchmark design and competitor scenario evidence | [Analyzer benchmark](../../docs/research/ANALYZER_BENCHMARK.md), [Knowledge retrieval benchmark](../../docs/research/KNOWLEDGE_BENCHMARK.md), [competitor scenarios](../../docs/research/COMPETITOR_PLANNERS.md) |
| 2A Shared contracts | 2 | implemented locally: initial skill graph, evidence store/adapter, compatibility, existing budget regressions, privacy/deletion and rollback; expand mappings/producers in later phases | [Implemented evidence contract](../../docs/ENGINEERING.md#shared-learning-foundation--phases-2-and-2a), [verification](../../TESTING.md#phases-2-and-2a-shared-foundation), [upgrade protection](UPGRADE_PROTECTION_POLICY.md) |
| 8A Visual roadmap | 8 | graph/list parity, mobile/keyboard, exact links, no progress loss | [Roadmaps UX research](../module/ROADMAP_MODULE.md#7-ux-information-architecture-and-screens) |
| 10A Role Analyzer | 2A, 7 | held-out evaluation, evidence clarity, existing import regression | [Role Analyzer companion](../module/PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md), [grading rules](../../docs/research/PREPSTACK_BENCHMARK_GRADING_RULES.md), [Analyzer development fixtures](../../docs/research/data/PREPSTACK_ANALYZER_BENCHMARK_STARTER.jsonl) |
| 10B Project Ideas | 2A for the core blueprint. 8A and 10A apply to visual-roadmap and Analyzer integrations respectively. | quick mode parity, blueprint benchmark, milestones and planner preview import. Add each optional integration after its input is ready. | [Projects and Workspace companion](../module/PREPSTACK_PROJECTS_WORKSPACE_MASTER_PLAN.md), [Project Ideas scope](MODULE_IMPLEMENTATION_PLANS.md#f04-project-ideas-v2-phase-10b) |
| 10C Knowledge | 1, 2A, verified content | versioned corpus, answer support, fallback and privacy | [Knowledge Search & Ask companion](../module/PREPSTACK_KNOWLEDGE_SEARCH_ASK_MASTER_PLAN.md), [Knowledge scope](MODULE_IMPLEMENTATION_PLANS.md#f07-knowledge-engine-and-ask-phase-10c), [retrieval benchmark](../../docs/research/KNOWLEDGE_BENCHMARK.md), [controlled-context answer fixtures](../../docs/research/data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl), [grading rules](../../docs/research/PREPSTACK_BENCHMARK_GRADING_RULES.md) |
| 10D My Plan and dashboard | 2A and a verified activity batch. Add adapters from 8–9 and 10A/B as the relevant inputs become available. | shared evidence contract in the scheduler, protected-progress tests, and a follow-up pilot compared with Phase 0 | [My Plan companion](../module/MY_PLAN_MODULE.md), [planner behavior plan](../../docs/plans/MY_PLAN_PLAN.md), [learning audit](../../docs/research/MY_PLAN_LEARNING_AUDIT.md), [pilot protocol](../../docs/research/STUDENT_CHECK.md) |
| 11A DebugLab integration | 2A, 10D evidence contract | v5 gates, verified local activities | [DebugLab v5](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md), [research and phase alignment](../module/PREPSTACK_DEBUGLAB_RESEARCH_MASTER_PLAN.md) |
| 12A Cross-feature simulations | relevant modules | authored rubrics, hidden answers, evidence feedback | [Simulation rollout and integration](../module/PREPSTACK_INTERVIEW_SIMULATIONS_MASTER_PLAN.md#20-implementation-sequence-rollout-and-rollback), [assessment blueprint](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md#8-assessment-blueprint-and-item-authoring) |
| 15A Integrated release | all accepted scope | end-to-end scenario, accessibility, cost, security, rollback | [Release gates](#explicit-common-gates-12), [test evidence](../../TESTING.md), [current execution](../../BUILD_CHECKLIST.md#current-execution) |

Phase 8 links to verified material available at release. Add DebugLab and simulation links after their activities ship in 11A and 12A. Visual graph views follow the stable list and link release.

Before expanding Analyzer integrations in 10A, evaluate evidence on negation, personal ownership, scope and quote entailment using independent labels. Before expanding Ask in 10C, verify claim-level support and source coverage separately from retrieval. Keep source excerpts as the conservative delivery path until a synthesis mode passes those checks.

The Phase 0 My Plan pilot records where learners get confused about their next task, coverage, curriculum changes or missed days. Phase 10D addresses the problems found and repeats those journeys without coaching. Keep Today focused on the scheduled work, time and one Start button. Deeper adaptive changes require shared evidence and verified activities. Existing planner contracts support early previews from 10A and 10B. Knowledge indexes incrementally after each verified release. JS/TS and backend remain the final curriculum expansions (13–14). All twelve features below are included by owner direction. Broader event-driven infrastructure is considered when measured demand requires it.

## Approved feature allocation

This allocation incorporates all twelve ideas into the product scope. The first seven build on the existing phases. Sequence the remaining extensions after their dependencies pass. Phase 15 validates the selected core release; extensions delivered later receive the same release checks. This allocation supersedes older statements that these twelve features still await inclusion. Cost, consent, content and verification gates apply when each feature is built.

| Feature | Placement and dependencies | Smallest complete scope | Reference |
| --- | --- | --- | --- |
| 1. Skill Graph foundation | Phase 2 and 2A | Canonical skill IDs, prerequisite edges, resource mappings and shared evidence. Validate one connected topic group, then map each released batch. | [Shared contracts](MODULE_IMPLEMENTATION_PLANS.md#shared-evidence-contract-phase-2a), [coverage matrix](CONTENT_COVERAGE_MATRIX.md) |
| 2. Consistent evidence capture | Phases 3–6 onward, using 2A | Record activity version, completion, assistance, evaluated criteria and method. Handle retries and corrections under the shared contract. | [Assessment companion](../module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) |
| 3. Time calibration | Observe in Phase 0; implement in 10D | Optional actual effort reports. Exclude idle or interrupted measurements from automatic assumptions. Preview bounded estimate changes and preserve completed history. | [My Plan estimates](../module/MY_PLAN_MODULE.md#74-estimation-and-uncertainty), [learner pilot](../../docs/research/STUDENT_CHECK.md) |
| 4. Visual roadmap | Phase 8 and 8A | Graph and accessible list share prerequisites, available activities and exact destinations. Preserve saved progress. | [Roadmaps UX](../module/ROADMAP_MODULE.md#7-ux-information-architecture-and-screens) |
| 5. Skill evidence summary | Phase 10D, after 2A evidence adapters | Show the observed skill, assistance, method, date, supporting attempts, unevaluated aspects and a next action. | [My Plan evidence](../module/MY_PLAN_MODULE.md#8-evidence-and-adaptive-practice) |
| 6. Core Autopilot | Phase 10D | Duplicate-safe progress updates, eligible review scheduling and recovery previews through the existing planner. Scope, deadline and availability changes require confirmation. | [My Plan](../module/MY_PLAN_MODULE.md), [implementation scope](MODULE_IMPLEMENTATION_PLANS.md#f01f03-my-plan-flagship-upgrade-phase-10-baseline-work-in-02) |
| 7. Explain my block | Phase 10C, followed by task adapters | Use the selected task and approved material to show relevant help. Respect assessment stage, source permissions and assistance records. | [Knowledge companion](../module/PREPSTACK_KNOWLEDGE_SEARCH_ASK_MASTER_PLAN.md) |
| 8. Calendar export | Extension after stable 10D scheduling | User-requested .ics snapshot with correct timezone and study-day dates. Explain that the downloaded file needs re-export after plan changes. Test duplicate imports and avoid sensitive descriptions by default. | [Extension implementation scope](MODULE_IMPLEMENTATION_PLANS.md#approved-product-extensions) |
| 9. Weekly summary and reminders | Extension after 10D | Factual in-app summary of scheduled, completed and deferred work. Add opted-in reminders with timezone, quiet hours, unsubscribe and duplicate-delivery protection after delivery and budget checks. | [Extension implementation scope](MODULE_IMPLEMENTATION_PLANS.md#approved-product-extensions) |
| 10. AI Coach | Extension after 10C and 10D checks pass | Explain selected progress and offer one validated action preview. Use existing AI budgets, minimal authorized context and a useful source-based fallback. | [Extension implementation scope](MODULE_IMPLEMENTATION_PLANS.md#approved-product-extensions) |
| 11. Browser Companion | Extension after Phase 15 and stable evidence/progress APIs | Explicitly log the selected problem and learner-reported outcome. Use minimal site permissions, authenticated account linking and duplicate-safe events. | [Historical extension proposal](../before/EXTENSION.md), [current extension scope](MODULE_IMPLEMENTATION_PLANS.md#approved-product-extensions) |
| 12. Campus | Separate product extension after Phase 15 and individual-user validation | One consenting cohort and mentor with learner-controlled sharing. Define cohort membership, access revocation and deletion. Keep private work outside shared views unless explicitly selected. | [Current extension scope](MODULE_IMPLEMENTATION_PLANS.md#approved-product-extensions), [historical Campus idea](../before/IMP/PREPSTACK_MASTER_PLAN_2027.md#52-pillar-2--prepstack-campus-business-saas) |

Pilot findings set priorities and design details for these features. Start with calendar export and the in-app summary after 10D, then Coach after 10C and 10D. Browser Companion and Campus follow the integrated core release. Reuse existing services and permission models, and record each extension's scoped implementation and checks in the build checklist.

## Explicit common gates (12)
1. Approved requirements and traceability. 2. Existing content/functionality/progress preserved. 3. Claim/source review. 4. Applicable examples/tests executed. 5. Existing regression suite. 6. New acceptance/adversarial tests. 7. Migration and idempotency. 8. Link/reference integrity. 9. Mobile/accessibility/performance. 10. Security/privacy. 11. Cost and graceful degradation. 12. Documentation, rollback and owner approval. Mark nonapplicable with reason; no silent waiver.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_COVERAGE_MATRIX.md](CONTENT_COVERAGE_MATRIX.md)
- [CONTENT_GOVERNANCE_STANDARD.md](CONTENT_GOVERNANCE_STANDARD.md)
- [MODULE_IMPLEMENTATION_PLANS.md](MODULE_IMPLEMENTATION_PLANS.md)
- [CONTENT_UPGRADE_MASTER_PLAN_V2.md](CONTENT_UPGRADE_MASTER_PLAN_V2.md)

Revision 3.3 includes the twelve approved product features with phase placement, bounded scope and release dependencies. Record completed implementation and verification in the checklist, status and testing documents linked above.

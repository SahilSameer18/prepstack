# Content Upgrade Master Plan v2

## Consolidated execution and teaching boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

2026-12-21 | Revision 3 | Proposed | Upgrade, not rebuild

## Executive decision
Freeze initial research direction, not technical truth. Preserve all existing content and functionality; correct errors transparently. Seven-document package is a planning baseline, not an assertion of implementation readiness or completed exhaustive verification. Use protection policy and governance as mandatory gates. Phase 14 is the language-independent backend engineering expansion: [eight pillars / 32 topics and the corrected worked example](MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14). Phases 12/12A and 13 are removed from active scope, not deferred. DebugLab v5 remains separate.

## Research synthesis and provenance
Historical repository audits: 64 sections/426 topics, 12 HLD cases, five DSA sheets, 34 planned DSA lessons, 50 behavioral questions, 11 resume sections, nine roadmaps/83 steps/47 linked. Section-level inventory reviewed; individual claims, diagrams, quizzes, examples and current commit not fully verified. Prior research docs under docs/content-upgrade: 01_tech_interview_handbook, 02_awesome_leetcode_resources, 03_30_seconds_of_interviews, 04_backend_developer_interview_questions, 05_system_design_primer, 06_coding_interview_university, 07_kdn251_interviews, 08_awesome_scalability, 09_awesome_interview_questions, CONTENT_UPGRADE_TIH_PLAN, REFERENCE_REPOS. Preserve all. Reopen exact files before adopting details; earlier excerpts of 01/06/07 incomplete.

| Reference research | Adoption direction |
|---|---|
| Tech Interview Handbook | coding delivery, behavioral, resume, closing questions |
| Awesome LeetCode / NeetCode / Striver / LeetCode | pattern progression, independent variations, no new sheets |
| 30 Seconds of Interviews | concise answers, modern stack later; avoid obsolete trivia |
| Backend developer interview questions | DI/data mapper/cohesion/API versions/N+1/migrations/EXPLAIN/NULL/sagas/security/testing later |
| System Design Primer | compare depth, gRPC/discovery/CDN and delivery; no copying |
| Coding Interview University / kdn251 | reconcile fundamentals and interview breadth against existing notes |
| Awesome Scalability | tracing/logging/DLQ/outbox/CDC, production trade-offs |
| Awesome Interview Questions | prior audit recommended no direct adoption |
| Hello Interview / Educative / InterviewReady | design delivery, guided cases, paper deep dives |
| GreatFrontEnd | practical UI/testing research for existing roadmap resources; no separate Phase 13 curriculum |
| Workat.tech | runnable machine coding and defense, not rigid design dogma |
| DataLemur / SQL 50 | original realistic SQL practice |
| roadmap.sh | role/skill graph and prerequisites; respect redistribution restrictions |
| CoderPad/HackerRank/CodeSignal | practical assessment formats, not cloud execution mandate |
| MIT/Princeton/OSTEP/official docs | correctness and primary technical evidence |

Competitor premium content not exhaustively inspected; counts have different granularity; no claim of superiority. Employer research Amazon/Meta/Google/Apple/Netflix suggests role-dependent coding, design, behavioral, project and practical assessment; candidate reports are anecdotal, not universal or frequency evidence. AI-assisted multi-file rounds are emerging, not replacement for DSA. Recheck dated employer sources before company-specific publication. Additional reference targets MDN, TS handbook, Node best practices, 12factor, OWASP ASVS, Exercism, roadmap.sh; stack research deferred.

## Architecture and integration
One canonical content registry with stable content IDs, concept IDs, source/version/review metadata and typed references. One shared skill taxonomy with aliases and prerequisite DAG. Reuse existing skill catalog and strict fuzzy suggestions; no new database until justified. Existing client/server content projections validated or generated from canonical source. Evidence events record activity/concept/type/outcome/evaluation method/version/time; separate completion, recall, implementation, transfer and defense. Existing deterministic planner consumes evidence via additive adapter; no parallel scheduler. Preserve existing AI project generator, Role Analyzer, semantic search/Ask PrepStack; authored alternatives for core learning. Knowledge Engine deployment status not verified. Do not migrate blindly.

## Workstreams

**Current execution:** owner approved **8 → 7 → 6 → 5** on 28 December 2026. The numbered workstreams below are identifiers, not the current implementation order. Phase 6.1 is technically complete locally; further implementation is paused while the owner refines plans.
Phase 0 baseline; 1 governance; 2 shared foundation; 3 CS notes; 4 DSA; 5 SQL; 6 LLD/machine; 7 career; 8 roadmaps; 9 content UX; 10 adaptive; 11 DebugLab integration; 12/12A and 13 removed (numbers unused); 14 language-independent backend engineering; 15 retained-scope integrated validation. Detailed content in MODULE_IMPLEMENTATION_PLANS.md, inventory and corrections in CONTENT_COVERAGE_MATRIX.md, release criteria in governance/protection, sequencing in master roadmap. Each workstream must have owner, baseline SHA, scope/exclusions, file-level diff, dependencies, API/data impact, tests, migration/rollback, cost and review evidence before coding.

## Quality and MAANG alignment
Eight competencies: knowledge, reasoning, implementation, optimization, verification, engineering, communication, ownership. Six depth levels in governance; role-specific assessments, not universal syllabus. Practical application and unfamiliar transfer matter more than count. All technical claims verified at claim level, applicable examples executed, independent human review recorded. Existing review checklist remains in force. Do not mark complete based on headings or AI review.

## Risks and controls
| Risk | Control |
|---|---|
| Content/progress loss | baseline manifest, stable IDs, migration and regression |
| Incorrect content | claim ledger, primary sources, executable tests, human review |
| Scope creep | phase caps, explicit exclusions, change approval |
| Duplicate infrastructure | reuse catalog, renderer, planner, assessment adapters |
| Cost | local-first, free-tier limits measured, no mandatory paid services |
| Security/privacy | no untrusted server execution, sanitize resumes, threat review |
| Copyright | original content, license checks |
| Stale guidance | version-aware freshness and event-triggered review |
| Misleading assessment | evidence labels, no hiring/ATS probability |
| Accessibility/performance | baseline, WCAG target, mobile and regression tests |
| Reviewer availability | release blocker; arrange qualified volunteer/peer review |
| Contradictory docs | authority hierarchy, decision log, cross-document checks |

## Acceptance and rollback
All phases require requirements traceability, no unexplained manifest loss, source and execution evidence, regression tests, migration verification where relevant, link checks, accessibility/security/privacy/cost checks, documentation and tested rollback. Release incremental slices only when gates pass; owner approval required. See protection policy for rollback mechanics. Final integrated validation includes cross-module navigation, planner evidence, recovery, mobile, performance, accessibility, deployment and cost. Pilot learners; do not infer outcomes before data.

## Open decisions
Exact baseline SHA/file map/API/schema, test commands/results, runtime versions, independent reviewers, per-phase effort, browser runner feasibility, current DSA unique count, Phase 14 lesson-batch sequencing and concrete reference implementations (the eight-pillar/32-topic outline is approved), deployment quotas and measured learner outcomes. Resolve at named phase, not by guessing. No repository modifications authorized by this package.

## Flagship research synthesis and decision trace
Evidence labels: H = historical repository observation, C = public competitor capability reported in prior research, U = anecdotal user report, P = proposal, V = validation pending. No fresh competitor verification was performed in this packaging revision.

| ID | Evidence / problem | Decision | Validation |
|---|---|---|---|
| F01 | C: Planly personalized plans and recovery; Grind 75 simplicity | preserve scheduler, improve quick start and explainable recovery | scenario comparison and usability pilot |
| F02 | C: AlgoMonster diagnostic/submission feedback; Educative adaptive paths | objective evidence adapters, optional diagnostics | delayed recall and transfer tests |
| F03 | U: forgetting, revision backlog, work constraints | workload-aware review, temporary availability, maintenance mode conditional | backlog and capacity metrics |
| F04 | C: CodeCrafters tests, Frontend Mentor briefs, roadmap.sh projects | standalone project blueprint first; milestone workspace retained as deferred scope | quality benchmark, acceptance tests |
| F05 | U: resume matching inconsistencies and keyword fixation | separate resume evidence, competency, coverage and performance | held-out analyzer benchmark |
| F06 | U: roadmap overwhelm and unclear depth | role/skill/interview views, priority and next action | graph/mobile task tests |
| F07 | H: RAG retrieval benchmarks, citation checks | answer-level support evaluation and versioned index | fresh held-out corpus |
| F08 | H: shared provider budget and fallback | protect flagship quotas and fail safely | configuration and outage tests |
| F09 | C: Hello Interview guided practical/AI coding | DebugLab and existing module-local practice; standalone simulations removed | reproducible scoped assessments |

Reference entry points for rechecking: https://takeuforward.org/ ; https://algo.monster/problems ; https://www.educative.io/blog/learn-to-code-personalized-learning-plans ; https://www.techinterviewhandbook.org/grind75 ; https://neetcode.io/ ; https://leetcode.com/studyplan/ ; https://codecrafters.io/ ; https://www.frontendmentor.io/ ; https://roadmap.sh/projects ; https://www.jobscan.co/ ; https://www.tealhq.com/ ; https://www.hellointerview.com/ . These are navigation links, not proof of individual claims. Prior community discussions: https://www.reddit.com/r/leetcode/comments/1bu8xwb ; https://www.reddit.com/r/leetcode/comments/1q0nu70/ ; https://www.reddit.com/r/leetcode/comments/1omlici/ ; https://www.reddit.com/r/jobsearchhacks/comments/1li07kk/ ; https://www.reddit.com/r/jobsearchhacks/comments/1ksavb3 . Reopen before quoting. Paid access, Planly-specific independent feedback, mobile comparison and comparative effectiveness remain unverified. Anki workload/retention tradeoff is a design reference, not a mandate to use FSRS for coding.

## Authority and integration
Reconcile the [2027 strategy and learner research](../before/README.md), the existing My Plan and UI plans, `TESTING.md`, and the research benchmarks. Record each decision as retain/extend/conflict/defer, with owner and source. Use [Current execution](../../BUILD_CHECKLIST.md#current-execution) for the approved slice and the [master roadmap](PREPSTACK_MASTER_ROADMAP.md) for phase dependencies. The seven documents govern this upgrade only after approval. Module plans F01–F09 and roadmap subphases add flagship work without changing the final JS/TS then backend ordering.

One shared registry, one scheduler, one evidence contract, one retrieval pipeline, one AI budget authority. Analyzer proposes requirements; user confirms priorities; planner owns dates and feasibility; a separately approved future workspace would own its milestones; assessment owns evidence; dashboard presents state. Private user records never enter shared index. No automatic resume rewriting or plan mutation. Project generation can use skill IDs and selected role gaps with consent, not raw resumes by default.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_COVERAGE_MATRIX.md](CONTENT_COVERAGE_MATRIX.md)
- [CONTENT_GOVERNANCE_STANDARD.md](CONTENT_GOVERNANCE_STANDARD.md)
- [MODULE_IMPLEMENTATION_PLANS.md](MODULE_IMPLEMENTATION_PLANS.md)
- [PREPSTACK_MASTER_ROADMAP.md](PREPSTACK_MASTER_ROADMAP.md)

Revision 3 preserves the prior planning text (except explicitly corrected unsupported counts) and incorporates subsequent flagship and competitor research from the conversation. No fresh repository/source audit, test execution or live benchmark was performed during packaging. Proposed targets require approval and baseline reconciliation.

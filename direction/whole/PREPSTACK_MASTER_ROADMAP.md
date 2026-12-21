# PrepStack Master Roadmap
Version 3.0 | Proposed dependency-driven execution

## Execution rules
[Current execution](../../BUILD_CHECKLIST.md#current-execution) records the next decision and approved work. This roadmap defines phase dependencies and release gates.

One active primary implementation slice at a time for solo development; verification runs throughout. Time boxes are planning proposals, not promises. At five focused days/week, pilot actual throughput before committing dates. Do not waive gates to meet dates. Preserve older plans and record supersession explicitly. A standalone DebugLab prototype may run after Phase 2A with owner approval and available capacity. Product integration follows Phase 11A and requires the Phase 10D evidence contract; final stack curriculum order remains fixed.

| Phase | Dependency | Deliverable / exit evidence | Initial planning window |
|---|---|---|---|
| 0 Baseline | approval | SHA, manifests, test baseline, backup/restore, cost | 1 week |
| 1 Governance | 0 | claim ledger, source registry, review process, correction triage | 1 week |
| 2 Shared foundation | 0–1 | stable IDs, typed refs, compatibility/migration tests | 2 weeks |
| 3 CS notes | 1–2 | all 426 topics accounted for, claims/examples/reviews | pilot then estimate |
| 4 DSA | 2–3 relevant CS | sheet audit, 34 lessons, Java tests, transfer | pilot then estimate |
| 5 SQL | 3 DBMS, 2 | 14 modules, 25 tested exercises | pilot then estimate |
| 6 LLD/machine | 3 OOP, 2 | 8 cases, 10 assignments, runnable tests | pilot then estimate |
| 7 Career | 2 | stable 50+15, resume examples, defense, privacy | pilot then estimate |
| 8 Roadmaps | 2, relevant content | nine paths, DAG, migration, precise links | pilot then estimate |
| 9 Content UX | 2, content pilot | five modes, accessibility, old renderer parity | pilot then estimate |
| 10 Adaptive | 2, 8–9 | evidence adapter, schedule regression, learner pilot | pilot then estimate |
| 11 DebugLab integration | 2A and the 10D evidence contract | v5 integration gates, local verified exercises | separate v5 estimate |
| 12 Simulations | relevant modules, 10 | rubrics, authored follow-ups, feedback | pilot then estimate |
| 13 JS/TS | earlier core phases accepted | detailed syllabus, verified flagship | estimate at entry |
| 14 Backend | 13 | detailed syllabus, verified flagship | estimate at entry |
| 15 Integrated validation | all release scopes | end-to-end regression, reviews, cost, rollback | estimate at entry |

## Verification workload
426 topics × illustrative 35 minutes = 248.5 hours before rewrites, new content and independent review. Six topics/day = 71 working days (~14.2 five-day weeks). Pilot at least one representative section per subject, measure claim count, source and execution effort, then estimate remaining work with contingency. No fixed overall completion date until pilot and reviewer capacity known.

## First five working days (proposed)
Day 1 freeze SHA and inventory content/routes/features. Day 2 capture schemas/API contracts and anonymized progress fixtures; test restore. Day 3 run existing test suite and record failures/cost baseline. Day 4 reconcile prior plans and create correction/claim ledger. Day 5 verify one representative claim/example per subject, record actual effort and approve next slice. No production migration or bulk edits in week one.

## Phase entry/exit and change control
Entry: owner, dependencies, exact files, baseline, acceptance tests, risks, estimate and rollback. Exit: all 12 common gates in master plan and protection policy, evidence links, unresolved issues classified, independent review where required, explicit owner approval. If blocked, stop release, resolve or defer scope transparently; never silently remove content. Weekly review: completed evidence, next slice, blockers, cost, scope changes, learner impact. Decision log includes date, alternatives, reason, owner and affected documents.

## Document placement proposal
The charter, roadmap, protection policy, coverage matrix, governance standard, master upgrade plan, and module plans live in `direction/whole/`. The [Direction index](../README.md) links these with the existing plans and research.

## Flagship execution overlay (revision 3)
Phase numbers above remain stable; these subphases are required scope additions, not a second roadmap. Reconcile existing 2027 master plan before approving sequence. One primary slice at a time; estimates after baseline.

| Slice | Dependency | Exit evidence |
|---|---|---|
| 0A Product reconciliation | 0 | historical plans mapped retain/extend/conflict/defer; route and data inventory |
| 0B Benchmark baseline | 0 | planner tests, analyzer/knowledge historical results checked, project benchmark design, competitor scenario evidence |
| 2A Shared contracts | 2 | skill/evidence IDs, compatibility, AI budgets, privacy and rollback |
| 8A Visual roadmap | 8 | graph/list parity, mobile/keyboard, exact links, no progress loss |
| 10A Role Analyzer | 2A, 7 | held-out evaluation, evidence clarity, existing import regression |
| 10B Project Ideas | 2A, 8A, 10A | quick mode parity, blueprint benchmark, milestones, preview integration |
| 10C Knowledge | 1, 2A, verified content | versioned corpus, answer support, fallback and privacy |
| 10D My Plan and dashboard | 2A, 8–9; adapters from 10A/B | recovery/backlog/diagnostic/practical evidence tests and pilot |
| 11A DebugLab integration | 2A, 10D evidence contract | v5 gates, verified local activities |
| 12A Cross-feature simulations | relevant modules | authored rubrics, hidden answers, evidence feedback |
| 15A Integrated release | all accepted scope | end-to-end scenario, accessibility, cost, security, rollback |

My Plan baseline and low-risk usability fixes start early; do not wait for every curriculum to finish. Its deeper adaptive changes require shared evidence and verified activities. 10A/B can use existing planner contracts before 10D; no circular dependency. Knowledge indexes incrementally after each verified release. JS/TS and backend remain final curriculum expansions (13–14); no other new curriculum inserted after them. Coach, Campus, Autopilot and event-driven proposals require explicit scope decisions, not automatic release commitments.

## Explicit common gates (12)
1. Approved requirements and traceability. 2. Existing content/functionality/progress preserved. 3. Claim/source review. 4. Applicable examples/tests executed. 5. Existing regression suite. 6. New acceptance/adversarial tests. 7. Migration and idempotency. 8. Link/reference integrity. 9. Mobile/accessibility/performance. 10. Security/privacy. 11. Cost and graceful degradation. 12. Documentation, rollback and owner approval. Mark nonapplicable with reason; no silent waiver.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_COVERAGE_MATRIX.md](CONTENT_COVERAGE_MATRIX.md)
- [CONTENT_GOVERNANCE_STANDARD.md](CONTENT_GOVERNANCE_STANDARD.md)
- [MODULE_IMPLEMENTATION_PLANS.md](MODULE_IMPLEMENTATION_PLANS.md)
- [CONTENT_UPGRADE_MASTER_PLAN_V2.md](CONTENT_UPGRADE_MASTER_PLAN_V2.md)

Revision 3 preserves the prior planning text (except explicitly corrected unsupported counts) and incorporates subsequent flagship and competitor research from the conversation. No fresh repository/source audit, test execution or live benchmark was performed during packaging. Proposed targets require approval and baseline reconciliation.

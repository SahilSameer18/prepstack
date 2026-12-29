# Content Coverage Matrix

## Consolidated execution and teaching boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

The [Phase 0 inventory](../../docs/research/data/phase-0-baseline.json) records the historical baseline of 64 sections, 426 topics, 320 quiz questions and per-section checksums at revision `ce533ae`. The [baseline report](../../docs/research/PHASE_0_BASELINE.md) explains counts, source spot checks and remaining review work.
Version 3.8 | Phases 3.1–3.7 technically self-checked; independent review and release pending

Current inventory: 66 sections, 467 topics, 330 quiz questions and 127 diagrams. DBMS has 76 topics (68 + 8 additions), OS 84 (76 + 8), CN 70 (61 + 9), and Java OOP 76 (66 + 10). All 41 topic additions and two new OOP sections are authorized and registered; all original topic identities and quiz answer positions remain. HLD now has 77 foundation topics (71 + 6) and 84 case-study topics. The [Phase 3.5 source/depth record](../../docs/content/source-notes/hld-phase35.md) covers the 11 revised foundations for 0–4 YOE; the [Phase 3.6 record](../../docs/content/source-notes/hld-phase36.md) covers all 12 cases / 84 topics, now technically self-checked for 0–4 YOE without additions. All 23 HLD lessons have technical batch evidence; [Phase 3.7 integration](../../docs/content/source-notes/phase3-integration.md) is technically self-checked; independent review and publication remain pending. See [DBMS](../../docs/content/source-notes/dbms-phase31.md), [OS](../../docs/content/source-notes/os-phase32.md), [CN](../../docs/content/source-notes/cn-phase33.md) and [OOP](../../docs/content/source-notes/oops-phase34.md) source/depth records.

The [content register](../../docs/content/CONTENT_REGISTER.json) tracks every current CS Notes topic, its source snapshot, pending verification and active corrections. This matrix keeps domain scope and upgrade targets. Phase 1 established governance; it did not complete the technical checks or rewrite all 426 topics. Java is the owner-approved first DSA language; independent review remains pending because no reviewers are available.

Status key: E = existing observed; P = proposed/planned; V = verification pending. A target is not a confirmed omission. No percentages of mastery or completeness inferred from counts.

| Domain | Existing baseline | Upgrade target | Status |
|---|---|---|---|
| OS | 11 / 76 baseline; 84 current | precision, Linux internals, practical diagnosis | Technical self-check complete; human review/release pending |
| DBMS | 10 / 68 baseline; 76 current | isolation, query plans, recovery, practical SQL | Technical self-check complete; human review/release pending |
| CN | 10 / 61 baseline; 70 current | protocol precision, troubleshooting | Technical self-check complete; human review/release pending |
| OOP | 10 / 66 baseline; 12 / 76 current | Java semantics, invariants, applied design | Technical self-check complete; human review/release pending |
| HLD | 23 / 155 baseline; 23 / 161 current (77 foundations, 84 case topics) | failure reasoning, delivery, defense | Foundations/cases technically self-checked and integrated; human review/release pending |
| DSA | five sheets; 13 roadmap steps | 34 planned lessons, correctness, transfer | E/P/V |
| SQL | eight topics in DBMS | 14 modules, 25 initial exercises | E/P/V |
| LLD | Existing OOP/SOLID/patterns; no standalone Phase 6 implementation | 12 guides, eight cases; Phase 6.0–6.7 plan | Written plan complete; UI references/approval pending |
| Machine coding | No Phase 6 implementation | Ten Java assignments; local references/tests, no remote runner | Written plan complete; UI/runtime/storage gates explicit |
| Behavioral | Original 50 preserved in ten categories | 65 complete questions, 130 follow-ups, transient Story Bank | Implemented/self-checked locally; new independent review/live checks separate |
| Resume | 11 sections, fresher example | two experienced examples, evidence mapping | E/P/V |
| Project defense | project resources/Role Analyzer | 15 areas / 45 prompts and dedicated technical self-review rubric | Implemented/self-checked locally; no automatic project verification |
| Roadmaps | nine / 83 steps | stable graph, precise links | E/P/V |
| Adaptive | existing planner, reviews, repair/transfer | shared evidence | E/P/V |
| DebugLab | v5 plan | separate implementation | P |
| JS/TS | existing roadmap resources retained | External MDN/TS Handbook references; standalone Phase 13 removed | No new curriculum phase |
| Backend | roadmap and CS overlap | Phase 14: eight pillars / 32 language-independent backend topics, including practical failure/recovery tasks | Approved outline; implementation/verification pending; [scope](MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14) |

## Roadmap link inventory
| Roadmap | Steps | Linked | Unlinked |
|---|---:|---:|---:|
| Backend | 8 | 8 | 0 |
| DSA | 13 | 13 | 0 |
| Full-stack | 9 | 7 | 2 |
| Java/Spring | 9 | 6 | 3 |
| Android | 8 | 3 | 5 |
| Frontend | 9 | 3 | 6 |
| DevOps | 9 | 3 | 6 |
| Analytics | 9 | 2 | 7 |
| ML | 9 | 2 | 7 |
| Total | 83 | 47 | 36 |

## Section inventory and targeted review queue

Applied-depth follow-up, 23 December 2026: 12 connected worked cases and 43 section practice ladders strengthen DBMS/OS/CN/OOP application and change/failure reasoning. The [source/case record](../../docs/content/source-notes/phase3-applied-depth.md) distinguishes runnable fixtures from fictional diagnostics and design policies. This is not a measured mastery percentage or an official employer endorsement.
Individual DBMS/CN/OOP/HLD counts in the earlier package were not independently established; removed rather than treating inferred allocations as facts. Aggregate historical counts retained.

### OS
| Section filename (resolve exact path at baseline) | Topics | State |
|---|---:|---|
| os-introduction.md | 7 | E/V |
| os-cpu-scheduling.md | 7 | E/V |
| os-deadlocks.md | 6 | E/V |
| os-file-systems-disk.md | 8 | E/V |
| os-ipc.md | 6 | E/V |
| os-linux-security-interview.md | 6 | E/V |
| os-memory-management.md | 8 | E/V |
| os-processes.md | 7 | E/V |
| os-synchronization.md | 7 | E/V |
| os-threads.md | 7 | E/V |
| os-virtual-memory.md | 7 | E/V |

### DBMS
| Section filename (resolve exact path at baseline) | Topics | State |
|---|---:|---|
| dbms-introduction.md | pending | E/V |
| dbms-er-model.md | pending | E/V |
| dbms-keys-constraints.md | pending | E/V |
| dbms-functional-dependency.md | pending | E/V |
| dbms-normalization.md | pending | E/V |
| dbms-sql.md | pending | E/V |
| dbms-transactions.md | pending | E/V |
| dbms-concurrency-control.md | pending | E/V |
| dbms-indexing-file-organization.md | pending | E/V |
| dbms-advanced-concepts.md | pending | E/V |

### CN
| Section filename (resolve exact path at baseline) | Topics | State |
|---|---:|---|
| cn-basics.md | pending | E/V |
| cn-osi-tcpip-models.md | pending | E/V |
| cn-ip-addressing.md | pending | E/V |
| cn-subnetting.md | pending | E/V |
| cn-transport-layer.md | pending | E/V |
| cn-dns-email.md | pending | E/V |
| cn-http-https-tls.md | pending | E/V |
| cn-devices-routing-security.md | pending | E/V |
| cn-key-flows.md | pending | E/V |
| cn-system-design-concepts.md | pending | E/V |

### OOP
| Section filename (resolve exact path at baseline) | Topics | State |
|---|---:|---|
| oops-basics.md | pending | E/V |
| oops-pillars.md | pending | E/V |
| oops-abstraction.md | pending | E/V |
| oops-constructors.md | pending | E/V |
| oops-polymorphism.md | pending | E/V |
| oops-java-keywords.md | pending | E/V |
| oops-relationships.md | pending | E/V |
| oops-solid-principles.md | pending | E/V |
| oops-design-patterns.md | pending | E/V |
| oops-interview-questions.md | pending | E/V |

### HLD
| Section filename (resolve exact path at baseline) | Topics | State |
|---|---:|---|
| hld-approach-estimation.md | pending | E/V |
| hld-scaling-basics.md | pending | E/V |
| hld-api-rate-limiting.md | pending | E/V |
| hld-caching.md | pending | E/V |
| hld-choosing-databases.md | pending | E/V |
| hld-storage-indexes.md | pending | E/V |
| hld-replication-partitioning.md | pending | E/V |
| hld-consistency-cap.md | pending | E/V |
| hld-consensus-coordination.md | pending | E/V |
| hld-messaging-streaming.md | pending | E/V |
| hld-reliability.md | pending | E/V |
| hld-case-url-shortener.md | pending | E/V |
| hld-case-rate-limiter.md | pending | E/V |
| hld-case-chat.md | pending | E/V |
| hld-case-news-feed.md | pending | E/V |
| hld-case-notifications.md | pending | E/V |
| hld-case-key-value-store.md | pending | E/V |
| hld-case-file-storage.md | pending | E/V |
| hld-case-ticket-booking.md | pending | E/V |
| hld-case-ride-sharing.md | pending | E/V |
| hld-case-video-streaming.md | pending | E/V |
| hld-case-web-crawler.md | pending | E/V |
| hld-case-top-k-counting.md | pending | E/V |

## Correction candidates (reopen exact text before editing)
- Phase 0 confirmed DBMS correction candidate — composite-index definitions, examples, pitfalls and quiz explanations overstate the leading-column restriction. Qualify by database and query conditions, including PostgreSQL 18 skip scan. Preserve existing source IDs and review the whole affected section together.
- OS: page faults need not read disk; demand-zero/minor/major; pipe capacity not fixed; blocking send not necessarily rendezvous; unlink lifetime includes open descriptors; wait can return immediately/error; pools may resize; atomics versus locks; microkernel performance conditional; fragmentation model scope; printf buffering; journaling modes; inode pointer examples model-specific; Banker safe-state nuance.
- DBMS: synchronous replication durability assumptions; index not always sorted; B+ internal separator keys and boundary diagram; M:N identifying attributes; controlled redundancy; normalization heuristic; isolation-level scope; optimizer limited search; deadlock recovery implementation; concurrency not monotonically reduced by isolation.
- SQL: scalar NOT IN NULL qualification; CTE materialization; view snapshot visibility; FULL JOIN emulation duplicate multiplicity; QUALIFY dialect; LIMIT determinism; correlated subquery optimizer transformation.
- CN: idempotency effect not response; GET URL not semantics; POST application idempotency; 403 identity not required; stateless protocol vs app; A/AAAA; NAT/NAPT; ARP/ND; VLAN; VPN encryption not inherent; L4 routing nuance; dynamic CDN; TIME_WAIT; connection reuse; UDP overhead not guaranteed speed.
- OOP: encapsulation vs getters; abstraction beyond interfaces; object creation beyond new; narrower checked exceptions; covariant reference returns; singleton not necessarily mutable; composition vs GC; conditional not inherently OCP violation; super not reference; generics as parametric polymorphism.
- HLD: Raft current-term commit restriction; majority intersection insufficient alone; scaling can reduce queue latency; Bloom assumptions; hash skew; ISR durability/election; retry counts/budgets examples; request ID not sufficient for idempotency; write-through partial failure; Dynamo availability conditional; consistent hashing assumptions; stateless draining; time-based vs request-based SLO.

## Required next evidence
For each current topic (467 after Phase 3.5), maintain stable topic/claim rows with exact location, existing text, source section, severity, proposed correction, execution evidence, reviewer, version and disposition. Current section-level inventory is not a complete claim ledger. Reconcile counts and every question/diagram/quiz with baseline. See governance and module plans for targets.

## Flagship capability inventory (historical, refresh at Phase 0)
| Area | Existing observed or documented | Upgrade / verification queue |
|---|---|---|
| My Plan | goals, pace, mixed/single, capacity, rest/light days, recovery, previews, sprint, review, repair/transfer/rehearsal | onboarding, backlog, objective evidence, role gaps, practical activities, maintenance |
| Projects | stack/domain/difficulty/custom notes, saved history, Gemini/Groq, schema, locks/limits | blueprint, milestone acceptance, originality, realistic estimates, quota ledger |
| Analyzer | requirement status, quote checks, deterministic score, questions/followups, 14-day plan, reports | context, truncation, consistency, corrections, privacy, existing import |
| Knowledge | vector/text/cosine retrieval, notes-only Ask, citations, cache, abstention | entailment, corpus scaling, version switch, threshold calibration |
| AI infrastructure | retries, circuit breaker, budgets, Redis fallback | invalid config, multi-instance limits, reserve isolation |
| Roadmaps | nine paths, sequential steps, project links | graph/list, search, zoom/pan, keyboard, stable IDs, depth and next action |
| Dashboard | unified interface | daily plan, evidence, project/review summaries; no second scheduler |
| Other product | homepage, navigation, command palette, profile, theme, auth, recovery, privacy, terms, SEO, errors | route and functional regression, accessibility, mobile, performance |
| Strategic proposals | Coach, Campus, Autopilot, event-driven backend | reconcile existing master plan; conditional, no implied implementation |

Historical evaluation records to reopen: MY_PLAN_LEARNING_AUDIT.md (1,512 plans, 5,000 invariants, 553 disposable API requests); ANALYZER_BENCHMARK.md (12-pair starter, second reviewer/live evaluation pending at snapshot); KNOWLEDGE_BENCHMARK.md (623 chunks, 137/137 hit@3 across documented runs, 38/43 out-of-scope blocked and 0/97 in-scope false abstentions in threshold tests). These are reported historical counts, not rerun results or learning/answer accuracy. Exact current SHA, deployment and all individual counts pending.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_GOVERNANCE_STANDARD.md](CONTENT_GOVERNANCE_STANDARD.md)
- [MODULE_IMPLEMENTATION_PLANS.md](MODULE_IMPLEMENTATION_PLANS.md)
- [CONTENT_UPGRADE_MASTER_PLAN_V2.md](CONTENT_UPGRADE_MASTER_PLAN_V2.md)
- [PREPSTACK_MASTER_ROADMAP.md](PREPSTACK_MASTER_ROADMAP.md)

Revision 3 preserves the prior planning text (except explicitly corrected unsupported counts) and incorporates subsequent flagship and competitor research from the conversation. No fresh repository/source audit, test execution or live benchmark was performed during packaging. Proposed targets require approval and baseline reconciliation.

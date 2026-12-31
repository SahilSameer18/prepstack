# Module Implementation Plans

**Cross-module correction implemented locally:** 65 complete Behavioral questions (original IDs 1–50/content preserved), 130 follow-ups, 65 workplace examples, dedicated project rubric, sequential numbering/focus and exact roadmap sheet-topic links. Public Career Knowledge is exported; 866 local chunks retain all prior 835 IDs. The owner keeps roadmap projects as learner assignments: 127 briefs have explicit execution limits, not claimed reference-app builds. [Current evidence](../../TESTING.md#cross-module-gap-correction--26-december-2026). Phase 7.0–7.3 is now technically complete locally; [final Career acceptance](../../TESTING.md#phase-73-final-career-acceptance--26-december-2026) records local verification and earlier live limits. The owner subsequently confirmed Phase 7 live checks pass; the Render incident is historical. Independent/learner review remains separate; no reseed for UI-only changes. Next module is Phase 6 LLD/machine coding (planning authorised); Analyzer upgrades remain 10A and order stays 8 → 7 → 6 → 5.

**Historical 7.1 checkpoint:** [Resume checkpoint](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#phase-71-checkpoint--implemented-locally). Four examples, three original editable template families, eight focused views and local writing/checklist tools for 0–4 YOE. Access/progress remain intact; no mandatory AI or personal persistence. [Focused verification](../../TESTING.md#phase-71-resume-handbook--26-december-2026). The correction above is current; Analyzer remains 10A.

**Phase 7 research update:** the [Resume plan](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#outcome-research-and-owner-resources--phase-70-addendum) records verified outcome findings, template resources and access limits for 0–4 YOE. Preparation 7.0 is complete; completed local subphases are 7.1 Resume, 7.2 Behavioral/project defense and 7.3 integration. Original example/template scope remains. The later 7.1 implementation is recorded below; no template/hiring guarantee is established.

**Current release decision, 26 December 2026:** the owner approved production publication of everything implemented so far. DSA Thinking and all 16 roadmap readers are enabled in production code; old local-only holds are historical. Publication approval does not claim independent review or deployment. Existing planner goals/progress and the original master phases are preserved. See the [authoritative current checklist](../../BUILD_CHECKLIST.md#current-execution). Phase 8A interactive reading maps are implemented locally. Phase 7.0 research/screens are prepared; Phase 7.1 is implemented locally; final visual acceptance/live verification remain separate.

## Consolidated execution and teaching boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

Version 3.1 | Shared foundation implemented locally; later quantities remain coverage targets

**Owner-approved build order: 8 → 7 → 6 → 5.** Roadmaps and Career are complete; the owner approved LLD/machine coding next, then SQL, on 28 December 2026. Phase numbers and scope stay unchanged; Phase 6 does not depend on Phase 5. The numerical phase table is not the execution order. Later dependencies and publication gates remain unchanged. See the [Phase 8 subphases](../module/ROADMAP_MODULE.md#15-implementation-sequencing-and-work-packages).

## Common contract
For each module: inventory exact files and IDs at baseline; reconcile prior plan; write original content; implement additive changes; verify claims/examples; test compatibility, accessibility and cost; record review and rollback. Do not infer missing content from headings alone. Use existing renderer, catalog and planner wherever possible. File paths below are previously inspected or proposed, not a current exhaustive repository map.

### Shared evidence contract (Phase 2A)

Use one versioned observation per activity attempt and evaluated criterion. Producers can keep their own rubrics and scoring scales. Consumers use this shared meaning and retain the original rubric version for interpretation.

| Fields | Meaning |
| --- | --- |
| `schemaVersion`, `ownerId`, `source`, `sourceEventId` | Server-derived ownership and producer identity. The tuple `(ownerId, source, sourceEventId)` identifies one recorded observation. |
| `attemptId`, `activityId`, `activityVersion`, `skillId` | Identify the actual attempt, versioned activity and canonical skill. Unmapped legacy observations remain in the source module until those references can be resolved. |
| `dimension`, `criterionId`, `rubricVersion` | Say what was assessed. Use recall, reasoning, implementation, transfer or defense as the dimension. Criteria and rubric versions belong to the producer. |
| `method`, `assistance`, `outcome` | Method is self-reported, test-checked, human-reviewed or AI-advised. Assistance is independent, hinted, solution-seen, AI-assisted or unknown. Outcome is demonstrated, partial, not demonstrated or unevaluated. A missing or invalid check is unevaluated. |
| `occurredAt`, `recordedAt`, `supersedesId` | Keep the attempt time and write time. An optional correction points to the prior observation for the same owner, attempt and criterion. |

Identical delivery retries return the existing observation. Conflicting payloads for the same event are rejected. A fresh learner attempt gets a new attempt ID. A correction appends a new event and supersedes the old observation without crediting both. Require ownership and reject stale or competing corrections. Split-part completion only records evidence for the criterion actually assessed. Completion, exposure and confidence stay separate from demonstrated skill.

Use the bounded [planner attempt log](../../server/src/modules/plan/planLearning.js) as a compatibility input. Map self-reports as self-reported, retain unknown assistance, and leave unsupported criteria unevaluated. A historical `tested` flag alone cannot become runner-verified evidence. Validate the adapter and replay, correction and ownership behavior before other modules consume shared observations. Decide persistence during Phase 2A using the existing storage conventions.

### Phase 2 and 2A implementation

The [engineering contract](../../docs/ENGINEERING.md#shared-learning-foundation--phases-2-and-2a) documents `modules/learning`, 426 assigned topic IDs/legacy aliases, typed references, three connected initial skills, transactional evidence storage, corrections, owned reads, account deletion and rollback. `CONTENT_REGISTER.json` now links canonical topic IDs. The legacy adapter is a read-only preview; full curriculum mapping and live producer/scheduler integrations remain in their later phases. No existing content or learner records were migrated. Independent review remains pending. See [verification](../../TESTING.md#phases-2-and-2a-shared-foundation) for local results and limits.

## Core notes (Phase 3)
Source: server/src/modules/notes/content/{os,dbms,cn,oops,hld}/; preserve all original 64 sections and 426 topics, diagrams, questions and quiz positions. The current register has 66 sections / 467 topics after authorized additions. Use coverage matrix correction queue. Process one subject at a time with manifest diff and independent review. Add quick answers, internals, progressive follow-ups, practical scenarios only where justified.
- OS: fork/exec/wait, scheduling/inversion, atomics/CAS/memory ordering/false sharing, futex, TLB/mmap/minor-major faults, epoll/fd/signals, fsync/journaling/SSD, namespaces/cgroups, NUMA, diagnostics. Example ladder: thread vs process → shared state → race → atomics vs locks → contention → diagnosis.
- DBMS: relational algebra, optimizer/statistics/cardinality, EXPLAIN, covering/partial/expression indexes, heap/B+/LSM, MVCC/write skew/SSI/retries, WAL/checkpoints, joins, pooling/vacuum/migrations, quorum/lag/failover, schema evolution, N+1. Ladder ACID → anomalies → isolation → overselling → retries → multi-instance trade-offs.
- CN: TCP SACK/timers/congestion, DNS TTL/negative/DNSSEC, HTTP pooling/multiplex/HOL/cache, TLS validation/resumption/forward secrecy, QUIC migration, RTT/BDP, NAT/proxy/LB/draining, BGP/OSPF, CORS/CSRF, diagnostics. Ladder TCP reliability → loss → flow vs congestion → slow service diagnosis.
- OOP: identity/equality/hash/order, invariants, defensive copying, generics/PECS/erasure, records/sealed/patterns, safe publication, cohesion/coupling, domain models, SOLID refactoring, pattern misuse and testable design. Ladder abstraction → contract → LSP violation → refactor → tests.
- HLD: preserve 11 theory sections and 12 cases. Review failure models, quorum/fencing, ordering/dedup, saga/outbox/CDC, stampede/hot keys, overload, tracing/logs/metrics, modular monolith vs services, multi-region, RPO/RTO, tenant isolation, cost, schema evolution, rollback. Four modes learn/guided/independent/mock. Rubric requirements, estimates, API/data, architecture, scaling, reliability, consistency, security, trade-offs, communication. Optional deep dives Kafka, Dynamo, Dapper, Borg, Zanzibar, TAO with primary papers.

### Existing HLD case defense targets
URL shortener: abuse/expiry/redirect semantics; rate limiter: clocks/fairness/multiregion; chat: reconnect/multiple devices; feed: stable cursor/privacy/deletion; notifications: external delivery/reconciliation/preferences; KV: repair/tombstones; file storage: concurrent edits/access/GC; ticket booking: hold/payment/refund idempotency/fairness; ride sharing: location freshness/matching; video: buffering/ABR/live; crawler: canonicalization/frontier/robots/freshness; top-K: candidate enumeration/late data/error. Optional new cases payment, scheduler, autocomplete, inventory, metrics, queue, collaborative editor, multi-tenant SaaS, webhook, live streaming only after coverage justification.

### Phase 3 ordered subphases

**3.7 technical completion, 23 December 2026.** All five subject batches now reconcile: 66 sections / 467 topics / 330 quizzes / 127 diagrams, with every current topic technically dispositioned and all 666 Knowledge IDs retained. The [integration record](../../docs/content/source-notes/phase3-integration.md) covers eight cross-subject boundaries and prerequisite/skill-resource scope. Two focused wording corrections preserve identities and progress; 64 other lessons are unchanged. [Verification](../../TESTING.md#phase-37-final-subject-integration) records full regressions, the focused Knowledge fixture correction/rerun, all 66 responsive lessons and local corpus sync. **Phase 3 technical work is complete.** Independent review, CONTENT-001 review and approved live Notes/embedding publication remain pending. The initial skill seed is not a full curriculum graph; Phase 8 expansion remains planned. Next decision: Phase 4 Java-first DSA. Older entries below are historical.

**3.6 technical completion, 23 December 2026.** All 12 System Design cases / 84 existing topics are self-checked for 0–4 YOE, with 12 worked scenarios and 12 focused practice ladders. Missing transaction, ownership, authorization, recovery and estimation decisions fit the existing topics; no new case was justified. [Source/depth map](../../docs/content/source-notes/hld-phase36.md) and [verification](../../TESTING.md#phase-36-system-design-case-studies) record primary-source scope, real PostgreSQL booking execution, finite models, preserved identities, local Knowledge re-sync and responsive/browser/regression checks. Case reading text decreased from 22,308 to 20,502 words. All 54 outside lessons and all 666 Knowledge IDs remain. Independent review/publication remain pending. **Next local slice: 3.7 final integration.** Older dated entries below describe their original revisions.

**3.5 technical completion, 23 December 2026.** All 11 System Design Foundations lessons target 0–4 YOE: explain the request/data path first, then defend bounded concurrency, failure, recovery and changed-requirement choices. Retain 71 original topics; six justified additions bring foundations to 77 (HLD 161, all Notes 467). Eleven worked cases, eleven practice ladders, source/depth mapping, exact Python/SQLite execution, finite-model assertions and Knowledge/browser/regression checks are recorded in the [source record](../../docs/content/source-notes/hld-phase35.md) and [verification](../../TESTING.md#phase-35-system-design-foundations). All 55 outside lessons and 660 prior chunk IDs remain; the manifest has 666 chunks. Technical self-checks are complete, independent review/publication pending. Next local slice: **3.6, the 12 full case studies / 84 topics**. Older dated entries below describe their original revision.

**Applied-depth follow-up, 23 December 2026.** The owner approved closing identified gaps across completed subjects before 3.5. Added three connected cases per subject and one compact practice ladder in each of the 43 revised lessons, keeping all topic names, quiz items and IDs. [Source/case map](../../docs/content/source-notes/phase3-applied-depth.md) and [verification](../../TESTING.md#phase-3-applied-depth-follow-up) record runnable examples, fresh combinations, ingestion/retrieval and browser checks. Core counts stay 66 sections / 461 topics / 660 Knowledge chunks. Technical checks are complete; human review and approved publication remain pending. No full LLD/machine-coding module or new UI was added. Phase 3.5 remains next.

**3.4 technical completion, 22 December 2026.** Java OOP now has 12 sections / 76 topics: all ten original sections/66 topics remain, with nested/sealed topics and focused generics and exception/resource lessons added. [Source/depth map](../../docs/content/source-notes/oops-phase34.md) and [verification](../../TESTING.md#phase-34-java-oop) record 175 compiler/runtime cases, version limits, preservation, browser checks and Knowledge sync. Current Notes: 66 sections / 461 topics; Knowledge: 660 chunks. Independent review and approved live seeding remain pending. Next: Phase 3.5 System design foundations. Older completion entries below describe their own revisions.

**3.3 technical completion, 22 December 2026.** Retained all ten sections and 61 original CN topics; nine additions cover delay/capacity, IPv6 configuration, MTU, address-plan edge cases, framing, retry deadlines, negative DNS caching, VLANs and diagnosis. No new section was required. [Source/depth map](../../docs/content/source-notes/cn-phase33.md) and [verification](../../TESTING.md#phase-33-computer-networks) record the examples, regressions, browser widths and limitations. All original identities and 50 quiz answer positions remain. Notes now has 451 topics and Knowledge 648 chunks. Independent review and approved live seeding remain pending. Next: Phase 3.4 Java OOP.

Owner instruction: keep the current notes' **simple English**. Preserve explanations that are already clear and correct. Retain the technical term and explain it on first use; prefer short sentences, concrete examples and one idea at a time. Add depth through examples, mechanisms and follow-ups, without replacing clear writing with dense terminology. Do not simplify away important exceptions or technical accuracy. No word-count target, filler or unsupported interview-frequency claims.

Execute the following sequence. This is the Phase 3 plan; DBMS (3.1), OS (3.2), Networking (3.3) and Java OOP (3.4) are technically self-checked, while later subject batches remain pending. Independent human review remains pending until qualified reviewers are available. Drafting and technical verification continue without a mandatory single-lesson external pilot; publication follows the existing governance gates.

| Subphase | Scope | Work and exit evidence |
| --- | --- | --- |
| 3.0 Preparation | All 64 sections / 426 topics | Reconfirm the current revision, IDs, quizzes, source records, correction queue and rendering/schema constraints. Identify prerequisites and a concrete check for each planned batch. Keep existing clear material; choose runtime/database versions before running examples. No bulk rewrite or database seed. |
| 3.1 DBMS | 10 sections / 76 current topics (68 originals + 8 approved additions) | Resolve the composite-index correction across explanation, examples, mistakes and quiz; account for every remaining topic. Verify SQL, index behavior, transactions and applicable edge cases against versioned database docs and existing textbook source notes. |
| 3.2 Operating systems | 11 sections / 84 current topics (76 originals + 8 approved additions) | Check each topic's mechanism, practical example and limitations. Run applicable scheduling/memory calculations and safe local demonstrations. Distinguish conceptual explanations from Linux-specific behavior. Use OSTEP, Linux docs/manuals and the existing OS source notes. |
| 3.3 Networking | 10 sections / 70 current topics (61 originals + 9 approved additions) | Check protocol explanations, examples, diagrams and quiz answers. Verify calculations and safe protocol demonstrations where applicable. Distinguish protocol rules from browser or implementation behavior. Use relevant RFCs, official web documentation and the existing networking source notes. |
| 3.4 Java OOP | 12 current sections / 76 topics (10 sections / 66 topics retained; 2 sections / 10 topics added) | Compile/run examples and intentional compilation failures. Explain Java terms plainly, test edge cases and version-specific behavior, and check practical design follow-ups. Use the applicable Java specification/API documentation and the existing OOP source notes. |
| 3.5 System design foundations | 11 theory sections | Check concepts, assumptions, calculations, failure cases and trade-offs before applying them to the case studies. Use primary papers, official engineering documentation and the existing HLD source notes. |
| 3.6 System design cases | 12 existing case studies | Verify requirements, estimates, diagrams, data/API choices, failure/recovery scenarios and follow-up answers. Reuse the verified foundations and keep assumed workload numbers explicit. Together, 3.5 and 3.6 cover 23 sections / 161 current topics (77 foundation and 84 case topics); all 155 original topics remain and no case is silently removed. |
| 3.7 Final integration | All Phase 3 batches | Reconcile coverage and unresolved corrections; verify subject boundaries, prerequisites, skill/resource mappings, links, quizzes, search/catalog compatibility, rendered lessons and preserved progress. Run the final regression/build/lint checks and record technical completion separately from pending independent review/publication. |

**3.2 technical completion, 22 December 2026.** Retained all 11 sections and 76 OS topics, corrected explanations/quiz wording, and added eight topics for atomics/futexes, cache sharing, priority inversion, partial I/O/readiness, mappings, containers and diagnosis. Existing sections have room for these additions; a new section was not justified. [Interview/source map](../../docs/content/source-notes/os-phase32.md), [model checks](../../docs/content/checks/os-check-output.txt) and [Linux checks](../../docs/content/checks/os-linux-check-output.txt) record actual evidence and limitations. All original topic IDs, Knowledge aliases and 55 quiz positions remain; Notes now has 442 topics. Full server/client and subject browser checks passed; [verification](../../TESTING.md#phase-32-operating-systems) records commands/results. The refreshed 639-chunk Knowledge manifest and disposable incremental ingestion/replay are verified. Independent review and approved live publication/seeding remain pending. Next: Phase 3.3 Networking, with an isolated Linux runtime available.

**Historical 3.1 technical completion, 22 December 2026.** All ten DBMS lessons were read and checked against interview-depth research and primary technical references. Eight scoped additions bring DBMS to 76 topics and the total to 434. [Source/depth map](../../docs/content/source-notes/dbms-phase31.md) and [109 executed checks](../../docs/content/checks/dbms-check-output.txt) record the evidence and limits. Original topic identities, section destinations and all 50 quiz answer positions remain. CONTENT-001 is technically corrected and awaiting required independent review. The Knowledge manifest now has 631 chunks and retains all 623 old IDs; disposable re-sync/idempotency checks pass. Live notes/Knowledge seeds and publication remain held. Phase 3.2 Operating systems is the next local slice; a verified Linux environment is still needed for Linux-specific execution. See [verification](../../TESTING.md#phase-31-dbms).

**Historical 3.0 completion, 22 December 2026.** At baseline `17e4153`, inventory/schema/identity checks passed and all existing lesson content remained unchanged. The [register](../../docs/content/CONTENT_REGISTER.json) contains 32 planned batches: five each for DBMS, OS and Networking, six for Java OOP, five for HLD foundations and six for HLD cases. Each lists sections, source leads, prerequisite references and specific checks. The HLD split is 71 foundation topics and 84 case topics. `phase3Preparation` records supported-format constraints, simple-English requirements and observed runtimes. PostgreSQL 18 execution setup is pending; MySQL-specific examples need a verified engine and Linux-specific examples need a verified Linux environment. WSL enumeration was denied in this session. These are explicit later execution requirements, not passed checks. [Verification](../../TESTING.md#phase-30-content-preparation) records the actual results. Subphases 3.1–3.7, CONTENT-001 resolution and independent review remain pending.

**Work inside each subject.** Use small batches of related sections, normally one to three, chosen around prerequisites and the changes needed. For each: read the current material → research interview topics, expected depth and follow-up questions → extract/check claims against primary technical sources → correct or deepen only where justified → execute applicable examples → reconcile diagrams/questions/quizzes → self-review accuracy and simple English → verify IDs/links/rendering → rebuild the Knowledge manifest and generated SEO copies, checking chunk aliases → update the existing register and actual effort. Re-seed Knowledge chunks alongside each approved subject release and verify corpus/cache/retrieval consistency; local manifest generation is not a live re-seed. Keep the learner's reading order coherent even when an urgent correction is processed first.

**Interview-depth research, required before authoring each batch.** Review official employer preparation guides and relevant public candidate experiences, using multiple sources where available. Cover placement/entry-level learners and experienced/job-switching learners. Record the source URL, source type, reported interview/publication date, company/role/level when known, topic, depth and follow-up theme in the existing subject source notes. Distinguish official guidance, candidate anecdotes and PrepStack-authored practice. Mark missing context and contradictory reports rather than inventing certainty. Save the batch's topic/depth mapping and gaps; an empty research record is pending, not evidence of no interview relevance.

Use that mapping to decide which concepts need a short answer, mechanism, worked example, failure/edge case, practical scenario or deeper trade-off/defense. Write original progressive follow-up questions and verify their answers against primary technical references. Do not copy protected question banks. Candidate reports guide coverage, not technical truth or representative frequency statistics. Retain prerequisites and important engineering topics even when public interview reports are sparse; explain the coverage decision. This research requirement applies to all 32 planned batches and is not claimed complete by Phase 3.0 preparation. Preserve simple English at every depth.

**Batch acceptance.** Every scoped topic is accounted for; sources support the exact current claims; applicable checks have reproducible commands/results; quiz keys and explanations agree; new terms are explained; existing IDs, destinations and learner progress are preserved. An unsupported claim stays unresolved or is removed/qualified with a recorded reason. No topic receives a passing state from an empty claim list or AI agreement alone. Record non-applicable executable checks with reasons. Carry corrections and missing checks explicitly, without claiming the batch is technically verified.

**Verification cost.** Run affected examples, strict content/governance and relevant link/rendering checks per batch. Run broader subject checks when that subject is complete; run the full application regression/build/lint at final integration and when shared runtime changes justify it. Do not repeat the full server/client suites for each wording change or plan edit.

Use the [source register](../../docs/content/SOURCES.md), [saved reading notes](../../docs/content/source-notes/), [topic/claim/correction register](../../docs/content/CONTENT_REGISTER.json), [lesson template](../../docs/content/NOTES_TEMPLATE.md) and [review checklist](../../docs/content/REVIEW_CHECKLIST.md). Re-read the exact primary sources needed for each batch; an old reading record is not a fresh verification. Track execution in [Current execution](../../BUILD_CHECKLIST.md#current-execution) and dated verification in [TESTING.md](../../TESTING.md).

## DSA (Phase 4)
Current direction, 23 December 2026: **DSA thinking and practice**, Java first, simple English, placement/0–4 YOE. The owner rejected a duplicate lecture library and agreed to focus on reasoning, applicability, logic building and independent solving. The [revised Phase 4 plan](../../docs/plans/DSA_LESSONS_PLAN.md) defines exactly six subphases, 4.0–4.5, including a bidirectional topic-to-pattern map with applicability, thinking steps, correctness and failure cases; it supersedes the fixed 34-lesson/70k-word target. [Learner research](../../docs/research/DSA_THINKING_USER_RESEARCH.md) and [empirical evidence](../../docs/research/DSA_LEARNING_EVIDENCE.md) distinguish feedback, experiments and proposed product behavior. Preserve all five sheets, current identities/sync/progress and DSA roadmap step IDs. Audit before choosing schemas or migrating a catalog. Cover worked reasoning, counterexamples, Java implementation/tests, independent unlabeled variations and appropriate recovery; recognition alone is not mastery. Reuse shared evidence and existing product components, with no required AI calls or hosted code runner. Minimal My Plan/search/Knowledge integration follows verified supported scope; full later assessment/graph/Autopilot work is not pulled forward. Phase 4.0 is complete locally: [audit/map](../../docs/content/dsa/README.md) covers five sheets / 87 sections, 211 candidate associations / 35 shared guide destinations and unchanged progress identities. [Verification](../../TESTING.md#phase-40-sheet-audit-and-topic-pattern-mapping). Phase 4.1 is also complete locally: [development experience/source record](../../docs/content/source-notes/dsa-phase41.md) and [verification](../../TESTING.md#phase-41-shared-dsa-guide-and-practice-experience) cover the shared format, one original Java fixture, neutral practice, help provenance, responsive/keyboard behavior and production exclusion. No new progress store or activity release. Phase 4.2 is complete locally: [15 families / 59 decision units / 45 neutral tasks](../../docs/content/source-notes/dsa-phase42.md), checked Java and conditions, responsive preview and unchanged progress. [Verification](../../TESTING.md#phase-42-linear-search-and-ordering-reasoning). Phases 4.3/4.4 are complete locally: [20 new families / 66 units / 60 tasks and mixed practice](../../docs/content/source-notes/dsa-phase4344.md). [Phase 4.5](../../docs/content/source-notes/dsa-phase45.md) is complete locally: product links, gated Knowledge preview and final checks. Independent review/live publication remain ahead.

## SQL (Phase 5)

**Phase 5.0–5.4 technically complete locally — 29 December 2026.** Learn → SQL provides fourteen learning modules, 69 worked lesson cases and 25 original practice families (8 foundation / 9 intermediate / 8 advanced). The approved responsive catalogue, question, progressive hints, confirmed solution, alternatives, changed requirements and separate starter/reference downloads are implemented. All 140 practice fixtures and all 25 actual downloaded starter/reference families passed on isolated PostgreSQL 18.7; 36 controlled practice plan/concurrency checks passed separately. Existing Notes, quizzes, IDs, planner snapshots, progress, Today, navbar and animations are preserved. Optional Notes/roadmap/lesson links and static search/metadata are integrated. The public Knowledge export adds 95 SQL teaching units (1,079 local chunks), preserving all 984 previous IDs/content hashes; exercise hints, answers and private fields are excluded. No new dependency, backend, browser runner, automatic grading, account evidence, paid API or live ingestion. Local production readiness is not deployment or independent review; human review, actual learner/physical-device validation and live publication/ingestion remain separate. [Verification](../../TESTING.md#phase-53-and-54-sql-practice-and-integration--29-december-2026). The existing [5.0 research](../../docs/content/source-notes/sql-phase50.md) and [approved screens](../../docs/refinement-plans/sql-phase50/) remain the design/content inputs; the [current checklist](../../BUILD_CHECKLIST.md#current-execution) is authoritative.

**SQL release approval, 29 December 2026:** owner reports reviewing all content and approves publication plus RAG embeddings. Atlas preflight: 984 unchanged / 95 SQL additions / zero orphans. Live-seed execution permission was declined before process creation; owner deployment/ingestion remain, and independent review is not claimed.

### Outcome and scope

Teach someone to **read the data → clarify the required result → predict a small output → write SQL → test edge cases → explain the choice**. State **row grain** in plain English: what one result row represents. Introduce technical terms when used, show a normal example before a counterexample, and put deeper follow-ups behind optional disclosure. Avoid syntax encyclopedias, unexplained query tricks and duplicate learning paths.

Retain **14 modules and 25 original exercise families: 8 foundation / 9 intermediate / 8 advanced**. Backend and analytics are optional contexts within the same path, not two courses or additional top-level tabs. Foundation expectations serve new/campus learners; multi-step queries and changing requirements serve early-career learners; safe writes, concurrency, plans and migration trade-offs provide experienced/backend depth. Strong freshers may study the deeper material. A role's actual requirements decide emphasis; no claim that every MAANG SDE interview contains SQL or that 25 exercises guarantee readiness. The optional extra 15 exercises remain outside this initial implementation.

### One content owner; preserve current learning

- Reuse the eight existing `dbms-sql` topics as the canonical core explanations; improve their wording in place only during authorised authoring. Preserve topic IDs, legacy indices/chunk IDs, all five quiz questions/options/answer positions, Notes/API URLs and stored progress. Preserve existing Q&A, worked ranking case and useful explanations; do not reduce depth to match a shorter mockup.
- The standalone SQL module has **one learning path**, reached through **Learn → SQL**. Existing DBMS SQL remains a quick-reference destination with a useful link to the SQL module once available; do not add another independently authored 14-module SQL course inside Notes. Reuse content through stable references or a small build-time public export, not copy/pasted authoritative explanations. New worked illustrations and new-topic lessons are authored once in the SQL module.
- DBMS still owns B-tree internals, normalization, recovery theory, isolation foundations and existing constraint explanations. SQL teaches applying these to a query, a write or a migration and links back for internals. Backend Phase 14 still owns service-level retries, API contracts and delivery; SQL does not create another backend-engineering curriculum.
- No planner catalogue, existing roadmap step or completed learner record is regenerated. Opening a lesson/hint/solution, copying SQL or downloading a starter never marks a task solved or demonstrates independent ability. No new account persistence, attempt/evidence backend or automatic scheduling is included.

### Fourteen modules in one order

All modules have a small goal, necessary prerequisites, plain explanation, input tables, a worked query/result, how to think, why it works, a failure/counterexample, a small check and opened primary sources. Not every minor subtopic needs a long lesson. New exercises are mapped to modules below; the full question fixtures and outputs are implementation work, not authored/tested deliverables of 5.0.

| # / stable proposed slug | Teach | Depth / useful follow-up | Content owner and exercise links |
|---|---|---|---|
| 1 `query-foundations` | Tables, rows, columns, keys; SELECT/FROM, filters, comparisons/Boolean logic, DISTINCT, aliases, ORDER BY and LIMIT | Result grain, duplicate values, deterministic ordering; logical meaning versus a physical plan | Bridge from zero into existing query-order explanation; F01 |
| 2 `expressions-null` | Types/casts, exact versus approximate numbers, CASE, COALESCE, NULLIF, missing/blank text and basic string operations | Integer division, unknown versus false, denominator/rounding policy; no universal email-validity claim | Reuse NULL explanation; F02, F08 |
| 3 `grouping-aggregation` | COUNT/SUM/AVG, GROUP BY, HAVING, conditional aggregation | Empty input, NULL inputs, count grain, functional-dependency qualification and fanout | Reuse grouping; F04, I13, A18 |
| 4 `joins` | INNER/LEFT/RIGHT/FULL/CROSS/self joins; keys and cardinality | Intermediate rows, unmatched rows, ON/WHERE, two child collections and duplicate names | Reuse join explanation; F03, F04, A18 |
| 5 `subqueries-ctes` | Scalar/correlated subqueries, EXISTS/NOT EXISTS, IN/NOT IN and readable nonrecursive WITH stages; views as a reference | Empty/NULL inputs, equivalent alternatives, folding/materialization; do not assert one syntax is always faster | Reuse subqueries and views/CTEs; F05, F03, I10 |
| 6 `set-operations` | UNION/INTERSECT/EXCEPT, ALL, compatible shapes/types and precedence | Repeated rows and the difference between membership and multiplicity | Reuse set operations; F06 |
| 7 `window-functions` | PARTITION/ORDER/frame, ROW_NUMBER/RANK/DENSE_RANK, LAG/LEAD, aggregate windows and LAST_VALUE | Ties, peer/default frames, explicit ROWS/RANGE, NULL policies and filtering in an outer query | Reuse and deepen windows/ranking case; I09–I12, A19 |
| 8 `recursive-ctes` | Seed/recursive terms, hierarchy traversal, progress and termination | Cycles, repeated paths, orphan nodes and explicit output order; recursion is separate from ordinary CTE readability | New application of existing CTE foundation; I16 |
| 9 `dates-timezones` | Dates/timestamps, intervals, extraction/truncation, reporting zones and boundaries | Sparse periods, half-open ranges, DST and calendar day versus elapsed duration | New coherent lesson; reuse related DBMS reference where helpful; F07, I12, I14–I15, A19 |
| 10 `query-patterns` | Top-N, latest-per-entity, deduplication, gaps/islands, cohorts, retention, funnels, rolling metrics and pagination | Define a business event/denominator first; choose tools, handle late/repeated events and defend an alternative | Composition of earlier modules, not a memorized recipe list; I09–I17, A18–A19 |
| 11 `safe-data-changes` | INSERT/UPDATE/DELETE, constraints, RETURNING, ON CONFLICT and safe change scope | Duplicate input, conflicting unique keys, retries, invalid changes and partial-update traps | Link DBMS keys/constraints; do not imply an upsert solves arbitrary external side effects; A20–A22 |
| 12 `query-plans-indexes` | EXPLAIN versus ANALYZE, estimates/actual rows, scan/join/sort choices and useful index application | Index trade-offs, representative data, skew/statistics and version-specific skip scan; ANALYZE executes work | Link existing DBMS indexing/plan internals; I17, A23 |
| 13 `transactions` | BEGIN/COMMIT/ROLLBACK/savepoints, constraints across writes, isolation and safe retry boundaries | Two-session schedules, lost updates, lock conflicts, snapshots and whole-transaction retries | Reuse DBMS transaction/concurrency theory; teach SQL-level behavior; A21–A22, A24 |
| 14 `safe-schema-changes` | Additive changes, compatible deployment order, backfill, validation and later cleanup | Lock/load budget, restartability, failed concurrent indexes, NOT VALID limits and rollback-safe compatibility | Scoped local SQL exercise, not a hosted migration service or promise of zero waits; A25 |

Recursive/window/date depth can be revisited as needed; the main navigation remains one sequence. Module 9 is a prerequisite for calendar-based questions even though a basic date comparison can be introduced earlier. Do not assign an exercise before its required modules are available.

### Twenty-five original exercise intents

These 25 versioned task families are implemented locally in 5.3, with 140 original fixture cases. They are not company-branded interview questions. Each has a normal example, meaningful edge/counterexample checks, a changed requirement and useful self-review. A variant is not counted as another exercise. The table retains the approved intent; learner-facing titles and canonical sources are under `docs/content/sql/practice/`.

| ID / proposed task | Modules | The central check / changed requirement |
|---|---|---|
| F01 First customer list | 1 | Select/filter/sort with a stable tie rule; change the sorting requirement. |
| F02 Active subscription labels | 1–2 | Combine predicates/CASE and missing end dates; distinguish absent from expired. |
| F03 Customers without orders | 4–5 | Preserve the unmatched customer; add multiple orders and a nullable membership alternative. Matches the approved question/hint/solution example. |
| F04 Order totals by customer | 3–4 | Include zero-order customers, count orders and sum at the correct grain; add duplicate names. |
| F05 Products above the average | 3, 5 | Scalar aggregate comparison; change empty and NULL-price cases. |
| F06 Cities across two lists | 6 | Decide whether duplicates carry meaning; contrast ALL with deduplication. |
| F07 Monthly order counts | 3, 9 | State the reporting zone/date range; change whether zero-order months must appear. |
| F08 Missing contact details | 2 | Distinguish NULL/empty/whitespace; specify normalisation, without calling it complete email validation. |
| I09 Top products per category | 7, 10 | Exactly N rows versus N distinct score levels; preserve business ties and deterministic display. |
| I10 Latest state per entity | 5, 7, 10 | Equal timestamps need a stated winner; change event identity/order assumptions. |
| I11 Running totals with tied times | 7 | Compare the intended peer/row semantics; change the frame explicitly. |
| I12 Change from the previous period | 7, 9 | LAG, missing periods, numeric division and zero denominators; state whether periods are observed or calendar periods. |
| I13 A defined conversion funnel | 3, 9–10 | Count entities, not raw events; define ordering, eligibility and denominator. |
| I14 Cohort retention | 9–10 | Define cohort/day/zone and deduplicate activity; change calendar-day to elapsed-time meaning. |
| I15 Consecutive activity days | 7, 9–10 | Collapse duplicate daily events, then detect gaps; vary the streak rule. |
| I16 Reporting hierarchy | 8 | Explicit roots/termination; add a cycle/orphan and require a stated policy. |
| I17 Stable feed pagination | 1, 9–10, 12 | Composite cursor/tie/null policy; expose mutable-key and changing-snapshot limits. |
| A18 Net revenue without fanout | 3–4, 10 | Join orders/items/refunds without inflated totals; define amount and refund grain. |
| A19 A rolling calendar metric | 7, 9–10 | Sparse dates distinguish a time range from a fixed number of observed rows; define missing/zero values. |
| A20 Retry-safe import/upsert | 11, 13 | Constraint-backed conflict rule, duplicate input and replay; reject a conflicting interpretation instead of double-posting. |
| A21 Competing stock updates | 11, 13 | Two owned sessions, guarded write and actual wait/outcome checks; never infer race safety from one serial run. |
| A22 A transfer with rollback | 11, 13 | Exact positive amounts and all-or-nothing state; test an error after the first write. No payment-provider execution. |
| A23 Diagnose a slow query | 12 | Save a real plan on stated data, inspect estimates and compare an appropriate index; no fixed millisecond or universal index-plan assertion. |
| A24 A report during concurrent writes | 13 | Record the two-session schedule and compare PostgreSQL snapshot/isolation behavior; state the consistency requirement. |
| A25 A compatible schema transition | 11–14 | Add/backfill/validate/cleanup with old/new query compatibility, bounded locking and restart/error paths. Not a full reference application build. |

### Approved UI and interaction contract

Use the [eight desktop references, dark example and mobile captures](../../docs/content/source-notes/sql-phase50.md#approved-visual-direction-and-boundaries). Keep the actual PrepStack navbar/logo, shared theme tokens, existing animations and controls; do not redesign global UI. All listed Overview, curriculum, lesson, catalogue and question/hint/solution/reveal surfaces are implemented locally. Practice runs locally through PostgreSQL downloads, without browser execution or account progress writes:

| Surface | Proposed destination / behavior |
|---|---|
| Overview | `/sql`: one obvious Start learning action, optional exercise browsing and a worked question/query/result. Show counts only as implemented/released. |
| Curriculum | `/sql/learn`: the fourteen modules grouped as basics, stronger queries and service use; one learning path with topic names in plain English. |
| Lesson | `/sql/learn/:slug`: desktop sidebar, phone lesson picker, prerequisite links, data tables, readable SQL, result/reasoning, checkpoint and next lesson. |
| Catalogue | `/sql/practice`: query/topic/level filters, clear numbering and pagination or a short list. Empty search has Clear filters; do not invent completion/streak data. |
| Question | `/sql/practice/:slug`: requirements, keys/nullability, input rows, output columns/order/duplicate rules, expected result and local task download. |
| Hints | Task-local view: voluntary progressive hints; retain the question and restore focus/scroll predictably. |
| Solution/self-review | Task-local view: query, explanation, expected output, an alternative where useful, edge-case checklist and changed requirement. No automatic grade or independent-evidence claim. |
| Reveal confirmation | Accessible modal: Keep trying, Reveal solution, Escape/cancel, focus containment and restoration, Back navigation. Opening a public solution is not access protection. |

Phone layouts stack tables/setup/content and contain wide tables/code within their own scroll region. Preserve keyboard access, labelled controls, sufficient contrast, readable code, visible focus and touch targets. Every asynchronous operation has relevant loading/empty/error/retry/success handling; do not make protected/personal requests for public reading. Existing shared dropdown behavior should be reused rather than reimplemented. Static screenshots do not verify motion, keyboard behavior or a running query.

**Initial practice runs locally on PostgreSQL, as shown in the approved UI.** Reading requires no installation; supply a clear one-time setup and task README, schema/seed, starter, and separate reference. A beginner should see a first worked example before being asked to configure a database. No web editor/Run button, automatic grader, hosted arbitrary queries, AI coach, required account, saved personal data or new backend is approved here. PGlite/SQLite/WASM execution remains a separate optional prototype requiring licensing, dialect parity, mobile/resource limits and isolation review plus owner approval. Do not silently replace PostgreSQL with SQLite.

### Five subphases and acceptance

**Execution status:** 5.0–5.4 complete locally. The fourteen lessons/69 worked cases are separate from 25 practice families/140 fixture cases. All fifty starter/reference archives are generated and verified. Public Knowledge adds 95 explanation-only units; live ingestion, deployment and independent review remain separate facts.

| Phase | Deliverable | Checks / exit |
|---|---|---|
| **5.0 Research, audit and approved design** | Primary and interview evidence, existing-topic/quiz/progress baseline, fourteen-module map, 25 exercise intents, durable UI references and this reconciled plan | Documentation/asset links, source attribution, counts, protected-file hashes and governance only. **Complete. No application implementation or new SQL execution claimed.** |
| **5.1 Learning foundation and core SQL** | Reuse the public reader/components; Overview/curriculum/lesson structure; modules 1–6 with from-zero explanations and existing canonical SQL references. Establish local PostgreSQL fixture/setup conventions once. | Reuse the available **PostgreSQL 18.7** runtime initially, pin its exact artifact/digest in verification evidence, use a disposable loopback database and explicit timezone/locale assumptions. Execute new examples and relevant checks; verify representative desktop/mobile/keyboard states. No runtime install/paid service by default. |
| **5.2 Advanced and production SQL** | Modules 7–14, worked decisions and scoped backend/analytics depth; preserve core Notes IDs and quiz meaning | Execute frame/tie/recursive/date/timezone/write/plan/isolation/migration examples against the pin. Multi-session claims need controlled two-session evidence; no production workload/speed claim from a small fixture. |
| **5.3 Original practice** | All 25 families, authored in batches **8 → 9 → 8**, with explicit data contracts, starter/reference/setup, progressive hints, explained alternatives, edge cases and changed requirements | Check the actual downloadable files, complete expected outputs/state and task/source/version parity. Keep references separate and self-review honest. Only publish implemented counts; partial batch delivery is not completion of 25. |
| **5.4 Integration and release** | Working nav, useful Notes/roadmap links, metadata/search, public Knowledge sync preparation, full surface parity and final evidence/docs | Preserve progress/Today/canonical IDs, check all UI states at mobile/tablet/desktop, affected regressions, final lint/build/SEO/governance, and owner-approved release. Independent/learner review and actual deployment/ingestion remain separate facts. |

Use focused checks per content batch and broader checks at integration or when a shared change warrants them. Do not run full application suites for plan/copy-only edits. Do not add DEV-only publication gates or promote draft availability/counts without the owner's instruction. Later implementation is not authorised by 5.0's research-only request.

### Execution, compatibility and release rules

- For SELECT exercises compare complete result **multisets**, including duplicate counts, columns, NULLs and stated types; require row order only where the contract specifies it. Never grade SQL-string equality or silently compare sets when repeated rows matter. Use exact numeric rules and an explicit timestamp/reporting-zone policy.
- Each new example/exercise has a normal fixture, relevant empty/NULL/duplicate/tie/boundary cases, a known-wrong approach/counterexample and a meaningful changed requirement. Match fixtures to the task rather than mechanically duplicating irrelevant cases. Maintain a requirement → fixture/check matrix.
- Write exercises verify affected rows, rejected operations and resulting/rolled-back state. Concurrency cases use independent sessions, controlled scheduling, bounded waits and recorded invariants; a permitted winner may vary. Performance checks inspect plans/results without requiring identical plan text or fixed execution-time thresholds. Migration checks include partial/failure/retry and compatibility conditions; `CONCURRENTLY` does not mean no locking/load and `EXPLAIN ANALYZE` is not read-only by default.
- Use only disposable local data for execution. Do not run learner migration/write examples against Atlas or an application database. PostgreSQL 18 references remain pinned; MySQL/SQLite differences are labelled, not silently accepted as equivalent. Any runtime upgrade gets deliberate compatibility checks first.
- Version lesson/task/contracts/downloads when their meaning changes; preserve old Notes topic/quiz identities and existing stored snapshots. Reuse existing public content/export patterns and module separation. No new generic scheduler, learning-evidence schema or persistence service.
- At integration, retain the current local **984-chunk baseline** for unchanged material; rebuild Knowledge after verified SQL authoring and prevent duplicate canonical Notes text in a second export. Allowlist approved concept explanations; exclude hints, full exercise answers/references, assessment forms and drafts. Check actual delta/IDs and free-tier allowance before any live seed. Planning/asset-only changes need **no Knowledge seed now**.
- Record technical checks, source/content review, owner acceptance, independent review, learner/device validation and publication separately. At least MAANG-level depth is the product goal; avoid unmeasured scores, interview-frequency claims and hiring guarantees. Owner deployment and live ingestion are explicit release operations, not inferred from a green build.

## LLD and machine coding (Phase 6)

### Eight subphases — corrected V3 direction, 29 December 2026

**Phase 6 complete and owner-approved for release — 29 December 2026:** twelve foundation guides, eight worked cases and ten Java 21 assignments are available through **Learn → LLD & Machine Coding**. The owner reports reviewing everything and explicitly accepts Phase 6 end to end for publication. Assignments have guided/changed-requirement forms, separate starters/references, bounded browser-only drafts and self-review. Existing IDs, original downloads, content, progress, navbar/animations and My Plan Today are preserved. [Verification and limits](../../TESTING.md#phase-64-through-67-lld-completion--29-december-2026): 41 exported projects, 24 selected caught behavior mutations, 32 focused client tests, 47 affected server tests, ten browser journeys with affected-flow reruns, lint/build/SEO. Public LLD Knowledge adds 118 local chunks (984 total); the existing 866 IDs/content hashes are unchanged. No live seed, embedding/provider call or new practice backend. Independent review, real learner/physical-device/other-OS validation and owner deployment/live ingestion remain separate and pending. **Next planned module: Phase 5 SQL**; order remains **8 → 7 → 6 → 5**. The detailed acceptance contracts below remain the governing scope; the historical planning gate is superseded by the owner’s full-completion request.

| Subphase | Build | Exit evidence |
|---|---|---|
| **6.0 Research, baseline and corrected UI** | Reconcile V3, existing plans/source records, actual branch/routes/OOP/evidence/runtime baseline; archive supplied references and corrections; derive responsive and expanded-view proposals. Set storage boundaries. | Exact scope and eight phases checked; actual baseline recorded; corrected desktop/mobile flow presented. Owner reviews visual readiness before 6.1. No claim that proposal Java/downloads/course content exists. |
| **6.1 Foundations I** | First validate a native supported LTS/build/JUnit combination. Build registry/IDs, shared module shell and guides 1–6: requirements; entities/values/invariants; responsibilities; contracts; validation/errors; DI/testability. Add a bounded Parking Lot authoring pilot without counting a finished extra case. | Clean native-LTS setup and reproducible commands; actual examples/alternatives compile and run; precise OOP links; focused responsive/keyboard/storage checks. Pilot is not an independently validated learning outcome. |
| **6.2 Foundations II** | Guides 7–12: state machines; SOLID; patterns/trade-offs; concurrency; refactoring; interview delivery. Guide 9 contains eight contextual pattern references. | All twelve guides covered; real assumptions, counterexamples, valid alternatives, tests and selected controlled conflicts. No popularity claims or required pattern for every design. |
| **6.3 Cases I** | Tic-Tac-Toe, Parking Lot, Splitwise and LRU. | Each has the complete brief/model/diagram/text/reference/test/alternative/change/defense contract; actual runnable references and verified assets. |
| **6.4 Cases II** | Logging, Elevator, Rate Limiter and BookMyShow. | All eight cases covered; check clock, failure, ordering and concurrency semantics. Local simulator guarantees remain explicit. |
| **6.5 Machine Coding I** | Snake and Ladder, Expense Tracker, Parking Lot, Splitwise and KV/TTL. | Original versioned contracts, starter and separate reference, setup instructions, test fixtures and meaningful changes. Same-domain assignments are distinct from worked articles; exposure remains honest. |
| **6.6 Machine Coding II** | Logging, Inventory Reservation, Rate Limiter, Job Scheduler and Pub/Sub. | Complete all ten assignments; deterministic expiry/cancellation/shutdown/conflict checks, contract/test versions and manual-review boundaries. Optional extra variants/presets do not silently expand core scope. |
| **6.7 Integration and release** | Approved nav/search/OOP/roadmap links, static assets, content governance and public Knowledge export where appropriate; verify all seven core screen types plus expanded review/reference. | Actual scoped checks/build/SEO, 12/8/10 status records and preserved progress/Today. Owner publication/live ingestion and independent/learner/device evidence remain separate; no new practice backend by default. |

#### Combined 6.2 and 6.3 execution plan

Owner-authorised implementation is complete locally. [Research and contract map](../../docs/content/source-notes/lld-phase6263.md) is the source ledger, not another master plan.

1. Guides 7–12 cover state machines, all five SOLID principles, eight contextual pattern references, concurrency, refactoring and interview delivery. Strategy; Factory Method (with a Simple Factory contrast); Observer; Decorator; Builder; State; Adapter; Singleton retain original examples, simpler alternatives and failure limits.
2. Implement and verify the scoped cases: valid-turn/terminal game; eligible first-fit parking with exact hourly quote/repeated receipt; integer expense shares/direct debt/weighted remainder rule; manual and library LRU under one contract. Reference Java and tests live in `docs/content/lld/java-design-v1`; do not mutate the original foundation v1 archive.
3. Expose twelve guides and four canonical cases through the existing shell. Cases have Understand → Model → Implement & test → Defend, optional reveals, textual equivalents, stage/version-specific browser drafts and no completion/score claim. The former allocation sample remains at `/lld/cases/parking-lot/sample`, with its original draft identity.
4. Check exact source/excerpt/ZIP parity, the extracted download on Java 21, selected broken mandatory behavior, responsive/keyboard/draft paths and final lint/build/SEO. Record evidence without promoting self-checks to independent review or learner outcomes. This batch is included in the local production build; the owner deploys it. Knowledge export remains 6.7.

#### Remaining Phase 6 execution plan — 6.4 through 6.7

**Execution checkpoint, 29 December 2026.** The owner subsequently authorised all remaining batches together. Technical implementation and scoped local verification are complete for 6.4–6.7; [Current execution](../../BUILD_CHECKLIST.md#current-execution) records the result. Preserve 12 guides / eight cases / ten assignments, Java 21, simple English for 0–4 YOE, the approved visual direction and backend-free operation. Independent review and publication are separate statuses.

**Historical starting position:** 12/12 guides, 4/8 cases, 0/10 assignments. **Current result: 12/12, 8/8 and 10/10 technically complete locally.** The original source/download versions, IDs, browser drafts, navbar, animations, progress and Today remain protected. Independent review, learner/device validation, deployment and live Knowledge ingestion are not inferred from local checks.

##### 6.4 — Complete the worked cases

First close one concrete V3 follow-up gap: the current Parking Lot reference has fixed hourly pricing and an executed alternative spot ordering, but no distinct executable alternative pricing policy. Add and test an alternative tariff with explicit rounding and time boundaries. Preserve both existing v1 ZIPs and old draft meaning; publish changed reference assets under a new version. Do not count this correction as a ninth case or another guide.

Then author the remaining four cases in the existing **Understand → Model → Implement & test → Defend** reader:

| Case / retained slug | Proposed bounded contract | Mandatory checks and deeper work |
|---|---|---|
| Logging / `logging` | Synchronous local logger; level filtering, formatter and per-sink thresholds, defined ordering and sink-failure outcomes. Define flush/close and rejection after closure. No required singleton. | Threshold equality, filtered messages, formatting, one failed sink not silently losing other outcomes, repeated close and declared ordering. Explain blocking/slow-sink backpressure; bounded async delivery is an explicit extension, not a claimed baseline feature. |
| Elevator / `elevator` | Deterministic single-car simulator with valid floors, requests, door state and explicit step/tick operations. State the dispatch policy; model software behavior, not physical safety. | Door/movement guards, current-floor requests, duplicates, invalid floors, direction changes and finite request ordering. Compare a valid dispatch alternative and explain starvation/fairness limits. Multiple cars remain an optional changed requirement, not another required case. |
| Rate Limiter / `rate-limiter` | Fixed-window admission with a positive limit/window, per-key counters, injected time, exact window boundaries and explicit backward-time handling. Single process only. | Limit reached, boundary reset, adjacent-window burst, independent keys, invalid config and simultaneous last permit. Explain fixed/sliding/token-bucket trade-offs with exact traces; do not claim fixed-window limits every rolling interval. The separate token-bucket assignment has its own contract. |
| BookMyShow / `bookmyshow` | Show-specific seats; atomic seat-set holds with IDs, positive duration, confirmation, cancellation and expiry. Define request replay/conflicts and cleanup explicitly. No payments or distributed booking. | Same seat ID in different shows, all-or-nothing multi-seat hold, repeated terminal requests, two buyers/one seat and confirm-versus-expiry at the exact deadline. No double allocation or double release. Explain the single-instance coordination and persistence limits. |

**Authoring order:** Parking tariff correction → Logging → Elevator → Rate Limiter → BookMyShow. For each: verify relevant primary sources; freeze requirements and exclusions; write a small normal trace; create the matching class/state/interaction diagrams and text equivalent; implement original Java and a meaningful alternative; run normal/invalid/boundary/changed/conflict checks; add hints, exercises and case-specific defense criteria. Spot-check the first four cases against the V3 contract rather than assuming the completion label proves every follow-up.

**Exit:** eight available canonical cases, runnable/downloadable references and verified examples. Keep new Java sources/fixtures separate from original v1 archives. No finished-assignment count yet. Reuse the current public case reader; test only changed content/rendering and the relevant shared behavior.

##### 6.5 — Build the assignment experience and first five tasks

Build **one assignment workspace**, following the approved Build catalogue/workspace and expanded review/reference proposals. Preserve the current branding, navbar, theme and motion. Use the existing bounded tab drafts, source-bound code display and local-download pipeline. Do not add a browser Java runner, code-upload endpoint or account history.

The learner flow is: **read requirements → download starter → implement locally → run tests → review and defend → try a changed requirement**. Keep the contract, invariants, setup and mandatory checks available. Hints and full reference require deliberate reveal. Expanded review/reference belong to this same task with shareable URL state, usable Back/Escape/focus behavior and a clear mobile return path—not additional main navigation sections.

| Assignment / retained slug | Required work | How it differs from a worked case / transfer check |
|---|---|---|
| Snake and Ladder / `snake-ladder` | Configured board/players, provided deterministic dice, turns, jumps and terminal game state. Specify roll range, exact finish, overshoot and jump-chaining rules. | Implement from a starter. Test invalid rolls, exact/overshoot finish, chained-jump policy and moves after completion. Changed chaining/finish rules need explicit cycle handling and tests. This is not the optional Snake game. |
| Expense Tracker / `expense-tracker` | Add/list/filter/edit/delete expenses with IDs, exact minor units, categories and dates. Define list order, date boundaries and missing-item results. | Implement CRUD and rejected-edit safety, then aggregate reporting. Verify filters, totals, invalid inputs and overflow; this is not the expense-sharing ledger. |
| Parking Lot / `parking-lot` | Register compatible spots, allocate and issue tickets, exit/release and calculate fees. Freeze rules for registering/changing spots while occupied. | A separate versioned task with an explicit eligibility/pricing change and last-spot conflict checks. Link the worked case as prior help; do not present its unchanged solution as a fresh independent challenge. |
| Splitwise / `splitwise` | Add users/groups/expenses, equal splits and balance queries. Specify membership, duplicate IDs, exact rounding and atomic rejection. | Multiple explicitly managed groups differ from the fixed-member case. Transfer adds unequal/percentage splitting and settlement constraints; explain direct debt versus simplification. Preserve old expense meaning if membership rules later change. |
| KV / TTL Store / `kv-ttl` | Put/get/delete, injected time, positive-TTL policy, overwrite and expiry at the exact deadline. No assumed background timer. | Test missing/expired keys, invalid TTL without mutation, deletion and overwrite surviving the old deadline. A sweeper/versioned expiry-event extension must never delete a newer value using a stale expiry record. |

**Each task ships together:** original brief and examples; contract/test/form versions; mandatory behaviors and exclusions; a Java 21 starter containing real skeletons and executable public tests; a separate complete reference ZIP; exact setup/run/troubleshooting instructions; ordered voluntary hints; changed-task fixtures; explanation and self-review. A starter with documented TODOs is allowed to fail behavioral tests until implemented, but must compile and run the advertised test command. Distinguish expected incomplete assertions from a broken toolchain. Author references and valid alternatives must pass before availability changes.

**Guided / independent context:** use the same canonical assignment with explicit form/variant IDs and versioned requirement differences. Guided work may show supporting steps; independent practice hides help initially and uses a meaningful changed rule. Public hints, cases and downloads cannot prove unseen work. Reveal/help context and notes remain bounded in the tab, keyed by task/version/form, with explicit reset and memory fallback. Switching context must not silently relabel a helped attempt or overwrite another draft.

Keep reference source/solutions out of starter archives and public task/search manifests. Public tests may of course contain the expected outputs required to explain the contract. Reference reveal is a learning aid, not access security. Do not write a second copy of each lesson in Build.

**Exit:** five available assignments; the remaining five clearly coming soon. Verify actual extracted starters and references on the pinned local toolchain, source/asset parity, deliberate broken mandatory behaviors and the changed UI flow across representative phone/tablet/desktop and keyboard paths. No automatic score, trusted completion or new learning-evidence event.

##### 6.6 — Complete the final five assignments

Reuse the accepted workspace and asset contract. Finish and check one task at a time rather than implementing five incomplete shells.

| Assignment / retained slug | Required work | Boundaries, failures and changed requirement |
|---|---|---|
| Logging / `logging` | Implement filtering, formatting and pluggable sinks with declared per-sink policy and error outcomes. Freeze a task-specific change from the worked logger. | Check filtered work, ordering, failing/slow sinks and close behavior. A bounded async extension must name queue-full policy, delivery order and drain/cancel shutdown; no unbounded queue or silent delivery guarantee. |
| Inventory Reservation / `inventory-reservation` | Add stock; reserve with ID/TTL; confirm by reservation ID; release; explicitly expire due holds. States HELD/CONFIRMED/RELEASED/EXPIRED. | Validate quantity/stock, exact expiry, replay/conflicting request IDs and terminal retries. Added stock = available + active held + confirmed consumption. Confirming held 3 from added 5 leaves available 2, held 0, confirmed 3. Release/expiry returns stock at most once. Test last-unit contention and confirm/expiry races. |
| Rate Limiter / `rate-limiter` | Token-bucket task with specified capacity, initial tokens, refill interval/precision, per-key time and admission rules. The fixed-window worked case is supporting context, not the task solution. | Freeze rounding/accumulated-time, overflow/backward-clock and burst rules before coding. Test exact refill boundaries, concurrent permits, key isolation and a changed per-key policy. No distributed quota claim. |
| Job Scheduler / `job-scheduler` | In-memory schedule/cancel/run-due workflow; injected time, due-time/submission-order tie rule, explicit failure and shutdown policy. A deterministic driver is sufficient. | State when a job becomes RUNNING, what cancel can still prevent, whether pending work drains/cancels and how submissions after shutdown fail. Run callbacks outside scheduler locks. Test a throwing job, ties, repeated cancel, cancel/start race and shutdown. Retry is a specified changed requirement; persistence is not baseline scope. |
| Pub/Sub / `pub-sub` | Topics, subscribe/publish/unsubscribe and a declared synchronous baseline with recipient snapshots, subscriber-ID/duplicate policy and per-delivery failures. | Test no listeners, invalid/duplicate subscriptions, unsubscribe during delivery, re-entrancy policy and failing/slow subscribers. Specify per-publish ordering without promising global concurrent ordering. The bounded async extension adds queue/backpressure/shutdown tests, not durability or exactly-once delivery. |

Before Inventory authoring, settle exact successful-retry replay and conflicting-ID semantics, whether failed IDs are retained, confirmation at `now >= expiresAt`, and whether expiry is explicit or affects the requested hold during another operation. Keep any expiry cleanup separate from a promise that an invalid/rejected business request changes nothing. The UI trace and source must use the same rules; a picture is never the contract.

**Exit:** ten available assignments, each with a verified starter/reference pair, mandatory/changed tests and meaningful defense criteria. Use deterministic clock/dice fixtures and bounded barriers/futures; avoid sleep-based correctness. Produce a requirement-to-test/mutation matrix, not just a large pass count. Record uncovered interleavings and environment limits rather than calling finite tests exhaustive proof.

##### 6.7 — Integrate, audit and prepare release

1. **Scope/content parity:** audit 12 guides / eight cases / ten assignments against V3 and the current register. Check named prerequisites, simple English, sources, normal paths, alternatives, changed tasks, diagrams/text equivalents and every mandatory behavior. Fix concrete gaps before marking the technical module complete; no cosmetic completion counts.
2. **Entry and useful links:** finish existing nav/search/SEO/deep-link coverage and precise links to OOP, relevant Notes and working Roadmap destinations. Keep a clear first action and direct experienced-learner entry. Do not add empty links to DebugLab/SQL or force unrelated modules together. My Plan remains the sole scheduler; no new adapter or automatic plan change is approved.
3. **Review integrity:** retain the 30/15/15/15/10/10/5 practice rubric and 90-minute optional 10/15/40/15/10 convention. Default untimed; allow interruption/pause. Use task-specific demonstrated/partial/not demonstrated/unevaluated criteria and self-review/not-reviewed labels. Local runs and uploaded claims are not trusted grading; no report upload or account evidence producer in this backend-free phase. No universal hiring cutoff or inferred mastery.
4. **Knowledge Engine:** first re-run `node docs/content/checks/governance-check.cjs`. If it reports `DSA Knowledge export checks are stale`, trace the source/export difference, regenerate the DSA export through its existing script if needed, verify intended content/IDs and source execution evidence, then refresh the matching register hash and re-run governance to green. Do not change the expected hash blindly or re-embed unchanged text. This is a pre-integration baseline check, not permission for unrelated DSA rewrites. Then inspect the existing chunker/export/search boundaries. Export only approved public explanation with stable/versioned IDs and correct URLs; exclude drafts, starter/reference source, private answers and held-out task solutions. Verify the generated manifest, content parity, spoiler exclusions and retrieval fixtures locally. Separately report live target, new/changed/orphan chunk counts, embedding/cache/index requirements and free-tier allowance before any authorised ingestion. A local manifest rebuild is not an Atlas seed or live retrieval check.
5. **Asset and technical acceptance:** unzip every advertised starter/reference, verify checksums and commands, and check compatibility with existing assets. Preserve v1 archives and meaningful old URLs/draft keys. Check all seven screen types plus expanded review/reference, light/dark, phone/tablet/desktop, keyboard/focus, reduced motion, long content, invalid routes, URL/Back behavior, storage/clipboard failures and reading/setup when personal APIs fail. Run relevant final regressions and one final lint/build/SEO pass after changes are settled; broaden only for failures/shared impact.
6. **Handoff and status:** sync the current checklist, content/source register, module/master status, README, TESTING and handoff. Separate technical completion, content self-review, independent review, learner/device validation, local production availability, deployment and live Knowledge ingestion. The owner pushes/deploys; no new hosting, paid service or silent release gate. Publish available verified batches honestly; do not hide them behind old DEV-only decisions.

**Release boundary:** no practice backend, account history, generic evidence-write API, untrusted Java execution, automatic schedule/progress migration or paid AI dependency is part of 6.4–6.7. Existing free-tier operation and module separation remain. Any future approved personal persistence must add ownership/deletion checks; that work is not quietly included here.

**Working method for every remaining batch:** read the current material → verify topic/depth and primary sources → freeze the versioned contract → author simple-English content and matching UI → implement original references/alternatives → execute mandatory, boundary and changed tests → check affected UI → record evidence and docs. Research per batch verifies details; it is not another roadmap. No fixed elapsed-time or test-count promises before the references exist.

Planning references checked here: the supplied V3 file's case/assignment/runtime/review/integration sections and corrected picture notes; the existing implementation/catalogue and source ledgers; Java 21 [elapsed time](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html#nanoTime()), [scheduled execution](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ScheduledThreadPoolExecutor.html), [executor lifecycle](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html) and [bounded queue operations](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html). These API contracts do not establish interview frequency, application durability or PrepStack learner outcomes; execution evidence is still future work for these four subphases.

#### One journey, four navigation sections

Adopt V3 **Overview → Learn → Design → Build** as stable module sections, not four required sequential courses. Seven core layout types: Overview; Learn catalogue; Learn reader; Design catalogue; case workspace; Build catalogue; assignment workspace. Full review and reference are expanded sections of the same Build task with shareable URL state, not additional top-level tabs. Each canonical guide/case/task has one content source and permanent versioned identity. Seven layout types do not limit topic depth or useful state views.

**Primary start:** Overview → guide 1 Requirements, immediately using a small familiar problem. No twelve-guide gate before cases. Tic-Tac-Toe is the first recommended worked case; experienced learners can open cases or assignments directly. The Parking Lot pilot in 6.1 validates the authoring/interaction approach, not a compulsory extra learner path. Give each section a plain explanation: concepts, worked examples, independent implementation. Preserve our actual P logo, global navbar, Learn placement, theme, animations and existing content/progress rather than copying the pictures' alternate branding/Practice highlight.

**Case flow:** understand problem → model responsibilities/contracts/rules → implement and test a thin slice → change a requirement and defend the choices. Stage controls are freely browsable reading aids. Essential contracts/tests stay visible; only supporting depth, hints and spoilers are disclosed on demand. The twelve guides supply context where needed, not a duplicate beginner/advanced course.

**Storage decision (owner: “no backend, do whatever is best”):** bounded per-tab `sessionStorage` for Phase 6 working notes only, Copy/export and Clear, memory fallback with visible status. Use module/task/version keys, validate stored shape and length, handle quota/corrupt/stale content without crashing and never merge drafts into a different task/version silently. No backend/account sync, automatic AI sharing, trusted score or evidence event from a draft. Browser tab duplication/restoration can copy/retain session data; do not promise secure erasure at tab close. If Clear fails, say so and offer browser site-data guidance. Existing Story Bank memory-only behavior is unchanged. Account deletion needs no new backend cleanup when no new account records are introduced; broader erasure support would be required before any future persistence.

**Historical 6.0 runtime baseline (superseded by 6.1 native Java 21 verification):** only system Java/Javac 27 was then observed; earlier OOP checks compiled with `--release 21` on that runtime. Maven is not on PATH; no native LTS was found in the checked common locations. Candidate baseline is Java 21 LTS with a free distribution, pinned Maven wrapper/JUnit after validation. Native JDK/build setup and dependency/offline behavior are the first 6.1 entry checks; no installation/download or native-LTS execution is claimed in 6.0. Windows is the available baseline; Linux/macOS execution remains unverified, not implicitly passed. WSL enumeration was denied in this environment; do not treat that as a failing learner result.

**Evidence baseline:** the existing learning service has `source: lld`, but its strict activity-kind validator currently accepts Notes/roadmap/sheet/problem references, not arbitrary new LLD tasks. Do not mislabel an LLD activity to fit, expose a write endpoint or treat self-reported local tests as trusted execution. Keep practice observations local unless a separately approved compatible adapter is implemented. Shared IDs/skill metadata may be reused; My Plan alone schedules and Today remains untouched.

**Visual evidence:** [current references, corrections and responsive review](../../docs/refinement-plans/phase6-ui/v3/README.md); [source/resource ledger](../../docs/content/source-notes/lld-phase60.md). UI pictures/prototypes are proposals, not functional acceptance or verified Java. Correct all diagram/state/wording mistakes before content implementation. Public reference reveal is a spoiler deterrent, not confidentiality or proof of an unseen attempt.

#### Teacher and learner contract

- A beginner sees one clear next step and may open an exact OOP prerequisite; experienced learners can browse directly. No mandatory diagnostic, framework setup, pattern wall or duplicated beginner/advanced article.
- Each lesson teaches one observable ability: a small requirement, defined technical terms, a worked normal path, an important failure, a decision with an alternative, then a supported and a changed task. Deeper exceptions stay reachable and technically accurate.
- Every case keeps its brief, scope, domain model, diagrams/text alternative, runnable Java, tests, alternatives, follow-ups and rubric. Reuse one canonical case from reading and practice; an assignment with the same domain has its own explicit changed contract/version, not a copied page.
- The twelve-guide order is the research note's sequence. Guide 9 contains the eight pattern references; first explain the need, then the mechanism, simple alternative, conditions, failure and trade-off. Do not present supplied snippets as production-ready or evidence of interview frequency.
- Preserve the existing 90-minute rehearsal preset: 10 requirements + 15 design + 40 implementation + 15 tests + 10 explanation. Start untimed, allow pause/interruption, and state when hints/reference exposure occurred. This is a practice convention, not every employer's format.
- Preserve the planned rubric: correctness 30, requirements 15, structure 15, tests 15, extensibility 10, trade-offs 10, communication 5 (total 100). These are criteria/weights, not an automatically computed learner score. Define task-specific mandatory behavior and any assessment cap before the attempt; until a valid evaluator/reviewer exists, show self-review or not reviewed.
- Author QA runs each reference and meaningful valid alternative, boundary/failure scenarios and selected controlled concurrency interleavings. Deliberately broken mandatory behaviors must fail their checks. Never claim future tests have already run. Reuse the validated Java 21/distribution/Maven/JUnit pins; new examples are executable evidence only after their own checks pass.
- Routes are `/lld`, `/lld/guides/:slug`, `/lld/cases/:slug`, `/lld/practice` and the future assignment reader `/lld/practice/:slug`. Keep the current Learn → LLD & Machine Coding placement, mobile navigation/search, existing OOP resources and released progress. The registry fixes all 12/8/10 IDs: twelve guides and four cases currently have working readers. Remaining cases and assignment-reader destinations stay unlinked until implemented; preserve the sample alias and draft identity.
- Use existing shared evidence types/validators where compatible, not a second evidence model. Any saved attempts require the existing auth/ownership/deletion flow and account-deletion regressions. Owner approved no backend for notes and delegated the browser behavior; use the per-tab sessionStorage policy above. No data migration, uploaded report trust or automatic progress/schedule changes are approved here.
- In 6.7, Knowledge receives approved public explanation only; keep private answers, protected assessment forms and spoiler references out as appropriate. Report generated manifest versus owner-approved live ingestion separately. Optional Roadmap/Notes/DebugLab links need working destinations and a concrete benefit; do not wait for Phase 5 or pretend every case already schedules in My Plan.
- Technical, content self-review, independent review, learner/physical-device feedback and publication have separate states. No new independent reviewer is available; do not silently replace review with a model opinion. MAANG-level depth is a product target, not a guaranteed hiring result.

#### Decisions at implementation entry, not missing scope

| Decision | Recommendation to validate | When it must be settled |
|---|---|---|
| Visual design | Use the seven supplied V3 references with the recorded corrections; preserve actual branding, navbar, theme and animations. Review derived mobile and expanded views. | Before 6.1 coding. Show full desktop/mobile flow and confirm first. |
| Java/build/JUnit pin | Java-first; validate native Java 21 LTS plus exact free distribution/build/JUnit versions. No preview features; document first-use dependency downloads. Observed Java 27 is not native-LTS evidence. | Validate setup on the available baseline in 6.1 before publishing executable assets. No installs, pin changes or Java examples in this planning task. |
| Personal notes/history | Owner chose no backend and delegated behavior: per-tab sessionStorage for bounded notes, Copy/export/Clear, visible memory fallback. No account sync or AI sharing; Story Bank is unchanged. | Implement and verify the stated per-tab policy in 6.1; do not promise persistence when browser storage fails. Any future account saving needs separate approval and erasure checks. |
| Evaluated evidence | Respect existing `server/src/modules/learning/` contracts; label local runs and self-review honestly. Do not add a second scheduler/evidence model. | 6.7 checks ID/link/metadata compatibility only. New personal attempt records, trusted producers or write adapters require separate approval; none is included in this backend-free Phase 6. Wider assessment/Autopilot remains its later phase. |
| Publication | Owner approves reviewed batches; actual execution and content/self/independent/learner/publication statuses remain separate. | Per batch and final 6.7. No paid calls or live seeds without checking the release target/counts/free-tier allowance. |

**Implementation boundaries:** routes wire HTTP middleware/handlers; validators own inputs; controllers handle HTTP; services handle workflows; models own persistence. Keep teaching metadata, learner work and execution fixtures separate. Reuse existing utilities/components. No required AI calls, editor/whiteboard platform, untrusted remote Java runner, SQL prerequisite, forced integration with Project Ideas, or changes to Today. DebugLab is optional future reuse, not a dependency. Any approved new saved record must be erased by account deletion and tested for ownership, duplicate events and cleanup.

**Batch acceptance:** sources actually read; original text/diagrams/code with reuse terms respected; deterministic time/randomness; compile/test supported references and valid alternatives; intentionally break each mandatory behavior and require its corresponding check to fail. Verify money/rounding, zero/full capacity, repeated actions, expiry boundaries and relevant conflicting operations. UI changes get focused desktop/mobile/keyboard/focus/contrast/reduced-motion checks. Data/evidence changes get scoped server regressions, including account deletion if applicable. Planning-only edits get documentation/link/count/diff checks, not full application suites. No claim that future tests or learner studies have already run.

## Career preparation (Phase 7)

**Current scope, 26 December 2026:** target **0–4 software YOE**, including CSE/BCA students and switchers. Resume Guide first: exactly four full examples, three editable template families, engineering-work guidance, deterministic worksheet and checklist. **3–4 YOE guidance only; no fifth example.** Story Bank storage was settled in 7.2: page memory with Copy/Clear; no device/account persistence. [Current Resume plan](../../docs/refinement-plans/RESUME_GUIDE_V2_FIX_PLAN.md#phase-70-checkpoint--research-and-ui-proposals-complete).

| Subphase | Complete work |
|---|---|
| 7.0 | Research, current-guide/PDF/access inventory and six desktop/mobile boards; no application coding |
| 7.1 | Complete Resume Guide v2, four annotated examples, three template families, writing tools and checklist |
| 7.2 | Behavioral/story practice and 15-area project defense; page memory with Copy/Clear, no persistence |
| 7.3 | Focused final integration, format editing/export, responsive/keyboard/privacy checks and release docs |

client/src/data/behavioralQuestions.js and server behavioralQuestions.json: preserve IDs 1–50, exact synchronization and existing intent/outline/example/mistakes. Ten categories personal/teamwork/conflict/failure/leadership/responsibility/deadlines/ambiguity/feedback/motivation. Additional standalone IDs 51–65 (implemented in the gap correction): leaving role, incident, technical decision, senior disagreement, influence, debt, speed-quality, failed project, mentoring, changing requirements, cross-team, process improvement, priorities, ownership, incomplete information. Reconcile overlap. STAR for past experiences; present-past-future for intro; claim-evidence-relevance, decision-alternatives-outcome, failure-recovery-learning as appropriate. Add role-aware examples, authored branching follow-ups, rubric relevance/specificity/ownership/reasoning/impact/reflection/communication, company principles from official sources, closing questions. Story Bank genuine experiences mapped to competencies, privacy/delete controls. No penalty for fresher lacking production opportunities.
Resume: client/src/data/resumeGuide.js preserve 11 sections, Rahul Kumar, checklist and before/after. Add fictional backend 2.5 YOE and frontend/fullstack 2 YOE examples; teach truthful performance/reliability/testing/scalability/security/architecture/delivery/maintainability/business/leadership evidence. No fake metrics, ATS guarantees. Role Analyzer distinguish listed vs demonstrated skills, user-correctable JD mapping, evidence prompts, technical preparation links; inspect server analyzer/skills.service.js and existing privacy before extending.
Project defense 15 areas: overview, architecture/data flow, technology choices, DB, API, auth, testing, performance, security, reliability, deployment, ownership, trade-offs, AI usage, improvements. Evidence README/diagram/Git/tests/benchmarks/API/schema/deployment/decision records/limitations. Rubric architecture15/implementation20/contribution15/decisions15/testing15/evidence10/communication10; proposed, not employer scoring. Sanitize workplace information. AI disclosure, verify generated code, independent modification and explanation. Gate IDs sync, original examples, privacy, rubric review.

## Roadmaps v2 (Phase 8)

Current checkpoint: all sixteen readers / 127 milestones / 290 topic groups and the approved 8A interactive reading map are implemented locally over shared IDs/content. Original nine-path planner inputs and saved progress remain unchanged. Research/authoring records retain the 8.0–8.5 history; earlier DEV-only/8.3-next text is historical. [Current execution](../../BUILD_CHECKLIST.md#current-execution) and [8A verification](../../TESTING.md#phase-8a-interactive-visual-roadmaps--26-december-2026) separate implementation, wider graph ideas, independent review and deployment. No new planner goals implied.

Inspect client/src/data/roadmaps.js, client/src/pages/roadmaps/{RoadmapDetail.jsx,roadmapLinks.js}, server/src/shared/content/roadmapCatalog.json, server/src/modules/plan/roadmapMilestones.js. Preserve nine paths/83 steps, goal/time/topics/practice/checkpoint/project/resources. Canonical graph stable concept IDs, prerequisite edges, role/skill/interview views, mobile list, keyboard graph navigation. Validate DAG and references. Fix topic links discarded by the DSA resolver and add precise links to verified material available at release. Add DebugLab links after 11A ships; standalone simulation integration is removed. Authored project briefs usable without AI. Map positional IDs using snapshot; preserve estimates (no inflation), intro/practice/setup caps and checkpoint order. Review 36 unlinked steps individually; external resources acceptable. Targets backend API/data/security/testing/reliability; frontend browser/accessibility/JS/TS/rendering/testing; fullstack integration; Java/Spring collections/concurrency/DI/JPA; DSA patterns/strings; DevOps Linux/network/CI/CD/containers/observability/IaC; Android Kotlin/lifecycle/Compose; analytics SQL/stats/metrics; ML math/leakage/evaluation/deployment. Original graph, no roadmap.sh redistribution. Gate migration, link precision, schedule parity, accessibility.

## Content experience (Phase 9) and adaptive (Phase 10)

### Phase 9 — eight subphases, 9.0 through 9.7

**Owner direction, 31 December 2026:** use **C’s homepage section structure + A’s hero + expressive D2 lessons**. Support light and soothing charcoal dark mode; no pitch-black page background. Preserve the existing logo, content, technical depth, progress, module responsibilities and liked animations. The owner explicitly says **no more preview rounds**; do not reinstate the earlier mandatory prototype/preview approval gate. Work on actual UI in the authorised subphase and use rendered screens as verification evidence, not as another proposal loop. The full plan below is prepared for phase-by-phase execution; only the separately requested navbar consistency fix has been implemented during planning.

[Audit and 15 findings](../../docs/research/PHASE_9_UX_AUDIT.md), [selected images and original references](../../docs/refinement-plans/phase9-inspiration/README.md), [single execution checklist](../../BUILD_CHECKLIST.md#current-execution). These remain existing project documents, not another master plan.

### Shared Phase 9 quality contract — motion, typography and spacing

**Owner addition:** bring studio-level, distinctive animation craft to the overall PrepStack experience, with consistent typography, spacing and interaction quality. This is part of all eight subphases, not a ninth subphase or decoration added at the end.

- **One motion language:** inventory and reuse `client/src/utils/motion.js`, existing Reveal/transition components, Framer Motion and CSS. Define shared easing/springs, timing roles, distance/scale limits and interaction states; do not give every module arbitrary timings or add another animation library by default.
- **Four purposeful roles:** immediate control feedback (hover/press/focus/toggle), navigation (menus/tabs/dialogs/route continuity), teaching (existing diagram/trace/row/state changes) and a small number of memorable brand moments (hero/section transitions/theme change). Match intensity to the task; consistency does not mean animating everything identically.
- **Hero and landing craft:** use an authored typographic entrance, controlled stagger, meaningful transitions and crisp button feedback. Keep the main message/action usable immediately; no forced wait for a reveal sequence, scroll-jacking or blocking intro.
- **Reading stays calm:** expressive D2 headings can have a distinctive arrival, while body text remains stable and readable. Animate existing diagram/trace state changes in a way that explains the mechanism, with clear controls; avoid endless motion beside long-form reading.
- **Spacing and type are shared rules:** define a deliberate spacing scale, page/section rhythm, heading/body/code roles, comfortable line lengths, line heights and responsive sizes. Preserve intentional module differences while aligning controls, panels and navigation. No fix based only on random extra margins or smaller mobile text.
- **Complete states:** consider opening/closing, selected/current, loading, empty, success, error, cancellation and back navigation. Do not simulate backend progress or outcomes to make an animation look impressive. Input, focus, scroll position and actionable feedback must remain correct throughout.
- **Both themes and all layouts:** motion, overlays, focus, borders, diagram labels and shadows must work in warm light and soothing non-pitch-black dark modes. Avoid bright flashing surfaces; do not remove the liked theme/navbar animations wholesale.
- **Accessibility and performance:** honour reduced motion with a deliberate low-motion equivalent that preserves feedback/information. Pause/stop optional repeating teaching playback. Keep normal scrolling and keyboard access; avoid hover-only meaning. Profile substantial effects, prefer efficient animation properties, reserve layout space and clean up observers/listeners/offscreen work. No paid tool or new dependency without need.
- **Verification is part of delivery:** inspect real rendered interactions at representative phone/tablet/laptop/desktop sizes and short heights; check reduced motion, focus, interruptions and both themes. Record what device/browser was actually exercised. Screenshots alone do not verify smoothness; no broad test-suite repetition for each cosmetic edit.

#### 9.0 — Shared design foundation, themes and navigation

**Delivery status — 31 December 2026:** implemented and locally verified. Soft-dark semantic palette plus feedback contrast; synchronised desktop/mobile theme controls and prepaint colour; shared Geist/type/reading-width/nav-height roles; retained control APIs with central easing and reduced-motion press/lift treatment; footer registry links, 35-guide metadata search, sixteen-roadmap public counts and shared keyboard bypass. Existing shared inputs/selects/dialogs/loading/error treatments were inspected and retained where already consistent, rather than rebuilt. Module-specific D2 layouts, page control adoption and richer brand choreography remain their assigned later subphases. 176 relevant tests, lint/build/prerender/SEO and bounded browser checks passed; [evidence and limits](../../docs/content/checks/phase90-foundation-output.json). No server, content/progress, dependency or live seed change.

**Build:** one consistent foundation for the existing site: warm light/soft charcoal dark surfaces; semantic text, link, button, border and feedback colours; heading/body/code typography; content widths; spacing; radii; primary/secondary actions; fixed-navbar offsets and visible focus. Reuse existing Geist, Tailwind, Phosphor, Radix and Framer Motion. No new design package by default.

- Every dropdown item has an icon, title and concise explanation on desktop/mobile. **This small owner-requested part is implemented:** twelve entries, including non-clickable Upcoming DebugLab. Preserve all routes, active states and menu motion.
- Complete remaining shared navigation work: footer links for available modules, consistent names/counts from the public catalogue, instant search entries for public DSA Thinking guides and a shared skip-to-content path.
- Preserve existing main menu responsibilities. Do not silently relocate modules or turn Upcoming DebugLab into an available feature. Review any changed Practice-menu grouping with the owner as a concrete scope change.
- Keep system-theme behaviour until the visitor chooses. Dark mode needs distinct base/reading/elevated surfaces and legible diagrams, forms and code; do not merely invert the light palette.

**Motion/type/spacing:** establish the shared tokens and reusable transitions now; inventory existing animations, preserve effective ones and correct inconsistent timing/alignment before page rollout.

**Why:** fix the inconsistent foundation before propagating another set of page-specific styles. Audit UX-05/08/09/10/13.

**Check:** affected navigation/search tests, changed-file lint, desktop/mobile menu open/close/Escape/focus, relevant overflow and theme states. Measure text contrast against actual surfaces. The earlier six-test navbar result is historical; final 9.0 verification is recorded above and in TESTING.md.

##### Phase 9.0 — concrete execution order

**Purpose:** establish the shared foundation on which A’s hero, C’s landing structure and D2’s lessons can be built consistently. This is not the homepage or lesson redesign itself. No additional concept-preview round; verify actual implementation as it ships. The existing navbar icon/title/description correction is retained, not rebuilt.

**Step 1 — Map and protect the existing foundation.** Inspect `index.css`, `utils/theme.js`, the pre-paint theme script, `utils/motion.js`, `MainLayout`, navbar/footer/search and existing shared UI primitives. Record current source/visual baselines for comparison. Identify which styles are global, shared components or deliberately module-scoped. Keep backward-compatible token aliases and unchanged component APIs wherever practical. Do not replace every page or introduce a second design system.

**Step 2 — Build the two complete theme palettes.** Keep the selected warm-ivory light direction and warm charcoal soft-dark direction. Give canvas, reading/card, hover, elevated menu/dialog and inset/code surfaces explicit semantic roles. Define strong/body/secondary text, readable amber links, amber action fills with appropriate label colours, borders, focus and feedback states for both modes. Distinguish bright decorative/action amber from the deeper readable light-theme text colour. Check actual foreground/background combinations before accepting exact values. Remove the current almost-black dark-canvas treatment without flattening every dark surface to one grey. Preserve system preference, saved choice, storage-denied fallback, first-paint behaviour and the existing theme-transition intent.

**Step 3 — Establish typography, spacing and layout roles.** Reuse Geist/Geist Mono; avoid font downloads/dependencies. Define expressive heading, section heading, body, label and code roles; comfortable reading line lengths/heights; consistent button/input sizes and intentional line wrapping. Use a small spacing scale (4/8/12/16/24/32/48/64 px as a starting vocabulary, with responsive larger section spacing only where needed). Distinguish reading widths from tool/table widths. Tie navbar height, sticky offsets and content padding together so headings/focus targets are not covered. Apply shared roles to the shell/primitives now; adopt module-specific D2 layouts in their own later subphases, without blanket `!important` overrides or shrinking mobile text to make things fit.

**Step 4 — Unify shared controls and motion.** Update the existing primary/secondary/quiet/destructive button treatments, inputs/selects, disclosures, dialogs, skeleton/error/empty states and panels where they are already shared. Preserve auth wrapper focus/forced-colour behaviour and native semantics. Reuse rather than wrap every control in a new abstraction. Centralise motion roles with the existing easing/springs: responsive hover/press/focus, coordinated menu/tab/dialog opening/closing, modest route continuity and the existing theme switch. Keep liked motion; tune timing only after observing it. Brand hero choreography and module teaching-animation rollouts belong to later subphases. Provide reduced-motion equivalents with visible state feedback, handle rapid open/close/interruption and keep scrolling/typing usable immediately.

**Step 5 — Finish shared navigation and discovery.**

- Keep the current brand mark, route groups and the completed icon/title/description pattern. Match desktop and mobile alignment, overflow, current state, Escape and focus restoration.
- Add available SQL, LLD and Backend destinations to the footer through the shared registry with deliberate grouping; do not make the footer an exhaustive list of every lesson.
- Add public DSA Thinking guide titles/aliases from existing manifest metadata to instant Ctrl+K search without importing full lesson bodies. Preserve hidden independent-practice labels/answers and existing semantic-search debounce/quota behaviour.
- Derive public roadmap counts from the sixteen-roadmap directory rather than the legacy nine-roadmap planner collection. Inspect homepage/login copy where those shared counts are shown; preserve planner IDs/catalogues.
- Add a shared visible-on-focus Skip to content target with route-aware focus that does not break deep links, modals or return navigation. Preserve the Resume-specific skip destination as appropriate.
- Leave Upcoming DebugLab non-clickable. Do not silently change Practice-menu grouping, add a new feature or connect more modules to My Plan.

**Step 6 — Verify the shared rollout and record it.** Run the existing theme/colour/destination checks and add meaningful regressions only for changed behaviour (dark contrast, safe static guide discovery, footer availability, focus/theme preference where needed). Run client lint and a production build once the global foundation is integrated. Use bounded browser checks for shared controls and representative old/new module pages; verify small phones (320/390), tablet, laptop (including short height), desktop, both themes, keyboard, reduced motion, long labels and internal scrolling. Profile the costly shared transitions; screenshots alone do not establish smoothness. No full server/planner/Java/PostgreSQL suite unless a touched behaviour requires it, and no embedding/Knowledge seed for theme/navigation changes. Update this plan, current checklist, status, handoff and TESTING with actual results and limits.

**Expected edit areas:** `client/src/index.css`, `client/index.html` only if its pre-paint theme handling needs alignment, `client/src/utils/{theme,motion}.js`, `client/src/layout/MainLayout.jsx`, existing Navbar/NavigationGroup/Footer/CommandPalette, `data/destinations.js`, relevant existing shared UI primitives and the few consumers that render stale public counts. Extend the existing test files and selected browser checks. Review any expansion beyond these responsibilities before introducing it.

**Completion criteria:**

1. Both modes have coherent, measured readable surfaces/text/controls; soft dark is visibly charcoal rather than pitch black. System/saved preference and first paint remain correct.
2. Shared typography, spacing, control states, navbar offsets and motion roles are implemented and reused, not only written in a document.
3. All dropdowns retain both icons and explanations, the footer exposes available core modules, static search finds Thinking guides and roadmap counts agree with the public directory.
4. Keyboard skip/menu/search/dialog flows, reduced motion and small/short viewports work in the checked environments; no new page-level overflow or disruptive layout shifts.
5. Content, anchors, quizzes, downloads, existing drafts/progress, auth/security behaviour, My Plan scheduling and Today are preserved. No new backend/dependency/paid service or mandatory cross-module integration.
6. Relevant tests/lint/build and bounded browser checks have recorded outcomes. Unchecked physical devices/engines or human comprehension are labelled honestly. The next implementation slice is 9.1; there is no new preview approval gate.

**Status:** properly planned; only the earlier dropdown item consistency fix is implemented. No further application changes were made while writing this detailed plan.

#### 9.1 — Homepage and landing page

**Build:** A’s typographic “Learn. Think. Adapt.” hero inside C’s full section structure. Make the study-plan action obvious; offer a quieter learning entry. Follow with a clear teaching example, resource directory, honest schedule example, roadmap discovery, Career links, concise FAQs and footer.

- Give Backend Engineering an appropriate visible place alongside DSA Thinking, CS Notes, SQL and LLD. Keep links optional and modules independently useful.
- Replace outdated roadmap counts and placement-only framing where it excludes the confirmed 0–4 YOE audience. Use current catalogue data, not invented marketing numbers.
- Keep the array/request demonstrations technically correct and explicitly illustrative. No fabricated testimonials, employer logos, readiness scores or guaranteed results.
- Show preview/confirmation for schedule changes. Do not depict Backend/SQL/LLD as scheduled My Plan activities or claim automatic replanning that is not implemented.
- Adapt the hero composition for phones and short laptop screens; show the meaning and main action without requiring several screens of scrolling. Retain purposeful motion without delaying usable content.

**Motion:** author the signature A hero typography and C section transitions; polish button/menu/theme continuity without making the page wait for animation.

**Why:** explain what PrepStack does and why someone should try it, with a recognisable brand rather than only a large slogan.

**Check:** real links, demonstrated calculations, small/short viewports, both themes, keyboard interaction and relevant homepage/SEO checks. Preserve existing planner links/settings and honest access rules.

#### 9.2 — CS Notes reading and diagrams

**Build:** apply D2’s expressive titles and controlled editorial hierarchy to all five subjects, with quiet readable body text. Cover the existing 66 sections / 467 topics / 127 diagrams; this is presentation and source association, not permission to replace reviewed explanations.

- Associate each diagram explicitly with its relevant concept. Keep useful overview diagrams; avoid a dump after all topics or moving every diagram to the top. Preserve existing deep links with compatible anchors.
- Give prose, code, expected output, traces and tables the appropriate readable rendering. Retain legacy payload support and all technical caveats; do not guess content types using brittle text matching.
- Add compact mobile within-section navigation as well as the existing section drawer. Improve heading spacing, long examples, optional sources and try-first answer disclosure.
- Preserve quiz questions/answers/IDs, topic/section identities, reading estimates consumed by My Plan and saved progress. Do not regenerate schedules or migrate user data for a reader redesign.
- Sources are traceable to existing verified records. Clarify review meaning without falsely upgrading owner review to independent review.

**Motion:** calm D2 title/section arrivals, smooth disclosure/outline state and concept-linked diagram emphasis. Keep paragraphs stable, respect reduced motion and retain manual diagram control.

**Why:** make the same deep material understandable at the moment it is read. Audit UX-01/02/03/14/15.

**Check:** all diagram/topic bindings and old anchors, legacy/structured rendering, actual code/table readability, quiz parity, mobile drawers/dropdowns while scrolled, optional disclosures and relevant Notes tests. Run examples only if their technical content changes. Knowledge export/reseed is required only for changed public text, not CSS.

#### 9.3 — DSA Thinking and DSA Sheets

**Build:** bring the selected visual language to the existing topic-first Thinking directory, guides, worked traces, independent practice and all five sheet experiences.

- Keep one canonical pattern guide with topic-to-pattern links; no return to duplicate “families versus sheet topics” navigation.
- Start with a clear problem/example before optional detail; keep simple English and precise terms. No full DSA lecture expansion or loss of technical depth.
- Move storage/help notices beside the relevant practice action. Make the next useful action visible without exposing internal development terminology.
- Retain sheet search/filter/check state, external problem/editorial links and progress. In independent practice, titles, breadcrumbs, hints and search must not reveal the intended pattern/answer before it is eligible.

**Motion:** highlight existing pointer/window/trace transitions and sheet selection/check feedback so learners can follow the state change. Do not leak the intended pattern or invent solve/completion evidence.

**Why:** help learners find an approach and practise reasoning without making the interface another problem to solve.

**Check:** guide/topic/practice links, trace controls, filtering, progress preservation, keyboard and narrow-screen behaviour. Use relevant DSA/client tests; do not rerun unrelated planner scenarios for styling.

#### 9.4 — SQL, LLD and Backend learning/practice

**Build:** apply the shared foundation and D2 reading hierarchy while keeping each module’s useful teaching structure. Work through the three modules sequentially inside this subphase.

- SQL: fix initial heading/navbar overlap; retain tables, expected results, query copy, hints/solutions, filters and exact local downloads.
- LLD: preserve Learn/Design/Build, diagrams, model/trace flow, Java starters/references, guided/independent modes and existing browser-only drafts.
- Backend: title and purpose before a compact mobile outline; retain helpful foundation links on phones, clear practice location and all causal diagrams/service-work evidence. Keep its basic API/database prerequisite and advanced 0–4 YOE depth.
- Preserve sources, published IDs/URLs, code blocks, reveal/assistance states and existing storage semantics. Do not force all modules into identical screens or add scheduler/account evidence APIs.

**Motion:** coordinated existing SQL row/result reveals, LLD model/state transitions and Backend request/recovery traces; keep copy/reveal/draft controls immediate and body reading stable. No new execution engine is implied.

**Why:** make the product feel coherent without flattening the flagship Backend course or breaking effective SQL/LLD practice. Audit UX-04/06/07/12.

**Check:** affected reader/practice regressions, local drafts/copy/reveal behaviour, exact download availability, mobile tables/diagrams/code and old links. No full Java/PostgreSQL rerun unless executable examples/downloads actually change.

#### 9.5 — All sixteen Roadmaps

**Build:** align catalogue, visual map, step reader, sidebar, mobile controls and current-step state with the new foundation.

- Keep one canonical learning path per roadmap; Map and Read steps remain two projections of the same content.
- Make prerequisites, starting point, core/optional status and the next action clear. Preserve all topic groups, resources, learner assignments and honest execution limits.
- Fix scroll/focus offsets, long titles and narrow-screen map/detail behaviour. Keep keyboard/text equivalents for visual interactions.
- Preserve all sixteen public roadmaps and separate legacy planner IDs/progress mappings; do not rebaseline or delete old catalogues just to simplify presentation.

**Motion:** meaningful node/edge selection, current-step emphasis, panel continuity and map navigation; keep the map stable and avoid an entrance animation for every node.

**Why:** show where to begin and how to move forward without another confusing curriculum view.

**Check:** each public roadmap’s map/read/deep links, selected-step/topic behaviour, progress parity, long labels, mobile/keyboard and relevant roadmap tests. Do not rebuild the assigned specialist apps as part of UI work.

#### 9.6 — Career, Dashboard, My Plan and account UI

**Build:** apply the established presentation rules to Resume, Behavioral, Role Analyzer, Project Ideas, Dashboard, My Plan entry/workspace, Profile and authentication. Deliver each existing module in turn, not one giant rewrite.

- Resume/Behavioral: preserve examples/templates/downloads, experience controls, all 65 questions and stable numbering, project defense and unsaved Story Bank/draft behaviour.
- Analyzer/Project Ideas: clear forms, upload/validation/consent, quotas, loading/empty/success/error states and readable existing results. No ATS-score expansion, new AI coach, provider-model change or paid API requirement.
- Dashboard: coherent tabs, useful new-user/empty states and existing saved data. My Plan remains the only scheduling authority.
- My Plan Today remains sacred: only today’s items, required time and one main Start action. Keep planning/recovery controls in their existing appropriate views. No engine, learning-score, review-ladder or evidence-contract changes.
- Auth/Profile: consistent controls, accessible field focus and errors, account menus, email verification/recovery and loading states. Preserve every existing security/privacy behaviour. UI cleanup is not an auth redesign.

**Motion:** shared form/control feedback, tab/panel continuity, truthful loading/success/error states and carefully paced dashboard/worksheet transitions. Never delay typing, authentication, saving or recovery to finish an effect.

**Why:** the premium experience must continue beyond the public learning pages without reopening completed backend features.

**Check:** relevant client flows with disposable accounts/fixtures, return URLs, consent, copy/clear drafts, empty/populated/error states, account isolation where touched and responsive keyboard behaviour. Use controlled AI responses for UI checks. Run server tests only when a touched contract or behaviour justifies them.

#### 9.7 — Cross-site integration, accessibility and release

**Build:** resolve remaining cross-page inconsistencies, remove accidental duplicate styles and close the audit with evidence tied to the actual changed screens.

- Walk discovery → reading → practice → next step, and public → sign-in → existing saved workspace. Cover all shipped modules and main route families.
- Check 320/390 px phones, tablet, laptop and large desktop, plus short heights/zoom, both themes, keyboard/focus, long content, internal scrolling, dialogs and reduced motion. Physical phones/other engines remain separately labelled if unavailable.
- Check real foreground/background contrast, essential controls/diagram labels, title offsets, layout shifts, sensible lazy loading and motion responsiveness. No claim of “perfect” or “AI-free” from a mechanical score.
- Verify old content/progress/URLs, free-tier operation and module separation. Keep all unbuilt/removed features honest. No hidden scope expansion into Phases 10–11 or removed 12/12A/13.
- Run final frontend tests/lint/production build appropriate to accumulated changes, plus affected server/content checks. Do not repeat full unrelated suites after every cosmetic edit. Rebuild/reseed Knowledge only when approved public content changes; unchanged embeddings are not regenerated.
- Update the existing checklist, status, handoff, source/content records if applicable and TESTING. Distinguish local technical completion, owner review, independent review, learner validation, public deployment and live Knowledge sync. Owner retains GitHub/Vercel/Render release workflow; no agent commit/push.

**Motion/type/spacing acceptance:** review the whole journey together for rhythm, repeated motion patterns, interrupted transitions, reduced-motion equivalents, actual scroll/input responsiveness and layout stability. Measure/profile the demanding effects and fix inconsistencies in one bounded pass.

**Why:** close the whole experience, not just the first attractive screen.

**Done when:** each scoped defect has a verified disposition, all eight subphases have their relevant evidence, content/progress are preserved and deployment/real-device limits are explicit. No further speculative polish loop.

### Phase 10 boundary — remains separate

One coherent default lesson is the Phase 9 rule. Quick revision, deeper explanations and interview/engineering context are optional authoring/presentation concerns, not five compulsory learner-facing versions. Algorithmic adaptation, evidence capture and new scheduling behaviour remain Phase 10:

Existing planner/StudyReview: retain rest/light days, recovery preview, protected completed work, due reviews, repair/transfer/rehearsal. Evidence fields conceptId/activityId/type/outcome/evaluationMethod/version/time/hints/misconceptions; distinguish self-report, automated, human. Exposure ≠ mastery. Recall failure→simpler repair; hints→independent variation; independent→delayed recall; transfer failure→pattern review; weak defense→explanation; time shortage→preview reduced plan. Example review days 0/1/3/7/14/30 only after comparison with current scheduler, not mandatory replacement. No duplicate engine or unexplained readiness scores. Verify daily budgets, retry/idempotence, progress migration, network failure, content version changes, existing 84/288 scenario tests (existence previously observed, execution pending). Compare retention, recovery and transfer against the Phase 0 My Plan baseline before tuning.

## DebugLab (Phase 11 integration)
Separate DEBUGLAB_MASTER_PLAN_V5.md is authoritative for scope; do not rewrite. Learn/Practice/Simulate; Diagnose, Repo, Review, Optimize, conditional Browser, Mock. JS/TS Express first, Java/Spring next, Python deferred. Authored AI patches, optional BYO, deterministic mentor; repository labs remain available and browser execution is conditional on the v5 feasibility gates. No execution on API/auth origin or remote arbitrary code. Shared evidence and skill IDs; verified failing tests/fixes/alternative fixes/wrong fixes/regressions/unfamiliar variants. Proposed MVP 24 static/3 repos/4 review/4 AI/4 optimize/2 mocks; 12-week indicative solo estimate not master deadline. A standalone prototype may start after Phase 2A with owner approval. Product integration requires the Phase 10D evidence contract. See the [v5 delivery plan](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md).

## Simulations (Phase 12)

**Removed from active scope by the owner on 29 December 2026, including 12A.** No standalone simulator, preset catalogue, cross-module simulation adapter or smaller 2–3-round replacement is planned. Existing module-local practice and DebugLab mocks remain. The [former companion](../module/PREPSTACK_INTERVIEW_SIMULATIONS_MASTER_PLAN.md) is archived research only; this heading preserves historical links.

## Final curriculum expansions (Phases 13–14)

Legacy link anchor. **Phase 13 is removed**, not deferred as a standalone JS/TS curriculum. Keep existing stack roadmaps/resources and link learners to the [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) and [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html). These official resource pages were opened on 29 December 2026; no external course is copied. Phase 14 now follows the language-independent scope below.

## Backend engineering (Phase 14)

**Phase 14 implementation complete and owner-approved — 30 December 2026:** all 34 Backend Engineering families and eight connected service-work cases are implemented. The final audit accounts for all 401 supplied chapter entries, closes79 partial-coverage rows with sourced supplements and retains explicit context/correction dispositions. Dense prose is split without removing depth; the overview states prior basic HTTP API/database experience for the 0–4 YOE audience. Optional Roadmap/foundation links, Ctrl+K and scoped Ask are connected. Publication-approved main explanations are indexable. **Live Knowledge sync completed:183 new embeddings;1,079 previous chunks unchanged;1,262 total;zero orphans; metadata plus five Atlas/citation and keyword-fallback checks passed.** Client33/server46 relevant tests, eight reference cases, nine browser journeys across initial/targeted runs, lint/build/SEO/governance passed. Existing content/progress/Today, CSS/navbar/motion and original archives remain preserved. No new dependency/product backend. **Remaining release handoff:** owner GitHub push and automatic Vercel/Render deployment, then verify the deployed revision. Owner review/publication approval is recorded; independent human review and real learner/device validation remain separate pending evidence. [Evidence](../../docs/content/checks/backend-phase146147-output.json).

**Quality target:** technically demanding, simple-English backend reasoning for people who have built a basic HTTP API and read/written a database, across the 0–4 YOE audience, with MAANG-level preparation as the owner's minimum aspiration. Published employer expectations, primary technical sources, actual failure checks and useful explanations are evidence; a brand name, video view count or topic count is not proof of interview readiness or market leadership. [Initial research and all 31 source-title mappings](../../docs/content/source-notes/backend-phase140.md).

### Entry and module boundaries

Use Phase 2/2A's IDs/contracts and relevant verified DBMS, networking and OS material from Phase 3. Reuse Phase 6 contracts/testability where a task needs them. Basic programming in any one language is a learner prerequisite, not a dependency on removed Phase 13. Link missing prerequisites instead of requiring an unrelated whole course.

| Existing module | Owns | Phase 14 applies it to |
|---|---|---|
| Computer Networks | HTTP/TCP/TLS/DNS mechanisms | Request behavior, HTTP contracts and client/server failure decisions |
| DBMS | Indexes, B-trees, WAL, normalization, transactions and isolation mechanisms | Queries, constraints, pools, transaction boundaries and safe schema changes |
| SQL | Query construction, SQL exercises and database-specific mutation/migration examples | Applying query/write contracts inside a service; link to existing examples rather than duplicate a SQL course |
| OS | Processes, threads, memory and system calls | Bounded work, resource use, shutdown and diagnosis |
| System Design | Architectural building blocks and system-level trade-offs, at an appropriate scale | A service's concrete interactions with its datastore, queue and external dependencies |
| LLD | Responsibilities, contracts, invariants and code structure | Maintainable service boundaries and testable workflows |
| Roadmaps | Learning order and language/framework resources | Exact prerequisite links and optional implementation choices |

Own the core engineering decisions needed to build and operate a backend service, not “everything inside and around production.” Short prerequisite recaps are allowed; link to the existing explanation rather than copy chapters. No required Node/Express, standalone language course, new simulator, mandatory Project Ideas connection or second scheduler. My Plan alone owns dates.


**Owner clarification after Batch 1:** Backend Engineering is a flagship differentiator, not a beginner-only module or a copy of the SQL/LLD experience. Preserve a traceable home for every transcript topic/subtopic, correct false claims rather than remove their subjects, and combine overlaps without losing coverage. Simple English must support advanced production reasoning and long-term senior/staff growth habits for the confirmed 0–4 YOE audience; no hiring/Staff-readiness guarantee. Use explanatory diagrams and show content/design proposals for approval before implementation. The original 32-topic baseline is preserved within the consolidated 34-family proposal below. Neither that grouping nor a page count permits trimming source coverage; owner acceptance remains pending. [Batch 2 research](../../docs/content/source-notes/backend-phase140-batch2.md).

### Accepted product boundary

- One public learning module at `/backend`, reached through **Learn → Backend Engineering** and Ctrl+K when implemented and released. Use one path; preserve the real navbar/theme/animations.
- Static prerequisite/next links to exact Notes, SQL, LLD and HLD material; optional discovery links from relevant Roadmap steps. Links do not change completion or schedule anything.
- Build verified public Knowledge export at final integration; use the existing Search/Ask permission, quota and source-scoping mechanisms. Do not export transcripts, task hints/solutions, expected answers, drafts or private data. No new AI provider or coach.
- Assign stable namespaced topic/section IDs and content versions in the static catalogue from the first implementation. They reduce future migration work; they do not guarantee zero work or automatically register scheduler/evidence adapters.
- V1 is public/read-only, with local examples/downloads where useful. No new product backend, database/progress API, personal draft storage, My Plan/evidence writes, forced completion gates or mandatory Project Ideas integration. Future integrations need a separately approved contract.
- Language-independent teaching uses HTTP, SQL and short labelled pseudocode. Concrete runnable references name one agreed stack/runtime/store and their limits. Do not require several framework-specific copies or claim one stack verifies all implementations. The reference uses the existing Node toolchain with explicitly synthetic adapters; supplied SQL targets PostgreSQL 18. PostgreSQL verification is owner-confirmed correct on 30 December 2026; commands/output were not supplied or independently rerun by the agent. This does not require learners to use Node.
- Free-tier operation is a constraint. Prefer existing tools, local synthetic dependencies and simulated providers. No mandatory paid cloud, real payment, hosted arbitrary-code runner or live seed during planning.

### Learner and teacher approach

Teach a few evolving cases rather than a catalogue of disconnected articles. Proposed anchors are an **order/reservation service**, a **report/notification worker**, and optional search/upload extensions. Start with one request and one business rule; introduce a datastore, retry, queue, cache or live connection only when the problem supplies a reason. This is a teaching structure, not an instruction to build three production apps or premature microservices.

For each important decision the learner should **predict → observe → explain → change → verify**:

1. Explain the goal and necessary prerequisite in plain English; define technical terms when first used.
2. Trace the successful request/data/state path with a small visual and accessible text.
3. Ask the learner to predict a concrete result before showing the explanation.
4. Introduce one failure, inspect relevant evidence and compare a tempting wrong approach with the safer choice.
5. Try a small task, then change a condition; compare against an explained self-check and a simpler valid alternative where one exists.
6. Connect it to interview follow-ups and real work: invariants, tests, compatibility, observability, recovery and a concise explanation of the decision.

One coherent path serves the confirmed 0–4 YOE audience from necessary foundations through advanced production reasoning. Simple English is a clarity requirement, not a reduction in depth; fundamental recaps must not replace mechanisms, trade-offs, failures and changed requirements. Years are context, not mastery gates. Every transcript topic/subtopic must remain traceable through the consolidated coverage appendix and its detailed six-batch records; authoring must carry their corrections and depth into the assigned teaching home. Staff/Principal first-person writing informs quality and trade-offs; it is not a Staff curriculum, a new interview, endorsement or independent review of PrepStack. Include code-reading, small safe changes, hypothesis-driven debugging, restore rehearsal, resource budgets and incident communication inside the existing relevant topics. Avoid mandatory multi-region consensus, platform engineering or Kubernetes internals.

### Approved UI and teaching foundation — 30 December 2026

The owner accepts the revised `backend-review-v2` direction as the foundation, with the remaining improvements below. This approves the design/teaching direction, not a finished curriculum, publication, reference stack or production implementation. The later owner instruction authorises Phase 14.1 implementation using this foundation and existing PrepStack colours.

- **One entry and path:** future `/backend`, Learn navigation and Ctrl+K. Within the module use **Overview / Curriculum / Lesson**. Practice and technical sources are lesson-scoped destinations with a clear return; they are not competing top-level learning paths. Preserve the existing global navbar, brand, theme and animations when implementation is authorised.
- **Reading experience:** calm Geist typography, amber accents, generous separation and a focused reading column. Desktop has one topic sidebar and a section outline; mobile keeps all three main destinations visible, removes redundant navigation and uses readable labels. The outline and stable deep links follow the actual visible section. Avoid repeated design/review metadata in the final learner flow.
- **Teach the mechanism:** concrete situation → worked example → a small prediction with corrective feedback → inspect component state/causality → explain the decision → apply a changed condition. Use simple English and define technical terms without cutting advanced reasoning. Experienced learners can start with the changed task and revisit the explanation; no years-based depth gates.
- **Diagrams:** show request direction, time order, state before/after, ownership and what each participant knows. Allow controlled comparison of correct versus tempting incorrect designs. Provide accessible text equivalents, keyboard controls and reduced motion; distinguish an illustrative model from executed backend behavior.
- **Core correctness stays visible:** essential assumptions, invariants and limitations belong in the main explanation. In the idempotency sample, local transactions cannot make a remote payment atomic; uncertain outcomes need explicit recovery. Optional disclosure is for additional detail, not a way to hide a condition needed for correctness.
- **Honest practice:** bounded explanation/diagnosis tasks, a revealed reasoning guide, mistakes and changed requirements. A self-review rubric is not automatic grading, evidence of mastery or interview readiness. Public reading needs no new backend; optional scratch text is memory-only with explicit loss-on-refresh and no transmission. No account/progress/evidence/scheduler writes are approved.

[Approved preview and screenshot index](../../docs/refinement-plans/backend-phase140/README.md), [working prototype](../../docs/refinement-plans/backend-phase140/index.html), [complete sample](../../docs/refinement-plans/backend-phase140/sample-topic.md), [teaching/UI evidence review](../../docs/content/source-notes/backend-ui-teaching-review.md). The sample and screenshots are reference artifacts, not a published course; non-sample curriculum rows remain proposed.

**Remaining improvements to carry through authoring/implementation:**

1. Add selected tasks using realistic synthetic logs, request traces, incomplete contracts, broken pseudocode and small safe changes. Ask for evidence, diagnosis and a defended decision, then provide an explained reference and a genuinely unfamiliar variation. No new hosted code runner or AI grader is implied.
2. Match visuals to the mechanism: request/state sequences for API failures; delivery/acknowledgement timelines for queues; resource occupancy for pools; stale-state timelines for caches; old/new-client coexistence for migrations; source/index freshness for search. Do not reuse one generic diagram for all topics.
3. Maintain source-verified depth and simple wording across every topic/subtopic after all six transcript reviews. Topic count is not a quality metric. Each authored batch later needs relevant executable/failure checks; a source-reviewed transcript is not an execution-verified lesson.
4. Refine the accepted identity incrementally through consistent diagram notation, feedback and reading rhythm. Do not restart a wholesale redesign, copy SQL/LLD or add decorative motion at the expense of comprehension. Check mobile labels/targets, keyboard/assistive reading order, contrast and performance in the real app when implementation starts.
5. Track source review, technical execution, independent human review, learner comprehension/transfer/retention and publication separately. The owner's foundation approval does not fill those evidence categories. No mandatory single-lesson external pilot blocks the full build.

### Research and authoring workflow

1. **Intake the material:** keep a source index with the creator, video title/URL, provided transcript identifier and what was actually reviewed. The supplied playlist contains 31 entries; all supplied transcripts are now source-reviewed. A transcript reading is not a claim to have watched or executed its video demonstrations. Keep raw third-party transcripts as private working inputs, not public course/RAG material by default.
2. **Read and map each transcript:** record concepts, assumptions, examples, follow-up questions and unclear/outdated claims. Map each entry to existing topics, prerequisite references, proposed additions or overview material. Do not force one video into one lesson or count motivational videos as mandatory technical chapters.
3. **Research the work and interview depth:** use first-party role frameworks, engineering guidance, public postmortems and clearly attributed practitioner/learner accounts across relevant regions. Distinguish standards, vendor guarantees, individual opinions, anecdotes and curriculum recommendations. Country/job labels and years do not define a universal interview.
4. **Verify the rules:** reopen the relevant primary specifications and pinned product/runtime documentation. Correct transcript errors and missing exceptions; do not simply rewrite a transcript. Record claim → exact source/version → lesson/task → verification method, including access limits.
5. **Resolve gaps without duplication:** use the consolidated 34-family proposal and chapter/subtopic coverage map. Add a separate topic when it has a distinct learner outcome, prerequisites and task; otherwise improve an existing topic or link to its owner. Present count/scope changes before implementing them.
6. **Author original teaching:** use simple English, correct technical terms, meaningful diagrams, normal/failure traces, a small task, an unfamiliar variation, interview follow-ups and explained alternatives. Attribute influences; do not publish a transcript-shaped substitute or copy vendor examples wholesale.
7. **Run the relevant examples and failures:** real databases for database claims, controlled independent sessions for concurrency, fake clocks/providers for deterministic local failures where appropriate, actual downloaded files for local tasks. Do not infer cross-system or cloud guarantees from a mock.
8. **Review the learner experience and compatibility:** check prerequisite order, language, task clarity, diagrams, keyboard/mobile access, source IDs/versions, existing content/progress and optional navigation. Every batch gets its relevant checks; do not repeat full unrelated suites for copy changes.
9. **Record evidence and release deliberately:** distinguish source review, technical execution, independent content review, learner/device validation, owner approval, local export and live publication/ingestion. At final integration export only verified original teaching prose; preview actual free-tier embedding delta before any authorised live seed.

This research/verification process applies to all topics, including additions. The research packet should reduce repeated broad research; changed versions or unresolved claims still need targeted checking when authored. No transcript, source-reading, example execution or human endorsement is invented.

**Source map.** These are source entry points and coverage responsibilities, not a claim that every chapter or future lesson is verified. Reopen the exact relevant sections and pin product/specification versions when authoring each batch. No mandatory paid service, live payment or hosted untrusted runner.

| Area | References | Scope rule |
|---|---|---|
| HTTP, APIs, errors | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html), [OpenAPI](https://spec.openapis.org/oas/latest.html) | Separate protocol semantics, description format and our chosen API error contract. |
| Reliability and retries | AWS: [timeouts/backoff/jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), [safe idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/); [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests) | Stripe behavior is API-version-specific; do not generalize one vendor's replay or retention policy. |
| Database usage and migrations | [PostgreSQL documentation](https://www.postgresql.org/docs/), [ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html), [LIMIT/OFFSET](https://www.postgresql.org/docs/current/queries-limit.html) | State the engine/version, lock behavior and compatibility assumptions. A generic migration guide cannot establish every database's guarantees. |
| Security and auth | [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP API Security](https://owasp.org/www-project-api-security/), [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749.html), [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html) | RFC 6749 defines OAuth 2.0; RFC 9700 updates security best practice. Teach authorization independently of token format. |
| Jobs, messaging and real-time | [RabbitMQ reliability](https://www.rabbitmq.com/docs/reliability), [Kafka docs](https://kafka.apache.org/documentation/), [MDN SSE](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events), [MDN WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) | Delivery, ordering, acknowledgements and dead-letter behavior depend on broker/client/configuration; do not treat all systems alike. |
| Observability and operations | [Google SRE monitoring](https://sre.google/sre-book/monitoring-distributed-systems/), [SRE service-level objectives](https://sre.google/sre-book/service-level-objectives/), [OpenTelemetry](https://opentelemetry.io/docs/concepts/observability-primer/) | Apply measured signals and service objectives to a small service; no invented production measurements. |
| Testing and configuration | [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), [Twelve-Factor App](https://12factor.net/) | Engineering guidance, not universal protocol requirements; choose tests from the actual risks. |

### Consistent topic format

Use this authoring checklist, not eight compulsory UI cards or an accordion wall:

1. **The problem:** a small observable failure and why it matters.
2. **Short answer:** two or three clear sentences a learner can explain, with technical terms defined.
3. **Diagram/request flow:** meaningful state/data movement and a text alternative.
4. **How to think:** assumptions, decision rules, trade-offs and HTTP, SQL or clearly labelled pseudocode.
5. **Where it breaks:** important failure paths, boundary cases and remaining guarantees.
6. **Try it, then change one condition:** a concrete task, expected result, an explained self-check and an unfamiliar variation.
7. **Interview follow-ups:** two or three probing questions with reasoned answers, not a standalone simulation round or hiring score.
8. **Sources and verification:** exact sources/versions, what ran, what remains untested and separate review/publication status.

Teach a normal path first and keep deeper exceptions reachable. Language-independent does not mean implementation-free: any runnable reference names its actual language, runtime, datastore and guarantees. Choose the reference implementation(s) with the owner at phase entry; passing one stack does not verify all stacks. A learner may implement the shared task contract in another stack with honest evidence limits.

<a id="practical-learning-progression"></a>

### Consolidated curriculum proposal — eight pillars, 34 topic families

**How to read this:** B01–B34 are documentation labels that preserve the earlier 1–32 references. Search/storage are B33/B34 but sit beside database/cache topics in the learner order. They are not runtime IDs or progress keys. Implementation uses permanent namespaced slugs, with no migration of existing progress. Each family below specifies retained depth, a useful visual and a future check. The detailed batch records are part of this specification, not optional background reading.

**One clear learning order:** request → representation → context → responsibilities → concurrency → lifecycle → API contracts → safe changes/data → identity/security → background work → real-time → operating the service. The pillar is a navigation group; introduce a prerequisite just before a worked case needs it. For example, define a transaction and the remote-outcome gap before the idempotency case; introduce identity/ownership before any personalised endpoint, and bounded work/shutdown before a worker. Link existing CN/DBMS/OS/LLD explanations instead of making a second course. No years-based gates.

#### Pillar 1 — Follow a request and structure the service

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B01 | **Where does a request go?** Client/server trust, routes, path/query parameters, matching/fallback, method handling, proxies and connection reuse; HTTP versions/TLS link to CN. | Trace client → proxy → router → handler → response. Check matched, missing, ambiguous and wrong-method requests, including cancellation. |
| B02 | **What crosses the wire?** Serialization/deserialization, JSON types and encoding, absent/null, dates/numbers, payload limits, malformed content, negotiation/compression and streaming boundaries. | Bytes → parser → validated value. Check malformed/oversized bodies and values that change meaning across representations. |
| B03 | **What belongs to this request?** Middleware order, identity, request/trace ID, deadline, cancellation, cleanup and safe propagation across async work. | Nested request lifetime and context ownership. Check missing context, concurrent isolation and work that outlives its caller. |
| B04 | **Who owns each decision?** Handlers, service/business rules and data access; domain errors, dependency direction, test seams and simpler valid alternatives. No compulsory repository for every table. | Responsibility map and one success/failure call trace. Check that changing transport does not move business rules into routes. |
| B05 | **Why can a server wait or stall?** I/O versus CPU, concurrency versus parallelism, threads/event loops/async state machines, virtual threads/goroutines as scoped examples, bounded tasks, locks/channels, logical races, leaks and multi-replica invariants. | Waiting/ready/running lanes plus competing updates. Check overlap, CPU blocking, bounded admission and a controlled race; runtime behavior needs its named runtime. |
| B06 | **What survives a restart?** Statelessness, process/instance state, ephemeral disk, startup/readiness, signals, draining, deadlines, resource cleanup and graceful-shutdown limits. | Accept → drain → finish/cancel → close. Check an in-flight request/job during stop and forced termination; shutdown is not guaranteed delivery. |

#### Pillar 2 — Make clear API and data contracts

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B07 | **What should this API promise?** Resources/actions, REST constraints versus common HTTP API conventions, CRUD, safe/idempotent semantics, status decisions, headers, conditional requests and compatibility. | Request/response contract with changed resource state. Check normal, absent, conflicting and unauthorised requests without claiming one universal status policy. |
| B08 | **How does failure reach the caller safely?** Domain versus dependency failures, RFC 9457-style problem details, field errors, global boundaries, correlation and safe disclosure. | Failure origin → translation → client action. Check expected errors and unexpected faults without leaking internals. |
| B09 | **What input can we accept?** Parse, syntactic/semantic/cross-field validation, safe transformation, binding/allowlists, size/type limits and ownership checks as a separate responsibility. | Untrusted bytes → allowed fields → business rules. Check coercion surprises, missing/null fields, forbidden fields and cross-field conflicts. |
| B10 | **How do lists stay usable as data changes?** Filtering/sorting, stable tie-breaks, bounded limits, offset versus cursor, opaque cursor validation and changing-data consistency. | Two pages across insert/delete. Check ties, malformed cursor, empty page, concurrent changes and query-plan assumptions. |
| B11 | **How do clients and servers agree over time?** Version-pinned OpenAPI, operations/schemas/errors, code-first/design-first, lint/mock/generation and contract checks, deprecation and expand/contract compatibility. Generated types/defaults do not enforce runtime permission or business rules. | Spec → client/server → conformance and drift checks. Check old/new clients, breaking diff and declared versus actual error/body. |

#### Pillar 3 — Make changes safe under failure and load

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B12 | **What if this action is retried?** Logical action keys, request fingerprint, scoped atomic claim, in-progress/replay behavior, retention, provider idempotency and unknown outcomes/reconciliation. | State machine and crash/timeout timeline below. Check simultaneous duplicates, changed payload, lost reply, expired record and crash after remote success. |
| B13 | **When should we wait, retry or stop?** End-to-end budgets, connect/read/overall timeouts, cancellation versus undo, retry ownership, bounded attempts, exponential backoff/jitter, circuit/failure containment and recovery. | Timeline with one exhausted budget and amplified attempts. Fake-clock checks for retryable/permanent/uncertain failures and capped load. |
| B14 | **How do we avoid doing more work than we can finish?** Rate limits versus concurrency/admission limits, bounded queues, backpressure, fairness, load shedding and fleet budgets. | Arrival/service/queue occupancy and overload response. Check bursts, saturation, slow dependencies and recovery without unbounded memory. |

#### Pillar 4 — Use databases, caches, search and files correctly

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B15 | **How many database connections can we afford?** Pool acquire/release, waiting/timeouts, leaks, internal/external pooling and replica/fleet connection budgets. | Occupied/free/waiting slots. Check exhausted pool, failed transaction cleanup and total budget arithmetic; a mock cannot prove DB limits. |
| B16 | **Why is this read slow or stale?** Schema/types/constraints and seeding as applied recaps; SQL/NoSQL choice, N+1/batching, indexes/query plans, bounded reads, read-replica freshness and database-specific behavior. | Query fan-out and measured plan versus expectation. Run real DB fixtures/plans with pinned version; avoid universal index/benchmark claims. |
| B17 | **Which changes must succeed together?** Invariants, atomic updates, uniqueness/isolation/locks, transaction boundaries, conflict retry and external calls/unknown outcomes. Keep remote work out of long-held DB transactions; it does not become atomic by moving it. | Two sessions competing and a DB/remote failure gap. Check rollback, commit, duplicates and concurrent updates in independent DB sessions. |
| B18 | **How do we change a live schema safely?** Expand/backfill/validate/contract, lock and capacity costs, resumable migrations, old/new readers/writers, restore and rollback limits. | Mixed-version timeline. Check interrupted/repeated backfill and both application versions before destructive contraction. |
| B19 | **When does a cache lie or overload the database?** Local/shared/network/CDN cache scopes, source of truth, policies/eviction/TTL, invalidation/refill races, stampedes, hit ratio, stale reads and fallback capacity. DNS/hardware caches remain linked context. | Stale refill timeline and miss burst. Check expiry, concurrent refresh, cache loss and authorisation-sensitive keys. |
| B33 | **How do we search useful, current, permitted data?** Exact/filter versus full-text, inverted indexes, tokenisation/relevance, sorting/pagination, PostgreSQL versus a justified dedicated engine, source/index freshness, outbox/reindex and benchmark method. | Source write → indexing → visible result, including deletion/permission changes. Check stale/deleted/forbidden results and interrupted reindex; pin engine guarantees. |
| B34 | **How do files get in and out safely?** Block/file/object model, keys/metadata/planes/durability context, conditional writes, bounded streaming, presigned access/POST-policy limits, owner/size/type/quota checks and quarantine. Include DB/object partial failure, cleanup safety, multipart sizing/caps/completion-body errors/abort/resume, opaque ETags/explicit checksums, Range/version integrity, private CDN access, HLS/DASH context and storage/request/egress costs. | Upload/DB state machine, multipart timeline and authorised download flow. Check abandoned versus completed cleanup, overwrite/reuse, interrupted parts, integrity and concurrent finalisation. Local doubles prove our state machine, not provider guarantees. |

#### Pillar 5 — Protect identity, permissions and trust boundaries

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B20 | **Who may do this to this object?** Authentication versus object/function/tenant authorisation, roles/attributes, least privilege and ownership on every operation. | Identity → policy → owned resource. Check another user's ID, tenant mismatch, revoked permission and list/detail consistency. |
| B21 | **How does identity stay trustworthy over time?** Sessions, cookies, JWT trade-offs, expiry/revocation/rotation, MFA/API keys, OAuth versus OIDC, verified claims and safe account linking. Use established libraries and current defensive guidance. | Login/session lifecycle and trust boundaries. Check expired/revoked/wrong-audience credentials, CSRF boundary and rotation failure; no custom cryptography. |
| B22 | **Where can untrusted data cross a dangerous boundary?** Parameterised queries, command/injection boundaries, mass assignment, XSS/CSRF, SSRF/egress controls, secure configuration, redacted audit events and upload policy links. | Input → interpreter/external target/data access. Check allowlists, ownership and safe error/log output using bounded defensive fixtures. No attack optimisation or cryptanalysis. |

#### Pillar 6 — Finish background work reliably

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B23 | **What does accepted background work mean?** Sync/async decision, durable acceptance, producer/worker contract, outbox/inbox, transactional email/notifications and recovery from partial publication. | Commit intent → publish → consume with crash points. Check failure between commit and publish; return semantics must match durability. |
| B24 | **When should work run?** Scheduler versus queue, recurring/one-off tasks, time zones/DST, missed runs, overlap, ownership/leases and expiry. | Clock → due task → claimed execution. Use fake time to check missed, repeated, overlapping and late work. |
| B25 | **What if a message is lost, repeated or out of order?** Broker-specific acknowledgements/delivery/order, worker lease, idempotent consumers, poison events, dead letters, replay/backlog budgets and operator recovery. | Delivery → side effect → acknowledgement. Check redelivery after crash, duplicate effect, stale event and safe replay; an in-memory broker is not a durability proof. |
| B26 | **How do servers notify each other safely?** Sender/receiver contracts, bounded raw-body signature verification via established SDKs, timestamp/replay policy, endpoint verification, SSRF controls, durable receipt, retries/order and outbox dispatcher. Event-log/cursor sync is a separate need. | Sender → uncertain network → durable receiver → worker. Check duplicate/reordered delivery, body mutation, secret rotation and acceptance before processing. |

#### Pillar 7 — Keep live connections useful and bounded

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B27 | **Which live-update transport fits?** Polling, long polling, SSE and WebSockets; direction, browser/proxy constraints, handshake/frame/control behavior and operating cost. None is automatically the best or most advanced. | Same event through four transport timelines. Check disconnect/timeout and stale data, with version-specific protocol/API assumptions. |
| B28 | **What happens after disconnect or another server joins?** File descriptors/ports/memory, heartbeats, slow-consumer buffers, multi-instance pub/sub versus consumer groups, cursors/retention/snapshot catch-up, reconnect storms and presence context. CRDTs remain explicitly scoped context unless separately justified. | Connection states and missed-event recovery. Check bounded buffers, expired cursor, replica handoff, duplicate event and jittered reconnect. |

#### Pillar 8 — Configure, test, observe and ship the service

| Label | Learner question and retained depth | Diagram and proposed verification |
|---|---|---|
| B29 | **What changes between environments?** Config sources/precedence, parse and cross-field validation, secrets/rotation, startup failure, safe reload/rollback, Twelve-Factor config/backing-service/dependency/parity principles and versioned guidance. Environment variables are not a complete secret boundary. | Versioned config lifecycle. Check missing/invalid/conflicting config, failed reload and safe redaction. |
| B30 | **What evidence would make this change trustworthy?** Risk-based oracles; unit/integration/end-to-end versus test size; doubles/DI, real DB boundaries, network/time control, TDD, flaky-test ownership, coverage/mutation limits, complexity and static checks. No arbitrary universal score threshold. | Change → relevant oracle → caught failure. Run meaningful normal/failure/concurrency checks and distinguish test failure from fixture fault; label what mocks cannot prove. |
| B31 | **How do we find and recover from the real problem?** Structured/redacted logs, metrics/traces/correlation, user outcomes/golden signals, percentiles/histograms, throughput/utilisation, profiling/bottlenecks, sampling/cardinality/buffer cost, SLI/SLO/error budget and incident/postmortem/restore practice. | Evidence-led diagnosis and a recovery timeline. Check synthetic faults, histogram arithmetic, missing signals and recovery evidence; no invented production results. |
| B32 | **How do we ship and operate a safe change?** Git/CI, build–release–run, pinned artefacts/dependencies, containers/OCI/registries/kernel boundaries, single-machine hosting/TLS, Kubernetes/control-loop context, serverless/edge context, rolling/blue-green/canary, feature flags/GitOps, IaC/state/drift, rollback-compatible data, supply chain and DORA with dated definitions. Scale up/out, load balancing, replicas/shards and monolith/microservices remain service decisions with HLD links, not a required platform course. | Commit → artefact → mixed-version rollout → observe/rollback. Check config/contract/health mistakes and interrupted rollout/restore with local fixtures where valid; cloud topology needs provider evidence. |

### Coverage rules and chapter appendix

The [401-chapter appendix](../../docs/content/source-notes/backend-phase140.md#consolidated-chapter-to-teaching-map--30-december-2026) is the reconciliation index; the linked six research records retain each chapter's substantive examples, subtopics, corrections, uncertainties, primary sources and deeper questions. **An appendix row does not replace that detailed row.** Authoring must account for both, with section IDs and evidence attached before that family closes. One canonical explanation can satisfy several source references; do not duplicate a lesson merely because a subject appears in several videos.

- Overview/philosophy, sponsor segments, source history and tooling mentions are explicitly marked as context, not silently counted as taught engineering outcomes. Keep the source record; do not turn advertising or a named tool into a requirement.
- HTTP/TLS/DNS, DB internals, runtime examples and large-scale architecture retain applied explanations or exact prerequisite links. A source mention is not falsely promoted to a complete specialist course. Do not remove its place from the map.
- False, absolute or provider-specific statements are corrected **in their teaching home**, with the original issue/source visible in the research record. Pin runtime/provider/spec versions and recheck mutable limits when authoring. No universal TTL, benchmark, pool size, percentage or “exactly once” promise.
- Search and object storage have independent outcomes and checks, so are explicit families; testing, security, failure, cost and recovery also run across the whole curriculum. They are not postponed until Pillar 8.

### Diagram contract and three worked storyboards

Each technical family needs the mechanism-specific visual named above and an equivalent plain-English trace. State the assumption, direction of time, ownership, state before/after, invariant and uncertain result. Use semantic labels as well as colour. Diagrams must remain readable on mobile; keyboard-controlled steps, reduced motion and a noninteractive reading alternative apply where interaction helps. Do not require an animation for every paragraph. Numeric examples use labelled assumptions and shown arithmetic or a reproducible check.

**B12: a remote result can be uncertain.** This is a conceptual decision model, not an implementation or an automatic recovery guarantee.

```mermaid
stateDiagram-v2
    [*] --> Claimed: Atomic local claim
    Claimed --> Calling: Persist provider action identity
    Calling --> Saved: Provider result known and saved
    Calling --> Unknown: Timeout or crash leaves result uncertain
    Unknown --> Saved: Reconcile using provider action identity
    Unknown --> ManualReview: Provider cannot resolve outcome safely
    Saved --> Saved: Same action replays saved outcome
```

**B34: completing an upload and recording it are separate operations.** A cleanup worker must recheck ownership/state before deletion; a prefix name alone does not establish abandonment.

```mermaid
flowchart LR
    A[Authorise owner and upload limits] --> B[Record pending upload identity]
    B --> C[Upload object or parts]
    C --> D[Verify version and required metadata]
    D --> E[Commit ready reference in database]
    C -. Interrupted or uncertain .-> R[Reconcile object and database state]
    E -. Stale cleanup candidate .-> R
    R --> F{Still abandoned and safe to delete?}
    F -->|Yes| G[Delete exact eligible object or upload]
    F -->|No| H[Keep or repair ready reference]
```

**B25: acknowledging a delivery is not the same as completing its effect.** The real broker/DB transaction model determines how the gap is handled.

```mermaid
sequenceDiagram
    participant Q as Queue
    participant W as Worker
    participant D as Durable state
    Q->>W: Deliver event with stable identity
    W->>D: Apply allowed effect with duplicate protection
    D-->>W: Commit result
    Note over W,Q: Crash here can cause redelivery
    alt Crash before acknowledgement
        Q->>W: Redeliver after recovery
        W->>D: Read or claim identity safely
        D-->>W: Already applied; do not repeat effect
        W-->>Q: Acknowledge repeated delivery
    else Worker remains available
        W-->>Q: Acknowledge completed delivery
    end
```

The other required storyboards are request/context lifetime, bounded pool occupancy, concurrent update, stale-cache refill, source/index drift, old/new schema coexistence, live-connection catch-up, telemetry diagnosis and mixed-version rollback. Use the detailed batch storyboards for their changed-condition examples.

### Verification contract — start with each authored family

**Planning status: no new lesson checks have been executed by this consolidation.** Before calling an authored family technically verified, record `family/section ID + content hash/version → claim/source section and pinned version → assumptions/fixture → exact command/tool → expected invariant → actual output → limit`. Synthetic inputs and narrated transcript demos must be labelled. A link to a proposed test is not a passed test.

| Check group | Required evidence when applicable | What it cannot establish |
|---|---|---|
| Success and boundaries | Small reproducible fixture; normal, empty, malformed, limit and forbidden cases; explain the result in simple English. | A single happy path does not verify a production contract. |
| Failure and changed conditions | Timeout/lost reply, retry, interrupted work, stale state, compatibility change and an unfamiliar transfer task, selected by risk. | A self-check/rubric does not grade mastery or prove retention. |
| Concurrency and persistence | Independent database sessions/processes; explicit ordering/barriers; durable state before/after restart and uniqueness checks. | An in-memory fake cannot prove isolation, broker durability or provider behavior. |
| Time and resource budgets | Fake clocks, bounded waits, expiry/retry schedules, pool/queue/buffer counts and shown arithmetic; real measurements only if actually run. | Small local runs do not establish a global throughput/cost/SLO claim. |
| Provider/protocol contracts | Pinned official docs plus a labelled local emulator/double where useful; later sandbox execution only if available and authorised. | A local S3/broker/payment substitute is not conformance evidence for a cloud product. |
| UI/content compatibility | Mobile/desktop reading, keyboard/focus/text alternatives, deep links, existing IDs/content/progress and unchanged My Plan/Today behavior. | Automated layout checks alone do not establish comprehension or physical-device smoothness. |
| Release/Knowledge | Export verified original public prose only; preserve old chunk IDs/hashes, exclude raw transcripts/answers/drafts, inspect incremental embedding cost and retrieval/citations. | A local export/dry-run is not Atlas ingestion, publication or a successful live answer. |

**Implemented low-cost reference approach in 14.1:** HTTP/SQL/short pseudocode for teaching; reuse the repository's existing JavaScript/Node toolchain for a small optional runnable reference, PostgreSQL for DB-specific checks, fake clocks and synthetic providers for controlled failure. Learners may implement in any language. No Java course, multiple framework copies, mandatory Docker/Kubernetes/cloud account or new dependency is implied. The current environment supplies Node 24 and an existing PostgreSQL 18 runtime; the owner subsequently confirmed PostgreSQL verification correct (owner-reported, without supplied logs); record any unavailable real-provider check rather than replacing it with a fictional pass. Keep benchmarks separate from deterministic correctness checks.

Track **research coverage / authored content / executed technical checks / independent human review / learner-and-device validation / owner release approval / local export / live publication and ingestion** independently. An unavailable reviewer does not stop drafting or technical checks; record independent review pending. Never convert owner approval, a passing script or a topic count into another evidence category.

### Updated eight implementation subphases — 14.0 to 14.7

**14.1 checkpoint:** implementation, 21 client assertions, 11 synthetic reference checks, four browser journeys and lint/build/SEO pass. PostgreSQL verification is owner-confirmed correct on 30 December 2026; commands/output were not supplied or independently rerun by the agent. The table describes scope/acceptance; no independent review, release or full database verification is inferred. Minimal Learn/Ctrl+K discovery is implemented now for a usable shell; broader links/Knowledge stay in 14.7.

| Subphase | What we will do and why | Exit evidence / current status |
|---|---|---|
| **14.0 — Research and consolidate** | Combine all six reviews; keep 31 transcripts/401 chapters traceable; propose eight pillars/34 families, prerequisites, corrections, diagrams, checks and clean module boundaries. | **Research/documentation complete; owner subsequently authorised 14.1.** No production lessons or runtime checks claimed. This section is the single Phase 14 plan; Current execution remains the one checklist. |
| **14.1 — Lock the teaching blueprint and build the reading shell** | After owner agreement, confirm the reference stack, stable catalogue/section IDs and per-family source/verification bindings. Implement the approved Overview/Curriculum/Lesson foundation and one complete B12 worked lesson with visible uncertainty/recovery, diagrams, prediction feedback and changed-condition task. Reuse the accepted preview rather than redesign it. | Owner accepts the complete learner flow/content direction; relevant runnable reference and desktop/mobile/keyboard checks pass. Original topic order is clear; family count is not a fixed page count. No broad authoring before the template works. |
| **14.2 — Requests and clear contracts** | Author **B01–B11**, with just-in-time programming/CN/LLD prerequisites and identity boundaries on examples. Teach from request/representation through context, concurrency/lifecycle and API/schema compatibility. Carry B12 forward from the worked reference. | All assigned source subtopics accounted for; normal/failure/changed-condition checks, diagrams, simple-English and scoped compatibility checks recorded for this batch. |
| **14.3 — Safe changes and dependable data** | Author **B12–B19 plus B33/B34**: idempotency/retry/load, real DB use, migrations, cache, search and files. Establish transaction/remote-outcome prerequisites before the advanced B12 case. Reuse the 14.1 reference without duplicate content. | Real DB/concurrency evidence, retry/caching/index/upload state checks, recovery/cleanup cases and provider limits recorded. This is the largest content batch; deliver reviewed small groups within it rather than one giant merge. |
| **14.4 — Identity, security and background work** | Author **B20–B26**: identity/permission choices, safe boundaries, durable intent, schedules, delivery and webhooks. Link existing explanations and use defensive established-library integration. | Ownership/tenant/expiry/revocation checks, crash/redelivery/reordering, signature/rotation and safe replay evidence; no real payment, attack experiment or new auth backend. |
| **14.5 — Live connections and production operation** | Author **B27–B32**: transport choices/recovery, configuration, testing judgment, observability/diagnosis and safe shipping. Carry forward testing/security/recovery practices already used in earlier batches. | Transport/reconnect/resource fixtures; config/fault/trace examples; mixed-version rollout/restore checks with clear local/provider limits. Cover source-mentioned tools as scoped context instead of requiring a platform course. |
| **14.6 — Connected engineering practice and full coverage review** | Connect the evolving service cases: inspect a request, change a contract, recover a duplicate action, diagnose stale data, fix a worker/upload/connection failure and defend a rollout. Add realistic synthetic logs, broken pseudocode, incomplete contracts, reproducible local task/reference downloads and unfamiliar variations. Review every family against all six records. | Every retained chapter/subtopic maps to an authored section or explicit linked/context disposition; commands/references actually run where claimed; accessible diagrams, clear wording and explained alternatives. Human/learner review states remain honest. This phase adds transfer practice; it does not postpone earlier checks. |
| **14.7 — Light integration and release preparation** | Connect Learn/Ctrl+K, exact optional prerequisite/Roadmap links and verified public Knowledge export. Verify preservation, relevant build/lint/tests, mobile/keyboard/performance and source citations; update docs and hand over release steps. | Owner release decision, independent-review and learner-validation states recorded separately. Preserve all existing IDs/progress/navbar/animations; no scheduler/evidence/API writes. Preview embedding delta/cost before any separately authorised Atlas seed; verify live publication/ingestion only after it occurs. |

**Current completion scope:**14.0–14.7 implementation complete and owner-approved for publication. All34 families and eight service cases are available;401 chapter dispositions/fixes and live Knowledge sync are recorded. The entry requirement is prior API/database experience. GitHub/Vercel/Render deployment confirmation, independent review and learner/device study are separate evidence, not inferred from technical completion.

### Phase 14 final completion — 30 December 2026

Owner explicitly reports reviewing all notes and authorizes live publication/RAG. The later audience clarification assumes a basic HTTP API and database read/write experience; it is not a first-backend tutorial. The overview links new learners to the existing Backend Roadmap. Connected practice uses realistic invented tickets, contracts, logs/state, incomplete local starters, reproduced failures and eight checked reference cases. All401 source chapters have exact authored/corrected/context dispositions;79 partial rows are supplemented.

Public export adds183 explanation units, excludes practice answers/predictions/private drafts/raw transcripts, preserves1,079 earlier chunks, and is actually ingested into Atlas. Metadata, five stored-vector/citation checks and scoped keyword fallback pass. Current total 1,262; no orphans/deletions. [Completion evidence](../../docs/content/checks/backend-phase146147-output.json) and [release handoff](../../TESTING.md#phase-146-and-147-backend-completion-and-live-knowledge--30-december-2026).

**Implementation is complete.** Owner GitHub push triggers the established Vercel/Render workflow; deployed revision is not inferred from ingestion. Independent human review, physical-device/learner validation and unexecuted provider/cloud guarantees remain explicit limits rather than fictional passes. Historical checkpoints below retain their original status/counts.

### Phase 14.4 and 14.5 implementation checkpoint — 30 December 2026

The owner authorised both subphases end to end, official documentation first. B20–B26 and B27–B32 now have thirteen original canonical records. All 34 families are available; the 21 earlier families remain unchanged. [Research and corrections](../../docs/content/source-notes/backend-phase144145-research.md), [section/source/check bindings](../../docs/content/checks/backend-phase144145-output.json) and [executed verification](../../TESTING.md#phase-144-and-145-backend-identity-delivery-and-operations--30-december-2026) distinguish models, actual local HTTP/libraries/PostgreSQL and unexecuted provider/deployment guarantees. No new auth/backend, scheduler integration or dependency. Existing UI/colours/motion remain; noindex publication status is unchanged.

**Next:** 14.6 connected engineering practice and full chapter/subtopic reconciliation, then 14.7 optional links/Knowledge/release preparation. Independent content review, learner/device validation and owner publication remain separate. Webhook SDK signature/rotation, deployed browser auth, real broker guarantees, named-zone scheduler behavior and cloud rollout/restore are documented integration limits, not passed local fixtures.

### Combined 14.2 and 14.3 delivery plan — 30 December 2026

**Owner request:** plan 14.2 and 14.3 as one careful workstream. This section refines the existing two subphases; it does not create another master plan or change phase numbers. The later owner instruction authorises implementation; its checkpoint is recorded below. Scope is **21 existing topic families: B01–B19 plus B33/B34**. B12 already has a complete 14.1 lesson, so this means **20 new authored topics and a compatible extension of B12**. The full catalogue stays at 34 families; B20–B32 remain the later 14.4/14.5 content scope. A family can have several focused sections; no artificial page/word-count target.

**Implementation checkpoint — 30 December 2026:** combined 14.2/14.3 is implemented locally (20 new records + B12 v1.1.0). All eight internal batches A–H have canonical teaching/source/task records and scoped checks. [Evidence](../../docs/content/checks/backend-phase142143-output.json) and [verification](../../TESTING.md#phase-142-and-143-backend-requests-and-data--30-december-2026) record actual execution and limits. Independent review, learner/device validation and publication are pending; 13 later families stay outlines and Knowledge stays in 14.7. The following is the retained delivery contract, not a claim that later phases are built.

#### First prepare the existing reader, without redesigning it

The 14.1 route tree, Lesson tab, sidebar, practice/sources, outline and primary calls to action currently target idempotency. Generalise these locally before adding twenty copies:

- Resolve `/backend/lessons/:slug` and its lesson-scoped `/practice` and `/sources` children through one catalogue/available-content lookup. Preserve `/backend/lessons/idempotency`, its existing anchors, reference download and behavior. Invalid or unfinished slugs get a clear unavailable/not-found state, never an undefined-content crash or a false finished lesson.
- Keep one shared lesson frame, per-topic original content/source/task records and focused mechanism components. Reuse the existing active-heading, disclosure, motion and theme behavior. Avoid a new CMS, universal rendering language or twenty separate copies of the reader. UI code, teaching content and executable verification fixtures retain clear ownership.
- Derive topic title, sidebar group, prerequisite links, section outline, Read/Practice/Sources tabs, previous/next destinations and metadata from the selected topic. Keep the current topic when switching its views. Home/Curriculum start links lead to the first available foundational topic as those lessons arrive; the idempotency deep link remains valid.
- Keep the approved Overview / Curriculum / Lesson structure and PrepStack cream/near-black/amber tokens, Geist, navbar and motion. Available counts and search results reflect real content. Unauthored topics remain honest outlines. Do not expose internal batch letters, research checklists or review bureaucracy as extra learner navigation.

#### Eight internal delivery batches, in this execution order

A–H below are authoring/check batches inside 14.2/14.3, **not additional phases or a replacement for the eight-pillar learner navigation**. Database foundations are built before extending the remote-effect/idempotency work so those examples have an actual supporting lesson. Add exact just-in-time prerequisite links and a short plain-English recap where the established pillar order reaches an idea before its detailed treatment. Topic and section identities stay stable.

| Batch | Existing subphase and topic homes | What the learner should understand | Worked case / diagram | Focused evidence before moving on |
|---|---|---|---|---|
| **A — Follow and validate a request** | **14.2:** B01 request lifecycle, B02 serialization, B03 context/middleware, B04 responsibilities, B09 validation | Trace one request; distinguish bytes, accepted input and business rules; know which layer owns a decision and which state belongs to one request. | An order request through router → parser → validation → service → data access, with request identity and cancellation lifetime. | Matched/missing/wrong-method routes; malformed/oversized input; absent/null/coercion cases; middleware order; cross-request context isolation; cancelled work. Test HTTP/runtime claims with the named local implementation where appropriate. |
| **B — Make the API promise clear** | **14.2:** B07 HTTP/resource contracts, B08 errors, B10 pagination, B11 OpenAPI/compatibility | Choose a resource/action contract, return useful safe errors, page changing data and keep old clients working. Separate protocol rules, provider behavior and our chosen conventions. | An order list with tied sort values and concurrent inserts; a response/error contract; old/new client coexistence. | Method/status/media-type assumptions; safe error output; deterministic ordering and cursor validation; empty/tied/changing pages; declared versus actual responses; a breaking and compatible contract change. A schema/type generator does not replace runtime or permission checks. |
| **C — Bound work and handle its lifetime** | **14.2:** B05 I/O/CPU/concurrency, B06 state/shutdown | Explain waiting versus running, async versus parallel work, bounded tasks, local/shared state and what shutdown can actually finish. | Waiting/ready/running lanes; competing updates; accept → drain → finish/cancel → close. | Controlled interleavings; bounded admission; blocked CPU work versus waiting I/O; cleanup on failure/cancellation; in-flight work during drain and forced stop. General principles stay language-independent; runtime-specific examples name their runtime. |
| **D — Make the database decision correct** | **14.3:** B15 pools, B16 queries/indexes/read freshness, B17 transactions/external calls | Budget connections, identify N+1 and slow/stale reads, protect an invariant and separate local atomicity from a remote outcome. | Pool occupancy, query fan-out/actual plan and two sessions competing for the last reservation. | Real disposable PostgreSQL evidence for constraints, rollback/commit and controlled races; versioned plans with explicit fixture size; pool exhaustion/release checks; stale-read assumptions. Existing SQL/DBMS owns syntax/internals; link exact prerequisites rather than duplicate its course. |
| **E — Retry and overload without repeating the effect** | **14.3:** B12 existing idempotency lesson, B13 deadlines/retries, B14 rate limits/backpressure | Keep one action identity, locate uncertain outcomes, budget retries and refuse work safely when capacity is exhausted. | Extend the existing order/payment case; nested retry amplification and an overall deadline; queue/worker occupancy under overload. | Preserve all existing B12 behavior; matching/changed intent and permission checks; lost replies and crash windows; fake-clock retry/deadline/jitter bounds; one retry owner; burst/saturation/recovery and bounded queues. Extend the existing reference rather than create another idempotency lesson. |
| **F — Change data and cache it safely** | **14.3:** B18 migrations, B19 caching | Keep old/new versions compatible; recover an interrupted backfill; explain source-of-truth, invalidation and stale-refill failures. | Expand → backfill → validate → contract with mixed clients; a stale cache fill arriving after an update. | Interrupted/repeated backfill, lock/compatibility and rollback limits on disposable data; deterministic expiry/refill/stampede fixtures; cache loss/fallback capacity; identity-sensitive keys. Do not promise that rollback can undo every data change. |
| **G — Search current, permitted data** | **14.3:** B33 search | Choose exact/filter/full-text search for the question; understand relevance and the gap between source data and its searchable index. | Source write → indexing → result visibility, including update, deletion, permission change and reindex. | Original search fixtures; stable ordering/pagination; stale/deleted/forbidden results; interrupted reindex and repair. Use existing local PostgreSQL capabilities where sufficient; document dedicated-engine guarantees separately. No required Elasticsearch installation, hosted index or invented speed comparison. |
| **H — Upload, store and deliver files safely** | **14.3:** B34 object storage | Understand keys/metadata and ownership; control uploads/downloads; recover partial multipart/DB work; distinguish integrity, access and storage lifetime. | Authorise → pending upload → object/parts → verify → ready DB reference; cleanup decision tree; versioned Range download. | Conditional overwrite/reused temporary access; quota/type/size/ownership; interrupted/resumed/aborted parts; completion-body error; checksum/ETag assumptions; safe cleanup that preserves completed files; version-consistent ranges/private delivery; shown part-size/cost arithmetic. Use local files and deterministic provider doubles for our workflow, with explicit limits on what they establish. |

B34 is a substantial family, so its sections are authored/checkable in order: **storage model/key/metadata → authorised bounded upload → multipart and recovery → DB/object reconciliation/cleanup → download/ranges/private CDN → integrity/lifecycle/cost**. Preserve the original source topics, including block/file comparison, provider architecture/durability context, POST-policy/CORS differences and streaming/HLS/DASH context; avoid turning them into a second specialist storage or media course. Search likewise retains inverted-index/relevance/engine context without making an optional tool a mandatory dependency.

#### Teaching and practice contract for every family

Use the 14.1 foundation: **concrete problem → normal flow → prediction with useful feedback → mechanism and failure → small task → changed condition → explained decision and sources**. Define a technical term when it first appears; use short sentences while retaining mechanisms, edge cases and trade-offs. Core assumptions and limits stay visible. A fast reader can go directly to the changed case, without a separate years-based course or a “mastery” gate.

Diagrams explain the mechanism, not decoration: request/context timelines, atomic update interleavings, retry budgets, pool occupancy, stale-cache sequences, mixed-version migrations, index freshness and upload state. Include readable labels, text alternatives, keyboard operation/reduced motion where interactive, and mobile layouts. Reuse diagram primitives where useful, not one generic picture for every topic.

Practice uses synthetic requests, records, traces/logs, incomplete contracts or broken pseudocode. Ask what evidence is missing, what can fail and what the learner would change. Explain tempting wrong choices and a valid alternative where appropriate. Scratch text stays memory-only with explicit loss/Copy behavior; self-review stays ungraded. Optional local reference files are explanatory and reproducible, not production services or a hosted runner. The existing Node reference is a verification choice, not the learner's required programming language.

#### Research and coverage work during authoring

Use the [401-chapter map](../../docs/content/source-notes/backend-phase140.md#consolidated-chapter-to-teaching-map--30-december-2026) and **all detailed subtopic/correction rows**, not just source titles or catalogue summaries. Bind each retained relevant item to a stable authored section, exact prerequisite/context disposition and claim/source/check record. Shared material has one teaching home and links from other lessons; do not duplicate it or silently drop a corrected subject.

| Existing research | Main use in this combined work |
|---|---|
| [Batch 1 depth record](../../docs/content/source-notes/backend-phase140-batch1-depth.md) | Request/HTTP foundations and explicit announced-versus-explained coverage. |
| [Batch 2](../../docs/content/source-notes/backend-phase140-batch2.md) | Routing, representation, validation, context/layers and identity/ownership boundaries. Full identity curriculum remains 14.4; current examples must still enforce relevant access rules. |
| [Batch 3](../../docs/content/source-notes/backend-phase140-batch3.md) | API contracts, database use, cache and search; transactional/queue/index boundaries link to their owning lessons. |
| [Batch 4](../../docs/content/source-notes/backend-phase140-batch4.md) | Failure handling, bounded retry, shutdown and defensive trust-boundary corrections. Full config/observability/security teaching remains its later home. |
| [Batch 5](../../docs/content/source-notes/backend-phase140-batch5.md) | Resource/performance reasoning, concurrency and full object-storage coverage. |
| [Batch 6](../../docs/content/source-notes/backend-phase140-batch6.md) | OpenAPI and risk-based verification; later live-connection/webhook/shipping lessons remain separate. |

Do targeted primary-document rechecks at the relevant authoring batch: exact RFC/HTTP/error/schema sections, pinned OpenAPI/runtime behavior, PostgreSQL query/transaction/lock/migration/search docs and provider-specific storage/idempotency contracts. Record mutable limits and inaccessible sources honestly. Reuse completed research instead of repeating a broad competitor/video survey or treating another AI summary as verification. Any genuinely new scope outside the 34 families is proposed to the owner first.

#### Checks, completion and cost boundaries

- Run focused content/example checks as each batch lands: expected and wrong results, boundaries, concurrency/time/failure/recovery/compatibility cases appropriate to its claims. Save real commands, pinned versions, content hashes and actual output. A simulated clock/provider demonstrates our model; it does not verify a real provider's guarantee.
- Give every new database example its own applicable execution evidence using disposable local data. The owner's 14.1 PostgreSQL confirmation remains owner-reported evidence for that slice, not a pass for new examples. If the needed runtime/execution is unavailable, record it pending rather than fabricate success or change Atlas/application data.
- Preserve the four 14.1 browser journeys and add targeted coverage for dynamic topics, unknown/unfinished slugs, next/previous, section deep links/history, switching lesson-scoped views, draft isolation/clearing, source/download links and readable diagrams/code/tables. Check representative mechanism pages on desktop/tablet/phone, all available lessons for missing content/links, and both themes/keyboard/reduced-motion behavior where affected. Avoid a Cartesian product of unrelated full-site journeys.
- At combined integration, verify available-topic counts, IDs/source bindings, original idempotency behavior, preserved Notes/SQL/LLD/Roadmaps/progress/Today, scoped client tests and lint/build/SEO. Broaden regression work only for shared changes or actual failures. Technical checks, owner-reported checks, independent review, learner validation and release stay distinct.
- Target at closure: **21 authored available families / 13 outline families**, including the existing B12, after the relevant checks are recorded. Do not claim all 34 topics or the whole Phase 14 complete. Original content stays original and simple-English; no raw transcript publishing.
- Preserve standalone, backend-free operation: no new account/progress/evidence APIs, My Plan scheduler changes, paid AI/service, real payment or required cloud account. Broader Roadmap integration and public Knowledge export/live embeddings remain 14.7; do not silently advance release, indexing eligibility or owner approval. Keep existing noindex/release policy until the owner decides otherwise.
- Update the existing catalogue/source/check records, content register, canonical plan, Current execution, status/handoff and testing log at closure. Record owner review/release decisions accurately. No new master plan or second execution checklist.

**First implementation action when the owner starts this work:** make the existing reader topic-aware, preserve the idempotency regression, then complete Batch A. Continue A–H within the agreed combined workstream, checking each batch before the next; no repeated approval stop is required for routine work already authorised by that future start instruction.

### Corrected worked example — idempotency keys

**Status:** original design/teaching example, not executed payment code or a completed provider integration. Assumed case: one authenticated account intends to pay **INR 500** for one order. A second click/retry for that action reuses its key; paying again intentionally is a different action.

**Problem.** The provider accepts the payment but the response is lost. Retrying blindly could create another charge. A local “in progress” row alone does not settle whether the provider already performed the effect.

**Short answer.** An idempotency key identifies one logical action across retries. The service coordinates that action durably and follows a documented replay/recovery contract. Idempotence concerns the effect of repetition; it does not universally promise an identical HTTP response or exactly-once behavior across independent systems.

**Chosen example contract.** Authorize the caller before looking up or replaying private operation data. Scope the key to `(account_id, operation, idempotency_key)`; derive account identity from authenticated context. Compare a stable representation of the meaningful validated request fields, including order, amount, currency and payee. Do not hash arbitrary raw JSON bytes and confuse field ordering with changed intent. A fingerprint is an implementation detail using established libraries, not a substitute for validation.

```text
Authenticated POST /payments with the same key for one logical action
  -> validate, authorize, derive operation scope and request fingerprint
  -> atomically claim or read a durable operation (chosen store: database)
       different fingerprint -> 409 conflict (this example's API policy)
       completed/terminal    -> return the stored safe result per contract
       running/uncertain     -> 202 + authorized operation-status location
       newly claimed         -> persist intent and stable provider key; commit
  -> call provider outside the short local transaction, using that provider key
       known outcome         -> durably finalize operation and replayable result
       timeout/crash         -> outcome remains uncertain; reconcile, do not charge anew
```

409 for changed intent and 202 for an unfinished operation are explicit example policies, not universal idempotency requirements. A documented wait/retry or another suitable contract may be valid. Store/replay the chosen status/body and safe metadata without replaying sensitive/session headers blindly.

**How to think.** A unique constraint plus an atomic claim is the chosen local coordination mechanism, not the only possible design. Persist the business intent, fingerprint and provider-key mapping before the external call. Guard local state transitions/worker ownership; a lost or expired local claim must not cause a new provider key to be generated. For mutations wholly within one database, coordinate the deduplication record and business mutation in a transaction. A local transaction cannot make an external provider call atomic with our database.

**The important crash window.** If the provider accepts payment and the process crashes before finalizing locally, recovery resumes/reconciles the same operation. Within the provider's documented contract/window, retry with the same saved provider key or query using a supported operation/reference identifier. Do not assume every provider exposes lookup by idempotency key. If the outcome cannot be established safely, keep it uncertain and reconcile/escalate; do not issue a fresh charge just to clear an “in progress” row. A timeout or HTTP 500 alone does not establish that the provider performed no effect; never infer a terminal business failure from that status alone.

**Replay and retention.** Stripe currently documents different API v1 and v2 behavior: v1 saves status/body once execution begins, including some error results; v2 may continue failed/partial work and return an updated result. Those are vendor/version contracts, not our universal definition. Document local and provider retention separately. Twenty-four hours is not a general TTL recommendation. Cleanup, an expired key or a lost cache entry must not erase an unresolved payment intent or imply that repeating the charge is safe. Keep appropriate durable business records; Redis may assist coordination/caching but a bare evictable cache is not a sufficient payment recovery design.

**Where it breaks and planned verification.** These are required checks to implement later, not tests run during this documentation update:

| Scenario | Expected reasoning/state |
|---|---|
| Duplicate request after completion | Same logical effect; authorized replay follows the chosen result contract. |
| Same key, assumed amount INR 900 instead of INR 500 | Changed intent is rejected without another provider call. |
| Two servers claim simultaneously | One local operation owns the action; conflict paths read that operation rather than blindly calling again. |
| Crash before provider call | Resume the saved intent with the same provider key; do not create a new logical action. |
| Provider accepts, local response/finalization is lost | Keep/recover uncertain state and reconcile within provider guarantees; no new charge key. |
| Slow original worker and a recovery worker overlap | Local transitions are guarded; external retry safety still relies on the provider contract, not lease expiry alone. |
| Provider key window expires while outcome is unknown | Reconcile/escalate using durable references; do not assume retry is safe. |
| Different account requests the key/status | Enforce ownership before disclosing or replaying operation data. |

**Try it and change one condition.** Draw the crash point after provider acceptance and list the durable facts needed to recover. Then assume the provider's retry window has expired. **Explained self-check:** reuse the saved operation identity and supported provider references; an unknown outcome requires reconciliation, not a new payment attempt. There is no unconditional cross-system exactly-once guarantee from our unique row.

**Interview follow-ups.** Why is the constraint not enough for external effects? What if a worker loses its claim but its network request is still running? How does recovery change when the provider's deduplication window expires? Expected answers must identify the consistency boundary, uncertain state, durable identity and actual provider guarantees, not repeat a pattern name. See [AWS's atomicity/replay discussion](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) and [Stripe's versioned contract](https://docs.stripe.com/api/idempotent_requests).

### Teaching and verification contract

Implement and release reviewable batches of the agreed curriculum (32-topic baseline plus proposed search/storage additions); do not silently add topics or turn pillars into new master phases. Choose concrete reference stack(s), source versions and runnable fixtures at phase entry. Preserve plain English, technical depth, text alternatives, valid alternatives, changed tasks, applicable failure checks and existing progress. A diagram or successful page render is not executable or learner-outcome evidence.

Record separately: technical/source self-check, actual example execution, independent content review, learner/device validation and publication. No lessons, payment flows or learner outcomes are claimed implemented by this plan update. No live payment/provider calls, new mandatory service, bulk seed or embedding call. Phase 15 validates the retained scope; 12/12A/13 remain removed and are not dependencies.

## F01–F03 My Plan flagship upgrade (Phase 10, baseline work in 0–2)
Inspect planGenerator.js, plan.model.js, planLearning.js, roadmapMilestones.js, StudyReview.jsx, plan routes/controllers/recovery and existing analyzer-plan tests. Reopen MY_PLAN_PLAN, MY_PLAN_COVERAGE_PLAN, MY_PLAN_DEPTH_LEVELS_PLAN and MY_PLAN_LEARNING_AUDIT. Preserve goal/pace/study-style options, rest/light days, 85% planned capacity and existing review allocation, split tasks, known problems, sprint pause/resume, previews, 600-item and 200-attempt historical limits. Confirm exact semantics before editing.

Slice A uses the Phase 0 pilot to fix confusing parts of My Plan. Check that learners can find the next task, explain what fits, and preview a curriculum change without losing progress. Keep advanced settings available. Repeat these checks and missed-day recovery without coaching before closing 10D. The separate homepage and onboarding redesign stays deferred. Slice B: recovery choices protect deadline (defer low-priority work with approval), protect coverage (extend), or increase capacity (explicit temporary availability). Preserve completed/locked tasks, show omitted/deferred work and review debt. No automatic plan mutation. Slice C: prioritize due reviews by recall failure, prerequisite/role importance, age and effort; distinguish short recall from full reattempt; compare existing ladder before tuning. Slice D: optional diagnostic, stable concept evidence, independent variants, misconception tracking, time calibration, role-gap import, practical activity types, sprint and weekly reflection. Slice E: optional maintenance and portable history only after pilot. Do not replace deterministic scheduler with LLM. No unsupported readiness percentage.

Data/API: additive activity types and evidence provenance/version; stable legacy ID map; bounded event retention with reviewed aggregate strategy; existing preview/confirm endpoints and idempotency; inspect exact contracts before naming new endpoints. Test capacity, deadline refusal, protected history, duplicate events, concurrency, temporary availability, revision debt, partial evidence and migration. Reuse documented 84/288 scenario tests and historical matrices; run rather than assume pass. Gate: no unexplained baseline regression, measured usability and workload, owner-approved tuning. F01–F03 research rationale in master plan.

## F04 Project Ideas v2 (Phase 10B)
Inspect client/src/pages/project/AIProjectIdeas.jsx, server/src/modules/project/{project.controller.js,project.model.js,project.validators.js}, shared AI service and existing routes/tests. Preserve quick generation, saved IDs, history, deletion, stack/domain/custom notes and beginner/intermediate/advanced. Proposed modes Quick Idea, Engineering Blueprint, Skill Gap Project, Interview/Portfolio Project share one schema and generator; last two are optional context presets, not separate services. Optional inputs role, experience, existing/missing skills, hours, objective, budget, team size. Six internal complexity levels foundation/application/professional/advanced/systems/engineering tradeoffs; preserve three public options. No forced microservices.

Blueprint fields: problem/audience, learning goals, MVP/exclusions/extensions, functional/nonfunctional requirements, stack rationale/alternatives, architecture/data flow, entities/constraints, API contracts, ordered milestones, engineering challenges, tests/acceptance, local/free deployment, documentation, evidence to collect, progressive defense. Effort ranges with assumptions, not promises. Example inventory reservation: prevent overselling via database invariants, idempotent retry, concurrent tests; Redis optional read cache, not source of truth. No full solution by default. Beginner scope proportional.

Deferred workspace scope (not required in the standalone Quick Idea/Blueprint slice): discover/design/build/verify/document/defend; milestone states self-reported vs verified, dependencies and acceptance evidence. Preserve old project records with optional versioned fields; user explicitly imports milestones to existing planner preview, no silent schedule growth. Role Analyzer passes selected skill gaps, roadmaps pass concept IDs; no raw resume by default. Resume guidance only actual measured achievements; project defense reuses career rubric. UI overview/design/build/interview tabs, responsive diagrams, keyboard navigation and export proposal. Curated briefs usable without AI. Automated GitHub verification conditional on permissions, sandbox/security and cost; no arbitrary hosted execution.

Build and benchmark the core blueprint on the Phase 2A contracts, retain workspace milestones and preview import as deferred scope requiring a separate phase-entry decision. The standalone generator/blueprint does not depend on either. Add visual-roadmap and Analyzer inputs after their respective releases. Evaluate evidence and defense before conditional verification. Validate semantic quality, bounded fields, uncommon stacks, duplication, provider consistency, lock/idempotency, quota deletion behavior, ownership, old records, failure fallback. Existing hourly/daily limits and Gemini/Groq cascade retained. Gate benchmark reviewed, old quick mode regression passes, no mandatory cost. No claim of globally unique ideas.

## F05 Role Analyzer (Phase 10A)
Inspect analyzer.service.js, analyzer.controller.js, resume.service.js, skills.service.js, interviewReport.model.js, routes and analyzer-plan tests. Preserve hybrid extraction + deterministic score, quote checks, reference validation, met/partial/missing, questions/followups, coding topics, plan completion and history. Reopen ANALYZER_BENCHMARK; finish independent labels and held-out evaluation before tuning. Expose input truncation and score explanation, distinguish missing resume evidence from missing skill, validate surrounding context and compound requirements, allow corrections with provenance, transferable skills and uncertainty. Preserve historical reports/version scores. Separate immediate interview sprint from long-term development. Reuse existing import mechanism and preview/confirm; selected gaps map to stable skills and project/assessment recommendations. Test repeatability, false reassurance, PDF failures, prompt injection, access/deletion, privacy, old reports and partial mappings. Raw resume not stored per historical inspection, but retained quotes/JD and provider text may identify users; verify actual data flow. Gate benchmark, transparent limits, no ATS/hiring guarantee.

## F06 Roadmaps interaction specification (Phase 8)
Graph and list are projections of one canonical DAG. Preserve all nine/83 steps and existing resources. Desktop zoom/pan, fit/reset, search with focus, expand/collapse groups, clickable node detail, prerequisite highlighting, role/skill/interview filters, essential/optional depth, progress and next action. Mobile default sequential view with optional graph; keyboard traversal, visible focus, text equivalents, reduced motion, no color-only state. Node detail: why, prerequisites, effort, depth, exact links, checkpoint, evidence and add-to-plan preview. Persist view preferences separately from competency. No forced completion of every branch; explicit deferred/unavailable nodes. Test cycles, missing refs, stable layout, deep links, migration, mobile gestures, accessibility and large graphs. Library choice conditional on license, bundle and prototype; no roadmap.sh asset copying.

## F07 Knowledge Engine and Ask (Phase 10C)
Inspect knowledge.routes.js, retriever.js, knowledge.ask.service.js, RAG_KNOWLEDGE_PLAN and KNOWLEDGE_BENCHMARK. Preserve Atlas vector, cosine fallback, text search, citation validation, cache, abstention and extractive fallback; public search notes/roadmaps/behavioral, Ask notes-only until approved expansion. Versioned corpus pipeline for verified DSA/SQL/LLD/HLD/DebugLab explanations/roadmaps, final JS/TS/backend when published. Exclude hidden solutions and private resumes/projects/plans. Measure in-memory scaling, embedding failure, v0 cache fallback, threshold calibration and answer entailment. Stage index, validate, switch alias, rollback. Assessment help intentional and evidence marked assisted. Gate held-out answer correctness and retrieval, no private leakage, quota isolation.

## F08 Shared infrastructure and dashboard (Phases 2, 10D)
Inspect ai.service.js, aiBudget.js, the Redis plan, auth rollout in HANDOFF.md, TESTING.md, route inventory and dashboard. Preserve provider retry/timeout/circuit breaker and reserves; validate missing/invalid configuration, multi-instance fallback, quota ledger and deletion semantics. Essential learning remains available during outages; no background AI by default. Dashboard proposes a neutral Overview linking to the authoritative study action, with bounded summaries and independently handled failures. Project milestone tracking stays deferred; preserve saved ideas/reports and old tab links. My Plan owns execution/scheduling. Preserve navigation, command palette, profile, theme, auth/recovery, privacy/terms, SEO and error states. Test account isolation/deletion, logs, cache, race conditions, mobile, accessibility, performance and deployment limits. Coach/Campus/Autopilot/event-driven work conditional after reconciliation; do not add broker or new service without demonstrated need.

## F09 Competitive validation and learner pilot (Phases 0, 10, 15)
Scenario suite: first placement, experienced switcher, seven-day interview, missed three days, temporary workload, revision backlog, known topic, hint-assisted solve, role gap, project milestone, provider outage. Compare current PrepStack with accessible competitor flows using same inputs; record date, access tier, evidence and unknowns. Paid hands-on testing not mandatory; do not claim absent features. Start the existing two-week learner pilot in Phase 0 after the live check. Include placement students and job switchers. Compare a later Phase 10D cohort against that baseline and expand to the proposed 30 learners only if the study can support it. Measure governance metrics and interview feedback. Prioritize actual pain, not feature parity. Preserve original research and decision records.

## Approved product extensions

The [approved feature allocation](PREPSTACK_MASTER_ROADMAP.md#approved-feature-allocation) includes the twelve owner-selected ideas. Use its placement and scope when reconciling earlier conditional wording.

- Build the Skill Graph and evidence conventions in 2A. Apply the shared record to each verified activity batch in Phases 3–6 and later modules.
- Phase 10D owns time calibration, the skill evidence summary and core Autopilot. Use the existing scheduler for progress, reviews and recovery. Put explanations and controls in the relevant Plan, Reviews or evidence views.
- Phase 10C owns task-grounded help. Retain stage-specific hint and solution eligibility.
- After stable 10D scheduling, ship calendar export and an in-app weekly summary. Treat the exported calendar as a snapshot and test timezone handling and repeat imports. Add reminder delivery with explicit opt-in, quiet hours, unsubscribe and safe retries.
- After 10C and 10D pass their checks, add AI Coach with one validated next-action preview, accurate evidence language and existing quota controls. Record which private context the learner authorizes.
- After the Phase 15 core release, implement Browser Companion with user-triggered logging, narrow permissions and the shared progress API. A manually reported solve remains self-reported.
- Run Campus as a later product extension with one consenting cohort and mentor. Verify membership, learner-selected sharing, revocation, isolation and deletion before expansion.

Each extension uses the existing phase entry, acceptance and verification process. The master roadmap remains the place to change placement and dependencies.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_COVERAGE_MATRIX.md](CONTENT_COVERAGE_MATRIX.md)
- [CONTENT_GOVERNANCE_STANDARD.md](CONTENT_GOVERNANCE_STANDARD.md)
- [CONTENT_UPGRADE_MASTER_PLAN_V2.md](CONTENT_UPGRADE_MASTER_PLAN_V2.md)
- [PREPSTACK_MASTER_ROADMAP.md](PREPSTACK_MASTER_ROADMAP.md)

Revision 3 preserves the prior planning text (except explicitly corrected unsupported counts) and incorporates subsequent flagship and competitor research from the conversation. No fresh repository/source audit, test execution or live benchmark was performed during packaging. Proposed targets require approval and baseline reconciliation.

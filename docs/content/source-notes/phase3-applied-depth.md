# Phase 3 applied-depth follow-up: sources and verification

Status: technically self-checked, 23 December 2026; independent human review and approved publication pending. Owner requested closing applied-depth gaps across DBMS, OS, Computer Networks and Java OOP, preserving simple English and avoiding bloat. This follows the targeted assessment; it does not claim a common official MAANG certification.

## Research before authoring

Official guidance read in this session: [Amazon fundamentals](https://atoz.amazon/en-gb/jobs/hiring-process/interview-prep/software-development-topics), technical-topic introduction (apply knowledge rather than memorizing); [Amazon SDE-II](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii), coding/design expectations (robust, tested implementations and edge cases); [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html), problem solving/design/coding/testing and role-dependent technical areas. These support exercises and reasoning, not specific question-frequency claims. Google's publicly hosted internship PDF is marked 2018 and is historical context only. Third-party Meta guide copies were not counted as verified current first-party guidance. Research delegation was unavailable; the primary agent performed these source reads and the content assessment.

All 306 revised topic headings were enumerated before this follow-up. Close reads of key lessons found useful technical explanations but uneven connected application: EXPLAIN has a brief scan example; OS queue/condition rules are separate; network diagnosis is compact; OOP patterns mostly use isolated toy examples. Preserve those explanations and add guided transfer, not another glossary.

## Bounded scope and source routing

Keep 66 sections, 461 topics, 330 quiz answer positions and all identities. Add one compact self-check ladder per revised section (43), with a prompt, expected reasoning and a changed requirement. Add three connected cases per subject inside existing topic examples so the current Knowledge chunker includes them. Do not add a new UI, parser field, course or dependency. Follow-ups build on existing subject source records; new case authorities are below.

| Case | Destination | Primary sources actually read / boundaries |
|---|---|---|
| DBMS plan investigation | dbms-advanced-concepts / Reading a query plan with EXPLAIN | [PostgreSQL 18 EXPLAIN](https://www.postgresql.org/docs/18/using-explain.html), plan nodes, estimates/actuals, loops, BUFFERS and caveats. Data/results are original disposable fixtures; no invented speed multiplier. |
| DBMS ranking with ties | dbms-sql / Window functions | [PostgreSQL 18 window tutorial](https://www.postgresql.org/docs/18/tutorial-window.html), row_number, ordering and outer filtering; [window functions](https://www.postgresql.org/docs/18/functions-window.html) for rank/dense_rank contracts. |
| DBMS last-item race | dbms-concurrency-control / Optimistic concurrency and safe retries | [PostgreSQL 18 Read Committed](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED), concurrent UPDATE predicate re-evaluation; scoped row invariant, not a cross-row/side-effect proof. |
| OS bounded work queue | os-synchronization / Monitors and condition variables | [Python Condition objects](https://docs.python.org/3/library/threading.html#condition-objects), shared lock, wait/reacquire, predicate loop and notify_all; [OSTEP condition variables](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf), wait/notify reasoning. Python 3 library model, not a benchmark or claim of kernel/POSIX conformance. |
| OS memory investigation | os-virtual-memory / Memory mappings, allocation and page-fault types | Existing Phase 3.2 mmap/getrusage/proc source routes. Given snapshots are explicitly fictional; infer the next observation rather than diagnose a leak from one number. |
| OS replace-file durability | os-file-systems-disk / Crash consistency and journaling | [Linux fsync](https://man7.org/linux/man-pages/man2/fsync.2.html) and [rename](https://man7.org/linux/man-pages/man2/rename.2.html), file versus directory persistence and atomic replacement limits. No power-loss claim. |
| CN unknown retry outcome | cn-transport-layer / Deadlines, retries and keepalive | [RFC 9110 section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2), non-idempotent retries require a semantic guarantee. Key/replay/conflict rules are this fictional API's chosen contract, not an RFC-mandated deduplication design. |
| CN incident timeline | cn-key-flows / Diagnosing a slow or failed request | [RFC 9110 section 15.6.5](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.5), gateway timeout meaning; existing source/depth routes for connection/application boundaries. Assumed event arithmetic, not a real network latency measurement. |
| CN representation/private cache | cn-http-https-tls / Caching | [RFC 9110 conditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2), [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), private/no-cache/Vary rules; fake test-user identity is not production authentication. |
| OOP small order model | oops-interview-questions / Composition against inheritance | JLS 25 classes/records; [List.copyOf](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/List.html#copyOf(java.util.Collection)); [Math exact arithmetic](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Math.html#addExact(long,long)). One assumed currency using integer cents; local thread-confined model, no payment/persistence/refund guarantee. |
| OOP subscription lifecycle | oops-design-patterns / Observer | JLS 25 lambda capture and exceptions; [List.copyOf](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/List.html#copyOf(java.util.Collection)); [LinkedHashMap](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/LinkedHashMap.html) encounter order. Snapshot/error/unsubscribe rules are explicit exercise design choices, not universal Observer rules. |
| OOP state versus delivery failure | oops-solid-principles / Dependency inversion | Existing Martin/JLS source routes; connect the two checked programs without inventing a distributed transaction. Durable delivery/outbox implementation stays in later design modules. |

Freshers should explain and trace the base case; experienced learners should implement a change, preserve invariants and defend failure/ownership policy. The self-check guides are original practice, not recalled proprietary interview questions. All disputed changes are versioned in the content register before completion. Existing topic identities and quiz answer indices must remain.

## Execution and preservation results

All 12 worked cases and all 43 practice ladders are present in retrievable topic chunks. No section/topic or quiz item was added or removed. Definitions, why/failure fields and all earlier example text are preserved, as are 461 assigned topic identities, 330 full quiz items, navigation/lastChecked metadata, all 660 Knowledge IDs and all 23 HLD source snapshots. The register retains 1,439 active field/section checks and archives 419 previous versions with their original evidence. Three invalid changed-register states are rejected; human review/release holds remain.

Executable evidence:

- [DBMS runner](../checks/dbms-depth-check.py) / [actual output](../checks/dbms-depth-check-output.txt): 21 checks, PostgreSQL 18.7, exact new SQL fences, actual plans/buffers/timings, tied rankings with a fresh dataset, and two owned sessions with observed blocking under both commit/rollback. Complete measured plans are retained in ignored .tmp/phase3-depth/dbms-depth-plans.json. Temporary tables use local buffer counters; observed timings are not a speed guarantee.
- [OS runner](../checks/os-depth-check.py) / [actual output](../checks/os-depth-check-output.txt): 807 assertions, 80 capacity/worker/workload combinations, exact Python lesson, invalid inputs, predicate re-wait after a false notification, blocked producer closure and drain semantics. Observed runtime: Python 3.13.5/Windows. Source-reviewed memory/rename/fsync cases are not claimed as new Linux/power-loss experiments.
- [Networking runner](../checks/cn-depth-check.py) / [actual output](../checks/cn-depth-check-output.txt): 79 checks, actual owned loopback HTTP lost-reply/replay/conflict and representation validation, plus 55 fresh fictional deadline traces. No real authentication, durable deduplication or complete cache implementation.
- [Java runner](../checks/oops-check.cjs) / [current actual output](../checks/oops-check-output.txt): 177 cases, all 71 current Java fences, including 175 retained cases, two new complete programs and their contract harnesses. Includes 120 fresh price/quantity inputs and registration/removal/error/state-delivery cases. Compiler/runtime Oracle JDK 27; normal source target --release 21, existing version-specific cases as recorded, no preview or native Java 21/25 runtime claim.

Final relevant server run 191 tests/33 suites; full server 1,243/235, zero failures/skips; client 224/18, lint, build and SEO (103 pages, 93 indexable, no SEO warnings) pass. All 43 lesson browser journeys pass at four widths, including 306 headings and 215 correct quiz answers; selected DBMS desktop and OOP phone captures were inspected. These checks establish scoped functionality, not learner mastery or an employer endorsement. [Full verification and limits](../../../TESTING.md#phase-3-applied-depth-follow-up). No additional whole-server run was performed after documentation-only edits.

## Knowledge re-sync

Local artifacts were rebuilt with the existing server commands:

```powershell
npm run build:knowledge-manifest
npm run build:seo-content
```

All 660 IDs remain. New/changed text changes embedding keys and the computed corpus fingerprint; an unchanged ID manifest alone is not evidence of live vector synchronization. Permanent regressions now choose an actual worked-case chunk in every revised subject, simulate stale text and a missing topic in disposable MongoDB, then verify dry-run/full restoration, exact corpus version/count, keyword retrieval for both restored chunks and zero-embedding replay. Synthetic vectors exercise ingestion, not semantic-model answer quality.

Independent human review and explicit release approval remain pending. After approval, use the backed-up approved content and release database:

```powershell
npm run seed:notes
npm run seed:knowledge -- --dry-run
npm run seed:knowledge
```

Inspect counts before provider ingestion, finish incremental re-seeding, verify corpus/cache invalidation and representative DBMS/OS/CN/OOP retrieval/Ask citations, and record the deployed revision. These are release instructions, not commands executed in this batch. No paid provider call, application .env, production seed, deployment, staging, commit or push occurred.

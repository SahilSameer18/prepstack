# SQL Phase 5.0 — research and technical source ledger

**Checkpoint: 29 December 2026. Phase 5.0 complete: research/audit/approved-UI planning only.** PostgreSQL **18** is the fixed teaching baseline. The `/18/` links below were opened and their relevant sections read during this research; `/current/` is deliberately avoided. Two MySQL **8.4** pages were read only for material portability warnings. This ledger supports the existing SQL plan; it is not another curriculum, an implemented course, a query execution record or publication approval.

Audience: placements through engineers with roughly four years of experience. The depth choices and original follow-up prompts below are editorial recommendations, not measured interview frequency, employer requirements or evidence of learner readiness. Teach the normal query first, then one concrete counterexample at a time. Define **row grain** as what one result row represents before introducing the technical label.

## Opened primary-source register

| ID | Version and source | Sections actually used | Planned modules |
| --- | --- | --- | --- |
| P01 | [PostgreSQL 18: SELECT][P01] | Processing, DISTINCT, set operators, ordering, LIMIT/FETCH | 1, 6, 10 |
| P02 | [PostgreSQL 18: Table Expressions][P02] | Join types, ON versus WHERE, WHERE, grouping | 2, 3, 4 |
| P03 | [PostgreSQL 18: Subquery Expressions][P03] | EXISTS, IN, NOT IN, ANY/ALL | 2, 5 |
| P04 | [PostgreSQL 18: Aggregate Functions][P04] | COUNT, SUM, empty input, ordered aggregates | 3 |
| P05 | [PostgreSQL 18: Window Functions][P05] | Ranking, LAG/LEAD, peers and frames | 7, 10 |
| P06 | [PostgreSQL 18: WITH Queries][P06] | Recursive evaluation, cycles, materialization | 8, 10 |
| P07 | [PostgreSQL 18: Date/Time Functions][P07] | Timestamp comparison, interval/DST behavior, AT TIME ZONE | 9 |
| P08 | [PostgreSQL 18: Date/Time Types][P08] | Timestamp input/storage/display and named zones | 9 |
| P09 | [PostgreSQL 18: INSERT][P09] | ON CONFLICT, arbiters, excluded, RETURNING | 11 |
| P10 | [PostgreSQL 18: EXPLAIN][P10] | Estimated costs, ANALYZE execution and side effects | 12 |
| P11 | [PostgreSQL 18: Multicolumn Indexes][P11] | B-tree leading columns and skip scan | 12 |
| P12 | [PostgreSQL 18: Transaction Isolation][P12] | Read Committed, Repeatable Read, Serializable, sequences | 13 |
| P13 | [PostgreSQL 18: ALTER TABLE][P13] | Default lock strength; NOT VALID and validation | 14 |
| P14 | [PostgreSQL 18: CREATE INDEX][P14] | Expression indexes, uniqueness, concurrent build and failure | 11, 12, 14 |
| M01 | [MySQL 8.4: JOIN Clause][M01] | Supported join grammar | 4 portability note |
| M02 | [MySQL 8.4: INSERT ON DUPLICATE KEY UPDATE][M02] | Unique-key conflict behavior and multiple unique indexes | 11 portability note |

## Fourteen-module claim and depth map

### 1. Fundamentals: input rows, output rows and duplicates

`SELECT ALL` preserves duplicates by default; `DISTINCT` compares selected output rows. Explain logical processing separately from physical execution. [P01][P01]

**Original follow-up to develop:** state the intended result grain, identify its key, and explain whether repeated customer names are erroneous duplicates or valid different customers. Require declared keys and made-up inputs labeled as assumptions.

### 2. Expressions and NULL: filtering needs true

`WHERE` keeps true conditions and discards both false and unknown/NULL. Do not describe unknown as false in all contexts. Establish NULL tests and truth tables before combining predicates. [P02][P02] A nullable membership input needs a separate counterexample: `NOT IN` can return NULL when there is no equal match but the right side contains NULL; it is not a general substitute for an anti-join. Empty right-side results also matter. [P03][P03]

**Original follow-up to develop:** reason through matching, nonmatching, missing and empty cases before changing a predicate. The coordinating addendum below covers conditional, mathematical, text and type sources. During authoring, bind the exact lesson claims and executed cases to these references rather than treating a source list as verified lesson output.

### 3. Grouping and aggregation: count the intended thing

Grouping changes the result grain; `WHERE` filters input rows and `HAVING` filters groups. [P02][P02] `COUNT(*)` counts rows; `COUNT(expression)` counts non-NULL inputs. `SUM` and `AVG` use non-NULL inputs; an empty-input `SUM` is NULL, not zero. A replacement such as `COALESCE` is a business interpretation, not proof there were matching rows. Order-sensitive aggregates need ordering inside the aggregate when ordering matters. [P04][P04]

**Original follow-up to develop:** preserve a customer with no orders, distinguish no orders from orders whose amount is missing, and detect totals inflated by joining two child collections. Verify expected counts from fixture arithmetic before writing the query.

### 4. Joins: matching, row multiplication and preserved rows

A join returns matching combinations, so multiple matches can multiply rows. A left join adds a NULL-extended row when the right side has no match. A right-side restriction in `ON` affects matching; the same restriction in `WHERE` can remove the preserved row. Teach this with the intermediate rows visible, rather than claiming predicates are freely movable. [P02][P02]

**Original follow-up to develop:** trace two independent one-to-many joins; compare filtering before aggregation with filtering after the outer join; identify a nonnullable right-side key for detecting absence.

**Dialect boundary:** MySQL 8.4's documented grammar has INNER/CROSS and LEFT/RIGHT forms, without a FULL OUTER JOIN form. A PostgreSQL FULL JOIN exercise needs a clearly marked portability note, not silently incompatible SQL. [M01][M01]

### 5. Subqueries: membership, existence and correlation

`EXISTS` tests whether any row is returned; correlated subqueries can refer to the outer row. Unlike a matching inner join, an existence test does not multiply an outer row when several inner rows match. Do not assume every subquery runs to completion or add side effects to it. [P03][P03]

**Original follow-up to develop:** compare `NOT EXISTS` with nullable `NOT IN` using explicit matching rules. A rewrite must preserve how missing keys should behave; syntax alone does not establish equivalent business meaning. Avoid universal claims that joins are faster than subqueries; plan comparison belongs in module 12.

### 6. Sets: complete rows and duplicate policy

`UNION`, `INTERSECT` and `EXCEPT` remove duplicates by default; `ALL` changes multiplicity. `INTERSECT` binds more tightly than `UNION`. Set operations compare complete rows. [P01][P01]

**Original follow-up to develop:** specify whether the question concerns unique people, event rows or repeated occurrences; show the result grain before choosing UNION or UNION ALL. Authoring must add fixture checks for compatible columns, NULLs and repeated rows rather than relying on unique toy inputs.

### 7. Windows and frames: ordering is part of the question

`ROW_NUMBER`, `RANK` and `DENSE_RANK` answer different tie questions: numbering rows, ranking with gaps, and ranking peer groups without gaps. `LAG`/`LEAD` look relative to the partition order. With ordering, the default frame reaches through the current row's last peer, which can surprise running totals and `LAST_VALUE`. Use an explicit `ROWS` frame for the intended row-by-row calculation; use the full partition frame when that is the actual question. PostgreSQL's relevant value/offset functions respect NULLs; `IGNORE NULLS` is not implemented. [P05][P05]

**Original follow-up to develop:** decide whether top-N means exactly N rows or all tied ranks; add a stable tiebreaker for numbering, while keeping the business tie definition separate for ranking. Check repeated sort values, one-row partitions and missing preceding rows.

### 8. Recursive CTEs: progress, stopping and cycles

A recursive CTE has a starting term and a recursive term, evaluated using a working set. `UNION` removes duplicate complete rows; it does not automatically solve every graph cycle when fields such as depth change. Explain a path/visited-key guard or PostgreSQL's `CYCLE` clause. Ordering the final result is separate from how recursion is evaluated. [P06][P06]

**Original follow-up to develop:** follow a small reporting hierarchy, then add an orphan, repeated path and cycle. Require an explicit termination argument; a depth cap alone changes the requested result and must be stated as an assumption.

### 9. Dates and time zones: instants versus local clocks

PostgreSQL `timestamp` means without time zone. `timestamptz` stores an instant internally in UTC and displays it using the session time zone; it does not retain the original zone name. A time-zone indication can be ignored when the value has already been typed without time zone. Named zones can describe daylight-saving rules; fixed offsets cannot describe an entire changing local calendar. [P08][P08]

Calendar-day arithmetic can differ from elapsed-hour arithmetic across daylight-saving changes. `AT TIME ZONE` has different results depending on whether its input already represents an instant. Mixing timestamp types can bring session-zone assumptions into comparisons. [P07][P07]

**Original follow-up to develop:** define the reporting zone, derive both local-midnight boundaries in that zone, and use a half-open instant range (`>= start`, `< next_start`). Explain the boundary choice; do not invent an end-of-day fractional second or assume every local day is a fixed elapsed duration. These are proposed fixture cases, not executed results.

### 10. Advanced query patterns: combine earlier reasoning

Cover top-N per group, latest record, gaps/islands, retention/funnels and pagination as compositions of the earlier tools. Ordered LIMIT needs unique ordering for predictable selection. [P01][P01] For ordinary non-recursive side-effect-free CTEs, PostgreSQL can fold the query into its parent; a singly referenced one is normally folded. `MATERIALIZED`/`NOT MATERIALIZED` affect this choice. Do not teach “CTE always creates a stored temporary result.” [P06][P06]

**Original illustrative pagination assumption, not executed:** ascending, immutable, non-NULL `created_at` and unique `id`; order by both, and continue after the last pair using `created_at > :t OR (created_at = :t AND id > :id)`. This follows the chosen lexicographic order. Mixed directions and NULLs require a changed predicate. A cursor does not freeze the dataset; mutable sort keys or changing snapshots require a stated consistency policy. [P01][P01] [P12][P12]

### 11. DML and upsert: constraints arbitrate conflicts

PostgreSQL `ON CONFLICT DO UPDATE` uses a supported unique arbiter and guarantees an atomic insert-or-update outcome absent an independent error. It is not a replacement for every business invariant. `excluded` supplies the proposed row; `RETURNING` reports rows actually inserted/updated. A single upsert cannot affect the same existing row repeatedly: duplicated proposed conflict keys can cause a cardinality error. [P09][P09] Unique indexes normally treat NULLs as distinct; `NULLS NOT DISTINCT` changes that policy. [P14][P14]

**Original follow-up to develop:** contrast read-then-insert with two concurrent callers and a declared unique key; separate deduplication, additive updates and overwrite policies. Confirm the intended key and NULL policy before proposing SQL.

**Dialect boundary:** MySQL's `ON DUPLICATE KEY UPDATE` responds to a UNIQUE/PRIMARY KEY conflict and has a documented warning about multiple unique indexes. It is not a text substitution for PostgreSQL's explicit conflict-target contract. [M02][M02]

### 12. EXPLAIN and indexes: measure a real plan

`EXPLAIN` shows estimated strategy; estimated costs are planner units, not milliseconds. `EXPLAIN ANALYZE` executes the statement and adds actual statistics. Mutations and other side effects still happen. A rollback can contain ordinary transactional changes, but sequences are not rolled back; do not promise universal harmlessness. Use a disposable fixture. [P10][P10] [P12][P12]

Multicolumn B-tree leading equalities and the first range restriction affect scan bounds. Avoid the absolute claim that an index is unusable without its first column: PostgreSQL 18 can use skip scan when it estimates that beneficial. Read the actual plan instead. [P11][P11] Expression indexes also mean “a function on a column can never use an index” is too broad. [P14][P14]

**Original follow-up to develop:** compare estimated/actual rows and scan/join choices on representative fixtures; explain why an index may lose to a scan. No speedup numbers, runtime claims or sample plans have been measured in Phase 5.0.

### 13. Transactions: name the actual isolation contract

PostgreSQL defaults to Read Committed: successive statements can see different committed snapshots. Read Uncommitted behaves like Read Committed. PostgreSQL Repeatable Read prevents phantoms but can still permit serialization anomalies. Serializable protects the committed result by aborting conflicting work when needed; applications must retry the whole transaction. Sequence advances survive rollback. These are PostgreSQL behavior claims, not universal descriptions of every database. [P12][P12]

**Original follow-up to develop:** write a two-session interleaving for check-then-write, state the invariant, then choose constraints, a suitable atomic statement, row locking or serializable retry based on that invariant. Do not label a design “race free” solely because it uses BEGIN/COMMIT. Actual locking/deadlock examples require a further primary locking-source pass and controlled execution.

### 14. Migrations: operation-specific locks and recovery

`ALTER TABLE` normally takes ACCESS EXCLUSIVE unless a subcommand documents a weaker lock; combined actions take the strongest required lock. `NOT VALID` can defer existing-row checks for supported constraint types while enforcing subsequent writes; in PostgreSQL 18 that includes foreign-key, CHECK and not-null constraints. It is not a general option for every constraint. [P13][P13]

`CREATE INDEX CONCURRENTLY` permits normal writes but needs additional work/waits, cannot run inside a transaction block, and can leave an invalid index on failure. A failed concurrent unique build can still enforce uniqueness. “Concurrent” does not mean no waits or no load. [P14][P14]

**Original follow-up to develop:** reason through additive schema change, bounded backfill, verification, validation and eventual cleanup with old/new application compatibility. Treat that sequence as a recommended exercise design; choose the exact SQL only after checking locks, table size, constraints and restart behavior. No migration has been run here.

## Acceptance evidence to collect during implementation

Use original fixtures and compare complete expected rows, their multiplicity and ordering where promised. Include empty input, NULLs, duplicate names/keys, unmatched rows, tied timestamps, repeated paths/cycles and local-calendar boundaries. Performance fixtures must be large/varied enough for the question, with versions and plans saved; tiny fixtures cannot establish production speed. Concurrent cases need a recorded two-session schedule and outcomes, not one successful serial run. These are recommended verification tasks; none are execution evidence yet.

Before learner publication, extract location-specific claims into the existing content register, bind sources/checks to the actual lesson versions, execute every runnable teaching query and mutation example in an isolated PostgreSQL 18 fixture, and retain independent content review and learner review as pending until they happen. No install, service, paid provider, remote SQL runner, application code, production database, ingestion or publication is authorized by this ledger.

## Interview evidence and existing-content audit

The coordinating pass completed the evidence and audit below. The sole execution plan remains [SQL Phase 5](../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#sql-phase-5), tracked in [Current execution](../../../BUILD_CHECKLIST.md#current-execution). No second SQL master plan is introduced.

### Additional primary checks

Seven more PostgreSQL 18 pages were opened by the coordinating pass. Together with the register above, this is **23 technical primary pages**, not 23 interview reports.

| ID | Opened primary source | What changes in the teaching plan |
|---|---|---|
| P15 | [Conditional expressions](https://www.postgresql.org/docs/18/functions-conditional.html) | Teach CASE, COALESCE and NULLIF explicitly. Do not promise that a CASE arm shields every invalid constant from planning-time evaluation. Explain a zero-denominator policy before calculating a percentage. |
| P16 | [Mathematical operators](https://www.postgresql.org/docs/18/functions-math.html) | Integer division truncates; choose numeric operands before calculating a ratio. Distinguish exact numeric/money assumptions from approximate floating-point results. |
| P17 | [String functions](https://www.postgresql.org/docs/18/functions-string.html) | Introduce trimming, case conversion and text operations with defined requirements. A nonblank contact field is not proof of a valid email address. Rename the illustrative catalogue item to **Missing contact details** when authoring; do not promise a universal email validator. |
| P18 | [UPDATE](https://www.postgresql.org/docs/18/sql-update.html) | A joined update needs at most one source match per target; otherwise the source row used is not reliably predictable. Include affected-row and resulting-state checks for write exercises. |
| P19 | [SQL expressions and casts](https://www.postgresql.org/docs/18/sql-expressions.html#SQL-SYNTAX-TYPE-CASTS) | Teach explicit casts and expression meaning; a string literal’s initial type resolution is not the same as an arbitrary value being safely convertible. |
| P20 | [Pattern matching](https://www.postgresql.org/docs/18/functions-matching.html) | Teach LIKE wildcards/escaping with a stated case requirement; label PostgreSQL-specific ILIKE instead of calling it portable SQL. |
| P21 | [Numeric types](https://www.postgresql.org/docs/18/datatype-numeric.html) | Distinguish exact numeric from floating-point approximation; declare numeric scale, precision and rounding expectations in fixtures. |

### Interview and learner evidence

Accessed **29 December 2026**. Employer guidance is authoritative about that employer's stated process, not a universal syllabus. Candidate/interviewer posts are unverified qualitative signals. Role and experience are retained to avoid transferring a senior analytics interview standard to every campus SDE applicant. No protected interview task is copied into the planned original exercises.

| ID | Source and status | Observation used / limit |
|---|---|---|
| I01 | [Amazon software-development topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics), official, undated | Lists databases among SDE preparation areas and emphasizes applying knowledge; asks candidates to confirm role-specific subjects with the recruiter. Does not establish a universal SQL round or question-frequency ranking. |
| I02 | [Amazon BIE preparation](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer), official, undated | Explicit SQL assessment and analytical/requirements skills support a deeper analytics lens. BIE is not interchangeable with SDE; its assessment format is not imposed on all PrepStack learners. |
| I03 | [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html), official, undated | Clarifying ambiguity, implementing a solution and checking edge cases support a predict → query → verify → explain workflow. General engineering guidance, not a Microsoft SQL topic list. |
| I04 | [Monzo Analytics Engineering](https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo), employer guide, 25 May 2026 | Connects transformations/models to usable data, decisions and downstream consequences. Useful for defending assumptions and data quality; not evidence of entry-level MAANG SQL requirements. |
| I05 | [Visa campus account](https://www.geeksforgeeks.org/interview-experiences/visa-interview-experience-on-campus-4/), unverified candidate account; updated 23 July 2025 | Reports SQL, normalization and project/database discussion for a campus full-time application. Event year is not established by the update date. Coverage signal only. |
| I06 | [Ciena SDE-1 account](https://leetcode.com/discuss/post/7669614/), anonymous; displayed 19 March 2026, fresher/2025-graduate tags | A salary question becomes a distinct-value question, with a write operation also discussed. Supports explicit tie semantics and safe data-changing practice, not copying the reported questions or asserting company-wide requirements. |
| I07 | [Spinny SDE-1 account](https://leetcode.com/discuss/post/7296411/), anonymous; 24 October 2025, reports one year of internship experience | Joins, aggregation and query optimization alongside project/schema discussion support connecting query correctness to a backend service. Reported outcome/pay are not used as proof of preparation effectiveness. |
| I08 | [Optum SDE-1 account](https://leetcode.com/discuss/post/6596203/optum-sde-1-java-full-stack-hyderabad-ma-8bab/), anonymous; March 2025 title, posted 30 March / updated 12 June, reports 1 year 10 months | Aggregation and project migration discussion support explanations plus changed data/verification, not a syllabus limited to syntax puzzles. |
| I09 | [r/SQL interviewer discussion](https://www.reddit.com/r/SQL/comments/kb4uo5/people_who_do_interviews_what_are_your_go_to_sql/), unverified community discussion; displayed about six years old | Responses disagree about junior expectations and discuss accepting alternative correct approaches. Use clear English/examples and semantic result checking; do not adopt the opening post's blanket performance claim about correlated subqueries. P06/P10 guide technical verification. |

**What this sample supports:** distinguish shared query fundamentals, backend operational depth, and SQL-heavy analytics depth. Teach assumptions, row grain, a counterexample, a fresh variation and an explanation. **What it does not support:** a percentage of MAANG coverage, every company's current interview format, a universal years-of-experience cutoff, or a claim that 25 exercises guarantee an offer. There is no balanced sample of every MAANG employer or every 2–4 YOE role; deeper expectations below are reasoned curricular targets, not measured prevalence.

Sources found but **not** used as fully read supporting evidence: inaccessible FICO/fresher Reddit pages, a third-party-hosted Meta preparation PDF with unconfirmed current provenance, and inaccessible Zomato excerpts. A senior-data-analyst Reddit account was opened but excluded from 0–4 YOE calibration. Search excerpts and promotional collections did not become technical authorities.

### Depth targets for the same path

The years below orient explanations; they never lock content or cap a strong fresher's preparation. Backend/analytics are optional context labels, not two duplicate courses or new top-level navigation tabs.

| Learner/context | Expected demonstration | Appropriate follow-up |
|---|---|---|
| New learner / campus / roughly 0–1 YOE | Read rows/columns and a key; predict a small output; write and explain filtering, joins, grouping and missing-value logic | Change duplicate/NULL/unmatched data, then justify which rows survive. A harder role can still require later modules. |
| Early-career / roughly 1–2 YOE | Combine joins, subqueries/CTEs, conditional aggregation, windows, dates and explicit tie rules | Produce a second valid approach, handle empty/boundary inputs, explain why it preserves meaning. |
| Backend-focused / up to roughly 4 YOE | Apply constraints, safe writes/upserts, pagination and transaction boundaries; read a real plan and explain index trade-offs | Concurrent retries/updates, rollback, conflicting snapshots, changed workload and a bounded schema transition. Link internals to DBMS rather than repeat that course. |
| SQL-heavy analytics / DE interview context | Define denominator, row grain, deduplication, cohort/funnel dates and ranking/window semantics | Late/repeated events, zero denominators, sparse dates, tied events and a changed business definition. Not every backend role needs this entire lens. |

**MAANG-level is the minimum editorial ambition, not a certification label.** A publishable exercise needs exact checked behavior, a nontrivial failure dataset, a changed requirement, an explained alternative where useful and defensible limits. Difficulty comes from reasoning, not long wording or obscure syntax.

### Exact existing-content audit

Baseline: [sql-phase50-baseline.json](../../research/data/sql-phase50-baseline.json). Read the complete `dbms-sql.md`, its loader/route and canonical IDs, all related topic inventories, and the existing example/depth check implementations/reports. Adjacent DBMS topic inventories were checked for ownership and overlap; this is not a fresh claim-by-claim re-audit of every adjacent DBMS lesson.

- Existing section `dbms-sql`: **8 topics, 5 Q&A prompts, 5 quizzes**, one logical-flow diagram, a ranking worked case and a related practice ladder. Quiz order/zero-based correct-option indices are captured in the baseline.
- Existing topic IDs, their `legacyIndex` values 0–7 and `legacyChunkId` values must survive. Existing public Notes/API routes and My Plan snapshots must retain their meaning.
- Related material already owns keys/constraints, indexes, plans, transactions, isolation and retries. Do not recreate those internals as a second DBMS course.
- Historical checked evidence: `dbms-check-output.txt` contains **29 SQL-labelled PASS records**; `dbms-depth-check-output.txt` records **21 applied-depth checks across DBMS**, including ranking and concurrent stock cases. These reports were read, **not rerun**. They are not tests of the new 14-module/25-exercise course.
- Local `postgres.exe --version` was run read-only and reports **PostgreSQL 18.7**, matching the prior reports. No database was started or queried; no installation is needed to begin authoring. Reuse this exact version for initial execution, record the executable/archive digest during setup, and do not call it the latest release.
- SQL currently has no implemented standalone route/catalogue/runner. The navigation entry is Upcoming without a destination. The local Knowledge manifest has **984 chunks**; no export, embedding or live inspection ran in Phase 5.0.

| Existing topic | Preserve / reuse | Gap to fill or wording to tighten during authoring |
|---|---|---|
| What order a query runs in | Logical versus physical explanation, alias/limit warning | Add a beginner SELECT/FROM/WHERE sequence before the full processing diagram. Label the diagram a simplified path; explain DISTINCT/windows/set stages when introduced. |
| NULL and three-valued logic | Truth/unknown examples and NULL-safe comparison | Add CASE, COALESCE, NULLIF, types, ratios and blank-text rules. Say WHERE discards unknown, rather than teaching that unknown universally equals false. |
| Joins | Six join forms, anti-join, ON/WHERE difference, multiplicity and MySQL warning | Make matched intermediate rows visible; add two-child-table fanout and same-name/different-ID cases. No Venn diagram as a substitute for row reasoning. |
| GROUP BY and HAVING | Worked groups, COUNT(*) versus COUNT(expression) | Put the functional-dependency qualification beside the basic rule rather than after an apparent absolute. Add conditional aggregation, empty input and exact denominator policy. |
| Subqueries | Scalar/correlated/EXISTS and nullable NOT IN | Add readable multi-step CTE use, empty membership and NULL outer-key assumptions. Keep optimizer claims conditional. |
| UNION, INTERSECT and EXCEPT | ALL versus deduplication and precedence | Add duplicate-rich exercises and row-multiplicity checking, not just set membership. |
| Window functions | Ranking case, deterministic row numbering and changed tie rule | Distinguish partition, ordering and frame in the wording. Add LAG/LEAD, LAST_VALUE, explicit frames, tied timestamps and NULL order policies. |
| Views and CTEs | Existing quick reference and folding/materialization caveat | Do not repeat the top-N exercise as a substitute for CTE instruction. Add readable CTE stages and recursive termination; clarify that view-based access control also requires appropriate permissions. |

Missing as a complete SQL learning experience: a from-zero entry, a coherent 14-module path, original executable question fixtures/reference outputs, dates/DST exercises, richer analytics patterns, safe mutation scenarios, diagnosed plans, migration practice, a one-time local setup guide and end-to-end responsive exercise states. These are **planned gaps**, not a declaration that the current notes are generally wrong.

### Approved visual direction and boundaries

The owner approved the displayed UI and then requested Phase 5.0 research/planning only. Durable approval assets now live in [sql-phase50](../../refinement-plans/sql-phase50/); their individual SHA-256 values are in the baseline JSON. **20 PNGs:** eight desktop surfaces, one dark example, three mobile boards and eight full mobile captures. No ignored `.tmp` path is required to recover the approved design.

| Screen | Durable reference | Purpose |
|---|---|---|
| Overview | [01-overview.png](../../refinement-plans/sql-phase50/01-overview.png) | One clear start; show a question/query/result instead of generic claims. |
| Learning path | [02-curriculum.png](../../refinement-plans/sql-phase50/02-curriculum.png) | Fourteen modules in three clear groups, with prerequisites and first action. |
| Lesson | [03-lesson.png](../../refinement-plans/sql-phase50/03-lesson.png) | Existing material plus visible source tables, reasoning and expected rows. |
| Practice catalogue | [04-practice.png](../../refinement-plans/sql-phase50/04-practice.png) | Search and optional level/topic filters; 25 planned exercises, no claimed implemented count yet. |
| Question/local setup | [05-exercise.png](../../refinement-plans/sql-phase50/05-exercise.png) | Explicit schema/data/output contract and local starter, no pretend browser execution. |
| Hints | [06-hints.png](../../refinement-plans/sql-phase50/06-hints.png) | Progressive, voluntary help while retaining the problem context. |
| Solution/self-review | [07-solution.png](../../refinement-plans/sql-phase50/07-solution.png) | Reasoning, result semantics, alternatives and edge cases; no automated score. |
| Reveal confirmation | [08-reveal.png](../../refinement-plans/sql-phase50/08-reveal.png) | Deliberate opening, cancel/Escape/focus restoration. |
| Dark example | [09-dark-exercise.png](../../refinement-plans/sql-phase50/09-dark-exercise.png) | Same structure and existing theme behavior. |
| Mobile boards | [learning](../../refinement-plans/sql-phase50/10-mobile-learning.png), [practice](../../refinement-plans/sql-phase50/11-mobile-practice.png), [solution](../../refinement-plans/sql-phase50/12-mobile-solution.png) | Stacked input/output; compact lesson picker; readable tables contained within the page. Full captures use the `mobile-` prefix. |

Keep the existing navbar/logo, theme tokens, shared controls and animations. The approval is for hierarchy, spacing and learner flow; it does not authorise replacing global navigation, adding an AI tutor, changing account persistence or claiming an implemented SQL runner. The figures in the mockups are illustrative inputs/outputs, not new executed PostgreSQL evidence.

Initial practice is local PostgreSQL with downloaded fixtures and expected outputs. No browser Run button, hosted execution, paid service or automatic account/evidence/My Plan writes. Reading starts without installation or login; only actual local execution needs setup. A browser-only execution prototype remains separately unapproved, with dialect, licensing, resource and isolation checks required before any expansion. The canonical plan below defines the full five-subphase sequence and 25 original exercise intents.

[P01]: https://www.postgresql.org/docs/18/sql-select.html
[P02]: https://www.postgresql.org/docs/18/queries-table-expressions.html
[P03]: https://www.postgresql.org/docs/18/functions-subquery.html
[P04]: https://www.postgresql.org/docs/18/functions-aggregate.html
[P05]: https://www.postgresql.org/docs/18/functions-window.html
[P06]: https://www.postgresql.org/docs/18/queries-with.html
[P07]: https://www.postgresql.org/docs/18/functions-datetime.html
[P08]: https://www.postgresql.org/docs/18/datatype-datetime.html
[P09]: https://www.postgresql.org/docs/18/sql-insert.html
[P10]: https://www.postgresql.org/docs/18/sql-explain.html
[P11]: https://www.postgresql.org/docs/18/indexes-multicolumn.html
[P12]: https://www.postgresql.org/docs/18/transaction-iso.html
[P13]: https://www.postgresql.org/docs/18/sql-altertable.html
[P14]: https://www.postgresql.org/docs/18/sql-createindex.html
[M01]: https://dev.mysql.com/doc/refman/8.4/en/join.html
[M02]: https://dev.mysql.com/doc/refman/8.4/en/insert-on-duplicate.html

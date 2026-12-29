# Phase 0 baseline

**Later scope decision — 29 December 2026:** this remains a dated baseline. Standalone Phases 12/12A and 13 are now removed from active scope; Phase 14 is language-independent backend engineering. Earlier descriptions below are historical, not current dependencies. See the [current roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md#approved-scope-change--29-december-2026).


**Captured:** 22 December 2026

**Starting revision:** `ce533ae13978372b8a35f4955df9b06222ce9f8b`, branch `main`.

The owner authorized Phase 0 and the full curriculum upgrade. The [charter](../../direction/whole/PREPSTACK_PRODUCT_CHARTER.md#founder-and-quality-ambition) records the founder-led brand, complete preparation and uncompromised content goals.

## Scope and release state

The local engineering baseline covers content, API and storage inventory, automated tests, browser journeys, an isolated restore rehearsal and operating limits. The [machine-readable inventory](data/phase-0-baseline.json) records IDs, source checksums, mounted routes and model files.

The public frontend responded with HTTP 200. Its HTML referenced `index-B2sb_YSk.js`, and its public JavaScript configured `https://prepstack-doaw.onrender.com`. The backend returned HTTP 503 with a hosting page titled “Service Suspended” stating that the owner suspended the service. This differs from the application's JSON health response.

The owner confirmed the free allowance was exhausted and expects availability to resume on **1 January 2027**. They directed completion of the remaining local work. Live backend checks and the real-user pilot are deferred on that basis.

The local production build generated `index-B6JDZZME.js`. These asset fingerprints identify distinct builds. The exact deployed Git revisions remain unconfirmed because the public health and frontend responses do not expose them.

## Content and interface inventory

| Subject | Sections | Topics | Quiz questions |
| --- | ---: | ---: | ---: |
| Operating systems | 11 | 76 | 55 |
| DBMS | 10 | 68 | 50 |
| Computer networks | 10 | 61 | 50 |
| Java and OOP | 10 | 66 | 50 |
| System design | 23 | 155 | 115 |
| Total | 64 | 426 | 320 |

All 64 sections have a `lastChecked` value. The dates are stored metadata and independent reviewer availability remains unconfirmed.

| Sheet | Raw entries | Distinct links within the sheet |
| --- | ---: | ---: |
| Blind 75 | 75 | 75 |
| NeetCode 150 | 150 | 150 |
| Striver SDE | 179 | 179 |
| Striver A2Z | 453 | 453 |
| Love Babbar | 445 | 419 |
| Total | 1,302 | 1,276 |

The homepage uses distinct links per sheet. A problem can also appear in several sheets, so this total counts sheet entries. Existing identity normalization and learner solve records must survive later content changes.

There are **nine roadmaps, 83 steps, 47 steps with at least one practice entry, 50 behavioral questions and 623 Knowledge chunks**. Linked steps still require content and destination review. The route inventory contains **77 literal mounted HTTP routes**, including health. The source inventory records **11 model files**.

Reproduce content counts with the existing plan data loader, note topic and quiz arrays, Knowledge chunker and `server/scripts/export-home-facts.js`. The inventory captures section and catalog checksums before rewriting. The test harness replaces seed connections before loading sheet data.

## Storage and restore rehearsal

The application uses MongoDB for durable user records, content, sheets, progress, plans, project ideas, reports and notes. Redis supplies optional caches, counters and locks. [Architecture](../ENGINEERING.md) · [Redis implementation](../../server/src/shared/config/redis.js)

The isolated rehearsal used the existing test harness, a disposable MongoDB instance and synthetic data. It created a user, sheet progress, a problem note, a project idea, an Analyzer report, OS notes, synthetic sheet fixtures and a 68-item plan.

The exercise serialized all 12 collections using canonical BSON Extended JSON, including 9 documents and collection indexes. It restored them into a second disposable database and checked document equality, ObjectIds, dates, index recreation, model validation and the one-active-plan uniqueness constraint. The app then reconnected to that restored database, logged in and read the owned plan successfully.

The executable rehearsal and synthetic snapshots are retained under ignored `.tmp/phase0/`. No live data was read or restored. Production backup schedule, retention, access and provider restore availability still require an owner-console check when operations resume. The logical rehearsal covers application documents and indexes; production recovery also needs the deployment configuration and applicable database options.

## Phase 0A reconciliation

| Area | Current decision |
| --- | --- |
| Build order and feature scope | Follow the [master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md), including all twelve selected features. |
| Historical strategy and product research | Read as prior proposals. Supersession headers and the current roadmap govern execution. |
| My Plan | Existing implementation and protected progress are the baseline. Use the [companion](../../direction/module/MY_PLAN_MODULE.md) for Phase 10D changes and keep Today limited to tasks, time and one Start. |
| DebugLab | [v5](../debug-lab/DEBUGLAB_MASTER_PLAN_V5.md) governs delivery. The approved standalone prototype follows 2A; 11A integration also requires the 10D evidence contract. |
| Analyzer and Knowledge | Preserve the existing benchmark records. New starter fixtures are development cases pending independent labels and mapping to their evaluation tracks. |
| Backend architecture | The earlier folder migration is already implemented. Phase 14 is the advanced Backend curriculum. |
| Interviews | The saved Phase 12 companion describes authored written rounds. The subsequent discussion favored AI-assisted interpretation and follow-ups. Resolve and record the evaluator and budget scope before Phase 12 implementation. |

## Source spot checks and correction queue

These checks establish examples of the verification work required for Phase 3. They do not complete the 426-topic claim audit.

| Area and local claim | Check and disposition |
| --- | --- |
| OS introduction uses `open` as a file-system interface | The Linux manual describes opening files and returning a descriptor. The Linux-specific example is supported. [open manual](https://man7.org/linux/man-pages/man2/open.2.html) |
| DBMS composite-index guidance says only leading-column filters can use it | PostgreSQL 18 documents skip scan for some later-column predicates. Reconcile the definition, examples, pitfalls and quiz as one correction batch and state database assumptions. [PostgreSQL multicolumn indexes](https://www.postgresql.org/docs/18/indexes-multicolumn.html) |
| CN describes TCP as a reliable, ordered byte stream | Supported by RFC 9293 section 2.2. Frequency claims such as “most asked” elsewhere need evidence or editorial removal. [TCP standard](https://www.rfc-editor.org/rfc/rfc9293.html#section-2.2) |
| OOP Dog example leaves `b.age` at zero | The Java specification defines zero as the default int field value. Compiled and ran the example with Java 27 and observed Rex, Milo, then `3 0`. [Java initial values](https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html#jls-4.12.5) |
| HLD retries use a caller token and atomically record effects | The AWS article explains caller-provided IDs, atomic handling and errors for changed parameters. The scoped design claim is supported. [AWS idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) |

The [reviewer roster](../content/SOURCES.md#outside-readers-people-who-know-the-subject) remains unconfirmed. Record named availability in Phase 1, measure actual source, writing, execution and review hours per batch, and release reviewed batches across the complete curriculum.

## Cost and reliability baseline

These are code defaults, subject to deployment configuration. They describe request limits and do not establish provider billing allowances.

| Feature | Local default |
| --- | --- |
| AI project generation | 4 requests per hour, 15 per day |
| Analyzer | 3 per hour, 5 per day |
| Public plan preview | 20 per minute |
| Knowledge search | 30 per minute per IP |
| Ask | 20 per hour and 10 per day; generation requires configured reserve budget |

The [feature limits](../../server/src/shared/config/limits.js), [HTTP limits](../../server/src/shared/http/rateLimit.middleware.js) and [shared provider budget](../../server/src/modules/ai/aiBudget.js) own these rules. My Plan generation is deterministic. All baseline model, Google and mail calls used test doubles.

General AI providers can remain uncapped when `AI_BUDGETS` has no matching limit, while Ask's reserve check fails closed. Confirm explicit production provider budgets before reopening AI features to a larger cohort. Verify Render, database, Redis, email and model allowance status in their owner consoles. No new paid service or provider traffic was required for this baseline.

## Verification record

- Full server suite completed successfully using Node's test runner with concurrency 2 and forced exit. The dot reporter does not print a final case count.
- All **224 client tests across 18 files**, full client ESLint, production build, prerender of **101 pages** and SEO checks for **91 indexable pages** passed. Vite's existing large-chunk advisory remains.
- The native config loader avoids the sandbox restriction encountered by the default Vite config bundler. No application build setting was changed.
- All **59 distinct Chrome journeys passed**, with 52 passing in the main run and 7 on a fresh-fixture rerun. The seven initial failures were HTTP 429 from the disposable server's shared 30-signup limit. The production limiter stayed enabled. Coverage includes signup/login, mocked Google confirmation, email-link routing, logout, plan preview/save, Today, due reviews, recovery, history, dropdowns and responsive layouts. [Test record](../../TESTING.md#phase-0-baseline)
- The quiz browser test now checks its own sign-in notice because Ask displays a separate sign-in notice on the same page. The first browser attempt ran from the repository root, causing screenshot destinations to escape the workspace. It was stopped and restarted from `client/`.
- Windows sandbox cleanup left the disposable servers running after the main browser cases finished. The identified test servers were stopped to finalize the report. The seven-case rerun completed with normal process cleanup permissions.
- Visually inspected captured desktop Plan, phone Today and phone Analyzer layouts. Physical phones, Safari and screen-reader use remain outside this baseline.
- The restore rehearsal, representative Java example and source checks above completed. Synthetic runtime files and browser traces are under ignored `.tmp/phase0/`.

## Deferred operational checks

| Check | Dependency and next action |
| --- | --- |
| Live sign-in, email, Google confirmation, logout, plan preview/save and Today | Resume after the backend is available. Record actual client and server deployment revisions and repeat on desktop and phone. |
| Production backup and restore readiness | Confirm owner-console configuration and rehearse a production-format backup into an isolated target before production migrations. |
| Actual two-week My Plan learner pilot | Start the [prepared protocol](STUDENT_CHECK.md) after the live core journey passes. Include placement students and job switchers equally. No participants were contacted in this task. |
| Independent labels and content reviewers | Confirm people, scope and available hours in Phase 1. Keep baseline labels and review metadata honest. |

The local Phase 0 baseline is complete. The owner accepted deferring live checks during the hosting suspension. Phase 1 preparation can proceed using this baseline. The live checks and learner observations remain explicit follow-up work.

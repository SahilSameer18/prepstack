# Backend 14.2 — original teaching blueprints

Research checkpoint: 30 December 2026 project workstream. Authoring aid for B01–B11, batches A–C. This file contains original learner prose and proposed checks, not executed-example evidence. Existing six Phase 14.0 records remain the detailed chapter/correction ledger. The completed blueprints are now stored in the linked canonical per-topic JSON records rather than duplicated here. Technical source rechecks are recorded separately below; previously read primary passages are explicitly attributed to their existing records until freshly reopened. No production files, credentials or live services were changed by this research.

## Source access and evidence

- Freshly opened: RFC 8259 text, sections 5–9 returned, including number interoperability, UTF-8 and parser behavior. URL: https://www.rfc-editor.org/rfc/rfc8259.txt . Network access first failed with Windows socket permission 10013; the approved retry succeeded.
- A subsequent multi-source network request waited for approval and was aborted without returning source text. It establishes no fresh source verification. HTTP, runtime, schema and OpenAPI sources below initially reuse the specifically opened passages documented in the six prior records. Fresh checks remain pending until recorded otherwise.
- No examples, fixture scripts, builds, lint or application tests were run by this research task. Verification arrays are proposed acceptance cases for the implementation agent.

Root subsequently fetched all sixteen official pages successfully into `.tmp/backend142-sources/`; URL, retrieval state and text hashes are in `contracts-results.json` there. This researcher reads the cached primary text directly. The earlier approval delay is historical, not a current blocker. Per-section source identifiers and scope are retained in the canonical topic records; retrieval provenance is saved in `docs/content/checks/backend-primary-sources-output.json`. A retrieval does not itself establish every claim on a page. Cached text is source evidence, not execution evidence; the Node 24 documentation URL is a moving release-line reference, so runnable checks must record the installed patch version.

## B02 — Serialization

[Canonical original lesson data](../../../client/src/data/backend/lessons/serialization.json) — version 1.0.0. Section bindings: `wire-meaning, worked-order, missing-null-precision, formats-and-evolution`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B01 — Request lifecycle

[Canonical original lesson data](../../../client/src/data/backend/lessons/request-lifecycle.json) — version 1.0.0. Section bindings: `request-inputs, order-walkthrough, early-exits, lifetime-and-evidence`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B03 — Request context and middleware

[Canonical original lesson data](../../../client/src/data/backend/lessons/request-context.json) — version 1.0.0. Section bindings: `scoped-values, overlap-trace, deadline-cancellation, middleware-boundaries`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B04 — Service responsibilities

[Canonical original lesson data](../../../client/src/data/backend/lessons/service-structure.json) — version 1.0.0. Section bindings: `decisions-not-folders, order-use-case, atomic-workflow, errors-and-dependencies`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B09 — Validation and transformation

[Canonical original lesson data](../../../client/src/data/backend/lessons/validation.json) — version 1.0.0. Section bindings: `boundary-rules, worked-validation, normalization-risks, invariants-and-errors`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B07 — HTTP and resource contracts

[Canonical original lesson data](../../../client/src/data/backend/lessons/http-contracts.json) — version 1.0.0. Section bindings: `resource-representation, order-contract, repeats-and-versions, headers-and-browsers`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B08 — Error contracts

[Canonical original lesson data](../../../client/src/data/backend/lessons/error-contracts.json) — version 1.0.0. Section bindings: `classify-failure, worked-problem, propagation, uncertainty-and-disclosure`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B10 — Pagination

[Canonical original lesson data](../../../client/src/data/backend/lessons/pagination.json) — version 1.0.0. Section bindings: `bounded-collection, offset-worked, cursor-mechanism, consistency-boundaries`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B11 — OpenAPI and compatibility

[Canonical original lesson data](../../../client/src/data/backend/lessons/openapi.json) — version 1.0.0. Section bindings: `describe-boundary, worked-description, tool-chain, evolve-compatible`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B05 — I/O, CPU and concurrency

[Canonical original lesson data](../../../client/src/data/backend/lessons/concurrency.json) — version 1.0.0. Section bindings: `waiting-running, state-machine, stale-check-race, bounded-work`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.

## B06 — State and graceful shutdown

[Canonical original lesson data](../../../client/src/data/backend/lessons/graceful-shutdown.json) — version 1.0.0. Section bindings: `state-lifetimes, drain-worked, budgets-and-runtime, failure-recovery`. The full blueprint is retained in that teaching record; source IDs, diagrams, tasks and proposed verification intents travel with it.


## Integration and evidence boundary

All requested topic blueprints were transferred to their canonical product JSON records. This research record retains provenance and section bindings without a second copy of every lesson. The integrating agent validates the records and records actual execution separately in `docs/content/checks/backend-content-output.json`, `backend-data-output.json`, `backend-reference-output.json` and the final Phase 14.2/14.3 report. Proposed checks are not individually marked passed by research alone.

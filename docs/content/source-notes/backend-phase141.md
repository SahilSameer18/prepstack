# Backend Phase 14.1 — reading foundation and idempotency

## PostgreSQL confirmation — 30 December 2026

The owner reports: “i have checked , pg verification , it is corect”. Record PostgreSQL verification as **owner-confirmed correct**. No command transcript, result log or scenario counts were supplied; no agent rerun or additional concurrency coverage is claimed. This supersedes the earlier pending status while preserving the implementation session’s declined startup as history. Independent review and release status are unchanged.

## Scope and teaching decisions — 30 December 2026

Owner authorised Phase 14.1 end to end, retaining the approved Overview / Curriculum / Lesson foundation and specifically correcting the prototype's colour mismatch. Production components use PrepStack's existing canvas/card/inset/text/brand/button tokens, Geist fonts, Reveal motion and active-heading hook. No new palette, font, library or design system. The existing navbar, theme, animations, progress and Today remain intact.

The catalogue has eight groups / 34 stable namespaced topic identities. B01–B34 remain planning aliases, not progress keys. Only `backend.idempotency` is authored/available at version 1.0.0; other topics have expandable outlines with honest status, not broken links or fabricated completed lessons. Section IDs are `backend.idempotency.{problem,meaning,identity,atomic,remote,recovery,contract}` and their public anchors are permanent within the lesson URL.

The normal Learn/Ctrl+K entry is connected now so the implemented reading shell is discoverable. Broader Roadmap links and Knowledge export stay in 14.7. All five reading views have real metadata, with noindex until the owner release decision; this does not hide them behind a development flag. The lesson presents one evolving order/payment example, causal request/state comparison, corrective prediction feedback, atomic-local versus uncertain-remote distinction, replay/retention/access contracts and an unfamiliar recovery task. Scratch text is component memory only, with Copy/error handling and explicit loss on departure/refresh. No automatic grading or saved mastery.

## Primary sources actually reopened

Targeted public-page checks reopened these four sources during implementation; no video demonstration, independent reviewer or real payment is claimed. The earlier six research batches remain the full coverage basis.

| Source | Claim binding | Limit |
|---|---|---|
| [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) | Intended-effect meaning; safe/PUT/DELETE semantics and repeated responses. | A protocol contract does not repair an unsafe implementation. |
| [AWS Builders’ Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) | Caller intent; explicit action identity; atomic record/effect; parameter mismatch and late requests. | Our original order/payment fixtures and local policies are synthetic. |
| [PostgreSQL 18 constraints](https://www.postgresql.org/docs/18/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS) | Composite uniqueness and NOT NULL identity fields. Existing DBMS/SQL transaction teaching supplies linked prerequisites. | The implementation agent did not execute PostgreSQL/cross-process checks; the owner subsequently confirmed PG verification correct without supplying detailed logs. |
| [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests) | Parameter matching, key retention and version-specific replay behavior. | No universal TTL; API v1/v2 differ; the reference uses a synthetic provider with lookup. |

## Reference and reproducible checks

[Reference files](../backend/README.md), [workflow](../backend/idempotency-reference.mjs), [tests](../backend/idempotency-reference.test.mjs), [PostgreSQL example](../backend/local-order.sql), [actual downloadable ZIP](../../../client/public/backend/downloads/idempotency-reference.zip).

```sh
node --test docs/content/backend/idempotency-reference.test.mjs
cd client
npm test -- src/data/backend/backend.test.js src/data/destinations.test.js src/test/colorGuard.test.js src/seo/pages.test.js
npm run test:browser -- --config playwright.backend.config.js
npm run lint
npm run build
```

The small reference uses the existing Node toolchain with explicit injected store/provider contracts. Map-based test adapters model overlapping calls and failure/recovery, not durable cross-process transactions. All eleven checks passed, including execution after extraction of the actual four-file archive; ZIP/source bytes match. Downloaded SQL uses only temporary tables in one fresh session and documents its lifetime. No new application service or runtime dependency is introduced. The implementation agent’s isolated-cluster startup was declined. The owner subsequently confirmed PostgreSQL verification correct; that is owner-reported evidence, not an agent execution or proof of unspecified concurrency scenarios.

The dedicated browser configuration uses the existing Vite/Chrome setup and mocked signed-out API responses; it needs no backend/test database. Initial browser failures exposed test scheduling problems: thirty redundant full navigations exhausted the timeout, and Back was called before the Sources route finished mounting. The refined checks load each view once and resize/retheme it, and wait for the actual destination before checking draft clearing. Actual final results and content hashes are in the [check record](../checks/backend-phase141-output.json) and [testing log](../../../TESTING.md).

Source review, synthetic execution, real database checks, independent human review, learner/device validation, owner release approval and live ingestion remain separate. No Atlas query/write, seed, embedding, real provider, scheduler or evidence event was used. Final publication and live Knowledge sync are not part of this implementation slice.

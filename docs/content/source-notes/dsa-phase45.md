# Phase 4.5 — integration and release preparation

Local integration is implemented. This does not publish the unreviewed DSA batch. [Phase plan](../../plans/DSA_LESSONS_PLAN.md), [verification](../../../TESTING.md#phase-45-dsa-integration), [review gates](../REVIEW_CHECKLIST.md).

## What connects

- All 87 existing sheet topics use their stable sheet/topic IDs to offer candidate thinking guides inside the opened topic. There is no guess based on a problem title or URL.
- Twelve mapped DSA roadmap steps offer their shared guides. The thirteenth, `interview-practice`, offers mixed practice and optional rehearsal. No roadmap IDs or resource/task identities changed.
- Existing DSA tasks and DSA-roadmap tasks show the same optional references inside **Task options**. Reading help does not change task completion, solve status, review dates or estimates. Today remains today's items, required time and one Start button. Legacy tasks lacking a usable identity safely omit the link rather than guessing.
- Knowledge exports all 125 authored variations with stable `dsa:<guideId>:<unitId>` chunk IDs, guide hashes, source URLs and direct variation anchors. Those anchors open the cited disclosure after async loading.
- Search and Ask may retrieve these units only with an explicit nonproduction preview opt-in. Ask retains its checked-excerpt/citation behavior and existing budget/auth limits. The guide's Ask panel mounts only when opened. Independent prompts, hints and answers are excluded from the corpus. Global search opened during practice records conservative same-visit assistance; it never creates independent-work evidence.

There is no new database-backed guide completion, practice grading, evidence producer, activity kind or scheduled task. Existing shared identities and progress workflows remain authoritative. An unsaved self-review still cannot become verified implementation evidence. Optional guide reading adds no scheduled minutes to existing plans. New adaptive scheduling/assessment is outside this slice.

## Artifacts and local checks

`server/scripts/export-dsa-knowledge.cjs` exports the checked source content to `server/src/shared/content/dsaThinkingPreview.json`. It loads no environment file, database or provider. Re-run it after a guide edit; the integration test detects drift.

The default Knowledge manifest remains **666 chunks**, with all old IDs/text/embed keys unchanged. `node server/scripts/buildKnowledgeManifest.js --dsa-preview` writes a **separate 791-chunk manifest**, retaining the 666 existing chunks and adding 125. It never overwrites the published manifest. The normal Knowledge seed still builds only the default corpus; enabling retrieval is not ingestion.

The disposable integration test inserts all 791 chunks using **synthetic vectors**, replays unchanged content with zero new synthetic embeddings, checks Search and Ask source/citation paths, then checks that disabling preview hides even already-ingested draft rows. Production and an unset environment both fail closed. Preview state is part of Ask cache identity. These are ingestion/retrieval mechanics, not a real semantic-quality benchmark or a test of live Atlas vector indexing.

Local commands (from repository root; none publishes or calls a paid provider):

```powershell
node server/scripts/export-dsa-knowledge.cjs
node server/scripts/buildKnowledgeManifest.js
node server/scripts/buildKnowledgeManifest.js --dsa-preview
node server/scripts/build-seo-content.js
node docs/content/checks/dsa-linear-check.cjs
node docs/content/checks/dsa-advanced-check.cjs
node docs/content/checks/governance-check.cjs
```

For a **disposable development Knowledge corpus only**, the retrieval gate requires both `NODE_ENV=development` (or `test`) and `DSA_THINKING_PREVIEW=true`. The permanent `server/test/dsa-integration.test.js` creates and destroys its own MongoDB; it is the executable ingestion/replay example and never needs Atlas credentials. Do not point that test at a real database. No new seed command is offered for an unapproved live release.

The existing production client gate remains closed. Development shows the integrations; production must not link to missing draft routes. Production bundles/SEO are checked for exclusion. The ordinary SEO rebuild has no new published guide pages while review is held.

## Publication handoff, backup and rollback

1. Obtain the required independent review of the exact registered guide hashes and resolve corrections. The reported teacher review of Phase 3 Notes does not cover these newer DSA guides.
2. Prepare a concrete reviewed release: deliberately reconcile the client route/link gate, server source gate, default corpus and SEO/public URLs together. Recheck source anchors, provenance, neutral tasks and all progress compatibility. This phase does not silently equate a preview flag with publication approval.
3. Before any approved Atlas update, confirm the target database/collection and deployed revision without logging secrets. Save the current code revision, content register, manifests, corpus metadata and a tested database backup. Free-tier backup availability must be checked rather than assumed; reuse the [Phase 0 restore evidence](../../research/PHASE_0_BASELINE.md) and verify a disposable restore for the actual release target.
4. Estimate the **incremental** embedding workload/cost from the approved artifact and current provider allowance before any real call. This local work used zero real embedding/generation calls; a 125-unit addition is not a promise that live embeddings are free or already present.
5. With owner-approved publication only, run the existing release dry-run and incremental ingestion using the reviewed target/configuration, then verify chunk counts, stable legacy IDs, corpus/cache version, citations and signed-out reading. Do not combine guide approval with unrelated Notes publication.
6. Rollback: close the retrieval/client release gates first, restore the recorded code/artifacts and verify the default manifest. Restoring/removing corpus rows requires the approved target-specific backup procedure; do not run blind collection deletion. Closing the retrieval gate already hides stale draft rows. Learner progress is not migrated by this integration and must never be rolled back or erased as a content fix.

Pending external work: independent review, owner-approved live publication, target backup/restore confirmation and real embeddings/Atlas/deployed checks. Physical phones and Safari/Firefox are not certified by the local Chrome run. Exact execution results and any focused reruns are in TESTING, rather than duplicated here.

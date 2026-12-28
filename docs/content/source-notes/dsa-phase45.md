# Phase 4.5 — integration and release preparation

## Current release authority

The owner subsequently approved production publication of all implemented DSA Thinking guides and sixteen roadmap readers. Earlier development-only gates are retired. Use [Current execution](../../../BUILD_CHECKLIST.md#current-execution) and the single [release procedure](../../HANDOFF.md#production-release-steps); do not restore preview-only routes or source filters.

## What connects

All 87 sheet topics retain stable identities and optional guide references. The thirteen DSA roadmap steps retain their guide/mixed-practice destinations. Task help never changes completion, reviews, estimates or Today. All 125 public guide variations have stable `dsa:<guideId>:<unitId>` Knowledge identities and direct anchors. Independent practice prompts, hints and answers remain excluded from retrieval. Same-visit assistance tracking does not become verified skill evidence.

The approved corpus now also contains public Career guidance. Career Ask requires explicit `subject=behavioral`; default technical Ask retains Notes/DSA source isolation. No private draft, guide-completion database, automatic practice grade or new scheduled task was introduced.

## Artifacts and local checks

From repository root, `node server/scripts/export-dsa-knowledge.cjs` exports the approved public guide text without loading an environment, database or provider. After authored Career changes run `node server/scripts/export-career-knowledge.cjs`. Rebuild with `node server/scripts/buildKnowledgeManifest.js` and `node server/scripts/build-seo-content.js`. The default current manifest has **866 chunks**, retaining the earlier 835 release IDs. The legacy `--dsa-preview` manifest output is an alias of the public corpus, not a separate private release.

## Historical Phase 4.5 evidence

At the original pre-publication checkpoint the baseline had 666 chunks and the development corpus had 791. Disposable tests used synthetic vectors to verify ingestion, retrieval, replay and isolation. Those counts/closed gates described that old revision; they are not current deployment instructions. Later publication used 835 chunks; the Career correction adds 31 stable IDs. Synthetic checks never prove live semantic quality.

## Publication handoff, backup and rollback

Follow the linked release procedure: owner deploys matching revisions, verifies the actual target privately, takes the appropriate backup, runs the read-only ingestion dry-run and reviews changed/orphan/model counts before a real incremental seed. Never print secrets or assume free-tier backup/embedding capacity. Verify corpus/cache identity and source links after an approved live refresh. No Atlas write, paid embedding or deployment was performed by the gap correction. Retain owner publication approval separately from independent/learner review and live validation.

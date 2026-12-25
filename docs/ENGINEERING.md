# Engineering notes

More technical details behind PrepStack. The [README](../README.md) shows the 9 most important highlights; this file has the other 12.

Everything here describes what the code does. Nothing has been audited by a third party, and no performance number has been measured.

- **Device Fingerprinting & Active Sessions Manager:** A zero-dependency helper reads the User-Agent and client IP and turns each session into a readable device name (*"Chrome on Windows 11"*, *"Safari on iPhone"*). The Profile page lists the sessions and lets a user revoke any of them.
- **Password Change Revokes Other Sessions:** Changing a password removes all *other* active device sessions and keeps the current one.
- **Self-Service Data Erasure:** `DELETE /api/user/account` requires the current password or a fresh confirmation from the linked Google identity, then deletes the user and every record that references them (progress, projects and Role Analyzer reports). The cascade finds those models automatically: any model with a `user` field that references the User model is included. This supports the right to erasure; it is not a legal certification.
- **Transaction With a Fallback:** The deletion above runs in one MongoDB transaction (`session.withTransaction`) on a replica set such as Atlas. On a standalone MongoDB, which has no transactions, it falls back to separate deletes.
- **Centralized Error Middleware:** One handler maps Zod validation errors, Mongoose validation and cast errors (so an invalid id returns a clean error, not an internal one), JWT errors and duplicate-key errors to a uniform JSON response.
- **Security Headers:** `helmet` sets standard hardening headers (`X-Content-Type-Options`, `Strict-Transport-Security`, `X-Frame-Options`, ...) and removes `X-Powered-By`.
- **Google Sign-In With Account Linking:** Google ID tokens are verified on the server. An existing email/password account can link Google, a Google-only account can set a password, and usernames are generated uniquely for new Google users.
- **Avatar Customizer:** Deterministic DiceBear "bottts" avatars with preset switching, a random-seed button and a live preview.
- **Cookie-Only Auth Transport:** Tokens are not returned in JSON. The auth endpoints use `httpOnly`, `secure` and `sameSite` cookies, so client-side script cannot read them.
- **Typed CS Notes Schema:** A `sectionSchema` defines the shape of every CS notes section, so the notes API returns predictable data.
- **Spring Animations and Reduced Motion:** Framer Motion spring animations on accordions, drawers and modals. The stylesheet respects `prefers-reduced-motion` and `prefers-reduced-transparency`. The solved-problem toggle on a DSA sheet gives a short vibration (`navigator.vibrate(10)`) on phones that support it.
- **Skeleton Loaders:** Loading placeholders sized like the real content reduce layout jumps while data loads, and logout shows a full-screen transition overlay.

## Shared learning foundation — Phases 2 and 2A

The `server/src/modules/learning/` module follows separate responsibilities: routes wire authentication/validation/handlers; controllers handle HTTP; validators own input schemas/parsing; constants hold shared vocabulary; the evidence service owns business rules and transactions; the evidence model owns storage and indexes. `learningCatalog.js` resolves content references, JSON catalogs retain assigned identities/skill mappings, and `plannerEvidence.js` previews legacy conversion. See [verification](../TESTING.md#phases-2-and-2a-shared-foundation).

**Content identity.** All 426 existing topics have permanent assigned IDs, linked from `canonicalTopicId` in the governance register. Preserve IDs, `legacyIndex` and `legacyChunkId` on rename/reorder; update names explicitly. New topics get new IDs without inherited legacy aliases. Versions are content hashes, not identities. Typed references `{ kind, id }` support notes sections/topics, roadmap steps, sheet topics and normalized problem URLs. Existing 64 section destinations, nine roadmaps/83 steps, sheets and Knowledge chunks stay unchanged. Three connected DBMS skills establish graph validation; the full skill mapping grows with verified batches. Independent review remains pending; Phase 3.1 technically corrects the composite-index issue while keeping required review open.

**Evidence producers.** Trusted server code calls `recordEvidence({ userId, source }, observation)`. It must derive ownership, source, evaluation method and evaluated criteria itself. Do not forward client claims of automated verification. Observations contain event/attempt identity, typed activity/version, skill, dimension, criterion/rubric, method, assistance, outcome and attempt time. The database uses the existing `user` ownership reference; reads expose `ownerId`.

Identical retries reuse the original record; changed payloads conflict. A second initial record for the same producer/attempt/activity/skill/dimension/criterion conflicts too. Corrections append with `supersedesId`, retain scope/ownership and target the current observation. Reads exclude superseded history without deleting it. Recording requires a replica set/Atlas; standalone writes return 503. A transactional write to the owner prevents account deletion racing an orphan insert. Account deletion automatically discovers the registered evidence model and removes its records, leaving other users intact.

**Read API.** `GET /api/learning/evidence` requires login; only optional `skillId` and `limit` are accepted (default 50, maximum 100). The success envelope contains `{ observations }` for that account only, excluding internal payload hashes. No generic HTTP write endpoint exists. Query validation now preserves coerced values with Express 5's getter-only `req.query`.

**Migration and rollout.** `previewPlannerEvidence(plan)` is read-only. Missing/ambiguous mappings stay in the original plan. Mapped legacy observations use deterministic IDs, `legacy-unknown` versions, self-reported method, unknown assistance and unevaluated exposure; original outcomes remain in the original log. Historical `tested` is never upgraded to runner verification. This phase does not automatically import history or change the scheduler. Later producer/scheduler integration remains in its assigned phases.

No dependencies, AI calls, paid services or background jobs were added. Existing AI budgets/reserves/provider behavior are unchanged. Set `LEARNING_EVIDENCE_WRITES=off` to stop recording while retaining reads and deletion. Keep evidence model registration while records exist: removing it on code rollback would break automatic erasure. Do not restore a stale database over newer activity. Production deployment/index checks and independent review remain pending.


## DBMS batch and Knowledge identity — Phase 3.1

At Phase 3.1 the assigned catalog contained 434 topics: the original 426 plus eight authorized DBMS additions. Original `legacyIndex` and `legacyChunkId` values stay frozen when current lesson positions change. New topics have no legacy aliases. The Knowledge chunker reads the small pure `learning/topicIdentity.js` lookup, preserving existing chunk IDs and using `topic:<canonical ID>` for new topics. This adds a permitted Knowledge → Learning dependency without loading evidence storage or importing Knowledge from Learning. Chunker version is `v2`; the rebuilt manifest contains 631 IDs.

After every technically verified subject batch, rebuild the manifest and SEO artifacts. Real chunk re-seeding and corpus/cache/retrieval checks accompany approved notes publication; see the [DBMS release procedure](content/source-notes/dbms-phase31.md#knowledge-re-sync-after-each-subject). Disposable re-sync tests use synthetic embeddings and never prove real semantic retrieval quality. [Verification](../TESTING.md#phase-31-dbms) distinguishes local checks from pending independent review and live release.


## OS content compatibility — Phase 3.2

At Phase 3.2 the catalog contained 442 topics, including eight authorized OS additions. All 434 pre-batch assigned records and legacy aliases remain unchanged. Added topics use the existing v2 identity lookup; moving them next to prerequisites does not rename old chunks. The manifest contains 639 IDs, retaining all 631 pre-batch IDs. The same ingestion regression now covers both OS and DBMS: stale text and a missing addition refresh once, then replay embeds zero chunks. No new application dependency, module or API was added.

New plans use current computed reading times. Existing saved plans/history were not migrated; real-content acceptance expectations were refreshed while retaining capacity, fairness and no-loss checks. [Full verification](../TESTING.md#phase-32-operating-systems) records the scope. The Linux C/Python fixtures live under docs/content/checks and execute only in an isolated test environment. Independent human review, live embeddings/retrieval checks and approved publication are separate pending steps.


## Networking content compatibility — Phase 3.3

The current catalog has 451 topics, including nine authorized CN additions. All 442 pre-batch records/aliases remain unchanged; all 639 prior Knowledge IDs remain in the 648-chunk manifest. No new application module, API or dependency was added. Disposable ingestion now covers DBMS/OS/CN: stale text and a missing addition refresh, keyword search finds the restored topic, corpus version matches and replay embeds zero chunks. Synthetic vectors do not certify semantic search quality.

The CN checker uses fictional address arithmetic and owned loopback listeners; the exact lesson program is executed. The test-only OpenSSL command was added inside the retained Alpine VM. The browser fixture now includes all five subjects, correcting its omission of CN. All saved-plan history and Today behavior remain unchanged; new plans use the current computed reading times. [Verification](../TESTING.md#phase-33-computer-networks) and [release procedure](content/source-notes/cn-phase33.md#knowledge-re-sync-after-the-cn-batch) separate local sync from pending independent review and approved live ingestion.


## Java OOP content compatibility — Phase 3.4

The current catalog has 461 topics / 66 sections. All 451 pre-batch topic records/aliases and 648 prior Knowledge IDs remain; the manifest has 660 chunks. Two authorized lessons extend the frozen baseline and have no fabricated positional aliases. The governance checker rejects missing/replaced baseline sections and unapproved, duplicate or mismatched additions. All 54 non-OOP source snapshots and 1,075 prior field-check rows are preserved. No application API, dependency or stored-plan/history migration changed.

Disposable DBMS/OS/CN/OOP ingestion checks refresh stale/missing text, confirm corpus version/count, retrieve by keyword and embed zero chunks on replay. Synthetic vectors verify ingestion mechanics, not semantic-model quality. [Verification](../TESTING.md#phase-34-java-oop) and [release procedure](content/source-notes/oops-phase34.md#knowledge-re-sync-after-the-oop-batch) distinguish this local refresh from pending independent review and approved live notes/vector publication. New plans use the current reading-time estimates; protected history and Today behavior are unchanged.


## Applied-depth content compatibility

The follow-up changes examples in 43 existing DBMS/OS/CN/OOP lessons: 12 worked cases plus 43 practice ladders. All prior definition/why/failure fields and quiz items are preserved; all 461 assigned topics, 660 chunk IDs and 23 HLD lesson sources remain. The current chunker indexes topic fields but not interview Q&A, so worked reasoning lives in example fields and is available to search/Ask without a new schema. Regenerated SEO copies reflect the same text.

Disposable ingestion now corrupts/restores an actual worked-case chunk in each subject, verifies exact text/corpus version, retrieves both the restored case and a missing topic by keyword, then embeds zero chunks on replay. Synthetic vectors verify mechanics, not semantic-answer quality. The register archives 419 previous field/section versions and keeps 1,439 active checks; prior evidence stays intact. No API, frontend control, dependency, scheduler or learner-history migration changed. [Verification](../TESTING.md#phase-3-applied-depth-follow-up) and [release steps](content/source-notes/phase3-applied-depth.md#knowledge-re-sync) separate local checks from pending independent review/live publication.


## System Design Foundations compatibility

Phase 3.5 revises 11 existing lessons for 0–4 YOE, retaining 71 topics and adding six assigned IDs with null legacy positions/aliases. Current Notes has 66 sections / 467 topics; HLD has 23 sections / 161 topics. All 55 other lesson snapshots, 461 pre-batch catalog rows/aliases, 330 quiz answer positions and 660 prior Knowledge IDs are preserved. Some ambiguous quiz wording is corrected under the changed content version. No schema, API, dependency, scheduling or saved-history migration changed.

Eleven worked cases and eleven focused ladders live in topic examples so the current chunker retrieves them. The 666-chunk manifest and SEO copies match current content. Disposable ingestion verifies stale-case restoration, missing-topic ingestion, exact text/corpus version, keyword retrieval and zero-embedding replay for all five subjects. Synthetic vectors test mechanics, not semantic-answer quality. The register adds 363 version-bound field/section checks without altering any prior checks; conceptual topics are not mislabelled as executed product deployments. See [source/depth and release procedure](content/source-notes/hld-phase35.md) and [verification](../TESTING.md#phase-35-system-design-foundations).


## System Design case-study compatibility

Phase 3.6 revises the 12 existing cases / 84 topics for 0–4 YOE without adding a schema, API, dependency or history migration. All 467 topic records/aliases, 330 quiz answer positions, section links and 666 Knowledge IDs remain. The 54 other Markdown lessons/register rows are unchanged. Twelve walkthroughs and practice ladders live in topic examples for current chunker retrieval. Local ingestion restores stale/missing case chunks, verifies exact corpus text/version and keyword retrieval, and embeds zero on replay using synthetic vectors. The PostgreSQL booking fence executes against the retained isolated PostgreSQL 18 cluster; finite models elsewhere do not establish production provider/distributed-system behaviour. See [source/depth and release procedure](content/source-notes/hld-phase36.md) and [verification](../TESTING.md#phase-36-system-design-case-studies).


## Phase 3 final integration

The read-only [integration checker](content/checks/phase3-integration-check.cjs) reconciles current topic identities, registered dispositions, actual planning estimates, Knowledge text/IDs, reading order and links between five subjects, nine roadmaps and five sheets. Existing catalog construction validates the three-skill seed DAG/resources; it does not establish full skill coverage. New saved-history regressions exercise all 66 Notes sections without changing completed/split/locked records or upgrading old self-reports to checked competence. Targeted disposable ingestion restores the exact CN HTTP and OS memory-rule corrections, plus missing topics, checks corpus version/retrieval and embeds zero on replay. Synthetic embeddings test sync mechanics; no live corpus was changed. [Verification](../TESTING.md#phase-37-final-subject-integration) separates the initial full run from the corrected-fixture Knowledge rerun. No API, schema, dependency or progress migration changed.

## DSA thinking preview (Phase 4.1)

Development routes: /dsa/thinking, /dsa/thinking/:patternId and /dsa/practice/:taskId. The shared experience is in client/src/pages/dsaThinking. Format validation, async loading, reference navigation, practice provenance and rendering have separate files. Reuse current Quiz/SelectField and theme tokens; no dependency, API or persistence model was added. The guide fixture is development-only and production bundles are checked for its markers.

Run node server/scripts/export-dsa-thinking.js after an approved topic/pattern mapping change. Its generated client catalog contains reference metadata only, checked against the existing sheets and roadmap. A mapped destination does not publish an activity or explanation. The original 4.0 map remains planning-only.

Written answers are not saved. Only non-personal help exposure stays in module memory, because MainLayout remounts route content. Reloading defaults prior exposure to unknown. Retries cannot remove known hint/solution exposure. Comparison and rubric selections remain self-reported, never test-checked learner evidence. No account data was introduced; existing deletion semantics are unchanged. Reviewed evidence/scheduling/Knowledge integration remains in 4.5.

[Source, format and release limits](content/source-notes/dsa-phase41.md). [Verification](../TESTING.md#phase-41-shared-dsa-guide-and-practice-experience).


## DSA linear thinking content (Phase 4.2)

Use one authored family file in `client/src/pages/dsaThinking/content/linear/`. `authoring.js` supplies common structure; it does not invent explanations. `manifest.json` keeps explicit task IDs. `guideContent.js` loads only the requested family; `guideValidation.js` checks structure; `SubpatternList.jsx` reuses the trace renderer for optional variations. Keep the original 4.1 fixture unchanged for its retained source/version record. No new API, storage or evidence producer.

Run `node docs/content/checks/dsa-linear-check.cjs` after edits: it compiles the exact displayed Java, checks every worked result and executes independent references. Review changed sources/conditions/trace/task prose separately. Refresh the version-bound `dsaThinkingLinear` register only after these checks; `governance-check.cjs` rejects stale source/report metadata and premature review/release claims. This does not index or publish drafts. [Scope and limitations](content/source-notes/dsa-phase42.md).


## DSA recursive/graph/DP authoring (4.3/4.4)

`content/advanced` uses the shared example renderer and keeps its own stable 046–105 task manifest. Shared Java definitions are isolated in `javaTypes.js`; importing a helper does not import another guide. `practiceSets.js` validates neutral fixed queues against known task IDs; no set completion is stored. Run `node docs/content/checks/dsa-advanced-check.cjs` and governance after edits. Reference-only branches show baseline implementations explicitly. See [scope](content/source-notes/dsa-phase4344.md).


## DSA integration (4.5)

`dsaThinkingLinks.js` resolves topic-level candidate links from existing IDs. `ThinkingLinks.jsx` is reused in open sheet topics, DSA roadmap steps and task-dialog help; production hides draft links. Deep Knowledge anchors open the referenced disclosure. Global search emits a shared help-opened event; mounted practice records conservative memory-only assistance. No new completion/evidence store or scheduler activity.

`export-dsa-knowledge.cjs` generates shared server content, excluding neutral tasks/hints/answers. The chunker adds it only with an explicit build option; `--dsa-preview` writes a separate manifest. `knowledge.sources.js` permits retrieval only when NODE_ENV is development/test and DSA_THINKING_PREVIEW=true; production and an unset environment fail closed. Ask cache keys include preview state. The normal seed stays unchanged. See [verification/release limits](content/source-notes/dsa-phase45.md).


## Roadmap topic preview — Phase 8.2

`node server/scripts/export-roadmap-preview.cjs` generates the development presentation projection from the version-bound draft curriculum. The client unit test rejects export drift and permits only the two intentional presentation changes among the 14 original protected sources. Existing roadmap/step IDs, planner data, scheduling, evidence and Knowledge remain unchanged. Conditional lazy routes keep new preview pages/data out of production; the production SEO check also rejects draft markers in assets. Public reading needs no personal API. Native mobile selection and URL-fragment disclosures select reading state only. [Architecture, commands and release limits](content/source-notes/roadmap-phase82.md).

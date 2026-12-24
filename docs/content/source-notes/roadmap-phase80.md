# Phase 8.0 — roadmap audit and preservation baseline

Local baseline complete. No curriculum, UI, saved plan, evidence, database or live deployment was changed. This is an inventory/compatibility audit, not a new source review or a claim that the current syllabus is complete. The owner-approved [Phase 8/8A plan](../../../direction/module/ROADMAP_MODULE.md#15-implementation-sequencing-and-work-packages) now requires clear technical topic groups and research before each changed curriculum batch.

## Verified inventory

Read directly from `client/src/data/roadmaps.js`; topic counts are summary strings, not individually verified lessons or unique skill IDs.

| Path | Steps | Topic summaries | Steps with internal practice | Sum of step estimates (hours) |
|---|---:|---:|---:|---:|
| Frontend | 9 | 60 | 3 | 193–307 |
| Backend | 8 | 62 | 8 | 160–235 |
| Full Stack MERN | 9 | 54 | 7 | 210–320 |
| Android | 8 | 45 | 3 | 185–300 |
| Data Analytics | 9 | 56 | 2 | 205–320 |
| Machine Learning | 9 | 58 | 2 | 265–415 |
| DSA | 13 | 91 | 13 | 285–465 |
| Java & Spring Boot | 9 | 63 | 6 | 240–370 |
| DevOps & Cloud | 9 | 68 | 3 | 250–400 |

All 83 steps have goals, topic summaries, estimates, checkpoints and project briefs. There are 557 summary strings, 47 internally linked steps and 36 without internal practice links. Absence of an internal link does not mean absence of learning material: every step has external resources. The 120 internal references comprise 61 Notes links and 59 sheet-topic links, all resolving to existing data. External resources have 218 entries across 182 distinct URLs. These figures count references, not independent exercises.

All current step estimates use hours. Sums above are arithmetic over authored estimates; they are not measured learner timings or the full My Plan workload. The planner also schedules related Notes, problems and projects. Catalog-level month labels do not establish a learner's finish date. Phase 8.1/8.4 must review the assumptions without inflating or silently rewriting saved estimates.

## Authority and current behavior

- Curriculum source: `client/src/data/roadmaps.js`. Generated server projection: `server/src/shared/content/roadmapCatalog.json`, built by `server/scripts/build-plan-catalogs.js`. The projection and client form choices match their generators.
- Screen: `client/src/pages/roadmaps/RoadmapDetail.jsx` already has an expandable vertical milestone list, desktop step navigation, section hashes, resources and briefs. The work is an improvement, not a new list from zero. Reading is public; this component does not load personal APIs.
- Routing: `/roadmaps/:slug` accepts semantic slugs and legacy zero-based numeric indices. Array order therefore affects old numeric URLs; step IDs affect hashes and references.
- Planner: the public choices and generator include all nine current roadmap slugs. Nine pure generation/rebuild scenarios verify this baseline, not every authenticated API journey. `roadmapMilestones.js` derives positional IDs such as `topic-1-learn`; saved generation-v2 plans retain `input.roadmapSnapshot`. Legacy generation-v1 behavior is separately covered by existing regressions.
- Knowledge: 83 stable `roadmap-<slug>#<stepId>` IDs exist in the default 666-chunk manifest. Current chunks contain milestone goals, topic strings and checkpoints; their source URL points at the roadmap page rather than an individual topic destination. No manifest or embedding changed.
- Progress/evidence: the roadmap page does not independently grade checkpoints or store a separate roadmap completion ledger. Existing My Plan and learning evidence remain authoritative. DSA thinking references remain development-only and cover the 13 DSA steps.

## Findings assigned to later subphases

| Finding | Required follow-up |
|---|---|
| Broad topic strings mix names, examples and explanations; no structured group-level curriculum exists. | 8.1: research and define named topic groups, technical names, prerequisites and required/optional depth; 8.2: concise previews and expandable learn/practise/check details. |
| Existing tests enforce 4–8 topic strings per milestone. | Update this assumption deliberately with the new group contract; do not pad or truncate the syllabus to satisfy the old display rule. |
| Some prerequisite pairs are tested, but the curriculum has no explicit prerequisite graph. | 8.1: record meaningful relationships and check missing/cyclic references. 8A consumes the same data. |
| `roadmapLinks.js` discards the topic component of sheet targets. | 8.3: preserve intended topic precision using supported sheet navigation; retain legacy links. |
| Resources are milestone-level; the project CTA opens the AI generator even when a written brief exists. | 8.3: review resource-to-topic relevance and make original briefs independently actionable; AI remains optional. |
| Topic-position changes can change new planner milestone IDs. | 8.4: deliberate stable mappings/versioning and snapshot checks; never reinterpret saved progress by new display position. |
| Knowledge/source navigation is coarser than the planned topic structure. | 8.4: reconcile exact destinations, source text, chunk identities and release gates before rebuilding affected projections. |
| SQL/LLD exercises, later career depth and draft DSA guides have availability limits. | Link current released material or checked external resources; clearly label planned/unavailable content. No false completion or dead internal buttons. |

## Research workflow for 8.1 onward

Reuse the nine existing `roadmap-<slug>.md` source records and the companion research. For each batch: inspect current coverage → read relevant primary sources/established curricula → inspect attributed learner difficulties and interview/practical reports → decide scope/order/depth → map exact learning resources → design practice/checkpoints → review simple English and technical terms → verify compatibility → record results. Keep source access dates and uncertainty. Existing November access/review statements are historical, not a fresh December re-read. Do not claim exhaustive interview coverage or success rates.

The agreed model is roadmap → milestone → topic group → named topics → learning resource → practice → understanding check. The graph and list share identities, prerequisites and destinations; a graph is not a second curriculum or progress system. No full course or new technology track is silently added.

## Reproduction and limits

- `node docs/content/checks/roadmap-phase80-check.cjs`: read-only inventory, catalog/choice equality, internal reference/Knowledge-ID checks, original identity/order comparison and nine disposable in-memory saved-plan scenarios. The scenarios test completed split history, locked split identity/date/minutes, immutable preview inputs, unique keys and saved curriculum after a simulated topic insertion.
- [Original baseline](../checks/roadmap-phase80-baseline.json) records step identities/order, topic/project/checkpoint hashes, resource targets, estimates and relevant source hashes. Initial capture used `--capture`, which refuses to overwrite it. The baseline is not a learner-data backup or a migration. Later source changes are reported and require explicit compatibility review.
- [Resource reachability report](../checks/roadmap-phase80-links.json): all 182 distinct resource URLs responded successfully after retrying two MDN timeouts. Used existing `server/scripts/check-links.js`; four concurrent requests, no accounts or secrets. HTTP success does not verify teaching quality, current page contents or permanent/free access. Initial sandbox denial was environmental and was not counted as broken resources.
- [Verification results](../../../TESTING.md#phase-80-roadmap-baseline) record actual test/build results. No live Atlas, provider generation/embedding, production seed, deployment, manual learner trial or new responsive/browser run is part of this audit. Phase 8.2/8.5 own changed-screen verification.

Next: Phase 8.1 research and topic/prerequisite structure. Keep the nine paths and protected identities until a deliberate compatibility change is approved and checked.

# Phase 8.2 — topic-group presentation preview

Local implementation of the researched structure; independent content review and approved publication remain held. [Phase plan](../../../direction/module/ROADMAP_MODULE.md#next-implementation--phase-82) · [8.1 research](roadmap-phase81.md) · [verification and limits](../../../TESTING.md#phase-82-topic-group-presentation).

## What is implemented

Development-only routes `/roadmaps/preview` and `/roadmaps/preview/:slug` render all 16 draft directions, 127 milestone goals and 272 topic groups. Entry points on the existing Roadmaps list/detail are development-only too. The production catalog still contains nine roadmaps. Production preview URLs render NotFound; no preview content enters public navigation, the SEO catalog or the production bundle.

The experience reuses existing theme tokens, fonts, layout and reading conventions. Desktop has a scrollable milestone outline; smaller screens have a labelled native milestone picker. Each group shows a short technical-topic preview, required/optional depth and a keyboard-operable disclosure. Only one group is open. Relevant glossary definitions explain terms without replacing their technical names. A visible draft notice and entry/prerequisite bridges distinguish this from a published full course.

Examples:

- `/roadmaps/preview/frontend#javascript-core`: nine clear JavaScript groups.
- `/roadmaps/preview/frontend#javascript-core/functions-and-scope`: directly opens the closure/scope group.
- `/roadmaps/preview/forward-deployed-engineering#fde-04/ai-workflow`: explicitly optional AI group with its AI Applications prerequisite; conventional integration remains required and independent.

Fragment changes select reading content only. In-place toggles preserve scroll position; desktop prerequisite navigation moves focus to the selected milestone heading. Mobile selection retains the native picker's keyboard behavior. Invalid fragments fall back safely, and unknown preview paths render NotFound. This is a normal page, not a modal or custom dropdown overlay.

## Honest availability

Existing milestone-wide resources, practice references, project briefs and self-check prompts are retained as broader milestone context. They are not relabelled as exact topic-group exercises. Candidates have background reading and explicitly proposed checks. Missing group resources/practice are explained in text, with no fake active actions, grading or completion controls. Exact mappings, original task/rubric execution and six recorded content wording corrections remain Phase 8.3 work.

No AI provider, new dependency, cloud account, additional content API or database is required. No personal API is added to these public reading pages. Reading/opening a group does not save progress, manufacture evidence or change a plan. My Plan, Today, existing task keys, completed/split/locked history, estimates and review dates remain unchanged. Existing sheet-topic resolver behavior is preserved; its precision repair is still assigned to 8.3.

## Data and code ownership

- `docs/content/roadmap-curriculum.json` remains the unpublished, version-bound design artifact. It is not a second scheduler or learning-evidence authority.
- `node server/scripts/export-roadmap-preview.cjs` deterministically writes `client/src/data/roadmapPreview.json`, a public presentation projection. It reads no environment file, learner records, database or model provider. It excludes legacy mapping hashes, evidence and scheduled-minute fields. Re-run after an approved draft edit; the unit test rejects drift.
- `RoadmapPreviewIndex.jsx` owns the preview list; `RoadmapPreviewDetail.jsx` owns selection/navigation. `TopicGroups.jsx`, `MilestoneNavigation.jsx` and `MilestoneResources.jsx` separate the reading controls and resource context. `roadmapPreview.js` contains pure fragment/glossary helpers.
- Existing `app.routes.jsx` uses conditional lazy imports gated by `import.meta.env.DEV`. `Seo.jsx` gives these pages a preview title, `noindex, nofollow` and no canonical. `seo-check.mjs` rejects draft markers/unique candidate material in production assets.

The original 8.0 baseline is not overwritten. Of its 14 watched files, only `app.routes.jsx` and `RoadmapDetail.jsx` intentionally gain gated presentation entry points. The other 12, including current roadmap data, generated planner choices/catalogs, generator/adjustment/model, shared skill/topic catalogs and default Knowledge manifest, remain byte-equivalent after newline normalization. Unit checks enforce that scoped compatibility boundary. The old 8.1 checker intentionally asserts its historical 14-file state; use its exported curriculum validator plus the new presentation tests at this phase, rather than calling a historical strict hash mismatch a scheduler regression.

## Verification and release handoff

- Client units check the deterministic export, all 16 paths/127 milestones, source schema, safe fragments, glossary matching, optional FDE AI, SEO exclusion and the 12 untouched protected sources.
- Targeted Chrome checks cover 320/390/768/1024/1440 widths, Enter/Space disclosure behavior, prerequisite focus, history/deep links, native mobile selection, scrolled touch open/close, malformed URLs, candidate status, metadata and signed-in plan-item preservation. A separate tour visits all 127 milestones, opens their first group and checks for horizontal overflow/runtime errors. It is a rendering/navigation check, not content or learner-effectiveness validation of all 272 groups.
- Existing DSA integration flows retain sheet/roadmap guide links, on-demand Ask, assistance tracking, unchanged My Plan items and Today's one Start button.
- Screenshots were visually inspected at phone and desktop widths. Automated mobile checks emulate Chrome viewports/touch; no physical-phone, Safari or Firefox run is implied. No external resources were re-audited for content quality in this presentation phase.

Actual pass counts, reruns and warnings are recorded in TESTING.md. No live deployment, production seeding, real embeddings or Knowledge rebuild occurred: the default 666-chunk corpus and separately gated DSA preview are unchanged.

Rollback: revert the presentation changes and generated preview export together; production data/progress needs no migration or restore because none was written. Continue with 8.3's exact resource/activity authoring. Phase 8.4 still owns new planner/search integration, 8.5 final release reconciliation and 8A the shared-data graph.

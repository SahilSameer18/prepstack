# Phase 4.1 — shared DSA thinking and practice experience

24 December 2026. **Complete locally as a development experience.** Java first; simple English with technical terms explained. The next authoring slice is 4.2. This does not publish 35 finished guides or replace external courses. [Governing plan](../../plans/DSA_LESSONS_PLAN.md), [4.0 audit](../dsa/README.md), [verification](../../../TESTING.md#phase-41-shared-dsa-guide-and-practice-experience).

## Research before implementation

Read the existing [learner research](../../research/DSA_THINKING_USER_RESEARCH.md) and [learning evidence](../../research/DSA_LEARNING_EVIDENCE.md) first. Rechecked these public sources on 24 December; source access is not an independent content review:

| Source | What it supports | Implementation decision and limit |
|---|---|---|
| [Margulieux, Morrison and Decker, 2020](https://link.springer.com/article/10.1186/s40594-020-00222-7), methods/results/limitations | Subgoal-oriented introductory programming material improved nearby quiz performance, while average exam performance was not significantly better. Students were not randomly assigned to sections. | Use short, reasoned steps and a missing-decision check, followed by separate practice. Do not claim this product produces demonstrated DSA transfer or hiring gains. Retain the fuller limitations in the existing evidence record. |
| [WAI disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) | Expand/collapse controls need a clear state and keyboard activation. | Native details/summary for optional examples and code. Reuse the existing SelectField for filters/help rather than adding another popup implementation. |
| [WAI tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) | A real tab widget has specific focus and arrow-key behavior. | Topic/pattern views are URL navigation links, not a custom widget pretending to be tabs. |
| [USACO Guide: Two Pointers](https://usaco.guide/silver/two-pointers), pair-search explanation | Sorted order justifies the inward pair-sum moves; sorting and scanning have different costs. | Author an original sorted-pair example, a safe-discard explanation and an unsorted counterexample. Do not apply this pair-sum rule to every two-pointer problem. |
| [Java 21 numeric contexts](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6) | Operand types determine promotion before arithmetic. | Cast one int operand to long before addition; compile and test the exact displayed method with integer-boundary inputs. |

The Loksa/Ko author PDF was unavailable through the web tool on this recheck; its earlier reading remains attributed in the existing evidence record. It is not claimed as freshly fetched. No new interviews, representative feedback sample or measured student outcomes were collected in this implementation slice.

## Experience built

Development routes:

- `/dsa/thinking`: browse 35 families or all 87 sheet-topic sections. Search, choose a sheet, clear filters and follow the same shared guide from different topics. Prerequisites appear first, grouped by authoring phase.
- `/dsa/thinking/:patternId`: the shared guide, or an honest being-prepared/missing state. Existing topic references lead back to the exact filtered index; roadmap links retain existing step IDs.
- `/dsa/practice/:taskId`: a neutral task route. Before comparison, it does not render the pattern title, guide breadcrumb, worked example, sources, external problem links or answer. The task's real conditions remain visible.

The working fixture is **inward pair search** (`dsa-guide-inward-pointers`, version `development-dsa-pair-v1`). It includes four reasoning sections, short term definitions, an original three-step trace, exact Java, one missing-decision check, a neutral practice task and a changed-condition task. The original values are labelled assumptions. Other 34 families remain planned; do not infer authored guides from mapping metadata.

Support is optional. Hints reveal progressively without a timer. The stuck-point selector offers authored help for understanding, approach, improvement, reasoning, implementation, testing and explanation. A learner can compare before finishing an answer; that does not become a successful solve. Keyboard focus moves into feedback on comparison and returns to the task heading on retry. The single decision check gives explanatory feedback without a large percentage display. Existing Notes quizzes keep their previous summary by default.

The practice rubric accepts valid alternative approaches rather than requiring agreement with one label. Free text, Java written elsewhere and rubric checkboxes are **not automatically verified**. No AI call, hosted runner, mandatory lecture sequence or mastery score was added.

## Identity, assistance and privacy

The generated client reference index contains only pattern IDs/titles/prerequisites and existing sheet/topic/roadmap references. It excludes the draft explanations. `server/scripts/export-dsa-thinking.js` derives it from the 4.0 map and existing seed data; tests detect drift. Every selected external practice reference resolves through the existing shared learning catalog.

Guide/task IDs and versions identify the preview content, but do not register a new published activity kind or create learning evidence. Guide reading does not complete a problem. Hints, obstacle help and guide exposure cannot silently become independent work through a retry or route remount. The summary records known assistance **before comparison**; viewing feedback then marks solution exposure for later same-task retries. Prior exposure defaults to unknown. A first-exposure claim is explicitly self-reported.

Only non-personal help exposure stays in module memory for this page lifetime. This is needed because MainLayout remounts route content when the path changes. A reload clears it and returns prior exposure to unknown. Written answers and rubric selections stay on the current task screen only; they are not saved, sent or restored after leaving. No local/session storage, user record or evidence record was added, so account deletion has no new stored data to erase. Existing deletion regressions still apply to the unchanged backend.

This is a learning self-check, not a secure exam. Development JavaScript can be inspected; hiding answer clues in the rendered task is not a server-side secrecy guarantee.

## Module boundaries and release boundary

- `client/src/pages/dsaThinking`: separate reference helpers, content validation/loading, guide renderer, trace, practice model and memory-only preview exposure. Reuse current fonts, colors, spacing, Quiz and SelectField. No dependencies added.
- `client/src/data/dsaThinkingCatalog.json`: generated references, checked against their source. No duplicated problem corpus.
- Existing routes mount this module only under `import.meta.env.DEV`. Reserved production URLs show NotFound. SEO stays noindex for development pages, with a neutral title on practice routes.
- Production build checks fail if development fixture/version/task markers enter emitted JavaScript. This guard was also tested with a deliberate synthetic leak, then the synthetic asset was removed.

No new HTTP endpoint, request schema, database model, progress migration or shared-evidence producer. Preserve all five seeds, problem URL rules, current topic catalogs, 13 DSA roadmap steps, saved solves/reviews and My Plan Today. The reviewed curriculum/evidence/search/scheduling integration remains in 4.5.

The fixture has not entered CS Notes, the Knowledge manifest, SEO lesson copies, Atlas or real embeddings. A local preview is not publication. Independent guide review and owner-approved release remain pending; record the version-bound self-check in the existing content register.

## Verification and next work

The [exact-code checker](../checks/dsa-guide-check.cjs) and [saved output](../checks/dsa-guide-check-output.txt) verify the three authored trace rows, practice arithmetic, unsorted counterexample and **22,316 Java comparisons** against a simple pair-enumeration reference. Empty/single-item arrays, repeated/negative values, no pair, original-array preservation and int boundary values are covered. Java 21 compilation targeting ran on installed JDK/JVM 27, not a native Java 21 runtime. This verifies authored code, not learner submissions.

Permanent tests cover all 87 bidirectional destinations, 35 shared identities, prerequisite order, format failures, help-history monotonicity, unknown exposure and no silent activity publication. Focused Chrome journeys cover the index, guide and both task paths, four widths (320/390/768/1366), keyboard controls, mobile touch/dropdown closure/focus, reduced motion, load/error/retry/missing states, both themes and no personal progress API calls. Final suite results and actual limitations are recorded in [TESTING](../../../TESTING.md#phase-41-shared-dsa-guide-and-practice-experience).

Next: **4.2 linear, search and ordering reasoning**. Author the agreed families and their subpatterns, check their own technical sources, examples, counterexamples and independent variations, and use this shared flow. No separate learner-pilot pause or full DSA lecture library is introduced.

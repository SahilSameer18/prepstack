# Phase 6 V3 — reference direction and responsive review

**Historical 6.0 design proposal. Current implementation: 6.2/6.3 completed locally, 29 December 2026.** See [actual implementation evidence](../../../../TESTING.md#phase-62-and-63-lld-guides-and-cases--29-december-2026) and the [remaining 6.4–6.7 plan](../../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#remaining-phase-6-execution-plan--64-through-67). The following describes the earlier proposal checkpoint, not the current build. Owner supplied the seven desktop references and requested phased execution. The original ten-board concept is superseded. The supplied pictures establish the desktop direction; corrections below override their illustrative text. Derived views are proposals, not current production screenshots or validated lessons/downloads. Later implementation was separately authorised; do not treat this historical proposal as the current completion record.

[Authoritative eight-subphase plan](../../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6) · [Research and readiness evidence](../../../content/source-notes/lld-phase60.md#phase-60-execution-and-v3-reconciliation--29-december-2026) · [Open the local proposal](proposal.html)

## One module, four sections

Overview orients; Learn contains the twelve canonical guides; Design contains eight worked cases; Build contains ten implementation tasks. First action opens Requirements with a familiar example. Experienced learners can enter a case/task directly. Review and reference expand within the same Build task, not into extra top-level sections. Preserve the actual PrepStack logo/global Learn placement/navbar/theme, not the pictures' alternate branding.

## Seven supplied reference pictures

Original files are copied without image editing. [Recorded SHA-256 hashes](reference-assets.json) make provenance explicit.

| Core layout | Owner reference | Derived desktop | Derived mobile |
|---|---|---|---|
| Overview | [Original](01-overview-reference.png) | [Preview](01-overview-desktop.png) | [Preview](01-overview-mobile.png) |
| Learn catalogue | [Original](02-learn-reference.png) | [Preview](02-learn-desktop.png) | [Preview](02-learn-mobile.png) |
| Learn lesson | [Original](03-lesson-reference.png) | [Preview](03-lesson-desktop.png) | [Preview](03-lesson-mobile.png) |
| Design catalogue | [Original](04-design-reference.png) | [Preview](04-design-desktop.png) | [Preview](04-design-mobile.png) |
| Case workspace | [Original](05-case-reference.png) | [Preview](05-case-desktop.png) | [Preview](05-case-mobile.png) |
| Build catalogue | [Original](06-build-reference.png) | [Preview](06-build-desktop.png) | [Preview](06-build-mobile.png) |
| Assignment workspace | [Original](07-assignment-reference.png) | [Preview](07-assignment-desktop.png) | [Preview](07-assignment-mobile.png) |

Expanded Build views: **[full review desktop](08-review-desktop.png) / [mobile](08-review-mobile.png)** and **[reference desktop](09-reference-desktop.png) / [mobile](09-reference-mobile.png)**. These illustrate complete available space and interactions, not finished curriculum or checked Java. Actual reference code, starters, sources and fixtures belong to their authoring batches; prototype pseudocode is labelled.

## Corrections carried into the proposal

- Confirm **R1**: available stays 2, active held becomes 0, confirmed becomes 3. The repeated-release requirement is “never return extra stock”; exact replay semantics will be frozen in the versioned task contract.
- Accepting Gate A immediately occupies P3 and reduces available to 0. Rejected Gate B leaves it unchanged. This is one possible ordering, not a claim that A always wins.
- Correct entity/relationship meaning: one ticket references one vehicle and one spot; a vehicle can have multiple historical tickets. Actual class/sequence diagrams must match the future reference implementation.
- Beginner Guide 02 opens with the normal single-car path, then optional concurrency. The full guide retains entity/value/equality topics; the preview is not its complete content.
- Job Scheduler baseline does not require persistence. TTL is not an unstated background timer. A Rate Limiter task names its algorithm. No public image text becomes executable source.
- Small screens stack primary content, offer local setup access and retain readable table text with local horizontal scrolling. They do not pretend to run Java or show automatically verified scores.

## States demonstrated and limitations

The proposal exercises the primary start, catalogue search/empty/reset, selected parking transitions/reset, corrected inventory table, guided/independent navigation context, deliberate reference reveal/cancel/Escape/focus/Back, and per-tab notes across refresh/Clear with storage-unavailable fallback. Synthetic drafts remain in the local proposal tab only; no API or account is involved.

The 29 December owner storage answer was “no backend, do whatever is best”. Proposed application behavior is bounded `sessionStorage` notes keyed by task/version, Copy/export/Clear and visible memory fallback, not account history. Browser restoration/duplication can retain/copy session data; no secure-delete-on-close promise. No automatic provider sharing. Existing Behavioral Story Bank is unaffected.

Native Java/JUnit/build validation has not happened: this machine exposes Java 27 and no Maven on PATH. A native Java 21 LTS/build pin is the first 6.1 setup check. Public reference reveal is a spoiler deterrent, not protection of publicly accessible downloads or proof of unseen work.

**Review status:** mechanical prototype checks and selected rendered-screen inspection are recorded in TESTING.md. Actual learner/physical-device/screen-reader review and owner acceptance of the derived mobile/expanded views remain pending. Do not claim 6.0 visual acceptance or proceed to 6.1 automatically; the owner requested one subphase at a time.

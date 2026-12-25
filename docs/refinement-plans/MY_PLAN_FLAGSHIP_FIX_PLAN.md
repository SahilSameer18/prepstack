# PrepStack — My Plan Flagship Fix & Integration Plan

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Revision:** 1.0 · 25 December 2026
**Status:** Recommendation for owner approval; no implementation or publication authorized by this document
**Audited revision:** `ff3468552bb18aa31af689c638e8be3ad1c1fdd5` (`main`)
**Scope:** Existing My Plan, the learning loop, and its integration with the 16-phase PrepStack master roadmap
**Product principle:** My Plan is the heart and brain of PrepStack. A learner should never need to figure out the preparation system before they can start preparing.

---

## 0. Execution summary — read this first

**Do not replace My Plan.** Extend the existing deterministic scheduling engine, learning evidence contract, task experience and recovery workflow. My Plan should answer four questions in plain English:

1. What should I learn next?
2. What should I do to understand it?
3. How can I check whether I understand it?
4. What should I do if I forget it, cannot solve it or miss a day?

### When this document is used

This file is not a new seventeenth phase. Use its work packages at the checkpoints below.

| Checkpoint | Work package | Immediate action |
|---|---|---|
| Current Phase 8.2/8.3 checkpoint | MP-R0, MP-R1 | Reconcile current HEAD/local work; repair confirmed capacity and evidence defects |
| Before continuing content refinement | MP-R2 | Establish a lightweight common teaching/activity contract; no large migration |
| CS Notes / DSA Thinking corrective slices | MP-R2 | Pilot and refine exact learning units using the existing two fix files |
| Current Phase 8.2/8.3 or 8.3 corrective work | Roadmap UX fix | Consolidate duplicate roadmap presentation and improve learning flow |
| Phase 8.4, then 8.5 | MP-R3 | Verify actual roadmap coverage, handoff, availability and preservation |
| Phases 7 → 5 → 6 | MP-R2 | Author activities to the common contract while completing approved curriculum |
| Phase 9 | MP-R4 | Common study-task experience and navigation; accessibility |
| Phases 10A–10C | MP-R5 | Connect approved role-gap, project and grounded-help inputs |
| Phase 10D | MP-R6–MP-R8 | Finish learner personalization, adaptive evidence, review, recovery and bounded Autopilot |
| Phases 11–15 | MP-R9 | Integrate verified downstream activities and validate the whole product |

**Critical distinction:** Execute immediate correctness and contract work now. Do not implement every future My Plan feature during Phase 8. Phase 10D remains the flagship intelligence upgrade.

### Corrective order and scope

Use BUILD_CHECKLIST.md as the single sequence. First review the complete DSA, Notes and Roadmap examples/screens in the educational standard. After owner approval, implement one bounded corrective batch, then apply the accepted approach selectively and resume 8.3 → 8.4 → 8.5. The main order remains 8 → 7 → 5 → 6, followed by existing downstream dependencies. Do not require a full Notes/DSA rewrite before Roadmap authoring can continue. Reproduce critical planner defects separately; correctness maintenance need not wait for the 10D redesign. Broad adaptive work remains in 10D.

### Non-negotiable requirements

- **Today is sacred:** only the scheduled tasks, their estimated time and one Start button. No graphs, coaching widget, extra action buttons, banners or elaborate analytics without the owner's explicit decision.
- One scheduler, one canonical activity/reference system, one shared evidence contract, one AI budget authority. No duplicate planner or competing daily queue.
- The essential flow must work without any LLM, paid API, hosted runner or new paid infrastructure.
- Keep learning content freely readable; account-gated personal progress, plan saving and private evidence remain protected.
- Preserve all existing IDs, plan keys, completed work, review history, saved snapshots and progress unless an explicit, tested, owner-approved migration is required.
- Keep simple English, progressive disclosure, accurate technical language and worked examples.
- Clearly separate task completion, self-report, demonstrated skills, verified assessment and unknown evidence. Never invent readiness percentages or promise employment.
- Any change to scope, deadline, availability or substantial scheduling policy needs understandable preview and user confirmation.
- Read the repo agent rules; never stage/commit/push, never touch `server/.env`, never use owner ports for disposable tests. The owner approves release.

---

## 1. Authorities, current state and audit scope

### 1.1 Read these sources before implementation

| Repository document | Why it matters |
|---|---|
| `AGENTS.md`, `CLAUDE.md`, `docs/HANDOFF.md` | Agent rules, execution state, current contracts |
| `BUILD_CHECKLIST.md`, `PROJECT_STATUS.md`, `TESTING.md` | Approved next step, actual implementation and verified results |
| `direction/whole/PREPSTACK_PRODUCT_CHARTER.md` | Flagship strategy and product boundaries |
| `direction/whole/PREPSTACK_MASTER_ROADMAP.md` | All 16 phases and 10A–10D dependency overlay |
| `direction/whole/CONTENT_UPGRADE_MASTER_PLAN_V2.md` | Overall upgrade direction |
| `direction/whole/MODULE_IMPLEMENTATION_PLANS.md` | F01–F03 flagship, F08 dashboard, F09 validation |
| `direction/whole/UPGRADE_PROTECTION_POLICY.md` | Data, IDs, migration, release and rollback gates |
| `direction/whole/CONTENT_GOVERNANCE_STANDARD.md` | Source quality, review and release |
| `direction/module/MY_PLAN_MODULE.md` | Original flagship research, requirements MP01–MP13 and work packages MP-A–MP-F |
| `docs/plans/MY_PLAN_PLAN.md` | Existing planner behavior, decisions 7/21/22/33/37/42 etc. and repair history |
| `docs/research/MY_PLAN_LEARNING_AUDIT.md` | Prior measured scheduling outputs, repaired and open gaps |
| `docs/research/COMPETITOR_PLANNERS.md` | Prior market comparison; not proof of competitor algorithms |
| `docs/research/STUDENT_CHECK.md` | Phase 0 learner-baseline protocol |
| `docs/ENGINEERING.md` | Phase 2/2A evidence, catalog and migration contract |
| `direction/module/ROADMAP_MODULE.md` | Phase 8.2–8.5 / 8A, integration requirements |
| Other `direction/module/` companions | Assessment, Knowledge, Projects, Analyzer, DebugLab and Simulations |
| Three earlier corrective Markdown files | Existing CS Notes, DSA Thinking and roadmap recommendations |

The inspected revision recorded Phase 8.1 as technically complete locally and 8.2 as the next step. Owner reports reaching approximately 8.2 or 8.3. **The owner may have newer unpushed work.** Record actual HEAD, working-tree changes, tests and statuses before touching anything. No completed phase is reset by this file.

At the inspected revision: 5 DSA sheets, 9 runtime roadmaps, 66 CS Notes sections / 467 topics / 330 quiz items / 127 diagrams, 35 locally implemented DSA Thinking guides with gated publication, and the Phase 2A shared evidence foundation. Seven roadmap expansion candidates are draft/research, not seven shipped paths. Verify these counts again; do not present historic counts as today's live behavior. Independent review and live publication gates remain separate from technical completion. The Phase 0 live learner pilot was deferred by owner decision while the backend was suspended.

### 1.2 Current implementation strengths

Preserve: deterministic generator; fixed daily study budgets; time and goal configuration; anonymous preview and authenticated personal preview; canonical problem deduplication and sheet sync; coverage warnings; split tasks; review ladders; skip/star/substitute; explicit move/rebuild; custom tasks; pause/resume; review spreading; saved history; owned report import; optional starting checks; repair/transfer/rehearsal offers; bounded effort feedback; calendar day settings; auth, optimistic revision checks, transaction paths and prior regressions.

Do not rebuild these features just to change the UI. Improve the experience over the existing contracts, with an adapter only where needed.

### 1.3 Evidence from the read-only audit

The audit executed **153 existing planner-focused tests** (33 suites; all passed), including the existing 800-request scenario test. It also generated **375 new schedules** using actual repository catalogs: five availability profiles × five durations (4/8/12/26/52 weeks) × 15 goal/catalog combinations (5 placement sheets + 9 role roadmaps + 1 big-tech sheet). Standard pace and the four core CS subjects were used for non-role cases; this is a bounded matrix, not comprehensive population data.

| Finding | Observation | Interpretation |
|---|---:|---|
| Syllabus minute accounting | 0 mismatches / 375 | Initial packing conserved estimated curriculum minutes |
| Initial daily planned budgets | 0 violations / 375 | Initial generator is a strong foundation |
| Save eligibility | 2 plans exceeded the existing 600-row limit and were refused | Honest existing guard; long-path capacity/UX concern, not silent save failure |
| Roadmap-related omissions | 197 / 225 role plans | Capacity can legitimately require deferral |
| Omitted roadmap work with all displayed DSA/Notes groups fully covered | 12 / 225 | Detailed coverage is incomplete for role plans |
| No separately scheduled project in horizon | 57 / 225 role plans | Investigate early application and scope, not proof that no learner practised |
| No Notes in first scheduled calendar week in placement cases | 65 / 125 | Breadth/depth policy needs intentional design, not indiscriminate shuffle |

Illustrative actual output: a 12-week plan, 1 h per weekday, 3 h Saturday and Sunday rest (96 h available, before reservations). Blind 75 + core CS scheduled 3,188 of 6,808 estimated minutes; Backend roadmap 3,495 of 13,279; Full-stack 3,864 of 17,197; Java/Spring 3,706 of 20,404. These are minutes of selected scope, not ability or interview-readiness percentages.

Additional targeted experiments found a repeated Today budget problem, oversized fallback, unbounded destination-day move at the pure-function level, split DSA outcome provenance loss and absence of automatic roadmap-specific review ladders. See Section 3 for exact reproduction and policy distinctions.

**Audit boundary:** This was a source audit plus local pure-function and focused test execution, not a fresh full app/API/visual-browser audit or learner pilot. No live service, production data, paid provider or deployment was touched. Reproduce findings against current HEAD before implementing. Later tests in this document are requirements, not claims that they passed.

---

## 2. Target product: one preparation system

### 2.1 Responsibilities and data flow

```mermaid
flowchart TD
  L[Learner goal, starting point and availability] --> P[My Plan: deterministic scheduler]
  R[Verified curriculum and activity registry] --> P
  E[Owned evidence with provenance] --> P
  P --> T[Today: tasks, estimated time, Start]
  T --> A[Open exact study activity]
  A --> E
  E --> N[Explain recommended next action]
  N --> C[Preview material changes; learner confirms]
  C --> P
```

The module defines instructional content and valid activity candidates; My Plan selects and schedules them; the evidence service records the actual observation; the dashboard projects authoritative state; Knowledge explains with approved sources. None owns a second daily timetable.

### 2.2 Product experience by learner

| Learner | Target experience |
|---|---|
| Absolute beginner | Guided start; recommended foundations and small examples; no need to choose an unfamiliar sheet upfront |
| Placement student | DSA + CS + relevant career work, realistic workload, easy revision |
| Returning learner | Restore old skills via checks; retain previous history |
| Working engineer | Role-specific gaps, uneven availability and deeper practical activities |
| Role switcher | Reuse relevant demonstrated foundations; preview missing skills and realistic scope |
| Learner with an imminent interview | Preserve existing pause/ordinary short-plan mechanism and explicitly scoped preparation; do not revive deferred automatic multi-interview scheduling without approval |

### 2.3 Four learner-facing promises

1. **I know what to do now.** One Start action opens the right activity, not a collection of links.
2. **I know why this is useful.** Clear objective, relevant requirement and a meaningful finish.
3. **I know what I understood.** Honest feedback with provenance; help is normal, not failure.
4. **I can continue when life changes.** No surprise workload, no lost work, no guilt-based streak pressure.

---

## 3. MP-R0 / MP-R1 — Immediate corrective maintenance

**Placement:** Before further dependent Phase 8 integration; after a safe checkpoint of current work. P0 first. This work corrects current behavior; it does not pull the whole of Phase 10D forward.

### MP-R0 — Baseline and owner decisions (P0)

- [ ] Check `git status`, commit, current phase, outstanding changes, and source/behavior differences from the audited revision.
- [ ] Capture public/personal preview, active/paused/expired plans, split work, custom work, reviews, report imports, shared evidence references and existing aliases using synthetic/disposable fixtures.
- [ ] Record current output, tests, and mobile/desktop screenshots where available; record missing capabilities rather than fabricate results.
- [ ] Reproduce P0/P1 findings below; classify fixed/in-progress/reproducible/not reproducible.
- [ ] Record an owner-approved day capacity and manual override policy, plus historical compatibility rules.
- [ ] Keep a small reviewable slice per defect. No unrelated redesign, bulk migration, deployment or paid calls.

### MP-R1.1 — Today consumes remaining capacity (P0)

**Evidence:** `server/src/modules/plan/planAdjust.js`, function `todayView`, computes fresh/carry/review room from declared hours and currently open work. In the audit, a synthetic learner with 60 minutes available, one 40-minute current task and three 40-minute overdue tasks received one task after another: 160 minutes cumulatively, despite each refresh showing only 40 minutes. Review selection can likewise refill its full allowance after a review completes. This is a sequential budget bug, not a failure of initial generator packing.

**Repair design:**

- Keep planning estimates and actual observed time separate. Do not claim elapsed duration when only estimated minutes are available.
- Derive one daily capacity snapshot from authoritative owned plan state and the user's configured study-day boundary.
- Count completed activities against the day they were performed (including overdue tasks completed today); account for same-day completed reviews exactly once. Externally synced solves must not be credited twice or automatically treated as measured duration.
- Distinguish today's scheduled unfinished work, spent estimated effort, reserved review allowance, completed-review effort and outstanding backlog. Preserve original scheduled date separately from completed date.
- Keep the existing generation policy (up to 70% new work, 15% review, 15% buffer). For recovery, settle whether an explicit use of unused buffer is permitted; never silently expand beyond declared availability. Do not call a changed policy owner-approved without a decision.
- If legacy records cannot reliably establish spent review effort, use an explicit conservative fallback and record uncertainty. Inspect current `lastReviewDay` / `lastReviewAt` and legacy adapter; introduce minimal idempotent consumption events only if required.
- Recompute after completion/undo/review without re-opening a full budget. Transaction/revision protection must hold for two tabs, retries and stale snapshots.
- Preserve the fixed Today markup. Budget/debt details and extra-work controls belong in Plan/Reviews/active task only.
- Once budget is used, stop offering additional new work by default. A chosen extra session is a separate explicit action outside Today.

**Acceptance:**

| ID | Fixture | Required outcome |
|---|---|---|
| R1-T01 | 60 min, four 40-min current/carried items; repeatedly call Today and complete | A second 40-min item is not automatically offered after first has consumed 40 min; offered/completed auto-work never exceeds allowed budget |
| R1-T02 | Review queue larger than review allowance | Completing one review reduces today's remaining review capacity; waiting reviews retained |
| R1-T03 | Same task completion retry / concurrent tab | No doubled consumption or credit |
| R1-T04 | Completed early/late, undo, external sheet solve | Correct study-day attribution; original history and source maintained |
| R1-T05 | Midnight/custom rollover, timezone change, pause/resume, future-start and rest day | No duplicated or phantom day effort; existing lifecycle invariants hold |
| R1-T06 | No activity fits remaining capacity | Day can end gracefully; any explicit shorter/extra work is a preview outside Today |
| R1-T07 | Existing Today contract | Only allowed title/time/tasks/Start; no second button; 375px first-action visibility |

### MP-R1.2 — Oversized work and moving work (P0/P1)

**Evidence:** The legacy Today fallback can deliberately display a task larger than available time (observed 80 min for a 60-min day). This behavior was documented previously; changing it requires an explicit policy decision, not a silent regression. Direct `moveItem` test accepted moving 30 minutes to a day already containing 40 minutes; the pure function checked date, move range, rest/mock restrictions but not full destination capacity. Validate the actual mutation/API path at HEAD before classifying API impact.

**Repair design:**

- Use one authoritative remaining-day capacity checker for all mutable scheduling operations: move, duration edit, custom-add, report import, learning-practice insertion, substitution, rebuild and recovery. Reuse `planTaskSchedule.js` and existing primitives, extending where needed rather than creating independent arithmetic in UI.
- Include kept/locked tasks, review reservations, task duration, used estimated time and study-day policy. Refuse or preview a feasible alternative if a move would overfill, violate order or push an indivisible exercise outside its window.
- Explain why a task will not fit; offer another eligible day or a bounded schedule preview. If the owner approves overrides, make them explicit with exact overage and never label the overloaded day realistic.
- A meaningful smaller continuation is preferable to asking a learner to do 80 minutes in 60. Split only when there is a pedagogically useful stopping point and enough time. For legacy tasks without a safe boundary, tell the learner the estimate and offer rescheduling/partial continuation instead of quietly marking the whole task done.
- Preserve existing custom tasks and original plan keys; do not regenerate completed work; do not silently shift locked items.
- For roadmap and DSA sequences, respect prerequisite semantics and completed-part order, not only calendar proximity.

**Regression fixtures:** 40 + 30 into 60; completed time already spent; oversized overnight carry; zero-hour/rest day; split ordering; locked/manual task; report-range overload; preview hash stale; concurrent duration edits; move to mock day; exactly-fit boundary. Assert no silent drop or double-count. If an old imported plan is already overloaded, display and repair with consent; do not mutate history silently.

### MP-R1.3 — Accurate assistance across split tasks (P0)

**Evidence:** In a two-part DSA task, `markDone` called with result `solution` on part 1 and `alone` on part 2 starts the final ladder as `alone`. The earlier part result was not represented on the resulting parts. The separate bounded attempt history may preserve an observation, but final result classification is misleading if interpreted as independent acquisition.

**Repair design:**

- Separate session/part completion from activity attempt outcome and independent mastery evidence.
- Record assistance conservatively for each attempt/part. A retry of familiar material after using a solution is not a first independent solve. Distinguish "completed with help", "reproduced independently after help" and "independent unfamiliar attempt".
- A final split part may close the same task but cannot erase prior assistance. Map to existing review ladder conservatively until the owner approves an adaptive policy.
- Permit unfinished work without forcing "solved alone" or a failing grade. Do not create review ladder / sheet solve until the correct final-part semantics are met.
- Preserve existing sheet progress semantics (completed practice is not the same as independently mastered skill). Legacy `done: true` writes defaulting to independent need an explicit compatibility review; future evidence producers should distinguish unspecified assistance from an explicit independent report.
- Maintain same-day attempt deduplication, correction history and account ownership. Do not backfill unsupported "independent" results or rewrite historical ladders merely for cleaner UI.
- Capture the source activity and version, part identity, observed assistance, and self-reported versus checked result in the existing evidence design; use typed unknown where necessary.

**Tests:** solution → alone across two days; hints → alone same day; multiple retries; partial unscheduled remainder; out-of-order parts; skip/unskip; untick/correction; external solve sync; same identity across sheets; stale write; old plan with missing assistance. No false first independent solve, duplicate completion or incorrect sync. Final information should remain explainable to learner.

### MP-R1.4 — Audit other capacity/evidence edge cases (P1)

These are review targets, not additional confirmed bugs.

- Active, paused, expired and finished state transitions, including review dates beyond deadlines.
- `onTrack` should be presented as calendar progress, not skill/readiness. Verify late completion, future tasks and carried work don't produce misleading messages.
- Review backlog fairness, overdue ordering and oversized review starvation; compare before and after.
- Initial role and placement packing, duplicate links, shared prerequisites, adaptive practice refits.
- 600-row save limit: preserve current refusal; suggest a smaller real scope instead of dropping silently. Do not remove storage limit without load/size benchmarks and explicit approval.
- Invalid or missing content links; guest/private preview parity; no automatic replacement of old plan.

**MP-R1 exit:** Reproductions recorded, patch tests fail against pre-fix implementation and pass with fixes; no preexisting invariant broken; day accounting decision recorded; relevant real API/browser journey verified before release; full verification Section 12. No autonomous broad scope mutation.

---

## 4. MP-R2 — Shared activity and teaching contract

**Placement:** Define now with minimal metadata and validated pilot; author in CS Notes/DSA/Roadmaps and later curriculum batches; renderer in Phase 9; shared evidence producers and adaptive scheduling in Phase 10D. Align with Phase 2/2A; do not prematurely add a second registry or database.

### 4.1 What a schedulable learning unit must provide

A topic is not a task. "Learn dynamic programming" is too broad. A schedulable activity has a clear objective and finish condition.

| Field (conceptual, map to existing structures) | Meaning |
|---|---|
| Stable activity ID and typed content ref | Resolve the source material; keep existing identities and aliases |
| Content/activity version | Tie evidence to what was actually used |
| Title / plain objective | What learner should understand/do; technical term explained |
| Type and stage | Learn, guided practice, independent solve, recall, application, repair, project, rehearsal |
| Skill/concept IDs | Canonical registry links; unknown remains unmapped |
| Prerequisites | Verified dependency links; distinguish required from recommended |
| Estimated minutes and basis | Explicit assumption, not actual observed time |
| Split policy / checkpoint | Divisible only at meaningful boundaries; resume cue, no duplicate effort |
| Exact destination | Route/anchor or vetted external resource; graceful fallback |
| Activity instructions | Small example or reference, action, finish condition |
| Help policy | Graduated help; do not reveal answers/pattern in assessment prompt |
| Checks / rubric | Criterion, expected observation, method, assistance |
| Availability | Draft, verified locally, reviewed, released, retired; only eligible published work scheduled in production |
| Scope category | Required, optional or specialization, with owner-reviewed priority |

Example logical record — illustrative, not a ready-to-run schema:

```yaml
activity: existing-canonical-id
version: released-content-revision
title: "Understand why a hash map helps"
stage: guided-practice
objective: "Use a small array to explain a value-to-index lookup."
estimatedMinutes: 20
estimateBasis: author-estimate
prerequisites: [verified-array-foundation]
destination: existing-dsa-thinking-reference
finish: "Explain the lookup and trace one example before seeing code."
evidenceMethod: self-reported
assistance: unknown-until-recorded
availability: draft
```

Use real IDs from current catalog, not these placeholders. Stable plan keys and historical roadmap snapshots remain authoritative. New logical activities must map through versioned adapters where necessary. No unreviewed content becomes a task just because a metadata record exists.

### 4.2 Simple-English study template (common to all modules)

1. **What you'll learn** — one short sentence, specific outcome.
2. **Why it matters** — practical or interview use case.
3. **Start here** — tiny concrete example; explain unfamiliar terms.
4. **Try it** — guided or independent action appropriate to prior evidence.
5. **Check your understanding** — one meaningful question / task.
6. **What next?** — honest outcome and a follow-up recommendation.

Use progressive depth: essentials first; intermediate reasoning and edge cases next; advanced technical depth on demand. Do not simplify away conditions, failure cases and correctness. Teach before testing a new prerequisite. Interview follow-ups must remain technically verified, not AI-polished guesses.

### 4.3 Content producers and My Plan consumer

| Producer | What to expose | My Plan must not do |
|---|---|---|
| CS Notes (Phase 3R) | Exact section/topic/activity refs; concept-specific task, quiz/check, worked examples and estimates | Duplicate the CS library or infer mastery from reading |
| DSA Thinking (Phase 4R) | Guide/subpattern, neutral exercise, help semantics, Java-tested examples | Leak pattern/hints from task labels into independent mixed practice |
| Roadmaps (Phase 8) | Milestone/group/subtopic IDs, prerequisites, resources, practice/checkpoints | Create a second roadmap schedule or pretend draft paths are ready |
| SQL (5), LLD (6), Career (7) | Verified query/design/explanation activities, criterion and evidence method | Require unshipped runners or grade self-report as verified |
| JS/TS (13), Backend (14) | Progressive learning objectives and practical engineering checks | Clone equivalent foundations across tracks |

Shared contract pilot: choose one Notes unit (e.g., transactions), one DSA unit (e.g., sliding-window applicability), and one role roadmap unit with exact source. Review the units for clear instructions, finish, links, estimates, assistance policy and saved-history compatibility. Select actual examples only after reading the current content. Use the earlier correction files for teaching details; do not rewrite them here.

**MP-R2 exit:** Three validated activity fixtures, common authoring checklist and traceability; no mandatory new storage/service; unshipped content stays gated; existing generic refs still work. New consumers know how to resolve both legacy and supported structured activities.

---

## 5. MP-R3 — Roadmap coverage and integration

**Placement:** Phase 8.4 (presentation work may begin during 8.2/8.3 corrective work). Verify at 8.5 before the shared graph extension 8A.

### 5.1 Exact problem

`planGenerator.js::coverageByGroup` currently accounts for Notes and DSA groups only. `PlanCoverage.jsx` renders sections/problems, and `PlanPreview.jsx` refers users to lists of omissions. In role plans, learning milestones and projects may be absent from the detailed breakdown, even though the aggregate omission count is correct.

### 5.2 Correct coverage contract

Extend existing response additively (inspect actual schema), not another computation in the browser. Group by canonical roadmap step/milestone/topic-group where approved, with type and version.

Show mutually understandable categories: scheduled in full, scheduled in part (including unscheduled remainder), capacity-deferred, user-excluded, already completed/known with basis, blocked by prerequisite, unavailable/not released, optional outside chosen scope.

For each selected scope, distinguish base activity count from scheduled row/part count. Show estimated minutes separately from item counts. Avoid claiming "100% complete" when only one part is present. Every eligible selected activity must reconcile to its planned and remaining effort or an explicit exclusion reason. Related linked Notes and DSA groups remain useful, but should be clearly subordinate to role scope. Shared foundations scheduled once, with linked attribution to roles. Preserve old `byGroup` compatibility and historical snapshots.

### 5.3 Roadmap user journey

Roadmap selection → clear milestone/topic-group → exact learning resource → "Create study plan" or "Open My Plan" → supported planning preview populated with selected intent → confirmation → existing daily workspace. No dead action, silent replacement, duplicate plan, or overlapping planned task just because user entered through a different module.

For existing active plan: offer open current or preview changes/import only when supported. If scope change isn't supported yet, explain the limitation rather than invent a working button. Preserve graph/list parity (8A) using the same curriculum and progress identity; graph must not own scheduling state.

### 5.4 Regression/acceptance

- Reproduce 12 affected role cases from the audit or equivalent current fixtures: complete linked DSA/CS coverage with omitted role milestones must visibly show those omissions.
- Test all nine shipped paths and each expansion candidate only at its eligible state. Draft/unavailable entries may not be scheduled as ready.
- Verify leaf/prerequisite/estimate/link identities and snapshot compatibility across curriculum upgrades.
- Validate minute conservation when milestone partially scheduled; no duplicate credit across shared foundations; no loss of completed/skipped/locked work.
- Verify public preview and owned preview, active-plan replacement, navigation back to exact roadmap, auth, mobile and keyboard.
- Keep 8A deferred until list/details/link contract works.

---

## 6. MP-R4 — Common study task experience

**Placement:** Phase 9, after producer fixtures and critical scheduling repairs. Pilot component changes earlier only where they unblock current learning and are independently testable. Do not bring forward a full homepage/onboarding redesign.

### 6.1 Target information architecture

- Existing Today remains minimal and unchanged in structure.
- Plan: weekly/current scope, what remains, meaningful adjustments; hide complex controls under understandable intentions, not hidden critical limitations.
- Reviews: scheduled today, waiting/due, future, evidence type and realistic minutes; group backlog without deleting it.
- Starred/History: preserve routes, existing records, read-only semantics and practice access.
- Study task: open exact selected activity, instructions and return context.
- Future skill evidence detail: opt-in drill-down outside Today (Phase 10D).
- Dashboard: proposed default Overview with one authoritative next action; active-plan users continue through the canonical My Plan study route. Preserve old dashboard tab URLs. Overview is pending screen approval, not a second workspace or scheduler.

### 6.2 Opened activity layout (illustrative)

```text
Explain how a database transaction works        ~25 min
What you'll learn: why either all changes succeed or none do.
Start with a transfer between two accounts.
[Study the example]  -> exact existing explanation
Try: predict what happens when the second write fails.
[Need a hint?]       -> reveal one relevant hint, if appropriate
Check: explain this in your own words.
How did it go?
  Understood without help / Needed help / Not finished
[Save result]         -> record actual evidence, then return to My Plan
```

Keep study time visible inside the task, not a mandatory timer. Use plain language and no unnecessary badges. Make "I don't understand yet" and "Not finished" legitimate actions. Give a clear return path if an external practice site opens in a new tab. DSA Thinking help is currently accessible in task options; make it naturally findable inside eligible opened tasks, respect help exposure and assessment stage. Keep old options and support legacy plans.

### 6.3 Activity-specific behavior

- Notes: explicit subsection/learning objective; preserve five-question quizzes and stored scores; split at meaningful topic boundaries rather than replay entire section. Offer code/diagram when it helps.
- DSA: guide only if learning/repair or user requests help; independent exercise hides solution and pattern tag; capture assistance and incomplete state; relevant fallback for inaccessible problem.
- Role learning: exact topic resource, small specific exercise and rubric/checkpoint; generic "work through an example" alone insufficient. End-of-step checks require prerequisites.
- Projects: build checkpoint and test/defense criteria, not "finish project" in one arbitrary session.
- Reviews: recall prompt first; answer/explanation after attempt; full re-code is separate scheduled practice, not a three-minute review.
- Career: answer and follow-up exercise; practical rubric, no fabricated achievements.

### 6.4 UX and failure-state contract

Test phone 320/375/390, tablet, desktop, zoom/reflow, dark/light and keyboard. Accessible names, focus restoration, dialogs, reduced motion, contrast and screen-reader readable progress. Load, loading retry, no-plan, paused, review empty/overdue, expired, resource unavailable, save failed, stale preview, and slow/offline connection states. Preserve user position, inputs and prior results on failure; never silently save twice. Auth/public gating unchanged. If native browser/mobile testing is not available, report coverage limits and keep release gate pending.

---

## 7. MP-R5 — Approved module integrations (10A–10C)

Each adapter uses the shared Phase 2A identity and evidence contracts and only supported, verified activity types. The user sees one My Plan preview; every integration is proposed work, not proof of currently available functionality.

| Phase/module | Permitted input | My Plan output / boundary |
|---|---|---|
| 10A Role Analyzer | Explicitly chosen approved role requirements, gaps and refs; preserve existing report import | Preview relevant tasks and feasibility; do not silently share raw resume or regrade it; unsupported gaps labelled |
| 10B Projects | No new planner input in the standalone idea/blueprint slice | Existing role-roadmap project tasks remain supported. Workspace and milestone-import research is retained as deferred scope; no new adapter is required for standalone Projects. |
| 10C Knowledge / Ask | Selected activity ref/version, approved corpus, minimal consented context | Specific grounded help, source links, assistance label; no answers leaking into active assessment; deterministic fallback |
| Dashboard | Authoritative planner projection, active plan status | Open exact current action; no second independent recommendation system |

Apply each after its inputs are released/verified. Use adapters, not duplicated sources. Preserve existing report and project records, legacy link behavior, and private account boundaries. Do not insert private reports/resumes into shared retrieval corpus. If AI provider/quota fails, continue core study flow with source links and curated help.

---

## 8. MP-R6 — Phase 10D: personalization, onboarding and recovery

**Prerequisites:** 2A, at least one verified activity batch, Phase 0 learner pilot or documented owner-approved deferral/recheck plan, relevant Phase 8–9 and 10A/B inputs as available. Align with `MY_PLAN_MODULE.md` MP-B and F01–F03. Use observed friction to prioritize. No unreviewed broad homepage redesign.

### 8.1 Plan creation: simple first, powerful when needed

Proposed short flow, not a replacement data model:

1. Goal: placements/first job, role switch, larger interview preparation; preserve existing supported values and explain what each means.
2. Starting point: new to coding, know basics, returning, experienced. Optional diagnostic; skip without penalty. Language preference is advisory; preserve Java-first teaching, do not imply all languages are supported.
3. Available time: actual days/hours and target date/duration. Default recommendations are editable. Per-day advanced settings, rest day and lighter dates retain existing semantics.
4. Recommended scope: show plain-language reason, safe foundation path, expected activities. Advanced choices expand to sheet/subjects/study style/pace where relevant; explain sheet differences.
5. Real preview: first session and representative week, capacity, planned curriculum, review allowance, buffer, excluded scope, finish estimate, alternatives. Login only to save/sync. Existing plan preserved until explicit change.

Current form choices are powerful but expect novice users to understand sheets, pace and known topics. Do not add a mandatory questionnaire. Reuse current controls and supported APIs; add progressive defaults and new profile inputs only as justified by pilot.

### 8.2 Optional diagnostic and learner context

| Signal | Use | Must not infer |
|---|---|---|
| Self-declared level/stack | Suggest entry bridge or shorter recall | Professional mastery |
| Previously solved / read | Avoid unnecessary duplicate study; offer check if stale | Independent unfamiliar performance |
| Short verified or self-reported attempt | Identify specific support need | Entire skill proficiency |
| Available time | Feasibility and pace | Motivation or intelligence |
| Role gap confirmed by user | Priority of relevant skills | Guaranteed interview requirements |

If evidence is absent, use conservative beginner-safe defaults and label unknown. Proposed scope choices (owner approval): interview essentials, deeper foundations or broader full path. Each alternative actually generates a different lawful scope using the same scheduling engine; not three visual names for identical results. Show omitted required topics, reasons and feasible next steps. Never automatically skip prerequisites based only on self-report.

### 8.3 Recovery based on intentions

Reuse current rebuild, hours, lighter days, pause/resume and review recovery. Organize around human language:

- "I missed study days" → preview recovery.
- "I must keep my deadline" → preview prioritized deferral; show omitted work.
- "I want to cover everything" → preview later date within supported limit.
- "My schedule changed" → preview temporary/permanent availability.
- "I have too many reviews" → spread eligible reviews within capacity.

Compare old/new estimated workload, dates, deferred/restored items, review debt, protected completed/locked work. Display why a task moved and what the learner is deciding. Explicit confirmation with revision/checksum; unchanged plan on cancel, stale preview or failure. Preserve all paused-main/short ordinary plan behavior; dedicated concurrent interview scheduler and timed events remain deferred.

### 8.4 Weekly reflection and learning dashboard (outside Today)

Show planned versus estimated completed effort (not measured time), missed/deferred scope, recent activity outcomes, review backlog and one or two actionable offers with reason. Avoid motivational guilt and charts that obscure the next action. Adjustments flow into existing preview. Use the authoritative scheduler when the dashboard is opened.

---

## 9. MP-R7 — Phase 10D: shared evidence and adaptive learning

Align with MP-C/MP-D in `MY_PLAN_MODULE.md`, the Phase 2A contracts and the assessment companion. Build incremental producers for verified activities; do not replace existing histories on day one.

### 9.1 Evidence dimensions

- Exposure/completion — a lesson or exercise was finished.
- Recall — the learner retrieves an idea or answers a quiz.
- Reasoning — explains an approach and why it works.
- Implementation — produces/demonstrates a working result.
- Transfer — applies on a relevant unfamiliar variation.
- Defense — explains design decisions/tradeoffs, including relevant follow-ups.

Record activity + version, canonical skill, attempt and source event IDs, evaluated criterion + rubric version, observation method, outcome, assistance, timestamp and corrections. Evidence may be self-reported, human-reviewed, or artifact/runner-verified only when supported. Unknown and unevaluated are legitimate states. The existing read-only `plannerEvidence.js` adapter deliberately maps legacy data as legacy-unknown/unevaluated, not verified. Preserve that principle; no historical upgrading of `tested` or completion into verification.

### 9.2 Proposed explainable adaptation rules (validate with pilot)

| Evidence | Candidate next action | Guard |
|---|---|---|
| Learner cannot begin | Smaller prerequisite/example | Approved activity and explicit gap |
| Used solution | Assisted repair then independent exercise | Do not treat reproduced solution as first-time independence |
| Used hint | Relevant independent variation | Hide pattern/answer before attempt |
| Independent success | Delayed recall / eligible variation | Do not claim universal mastery |
| Recall failure | Short re-teach / practice; existing ladder rules until approved policy | Distinguish repair from review |
| Transfer failure | Identify applicable condition / confusing alternative before retry | Verified match to concept, not arbitrary harder question |
| Poor explanation | Interview defense/check | Appropriate rubric and method |
| Insufficient time | Preview smaller scope / later date / availability adjustment | Consent, protected work |

Example reason to learner: "You used a hint in the last two attempts. Try a similar question without hints." Show evidence source/date if requested. The exact thresholds and ordering are proposed; benchmark against existing 200-record legacy attempt logic and avoid overreacting to one result. Stable reason codes for explainability.

### 9.3 Review policy

Existing DSA ladders: alone [7,30], hints [3,14,45], solution [1,4,14,45] days; notes [3,10,30]. Existing short recall estimate 3 min / Notes quiz 5 min. Preserve as design defaults until a controlled comparison supports changes. Role practice/projects do not currently receive the same ladder automatically through `markDone`; do not blindly apply DSA intervals to all types.

- Introduce verified type-aware review candidates: short recall, explanation, full solve/repair, fresh application, project defense, SQL query, debugging and career rehearsal.
- Estimate real activity effort; no free 30-minute "review" hidden within a 3-minute queue item.
- Distinguish due date from scheduled slot and completed review. Keep full queue visible in Reviews; prioritize using current failure/age logic plus approved importance; test fairness/starvation.
- Review debt consumes real capacity, no hidden unlimited queue after day end. New rules shadow-run against fixed ladder first. No mandatory FSRS or LLM scheduler; optional research only after evidence volume and pilot.
- Add owner-approved maintenance mode / cross-plan recall only after accounting, consent and retained history checks. Do not silently change existing review dates.

### 9.4 Skill evidence detail — not a readiness score

Organize by role-relevant skills. Show observed date, type of evidence and assistance, supporting attempts, unknown dimensions and suggested next check. "Implementation: self-reported, with hints" is honest; "Ready 83%" is not supported. Use text in addition to color. Learners control optional checks, and can correct mistakes without erasing original history. Evidence should not force extra work or unexpectedly alter the deadline.

### 9.5 Optional effort calibration

Extend existing relative-effort offers (less/about/more) before adding any timer. If optional actual effort collection is approved, explain purpose, allow pause/skip, exclude idle/interrupted intervals, require sufficient comparable observations, apply bounded changes to unstarted tasks, preserve completed minutes and show impact. No universal estimate multiplier claimed optimal. Never change the time estimate because an LLM thinks it knows the learner better.

---

## 10. MP-R8 — Bounded Autopilot and cost constraints

**Placement:** Phase 10D core; optional AI Coach, notifications, calendar exports, Browser Companion and Campus only at their existing extension gates.

Autopilot means deterministic, duplicate-safe reactions to valid events, not an agent with unlimited authority.

| Operation | Automation permission |
|---|---|
| Record validated progress, refresh daily projection | Automatic within existing user action/consent |
| Existing eligible review scheduling | Automatic under confirmed policy and capacity |
| Generate understandable next-practice offers | Automatic read-only suggestion |
| Add substantial practice to future schedule | Preview, then learner confirmation |
| Change priority scope, deadline, availability or active plan | Explicit confirmation |
| External messages/reminders/calendar | Opt-in and only approved extension scope |
| AI synthesis / coaching | Optional existing budget-controlled feature; never mandatory |

Free-tier architecture: normal scheduling, curriculum access, quizzes and structured evidence use current data/server logic. Request expensive work only on explicit need; bounded cache for public content, no shared cache for private evidence; reuse current AI budgets and provider fallback. Do not introduce new broker, vector service, always-on inference, automatic background LLM jobs or hosted code runner solely for My Plan. Use existing retry/idempotence, budget caps, timeouts and graceful deterministic fallback. Verify latency, storage growth, cold start and request counts with representative plans; no claim that future provider quotas are unlimited or guaranteed. No production secrets or paid calls in tests.

---

## 11. MP-R9 — Complete integration across the master 16 phases

Keep the original 0–15 labels, the existing master plan, owner-approved order and all twelve extension allocations. MP-R labels in this document are work-package IDs, not new master phases.

| Master phase | Required My Plan relationship | Gate |
|---|---|---|
| 0 Baseline | Reproduce actual learner journeys; live smoke and two-week pilot when service permits | Document observed results and deferral |
| 1 Governance | Teaching clarity, sources, activity quality and review/version standard | Accuracy and availability before publishing |
| 2 / 2A Foundation | Reuse canonical IDs, typed refs, skill graph foundation and evidence contracts | No second registry or independent evidence database |
| 3 CS Notes | Corrective 3R/3.8, exact small study activities, quizzes and references | Preserve sections/topics/history; verified material |
| 4 DSA | Linked 4R corrective track; preserve 4.0–4.5; guide/practice and assistance semantics | No extra lectures, no identity/solve migration without approval |
| 5 SQL | Verified query and explanation activities, exact refs | No unverified runner claims |
| 6 LLD | Manageable design/coding tasks and rubrics | No automatic expert grading from self-report |
| 7 Career | Behavioral, resume, defense and role-related rehearsal material | Truthful evidence and privacy |
| 8 / 8A Roadmaps | 8.2/8.3 UX, 8.4 integration including full scope, 8.5 verification; 8A graph after parity | No draft/disconnected routes or silent curriculum changes |
| 9 Content UX | One understandable opened task experience; shared accessible renderer | Usability and preserved content/navigation |
| 10A Analyzer | Confirmed role-gap suggestions/import | Benchmark and consent |
| 10B Projects | Standalone ideas and blueprints; optional workspace/import work deferred | Preserve existing project records and role-roadmap tasks; no mandatory cross-module dependency |
| 10C Knowledge | Grounded selected-task help | Citation, answer gating and fallback |
| 10D My Plan | Learner profile, scheduler improvements, clarity/recovery, evidence/typed review, Autopilot | All selected correctness, learner and evidence gates |
| 11 / 11A DebugLab | Approved debugging cases propose activities; verified results adapter | 2A + 10D evidence contract + v5 gates; prototype separate |
| 12 / 12A Simulations | Schedule eligible rehearsal and record rubric observations | Evidence, valid scenarios and no false readiness |
| 13 JS/TS | Reuse activity/teaching contract from first draft | Earlier core rollout accepted |
| 14 Backend | Progressive practical/time-bounded engineering tasks | 13 accepted, appropriate evidence |
| 15 Integrated validation | Full scenario, responsive, security, cost, data and rollback review | Owner approval, content review/pilot/production checks as applicable |

The master phase table labels 10 as a single phase. 10A–10D are existing subphase overlays. Do not add a 16th numbered phase beyond 0–15.

---

## 12. Engineering implementation and acceptance

### 12.1 Where to implement (inspect HEAD before edits)

| Existing path | Work |
|---|---|
| `server/src/modules/plan/planGenerator.js` | Coverage, selected scope, capacity invariants, compatible projections |
| `server/src/modules/plan/planAdjust.js` | Today remaining budget, moves, split/assist semantics, existing review behavior |
| `server/src/modules/plan/planTaskSchedule.js`, `planRecovery.js`, `planReport.js` | Reuse fitting helpers and preserve recovery/import constraints |
| `server/src/modules/plan/plan.controller.js`, `planLearning.controller.js`, `planRecovery.controller.js` | Authoritative owned mutation, preview/apply, revision and transaction paths; keep new business logic in services/helpers per architecture |
| `server/src/modules/plan/plan.validators.js`, `plan.model.js`, `plan.routes.js` | Additive validation/persistence/wiring only when approved; route/controller/validator/service boundaries |
| `server/src/modules/plan/planData.js`, `roadmapMilestones.js` and catalog builders | Verified activity metadata/role groups, compatibility adapters |
| `server/src/modules/learning/` including `plannerEvidence.js` | Reuse identity/evidence/owned reads; migration preview; typed producers |
| `server/src/shared/calendar/` | Study boundary, timezone and rollover correctness |
| `client/src/pages/MyPlan.jsx`, `hooks/usePlanBuilder.js` | Progressive builder flow, preview, guest/auth, existing plan guard |
| `client/src/components/plan/PlanBuilderForm.jsx`, `PlanPreview.jsx`, `PlanCoverage.jsx` | Defaults/alternatives; scope and omissions |
| `client/src/pages/MyPlanStudy.jsx`, `hooks/useStudyPlan.js` | Navigation, authoritative reload, stable workspace and action retry |
| `client/src/components/plan/StudyToday.jsx` | Preserve exact contract; regressions only unless approved change |
| `StudyStart.jsx`, `RelatedHelp.jsx`, `StudyDialogs.jsx` in same folder | Exact activity, graduated help, meaningful split, intent-based options |
| `StudySchedule.jsx`, `StudyReview.jsx`, `StudyRecovery.jsx`, `StudyLearning.jsx`, `StudyHistory.jsx` | Coverage/recovery/review/offer UI and preserved records |
| `client/src/utils/studyPlan.js`, `planBuilder.js`, `planFormat.js` | Projection and format only; not duplicated business scheduler |
| `client/src/pages/Dashboard/UnifiedDashboard.jsx` | Existing My Plan projection and navigation; no second queue |

Exact schemas/APIs and new paths must be chosen at implementation based on authoritative current source, not inferred from this conceptual plan. Preserve current routes and versioned payload compatibility. Keep business rules testable in pure functions/services. No reuse of test fixtures in production.

### 12.2 Test matrix and release blockers

| Gate | Representative test |
|---|---|
| Arithmetic conservation | Selected scope = scheduled + explicit remainder; no duplicate activity/credit |
| Sequential daily capacity | Repeated result/review writes, refresh, carryover, no hidden overload |
| Review budget | Review minutes deducted once, failed/overdue debt retained |
| Prerequisites | No later practice automatically selected over unlearned mandatory prerequisite |
| Split work | Boundaries, incomplete task, assistance, offsets, partial rebuild, no lost minutes |
| Scope & coverage | Full role milestone/project details, omissions/known/blocked/draft distinctions |
| Concurrency | Double click, retry, stale preview, concurrent tab, optimistic version checks |
| Historical data | Existing plan keys, snapshots, history, reviewed days, protected work and legacy aliases |
| Lifecycle | Pause, resume, skip/unskip, manual move, substitute, delete/export policy, report import |
| External sync | Sheet solve/undo, canonical dedup, accurate evidence provenance |
| Security/privacy | owner-only reads/writes, cross-account attempts, deletion, no shared private cache |
| Activity validity | Exact released ref and version, no missing links, no leaked answer or draft |
| Usability/accessibility | First action, mobile, keyboard, slow network, error/retry and plain explanations |
| Graceful cost | No AI in basic creation/study/recovery, provider failure, quota limit, no unexpected jobs |
| Regression | All applicable server/client suites, build/lint, link/SEO and browser journeys |
| Learning outcome | Consented unassisted tasks, delayed recall and relevant independent variation; no invented claims |

Prefer existing suites: `server/test/plan-{generator,coverage,adjust,learning,role-partial,finish-all,scenarios,items,api,replset,day,choices,catalog}.test.js`, evidence and account-deletion regressions, client plan/coverage/help tests, `client/e2e/study-plan.spec.js`, onboarding/auth, current roadmaps/notes/DSA integrations. Verify exact names from HEAD. Add minimal tests for new paths. For deterministic properties, run varied scenarios with recorded seed and real catalogs; use disposable databases for API/concurrency, fake providers and no production credentials. Re-run relevant fixtures against pre-fix code to demonstrate detection, including deliberate negative mutations where appropriate.

Before reporting implementation done, follow AGENTS/CLAUDE: relevant tests first, then full server and client tests, client build and lint; applicable browser/content/Knowledge/SEO checks. Record exact invocation, count, failures/skips, fix/rerun scope and gaps. Do not report pass for suites not run. Use test ports 3100/5175 and isolated fixtures. No live seed/provider use without explicit approval.

### 12.3 Migration, rollout, rollback

- Baseline manifest of IDs, saved plan schema/keys, progress and old review references.
- Backward-compatible additive reader and adapter; existing plans remain readable. Any data correction/migration is explicit, idempotent, reversible/forward-repair tested, and approved. Never stamp a new activity version onto old evidence.
- Preserve old behavior where owner approved it and newer policy is not required yet; address confirmed correctness through minimal tested repair.
- Use flags/controlled rollout for new activity selection/evidence/projection when appropriate. Internal fixture → read-only shadow → consented pilot -> approved release. Feature flag fallback must not lose observations.
- Roll back code/config first; never restore a stale database over fresh learner work. Reconcile written events and schema with approved recovery.
- Stop rollout on over-allocation, unexplained omissions, broken references, duplicate evidence, misrepresented assessment, unauthorized writes, or protected work lost.

### 12.4 Documentation placement

Recommended copy to `direction/module/MY_PLAN_FLAGSHIP_FIX_PLAN.md` (owner chooses). This is a companion to `MY_PLAN_MODULE.md` and `docs/plans/MY_PLAN_PLAN.md`, not their replacement. Add cross-reference in `direction/README.md` or appropriate module section, existing master roadmap overlay (without renumbering), and `MODULE_IMPLEMENTATION_PLANS.md` F01–F03. Update `BUILD_CHECKLIST.md`, `PROJECT_STATUS.md`, `TESTING.md` and handoff at slice entry/exit as required. Record owner approval, decisions, actual status, blockers, rollbacks and test evidence. Never mark all Phase 10D done for one P0 repair.

---

## 13. Real learner validation, metrics and time gates

### 13.1 Validate simplicity before scaling

Reuse `docs/research/STUDENT_CHECK.md` baseline protocol. When live path is available and authorized, run the baseline before redesign where feasible. Do not delay P0 correctness for a suspended service; preserve baseline fixture results and record the changed build. Use matched tasks after changes.

Suggested initial formative pilot: 6–10 consenting learners across placements, beginner and working/returning groups (planning recommendation, not statistical power claim). No coaching unless stuck; record unassisted, assisted, blocked, declined, not tested with denominators. Do not collect unnecessary identifying data or raw resume/code. Record exact fixture, device, study goal and observations. Use equivalent fixtures before/after, distinguish observation from inference, and separate natural missed days from synthetic recovery.

| Scenario | Learner must understand/do |
|---|---|
| First plan | Create a suitable plan without knowing sheet names |
| Scope | Name what fits, what is postponed and why |
| Daily session | Start the correct task quickly; understand its action and finish |
| Stuck learner | Find relevant help without accidentally revealing assessment answer |
| Missed week | Choose and comprehend a feasible recovery preview; saved history intact |
| Returning learner | Understand prior work/unknown evidence; no surprise schedule reset |
| Delayed check | Recall/apply a relevant skill without confusing familiarity and independence |

Measure task success with denominators, time to first useful action, clarification/assistance needed, plan comprehension, current vs cumulative budget, estimated versus optionally observed effort, repeat review/variant performance, protected task preservation, declined/withdrawn participation, cost and errors. More features discovered is not success. No statistically generalizable improvement claim from a small pilot. Revisit Phase 10D and 15 with recorded results; keep release gates pending if human/live evidence is unavailable.

Research rationale: US IES practice guide *Organizing Instruction and Study to Improve Student Learning* supports spaced review, worked examples alternating with problem solving and progressively reducing support; it does not establish a particular programming-review interval. GOV.UK Service Manual recommends task-based usability testing with realistic tasks to uncover user problems. These support the proposed design, not a claim that PrepStack has achieved the outcomes yet. Preserve the more detailed competitor/learning research already in the repository.

- https://ies.ed.gov/ncee/wwc/PracticeGuide/1
- https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing
- https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service

### 13.2 Initial time boxes (one primary slice at a time)

These are provisional focused-development-day estimates, not fixed release dates. Re-estimate after each current-state check and owner decision. They exclude the existing three corrective files' curriculum work, waiting for review/publication, and later module development. Overlap only independent verified work; do not count the same implementation twice.

| Work package | Suggested focused days | Exit |
|---|---:|---|
| MP-R0 baseline | 1–2 | Current state + reproducible cases |
| MP-R1 correctness | 3–6 | P0 regressions; owner decisions; safe history |
| MP-R2 contract and three pilots | 2–4 | Clear activities, references, teaching rubric |
| MP-R3 roadmap integration | 3–5 | Phase 8.4/8.5 coverage and compatible handoff |
| MP-R4 common study task UX | 4–7 | Verified Phase 9 journeys |
| MP-R5 adapters | 3–6 | Per-input gated adapters, not whole 10A/B/C modules |
| MP-R6 personalization/recovery | 5–8 | Phase 10D clarity/preview |
| MP-R7 evidence/reviews | 7–12 | Tested candidate policy and replay |
| MP-R8 bounded Autopilot | 3–5 | Consent, duplicate safety, fallback |
| MP-R9 integration regression | 3–5 | My Plan slice of Phase 15 validation |

Immediate gate (R0/R1/R2): roughly 6–12 focused days, excluding full curriculum refinement. Remaining work happens in assigned phases, not one 10D mega-release. Pilot runs over the protocol's real observation window, separate from coding estimates. Further adjust for actual velocity, reviewer availability and test environment. Stop scope expansion if core plan correctness is unresolved.

---

## 14. Final definition of done

Track every item as proposed, in progress, technically verified, reviewed, released or blocked; never conflate these states.

- [ ] Current source revision and actual Phase 8 checkpoint reconciled; owner approved changes.
- [ ] Sequential Today/review budget and all scheduling mutations honor agreed capacity policy.
- [ ] Split assistance and completion represent truthful evidence; prior records preserved.
- [ ] Today remains the three-element sacred surface.
- [ ] CS Notes and DSA Thinking produce understandable, exact activities with source/identity protection.
- [ ] Phase 8 coverage includes all supported milestone/activity types and omission reasons.
- [ ] One common study activity and help flow; simple wording and accessible UI.
- [ ] Personalization supports novices/experienced learners without overclaiming knowledge.
- [ ] Recovery previews are feasible, explicit and protect completed/locked work.
- [ ] Shared evidence producers distinguish method, assistance, version and freshness.
- [ ] Review/repair/application selection is deterministic, typed, bounded and explainable.
- [ ] Approved module integrations use one planner; unready features stay gated.
- [ ] Free core flow continues during AI/provider failures; no unexpected paid dependency.
- [ ] Learner validation honestly documented; appropriate review and publication gates satisfied.
- [ ] Full relevant regression + required suites/build/lint; evidence and limitations recorded.
- [ ] No silent data loss, changed identities or rollout without owner approval.

**Final directive:** Build a learning system, not a complicated productivity dashboard. A learner should be able to choose a goal, understand the plan, start today's work, learn one achievable thing and return tomorrow knowing what comes next.


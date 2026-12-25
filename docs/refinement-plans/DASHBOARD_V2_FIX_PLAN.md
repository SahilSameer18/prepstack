# PrepStack — Dashboard v2 corrective implementation plan

## Consolidated authority and approval boundary

**Projects scope reconciliation:** the standalone Quick Idea/Blueprint slice does not require workspace tracking, GitHub monitoring, milestone imports or evidence synchronisation. Prior workspace/import designs remain deferred research, not deleted scope or working functionality. Existing saved ideas, contextual links and role-roadmap project tasks remain supported. Any later workspace/import slice needs an explicit phase-entry decision and its own acceptance checks; it cannot become a dependency of the standalone generator.

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Target:** Phase 10D, with separately approved maintenance fixes earlier.
**Baseline:** repository revision `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`.
**Status:** proposed corrective companion; not an implementation report.

## 1. Agent execution contract

Read AGENTS.md, the current execution checklist, product charter, master roadmap, module plans, protection policy and relevant tests before changing code. Reconcile this document with the latest implementation, the Global Navigation corrective plan, My Plan flagship fix plan and revised AI Project Ideas scope. Verify each finding against current code. Preserve existing routes, saved data, account isolation, accessibility and functionality. Do not create a second scheduler, activity registry or AI budget. Do not access secrets, stage, commit, push or deploy without explicit authorization. Do not silently change the original roadmap. Report completed work, test evidence, remaining limitations and any scope conflicts.

## 2. Product purpose

Dashboard is the user's preparation overview: where they stand, what they accomplished, what needs attention and where to continue. My Plan owns daily work, scheduling, capacity, revisions and recovery. Dashboard consumes those decisions; it does not independently schedule or recommend competing tasks. Users studying independently must receive a useful experience without creating a plan.

The product principle is powerful internally, extremely simple externally, premium and easy to navigate. Do not add features merely to fill the screen.

## 3. Existing direction and baseline

F08 in `direction/whole/MODULE_IMPLEMENTATION_PLANS.md` places shared infrastructure and Dashboard in Phases 2 and 10D. `direction/whole/PREPSTACK_PRODUCT_CHARTER.md` defines Dashboard as the next-action surface and My Plan as the central daily preparation experience. The master roadmap requires shared Phase 2A contracts and verified activities before deeper Phase 10D integration.

The revised AI Project Ideas direction defers full Project Workspace. Therefore saved ideas and blueprints belong in Dashboard, but project milestone tracking is deferred unless separately approved and implemented.

| Existing capability | Baseline |
|---|---|
| Dashboard tabs | My Plan, DSA, Projects, Reports |
| Daily workspace | Embedded MyPlanStudy using shared planModel |
| DSA statistics | Solved, streak, sheets in progress, overall percentage |
| Saved work | Project ideas and Analyzer reports |
| Report deletion | Available, with confirmation |
| First-time guidance | FirstStepCard, DSA empty hint |
| Navigation | URL query tabs, keyboard arrows/Home/End |
| Error handling | Separate DSA, project and report errors |
| Unified overview | Not present in inspected component |
| Cross-module recent activity | Not present in inspected component |

## 4. Findings and corrective requirements

| ID | Finding | Required correction |
|---|---|---|
| D01 | Embedded My Plan duplicates the user-facing workspace | Show a compact summary and link to canonical study workspace; preserve legacy access |
| D02 | No-plan default is DSA | Default to neutral Overview for all users |
| D03 | FirstStepCard depends on all unrelated services succeeding | Decouple confirmed no-plan guidance from activity classification; preserve neutral greeting when uncertain |
| D04 | DSA, projects and up to 50 reports requested on mount | Fetch compact summaries for Overview; defer detailed lists until needed; measure before/after |
| D05 | Tabs reorder according to plan state | Stable navigation order and focus across loading transitions |
| D06 | Tab updates use replace despite comment about back navigation | Define expected browser history behavior and test it; preserve deep links |
| D07 | Future module-per-tab growth | Use overview and dedicated detail destinations instead of expanding top-level tabs indefinitely |
| D08 | DSA aggregate percentage may be mistaken for overall preparation | Label scope precisely; verify duplicate problem counting and denominator before changing metrics |

These are source-level observations and risks, not reproduced production failures. D08 is an investigation requirement, not a confirmed counting bug.

## 5. Target information architecture

Default Overview, with one prominent Continue action. Then compact progress summary, recent learning, attention items and saved work. Detailed DSA progress remains accessible; saved project ideas and role reports retain history, deletion and detail links. Preserve existing `?tab=plan`, `?tab=dsa`, `?tab=projects`, `?tab=reports` links through compatible routes or explicit mappings. Do not remove access before regression tests pass.

On mobile use a single readable column with the primary action near the top. Desktop can use a restrained two-column layout where appropriate. Avoid card overload, excessive charts, decorative badges and competing calls to action. Use the existing design system, light/dark support, reduced motion and keyboard navigation. Premium styling must not compromise performance or clarity.

## 6. Deterministic personalization

| Situation | Primary action |
|---|---|
| New user, confirmed no activity | Choose a goal or explore learning |
| No plan, recent valid activity | Continue most recent eligible activity |
| Active plan | Next activity supplied by My Plan |
| Paused plan | Review or resume plan |
| Interview preparation | Open relevant existing report or confirmed plan priorities |
| Returning after a break | Resume without guilt or artificial urgency |
| Independent learner | Continue recent topic or practice |
| Data unavailable | Neutral guidance, retry, no invented progress |

Use stable precedence: active plan next action, paused-plan review, recent eligible activity, then exploration. Interview context may provide secondary links but must not override scheduled work silently. When the plan has no next activity, respect rest/completion states rather than inventing work. No background AI calls.

## 7. Progress and evidence contract

Reuse Phase 2A canonical activity and evidence identifiers. Keep reading, recall, reasoning, implementation, transfer and defense distinct where available. A read lesson, self-reported solve and independently verified assessment are different evidence types. Do not infer mastery from completion or time. Do not fabricate historical activity during migration.

Only display measured or clearly labelled estimated study time. Use consistent timezone and date boundaries. Define each metric, denominator, deduplication rule and source. Missing data is unknown, not zero. Do not aggregate unrelated curricula into a universal readiness percentage. Weekly activity and calendar views are conditional on reliable event data. Show meaningful empty states instead of decorative empty charts.

## 8. Overview sections

1. Greeting and primary Continue action: title, source, estimated duration if available, destination. Active plan progress may show completed versus scheduled activities from the existing planner.
2. Compact progress: a small number of trustworthy metrics such as solved problems, recorded study time and active days, only when supported.
3. Recent learning: bounded list of recent eligible activities with exact resume destinations. Avoid claiming percentage progress when no valid denominator exists.
4. Needs attention: due revisions or plan recovery supplied by My Plan; optional selected role gaps from existing reports. No duplicate reminders or independent scheduling.
5. Saved work: counts and recent project ideas/blueprints and Analyzer reports, with links to full history. No project milestone tracking in the initial release.

All sections must degrade independently. One failed optional request must not block the primary action.

## 9. Data and performance

Inspect existing dashboard summary endpoint, useStudyPlan, useProject, analyzerService and shared caches before designing an additive summary contract. Prefer bounded metadata over full report bodies or project lists. Load detail views on demand. Reuse existing requests where possible; avoid N+1 calls, stale account data and duplicated fetches. Handle cancellation or stale responses during navigation, logout and account changes. Measure request count, transferred bytes and render timings under representative mobile conditions before setting performance budgets. Do not introduce a new database, broker or service without demonstrated need.

## 10. Implementation stages

| Stage | Scope | Exit condition |
|---|---|---|
| D-R0 | Baseline and contract audit | Routes, metrics, request traces and current tests recorded |
| D-R1 | Correctness maintenance | Independent failures, first-step guidance and stable navigation tested |
| D-R2 | Shared activity/progress contracts | Canonical IDs, evidence semantics and availability verified |
| D-R3 | Unified Overview | Useful with active, paused or absent plan |
| D-R4 | Continue and attention | Canonical planner decisions, exact links, no duplicate scheduler |
| D-R5 | Saved work | History, deletion, deep links and legacy records preserved |
| D-R6 | Verified module summaries | Only released modules with trustworthy activity data |
| D-R7 | Responsive premium UI | Mobile, desktop, light/dark and accessibility checks |
| D-R8 | Release validation | Regression, privacy, performance, pilot and rollback evidence |

D-R0/R1 may be separately authorized earlier. D-R2 follows shared Phase 2A contracts. D-R3 through D-R8 belong primarily to Phase 10D alongside My Plan. Phase 15 performs integrated validation. Later modules join only after their own release gates. These stages do not renumber the master roadmap.

## 11. Testing and acceptance criteria

- New user with a failed Reports or Projects request still receives appropriate confirmed no-plan guidance; greeting does not assert unknown activity.
- Active plan primary action agrees with canonical My Plan; paused/rest/completed states are respected.
- Independent learner can continue without creating a plan.
- Legacy tab URLs, refresh, keyboard navigation and agreed browser history behavior work.
- Optional service failures show local retry; no fabricated zero statistics.
- Saved projects and reports remain owner-scoped; deletion and old records work.
- Account switch/logout cannot expose previous user's cached data.
- No full history request on Overview unless justified by measured need; compare network traces against baseline.
- Verify 320px, 375px, 390px and desktop layouts, no horizontal overflow, visible focus, readable contrast, reduced motion and screen-reader labels.
- No background AI calls, new scheduler or mandatory paid infrastructure.
- Run relevant unit, integration and existing onboarding E2E tests; add cases for every confirmed regression.
- Pilot with new, independent and planned learners. Proposed target: at least 80% identify their next action without coaching; record sample size and failures. This is a proposed gate, not a measured result.

## 12. Explicit non-goals

No separate Dashboard AI assistant, independent recommendation engine, duplicate scheduler, universal readiness score, forced gamification, module-per-tab expansion, full Project Workspace, automatic project monitoring or background AI analysis. Customizable dashboards and activity calendars are deferred until user demand and reliable data justify them.

## 13. Repository references

- `client/src/pages/Dashboard/UnifiedDashboard.jsx` — inspected baseline, tab selection, greeting, data loading and embedded workspace.
- `client/src/pages/Dashboard/DsaDash.jsx`, `ProjectDash.jsx` — inspect detail behavior before migration.
- `client/src/components/analyzer/ReportsDash.jsx` — preserve report history and deletion.
- `client/src/components/plan/FirstStepCard.jsx`, `client/src/pages/MyPlanStudy.jsx`, `client/src/hooks/useStudyPlan` — inspect shared plan behavior and exact current paths.
- `client/src/api/services/userService.js`, `analyzerService.js`, `client/src/hooks/useProject` — verify request contracts.
- `client/e2e/onboarding.spec.js` — existing onboarding scenarios; rerun and extend.
- `direction/whole/PREPSTACK_PRODUCT_CHARTER.md`, `MODULE_IMPLEMENTATION_PLANS.md` (F08), `PREPSTACK_MASTER_ROADMAP.md`, `UPGRADE_PROTECTION_POLICY.md` — governing scope.

Source links: https://github.com/SahilSameer18/prepstack/blob/ff346855/client/src/pages/Dashboard/UnifiedDashboard.jsx and https://github.com/SahilSameer18/prepstack/blob/ff346855/direction/whole/MODULE_IMPLEMENTATION_PLANS.md . Paths not directly inspected in this pass are preflight targets, not verified implementation claims.

## 14. Release and rollback

Use additive contracts and preserve existing views until the new Overview passes tests. Keep legacy route compatibility and a reversible rollout mechanism consistent with existing infrastructure. Do not delete progress or history during migration. Record before/after behavior, test results, network measurements and unresolved data gaps. If overview correctness or accessibility regresses, restore the previous presentation without losing user data.

## 15. Assessment and limitations

Earlier qualitative ratings: engineering 8.5/10, UX 6.5, personalization 5.5, progress visibility 6, simplicity 6.5, scalability 5.5. Aspirational targets are 9–9.5, not measured outcomes. The audit inspected Dashboard source, charter and F08 at the pinned revision. No fresh live visual audit, test execution, network measurements or new competitor research was performed. No repository changes were made. This document translates the proposed audit direction into an agent-ready implementation contract; acceptance thresholds and scope changes require owner review.

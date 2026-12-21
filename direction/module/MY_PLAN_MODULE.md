# PrepStack — My Plan & Adaptive Learning Module Master Plan

**Research and implementation companion | v1.2 | Research dated 21 December 2026**
**Owner:** Sahil / PrepStack
**Scope:** Upgrade the existing My Plan module into a realistic, evidence-aware planning and learning loop.
**Status:** Research-backed proposal, not a statement that the proposed features are already shipped.
**Related research:** [Roadmaps](ROADMAP_MODULE.md) and [Practice & Skill Assessment](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md).

Follow the [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) and [current execution checklist](../../BUILD_CHECKLIST.md#current-execution). Phase 0 observes the current My Plan. Phase 10D addresses the friction observed in that pilot and repeats the same tasks. Keep Today focused on one Start action. Preserve existing sprint and resume behavior and defer new short-term planning work.

> **Product thesis:** Roadmaps tell learners what matters. My Plan turns that into attainable actions, checks what they really learned, and helps them recover when life changes. The differentiated benefit is the connection between scope, capacity, evidence, revision, projects and interview practice—not the mere generation of an AI schedule.

## Contents

1. Executive decision and baseline
2. Research method and competitor landscape
3. Public learner feedback and market gaps
4. Learning science and design consequences
5. Product strategy and information architecture
6. Detailed user journeys and UI specification
7. Scheduling policy and worked examples
8. Evidence and adaptive practice
9. Cross-module contracts and data architecture
10. Reliability, privacy, performance and cost
11. Development order, tests and rollout
12. Measurement and validation
13. Decisions not to build, evaluation rubric and release gate
14. Resource index
15. Public review follow-up: evidence gaps and product validation

---

## 1. Executive decision and baseline

### 1.1 Recommendation

Build **My Plan 2.0: Adaptive Preparation** on the existing deterministically generated, user-confirmed plan. Do not replace the scheduler, duplicate the calendar, or create a parallel revision system. PrepStack has already invested in the hardest planning primitives. Expand their inputs and evidence, and improve the presentation and calibration.

Four different functions must remain distinguishable:

| Function | Question answered | Mechanism |
|---|---|---|
| Personalization | What suits this goal and available schedule? | User-selected goal, skill scope, availability, pace and preferences |
| Adaptation | What should I practice next based on actual evidence? | Rules over dated, typed assessment outcomes, prerequisites and goal priorities |
| Recovery | What happens after a missed day or changed deadline? | Existing deterministic adjuster; compare feasible alternatives before confirm |
| Revision | What should I retrieve or apply again? | Existing review eligibility policy plus task-type-aware retrieval and transfer probes |

A personalized plan is not necessarily adaptive. A completed activity is not demonstrated mastery. A missed task is not automatically a knowledge gap. A weak skill is not necessarily an urgent task. Keep those distinctions in the model, language and metrics.

### 1.2 Documented current PrepStack strengths

The user-provided README and master upgrade plan describe the following baseline. They are documentation evidence, not an authenticated production inspection or a fresh repository test. Confirm behaviors and exact schemas in code before editing.

| Existing documented capability | Design consequence |
|---|---|
| Guest preview at /my-plan; login to save/sync; choices for big-tech SDE, placements or role roadmap, DSA sheet, weeks/hours | Keep quick exploration and no mandatory account/quiz before preview |
| Deterministic planGenerator.js / planAdjust.js and generated catalogs | Extend current interfaces; one authoritative scheduling engine and catalog |
| [Daily limits](../../server/src/modules/plan/planGenerator.js) are 85% overall and 70% for new work, rounded down to minutes | Reuse the generator's limits and show actual preview results |
| Prerequisites, minimum DSA-topic coverage and CS sections when feasible, trimming hard problems, visible omissions, split activities and long-horizon forecasts | Add richer role-based scope and explicit trade-offs, not blind task counts |
| Faster / Standard / Slower DSA pace and preview | Add optional bounded duration calibration behind a pilot |
| Today list, one Start action, review queue and fixed review ladder differentiated by independent/hint/solution outcomes | Keep Today focused; extend review methods and evidence rather than create a competing queue |
| DSA sheet sync, including completing final split task; optional practice respects remaining time, protected items and uninterrupted rehearsals | Reuse unique activity identity and time accounting across modules |
| Reprioritize, lighter days, change hours, rebuild; preview/diff/confirm and stale rejection | All material plan edits remain explicit and version-checked |
| Timezone/day boundary, pause/resume shifts plan and reviews, catch-up, interview sprint coexisting with paused main plan | Maintain existing semantics; any new recovery policy is opt-in, tested against same-day and timezone behavior |
| Substitute unavailable/dead resources while preserving original record | Keep provenance and explain substitutions |
| Role Analyzer proposes merge/replace, immutable history, account deletion; closed skill vocabulary | Reuse skill registry, evidence contract, consent and deletion path |
| DSA outcome, notes/quiz, reported practice and self-report recorded separately | Strengthen distinctions; don't invent readiness or employer outcome probability |

The supplied README also describes thousands of generated scheduler scenarios and a smaller sweep of tests. Those are historical documented results; this research did not independently rerun them. Audit existing test harnesses and replay behavior before claiming regressions are absent.

### 1.3 What success looks like

- One plan looks realistic on the very first preview, including estimated time, buffer, priority coverage and omitted scope.
- Learner can start a meaningful task within a few interactions, without hunting across modules.
- Review demand is visible and bounded: due, scheduled, overdue and completed are separate.
- Evidence from real work helps suggest remedial practice or a fresh application task without treating confidence or checkboxes as mastery.
- After disrupted preparation, multiple feasible choices explain what changes. Nothing silently rewrites history or commitments.
- Existing saved plans and progress remain valid.
- Every promoted roadmap can propose tasks to this planner; a roadmap is not a separate planner.
- No universal job-readiness score, placement promise, guaranteed retention figure or assumed employer cutoff.

---

## 2. Research method and competitor landscape

### 2.1 Method

Reviewed public product descriptions, public-facing planner/list views, provider manuals and study-plan documentation, selected learner conversations, and reviews/meta-analyses of learning techniques. Research date: 21 December 2026. Product features, tiers and screens can change. No paid access, authenticated interactive test, competitor source-code audit, or controlled outcomes study was performed. Publicly described adaptation is not proof of the actual algorithm. All gaps below mean *not established by reviewed public evidence*, not definitive product absence.

Evidence labels: **P** = public page/documentation or observable public interface; **A** = anecdotal public report; **S** = research evidence; **H** = PrepStack hypothesis/proposal. Commercial claims are not independent proof. The examples are references for behavior and information hierarchy, not an instruction to reproduce their proprietary layouts.

### 2.2 Comparator matrix

| Competitor / reference | How planning or practice is displayed publicly | Documented inputs/behavior | What is genuinely useful | What remains unverified / PrepStack opportunity |
|---|---|---|---|---|
| **takeUforward Planly** [C1–C3] | Personal onboarding, goal selection, weekly sprint structure, daily practice, time/progress overview, missed-work recovery | Goal, level, available time, daily tasks and re-adjustment described; some features require TUF+ | Closest direct competitor, especially Indian internship/placement market; low decision burden and a recoverable daily routine | Exact scheduling allocation, evidence-quality rules, scope trade-offs and independent Planly outcomes not established. Do not claim PrepStack is first to offer adaptive scheduling |
| **Grind 75** [C4–C5] | Configurable problem list, estimated total hours, fit message, difficulty/topic summaries, completion, grouping/view options | Adjustable time and horizon; prioritized problems; conservative estimate includes checking answers | Best reference for clear and inspectable capacity/scope trade-off before starting a DSA plan | General rather than measured personal time estimates; review/transfer/recovery across other skills not established in public planner |
| **Educative Personalized Paths** [C6] | Short onboarding quiz, curated course sequence, weekly milestones, tracked progression | Provider describes goals, experience, preference inputs; progressive pacing, assessments and adaptive recommendations; Java/Python/React examples | Use existing trusted content, not free-form AI material; bounded onboarding and checkpoints | What actual mastery criteria or reschedule math drives it is not verified. Preferences are UX settings, not scientifically validated learning-style matching |
| **AlgoMonster** [C7–C8] | Pattern-based explanation + interactive IDE, templates, drills, progress/skill chart | Practice patterns, code tests and hints, completion tracking; public stats page shows skill analysis | Identify patterns, explain reasoning, practice and transfer instead of only completion | Skill chart's calculation/validity and fully adaptive scheduling not verified. Avoid treating a zero-history chart as evidence of weakness |
| **LeetCode Study Plans** [C9–C10] | Named groups by topic and difficulty, prominent Start, progress | Curated lists such as Top Interview 150; 2023 update describes own pace and Premium early-access weekly practice targets/calendar (current availability unverified) | Simple, recognizable practice units and low-friction entry points | An attempted/accepted solution alone doesn't reveal whether hints or prior memorization were involved. Current personalized capacity/recovery policy across modules not established |
| **NeetCode** [C11] | Core Skills checklist, difficulty and solved counts; problem groups | Implementation exercises for structures, sorting, graphs and DP | Implementation of canonical fundamentals is distinct from selecting a pattern; model as separate evidence | Public practice list is not evidence of adaptive planning or durable mastery |
| **Anki (FSRS)** [C12–C13] | Due queue and card-grade controls, retention setting, workload graph and review statistics | Model-driven flashcard reviews, parameters informed by history, different retention targets and workload trade-offs | Review policy should acknowledge capacity and uncertainty, not hide review cost | Flashcard intervals and probability estimates do not directly apply to real coding tasks/projects |
| **RemNote Exam Scheduler** [C14–C15] | Exam date, prioritized queue, practice targets, review phases, nudge on backlog | Exam-oriented review timing and prioritized cards distinct from long-term studying | Useful analogy for interview sprint vs normal maintenance; visible deadline effect | Exam card mastery is NOT proof of technical interview skill; provider outcome claims not validated here |
| **Hello Interview Guided Practice** [C16–C17] | Guided exercises, interview-style prompts, practice/feedback and code-focused tasks | System/LLD and other interview practice advertised; code review and AI-assisted coding exercises; local-repo timed format documented | Evidence must include explaining, modifying and reviewing real work, not just reading/scheduling | Feedback quality, authenticity and outcome prediction not independently validated; don't adopt hire/no-hire model labels |

### 2.3 Close competitor analysis: Planly

**Why it matters:** Planly directly targets the same user decision—what to study in a day given an interview/placement goal, experience and limited time. Its public pricing page presents onboarding, goal understanding, weekly sprints, solve/practice, time and progress tracking and missed-day/task recovery. The Google Play description updated Dec 18 2026 also describes personalized daily tasks. Earlier public dashboard/prep pages describe adjustments; exact coverage depends on tier and release.

**What PrepStack should match:** quick onboarding, comprehensible weekly milestones, simple Today, a clear recovery action, integration into actual practice resources.

**Where to differentiate:** precise shortfall explanations; goal-linked evidence across DSA, CS, projects, debugging and role-specific requirements; freshness/uncertainty; explicit alternatives with confirmation; public guest scope preview. This is a proposed comparison hypothesis, not a proven exclusive feature.

**Do not overstate:** paid-feature access, ability to personalize for every role, automatically re-evaluate weakness, or independent measured educational advantage. Specific Planly reviews were scarce in the searches. General praise of Striver sheets and TUF pedagogy is not Planly-specific validation.

### 2.4 Grind 75: scope honesty over ambition

Public default view observed an estimated 64 hours for 75 problems and showed difficulty distribution, topic counts, completion and whether the work fits [C4]. The source qualifies its estimate as conservative and includes answer checking. Different settings produce different totals; not a universal 64-hour requirement.

**Design translation:** show cost before commitment. Include learning, attempting, checking/feedback, and review costs; give a shortfall and what was omitted. The existing PrepStack planner already trims work and estimates horizon. Surface that reasoning, and let learners choose between extending their date and narrowing scope.

### 2.5 Assessment, revision and practice references

AlgoMonster's public progress page includes a level-like completion ladder and weak-category display. Its practice page includes implementation and pattern training. A useful interface can show small, actionable diagnostics but should not infer weak skills from no data. NeetCode's Core Skills demonstrates the value of implementation checks, and Hello Interview broadens practical evidence into real multi-file or interview-like tasks. Use exercise types and evaluation rubrics, not branded badges or benchmark score claims.

Anki exposes the retention/workload relationship: its documentation describes a default 90% desired card retention and rapidly increasing workloads with higher desired retention. This numerical target is specific to its flashcard model. PrepStack should **not** borrow that number for technical skill probability. RemNote provides a direct example of different objectives for upcoming exams and long-term maintenance. PrepStack should similarly preserve the ordinary plan while supporting an explicit focused sprint.

### 2.6 Optional further UX checks before coding

- Use existing test accounts or public demos to record screen states for Planly, Grind 75, Educative, AlgoMonster and Anki. Do not assume unauthenticated crawl reveals all flows.
- For each, test the same tasks: estimate a 6-week plan at 6 hours/week, miss two study sessions, lower availability, revisit a weak skill, repeat an old problem, add an interview with short notice. Log whether each task is possible and what the user sees.
- Separately document free/paid restrictions, keyboard use, mobile responsiveness, data export, confirmation and undo. Do not take screenshots from private accounts without permission.
- Take design inspiration from decision structure and interaction, not a pixel-for-pixel UI.

---

## 3. Public learner feedback and market gaps

### 3.1 Qualitative review sample

These are selected public reports, not verified purchase reviews, star ratings, a representative sample or evidence of causal outcomes. Dates are the source's posted dates; no invented aggregate review score. Treat complaints as hypotheses for real interviews with PrepStack learners. Some authors promote their own tools; note that bias.

| Public discussion | Learner experience (paraphrased) | Product implication |
|---|---|---|
| r/leetcode, 13 Nov 2024 [R1] | A working learner following Grind75 struggles to fit even 5–6 hours of mentally demanding work without impacting job performance | Availability needs realistic capacity and lighter days, not pressure to grind harder |
| r/leetcode, 30 Jun 2022 [R2] | Learner reports excessive prep while working and burnout, then reduced study to roughly two hours/day; used multiple resources | Protect buffer and recovery; do not attribute interview result to one product |
| r/leetcode, 28 Apr 2026 [R3] | Learner tracks >100 problems and spaced reviews but finds they reproduce remembered code instead of reasoning independently | Mix retrieval of approach with fresh variants and explanation; separate same-item recall from transfer |
| r/leetcode, 4 Mar 2026 [R4] | Developer reports forgetting previously solved problems, created own spaced-repetition tracker | Timely revisit demand is plausible; self-promotional source is not independent effectiveness evidence |
| r/leetcode, 18 Jan 2026 [R5] | Learner can solve seen tasks but struggles on unfamiliar ones; a commenter praises AlgoMonster's pattern/complexity questions | Include uncued recognition and justification; pattern-guided practice alone is insufficient evidence |
| r/leetcode, 2 Oct 2024 [R6] | Returning learner needs structure; commenters suggest NeetCode and AlgoMonster pattern work before broader practice | Support returning learners, foundations and progression to independent work |
| r/leetcode, 27 Nov 2024 [R7] | Learner reports improved understanding with TUF's easier-to-harder progression after using other resources | Prerequisite bridge and scaffolded tasks are useful; not a review of Planly |
| LeetCode Discuss, 2025-era thread [C18] | Learner asks how to reset progress on named study-plan lists | Need revisit mode without destroying history; question does not prove reset impossible for all plans |

### 3.2 Gap-to-feature map

| Problem | Proposed solution | Check whether it works |
|---|---|---|
| Too many decisions daily | Startable Today card with previous state, expected minutes and one actionable reason | Time to first action; task comprehension |
| Plans too large or too rigid | Honest feasibility summary, protect time, alternatives for fixed vs flexible deadline | Zero over-allocation; users understand omissions |
| Solved count without retention | Review prompt asks reasoning/implementation or fresh variant; outcome type explicit | Delayed recall and unseen variant outcome separately |
| Forgetting and overdue pile-up | Time-bounded review allocation, full queue, defer with reason, elective maintenance | Backlog age and planned/actual time; no silent disappearance |
| Unknown baseline | Optional small diagnostic + unknown/self-report labels; conservative default | Learners understand assessment quality; no manufactured weakness |
| Fragmented prep | Canonical activity IDs, shared evidence ledger, existing scheduler spans supported modules | No duplicate scheduled minutes/credit; smooth return |
| Unclear value of a change | Explainable recommendation and before/after diff | Acceptance and later regrets; no unexplained edits |
| Short-notice interview | Separate focused sprint honoring immutable dates, with preview of impact | Successful dry-run; protected events not displaced |

### 3.3 Strategic differentiation

The individual features above are not unique. Planly already advertises recovery; Grind75 estimates workload; other tools have evidence and review features. PrepStack's opportunity is a coherent **integration** of these ideas over its own roadmaps, projects, notes, debugging and interviews, with explicit evidence quality and calendar control. Validating the integrated experience is more valuable than claiming to have more modules than competitors.

---

## 4. Learning science and design consequences

| Research | What is supported | What to implement | Boundary |
|---|---|---|---|
| Dunlosky et al. (2013) [S1]; Donoghue & Hattie (2021) [S2] | Practice testing and distributed practice rank favorably across many learning settings | Retrieval tasks delayed over time; scheduled revisit, feedback, practical tasks | Not an instruction to pick one fixed gap or a hiring-readiness score |
| US IES teaching/study practice guide (2007) [S3] | Spacing; alternate worked examples and problem solving; reduce support as expertise grows; recommendations have different evidence ratings | Worked example → guided attempt → independent attempt → delayed check | Do not turn every advanced topic into flashcards; learning context matters |
| Pan & Rickard (2018) [S4] | Retrieval practice can transfer in appropriate conditions, but degree of transfer varies | Use fresh variants and explanations; report what was actually tested | No promise that recalling a memorized algorithm entails novel problem-solving |
| Buehler, Griffin & Ross (1994) [S5] | People underestimated task duration in study; past experience helped calibrate predictions | Default estimates + buffer; opt-in measured duration by activity type; recalibrate conservatively | No universal 85% optimum; current cap is an engineering choice |
| Anki FSRS docs [C12–C13] | History-informed scheduling and retention/workload trade-off for flashcards | Pilot interval modeling only for brief, scored recall after sufficient data | Do not estimate technical mastery probability or apply card timings to complex work |

**Evidence-aware design rules**

1. The purpose of revision is retrieving or applying something with minimal cues, not rewatching every lesson. Offer an optional reference after attempt.
2. During acquisition, guided and worked examples can be appropriate. After foundations, change support level and use independent tasks.
3. A learner's self-rated confidence can guide optional checks but is distinct from demonstrated performance.
4. A short unseen variation is a different assessment than repeating a memorized task. Record both distinctly. Assess transfer on an appropriately matched fresh task, not an unrelated impossible one.
5. Do not recommend a rigid schedule of magic review intervals. Preserve the existing ladder and measure its usefulness. Consider alternate intervals only under an explicit experiment.
6. Time to solve, difficulty and review quality vary by learner and subject. Show estimates rather than guarantees, and cap review work against actual capacity.
7. Choice of text/video, language and accessibility are preferences. Do not claim that matching a purported visual/auditory learning style produces better learning.


## 5. Product strategy and information architecture

### 5.1 Audience and jobs to be done

| Persona | Goal | Constraint | Must not fail |
|---|---|---|---|
| Campus placement fresher in India | DSA + core CS + resume/project + OA practice | College timetable; beginner; uncertain interview dates | Plan doesn't skip prerequisites, overwhelm or assume premium tools |
| Working SDE | Interview refresh / change companies | 5–8 hours/week, irregular office demands | Missed work does not snowball; protected time and scope trade-offs |
| Returning learner | Restore skills and rebuild consistency | Old solved records may be stale | Don't erase history or claim forgotten skills without a test |
| Role switcher | Backend, frontend, data, AI, QA or emerging FDE roadmap | Mixed skills, longer projects, uneven prior experience | Reuse known material and identify missing evidence, not duplicate months of work |
| Upcoming interview | Prepare for particular role and format with a firm date | Short time remaining | Focused sprint, limitations explicit, no promised interview pass |

### 5.2 Information architecture

Use existing route conventions; names below describe logical sections, not a forced new URL hierarchy.

- **Today (default)** — available study commitment, planned minutes/buffer, next meaningful action, 1–3 additional priority items, due-review count, optional work. Start, skip/defer, log outcome. No bloated dashboard, no decorative leaderboard.
- **Plan** — weekly milestones, day list/calendar toggle, upcoming deadlines, scope, coverage and adjustments. Calendar is a view of the existing plan, never own scheduling state.
- **Reviews** — due, overdue, planned later and completed; sort/filter; study what fits. Backlog is visible even if not scheduled today.
- **Evidence** — goal-relevant skill states, proof types, freshness and recommended next check. Skill groups with drill-down; no 0–100 readiness number.
- **Settings/Adjust** — goal, time, learning preference, pace, protected commitments, lighter days, pause, resume, deadline, clear preview and history.

On desktop use a compact top nav or existing sidebar, one main column and expandable context. On mobile prioritize Today, then the current week, Reviews and adjustment controls. A resume session opens the exact current step. Avoid hiding critical limitations behind hover or a tooltip.

### 5.3 Requirements and acceptance checkpoints

| ID | Requirement | MVP acceptance |
|---|---|---|
| MP01 | Guest plan preview with clear fit/shortfall | Goal, horizon, hours and scope can be previewed; sign-in only for save, subject to existing security |
| MP02 | Calendar capacity respected | Every day within the verified existing planner allowance, no double-booked or duplicated minutes |
| MP03 | Explicit decisions for changes | Preview old/new scope, finish estimate, review backlog, locked sessions, affected days; only confirm commits |
| MP04 | Evidence-aware recommendations | Show precise reason, dated source and task type; unknown stays unknown; no silent mutations |
| MP05 | Unified reviews | Preserve ladder and history; new recall/implementation/transfer forms use existing review ownership |
| MP06 | Recoverable missed work | Missed day/week can produce a feasible next plan or clear infeasibility; protected work intact |
| MP07 | Role roadmap integration | Resolve approved canonical skill/activity IDs and scope; preserve progress across tracks |
| MP08 | Scope and evidence separation | Completion, recall, implementation, transfer and defense separately displayed |
| MP09 | Honest milestones | Milestones are defined by activities and separately accepted evidence; unmet evidence visible |
| MP10 | Accessibility and cheap operation | Keyboard access, readable states without color alone, stable mobile layout, no AI calls for deterministic flow |
| MP11 | Backward compatibility | Legacy plans and review dates open unchanged after migration; feature flag fallback |
| MP12 | Explainable changes | Stable explanation codes; every deferred/omitted item has reason and history |
| MP13 | Safe lifecycle | Existing auth, deletion, pause/resume, substitutes, version checks and single active/main plus sprint rules |

---

## 6. Detailed user journeys and UI specification

These are original sketches for PrepStack, not copied competitor screens. They indicate hierarchy and content. Match the redesigned PrepStack design system rather than adding a separate theme.

### 6.1 Entry and onboarding

1. **Goal**: placement/SDE, a specific approved role roadmap, or interview-focused target. Offer a recommended default without falsely identifying employer-specific criteria. A custom target can select allowed canonical skill requirements.
2. **Time**: target date or flexible duration; available days and minutes per day. Advanced option for holidays, exams, office days and weekly variation. Show time zone and day boundary in Settings.
3. **Starting point**: brand new / some foundations / returning / experienced; self-report is labeled. Let existing evidence populate known activity history, not indiscriminately skip prerequisites.
4. **Scope**: recommended core and optional modules, existing DSA sheet selection where appropriate, selected roadmap(s). Use role analyzer suggestion when the learner explicitly accepts it.
5. **Preview**: start and end range, total estimated hours against available capacity, split new/reviews/practice, priority coverage, omitted and already-satisfied items; show week 1 and example later milestone. No calendar writes yet. Login/save/confirm.

Optional baseline check should be short and skip-able: e.g. one logic/DSA attempt and one fundamentals question or role-specific practical prompt. The learner can say "I don't know" or skip without penalty. A short diagnostic can suggest a bridge; cannot certify an entire skill map. Store method/outcome/time/content version and whether hints used. Cross-track use of evidence follows the learner's consent and scope.

A returning learner should be able to bypass onboarding with current-plan context or start a preview without discarding the active plan.

### 6.2 Preview screen (illustrative content)

```text
YOUR PREPARATION PLAN                      Edit availability
Backend internship · 8 weeks · 8 h/week

Available                     64 h
Planned (illustrative)        54 h  including review/practice
Unplanned buffer              10 h
Priority milestones           5 planned / 2 postponed

Why this plan
  Foundations first; includes existing DSA and CS activity
  The advanced project/deployment milestone is deferred
  Estimated end: [date range / subject to actual pace]

Week 1  • Arrays + SQL foundations + review
  Mon   75 min     DSA practice, retrieval
  Tue   60 min     Database concept + query exercise
  ...   ...

[See full scope and omissions] [Compare more time / later date]
                                       [Save plan]
```

Numbers are deliberately illustrative and rounded; the backend must calculate exact figures according to code-audited policy. Show "estimated" on durations, use explicit total/minutes, avoid implying percentages of employability. Scope omitted for capacity, missing resources, prerequisites, unsupported activity or user exclusion must be distinguishable.

### 6.3 Today: a startable session

```text
TODAY                                       Adjust day
Tuesday · 90 min available
75 min planned · 15 min unscheduled

Next
  Explain and solve: sliding-window task       35 min
  Why now: previous attempt needed a hint; relevant this week
  [Start practice]

Upcoming
  SQL joins — retrieval                         15 min
  Backend roadmap milestone                    25 min

Reviews: 3 due · 1 scheduled today             See queue

When plans change: [I have less time today]
```

Illustrative time uses a 75-minute plan for 90-minute day; real totals come from existing allocator. Limit by capacity and do not treat all three due reviews as compulsory today.

Start behavior opens the exact activity (question, notes retrieval, project milestone, etc.). On return, report outcome using 2–4 taps and an optional note. If auto-sync has authoritative evidence, don't duplicate it. If only self-reported, mark it. Avoid alerts disguised as emergencies. Completion shows next task or end-of-day summary.

For incomplete work: record partial progress where supported, remaining estimate, and optional reason. Learner may leave it unfinished without artificially failing a skill. Only final split segment can mark canonical activity complete as in current contract. On skip, keep an explicit record; "not studied" differs from "not understood."

### 6.4 Review and practice experience

```text
REVIEWS
Today scheduled  20 min      Due outside today's plan  6 items
Overdue          2           Oldest due  4 days ago

[Continue scheduled review]

Array / Two pointers     Retrieval + explain       5 min
  Last recorded: independent solve, 12 days ago

SQL / Grouping           Fresh query variant       15 min
  Last recorded: quiz correct, implementation untested

More due items
  Why not today: today's review allowance is full.
  [Preview lighter new work] [Keep today's plan]
```

Each review records a typed outcome. Ask for reasoning before revealing hints/notes. Example: "State the invariant; give the complexity. Choose the approach without a tag. Then attempt the small variation." It must be acceptable to say "not sure." If the activity needs a full solve, budget its real duration; a five-minute retrieval check is not equivalent.

### 6.5 Skill evidence drill-down

```text
SLIDING WINDOW                           Goal: SDE foundations
Activity completion     3/4 selected tasks
Recall                  Demonstrated on Dec 12 · checked quiz
Implementation          Independent practice recorded Dec 10
Transfer                Not tested on a fresh task
Explanation             Self-reported only

Suggested next check
  Uncued short variation (25 min)
  Why: pattern-specific tasks were practiced; independent transfer unknown
  [View requirement] [Preview adding check]
```

No generic mastery color without text. Distinguish provider-verified, rubric-reviewed, locally observed and self-reported outcomes. If evidence is stale, say "last check was X days ago" rather than "you forgot this." A low score on one question prompts a relevant check; avoid categorical failure verdicts.

### 6.6 Weekly reflection

At week's end, show planned and completed minutes separately, activities completed, recorded review evidence by type, remaining core scope, oldest outstanding review, and practical blockers the learner chose to report. Show one or two suggested adjustments, never an obligatory personality questionnaire. "Reviewed but struggled with hints" is more informative than streak length.

Optional questions: Was availability realistic? Were tasks much shorter/longer than expected? Would you like a lighter week? Did external commitments change? A change opens a preview; ignore is allowed.

### 6.7 Recovery when time changes

```text
YOUR AVAILABLE TIME CHANGED
Original target: 8 weeks · 64 hours available
New availability leaves an estimated 9-hour shortfall.

A  Keep the priority scope → later completion estimate
B  Keep interview date    → defer listed optional work
C  Temporary maintenance → reviews + essential work only
   (only if pilot feature and eligible; return to ordinary plan later)

Before / after
  Scope kept, deferred, split, moved
  Review demand and dates
  Protected dates unchanged
  Unscheduled or infeasible work
[Back] [Confirm selected change]
```

Do not show choice C when not feasible, enabled, or meaningful. If a hard deadline and all required activities conflict, show that feasibility is not achieved; do not manufacture a schedule. Explicitly separate deadline date from estimate of completion. Undo means producing a new safe revision referencing the old plan, not rolling back logged attempts or current confirmed history.

### 6.8 Interview sprint

Keep the existing sprint, pause and resume flow covered by regression checks. Verify that returning to the main plan preserves completed work and uses the existing date and review adjustments. New short-term plans, timed interview events and support for overlapping interviews are deferred.

### 6.9 UI states checklist

Empty goal/plan, guest preview, saving, stale preview, infeasible plan, no availability today, rest day, all current tasks done, no due reviews, overdue reviews beyond budget, partial task, external resource unreachable, pending sync, disconnected evidence source, stale evidence, maintenance, paused, sprint and end-of-plan. For each define one useful action and readable explanation. Use actual labels, no color-only success/failure, screen reader announces errors and changes, focus returns after confirm. No disruptive popups for missed days.

---

## 7. Scheduling policy and worked examples

### 7.1 Principles and ownership

The current generator and adjuster are the only components allowed to allocate calendar dates. New selectors may assemble candidates or priority hints, but never write a parallel schedule. The actual code must be audited for today budget denominator, allocation rounding, split rules, pause/date behavior and immutable items before implementing these proposals. Keep behavior by default.

1. Normalize date/horizon, timezone, per-day availability and existing protected blocks into scheduler input. Do not subtract the same commitment twice. Apply actual existing cap/budget semantics.
2. Resolve approved goal requirements to activity IDs with canonical skill/prerequisites and effort components; filter duplicates, inaccessible content and explicit exclusions.
3. Distinguish complete activity history, self-reported prior experience, dated evidence, and missing prerequisites. Reuse eligible completion without assuming evidence mastery.
4. Compute available review candidates from existing review state. Distinguish eligibility and due date from allocated calendar slot. Fit reviews, new work and optional tasks in current allocator.
5. Preserve past/locked tasks and unsplittable sessions; honor minimum lengths. If a block doesn't fit, leave it unscheduled or place later, never shrink required practice invisibly.
6. Explain selection, deferral, substitutes, unresolved prerequisites and forecast. Return a read-only preview tied to input version, relevant catalog/evidence version, and scheduler policy version.
7. On confirm, recheck authorization and revisions; compute/validate within transaction and commit idempotently. Any stale input returns fresh preview request using existing rules, not a partial write.

### 7.2 Candidate priority rules (proposed; compare with existing rules first)

Hard eligibility: approved/mapped content, user scope + access, prerequisites or explicitly supported bridge, valid review state, not an invalid duplicate or deleted resource, remaining effort fits permitted splitting. Preserve existing core coverage/fairness constraints.

Within an eligible bucket, use a deterministic ordering and explain the reason:

- Protected and previously confirmed fixed work first; preserve history.
- Core requirement with a real near deadline, respecting capacity and prerequisite order.
- Due review within the verified existing review allowance, aged overdue and relevant goals considered fairly so long-backlog items do not starve.
- Evidence-backed remedial or fresh transfer check where the gap matters for the goal.
- New core coverage / missing fundamentals.
- Optional depth or enrichment, then stable tie-break by canonical ID.

This is a **design hypothesis**, not a universal optimum. Do not let a simplistic weighted score override daily bounds, must-have coverage, locked dates, unsplittable durations or deadlines. Compare traces from the actual baseline. A review is not an emergency because it is old; show the trade-off and avoid unlimited review growth.

Example explanation codes: EXISTING_COMMITMENT, CORE_PREREQUISITE, REVIEW_DUE, NEEDS_INDEPENDENT_CHECK, TRANSFER_NOT_ASSESSED, USER_PRIORITY, CAPACITY_DEFERRED, PREREQUISITE_UNMET, NOT_AVAILABLE, DEADLINE_INFEASIBLE, ALREADY_COMPLETE, DUPLICATE_ACTIVITY. Render plain language with factual inputs.

### 7.3 Pseudocode (architecture proposal, not drop-in implementation)

```ts
function previewPlan(request, authUserOrGuest, snapshots) {
  const context = normalizeAndValidate(request, snapshots);
  // Use the existing policy implementation, not a second scheduler.
  const candidates = resolveCanonicalCandidates(context);
  const recommendations = assessEvidenceGaps(context, candidates);
  const due = existingReviewService.eligible(context);

  const input = toExistingSchedulerInput({
    context, candidates, recommendations, due,
    locks: context.existingLocks
  });
  const result = existingGeneratorOrAdjuster(input);
  validateScheduleInvariants(result, input);
  return buildVersionedPreview(result, context, {
    explanation: explainSelectionAndDeferrals(result, input),
    forecast: describeEstimateAndLimitations(result)
  });
}

function confirmPlan(previewId, expectedVersion, idempotencyKey, user) {
  // Delegate to existing transaction/version-confirm infrastructure.
  // Assert ownership, current plan revision, relevant input fingerprint,
  // expiry if used, and unchanged protected history.
  // On stale/conflict, return explicit refresh requirement.
  // Store new revision + audit record atomically. Repeat returns same result.
}
```

The preview must be safe for guests and server-authoritative. Client-supplied priority, duration, evidence verdict or completed IDs are validated, never trusted automatically.

### 7.4 Estimation and uncertainty

Use catalog component estimates and existing pace multipliers as first baseline. Example: concept study, attempt, check/feedback, retrieval, project implementation/testing. Count work exactly once. Do not schedule 20 minutes of video as a 20-minute learning-and-implementation outcome.

Proposed phase 2 pace calibration:

- Collect duration only by clear opt-in or learner entry; distinguish active practice, paused, background/inactive, estimate-only, imported/unknown. Don't demand surveillance or webcam.
- Segment by task type and difficulty, not across all tasks. Use robust typical duration (e.g. median ratio actual/baseline), minimum sample threshold to be determined from pilot, cap extreme ratios and fall back to baseline when sparse.
- Keep estimates as intervals when data supports this; otherwise label rough estimate. Track actual coverage/error of predicted range; never invent statistical confidence.
- Updating estimate must not change saved dates silently. Show impact through preview and require confirm.
- Respect manual pace override and reset; retain audit trail. External modules without duration evidence use catalog defaults.

### 7.5 Worked example A — limited campus schedule

With 12 weeks at 10 available hours per week, the learner has 120 hours. The limits allow up to 102 hours overall and 84 hours for new work before daily rounding and reservations. If the selected scope includes 120 hours of new work, at least 36 hours will fall outside the window. Use the actual generator preview to show omitted work and offer a change to scope, deadline or availability.

- Option 1: trim optional work and show required priority coverage.
- Option 2: extend horizon and recompute actual demand (review dates also move, so don't simply divide by average).
- Option 3: add real available days/time only if the user chooses and confirms.

Never offer a promise of full coverage by hiding reviews or shrinking project estimates.

### 7.6 Worked example B — day disrupted

A day has 90 minutes available and 75 already planned. If the learner lowers availability to 45 minutes, the limits become 38 minutes overall and 31 minutes for new work. A 15-minute review and an eligible 20-minute new segment could fit, subject to existing priorities and commitments. A 35-minute unsplittable new task exceeds the new-work limit on its own. Use the actual preview to show what moves and why, then wait for confirmation before applying changes.

### 7.7 Worked example C — same problem, different evidence

User solved 25 DSA questions months ago. On a fresh variant, pattern recognized but needed implementation hint. Completion history stays 25/25; fresh transfer outcome is "needed hint" and independently solved implementation is unverified for that attempt. Suggest scaffolded implementation and later uncued variant. Do not reset solved count or infer all questions forgotten.

### 7.8 Worked example D — missed week and backlog

Learner misses a seven-day period after exams. Existing catch-up service proposes deferred work. Due reviews exceed today's allowance. Show the full queue and oldest date, select only eligible items within allowance, preserve due dates/meaning according to current pause rules. If allowed, present scope-reduction or temporary maintenance preview; never drop the tail without visibility. Simulate backlog aging and fairness across subsequent weeks to catch starvation.

### 7.9 Worked example E — new role, existing evidence

In this example, a Backend learner explores the proposed Forward Deployed Engineering path. Shared SQL, HTTP, deployment and project activities resolve to the same IDs when equivalent. Integration, stakeholder constraints, trade-off defense and debugging introduce new outcomes. Existing completion is credited once where valid, and fresh demonstration is assessed separately. The path remains subject to prerequisite, review and approval gates.

---

## 8. Evidence and adaptive practice

### 8.1 Evidence dimensions

| Dimension | Example | Evidence not sufficient |
|---|---|---|
| Activity completion | Read chapter, solved sheet task, finished project step | Completion alone is not skill mastery |
| Recall | Explain indexing from memory, choose time complexity without cue | Re-reading notes, confidence rating |
| Implementation | Correctly write query or algorithm on defined task; tests or appropriate rubric | Repeating pasted solution with no provenance |
| Transfer | Unseen variant with uncued pattern; modify unfamiliar small repo | Same-item replay, arbitrary unrelated problem |
| Defense / explanation | Explain trade-offs, edge cases, project choices against rubric | AI-generated answer, unreviewed self-report alone |
| Self-report / external record | Learner states experience or reports completion on external platform | Verified independent performance unless separately supported |

Map evidence to a skill, activity and sufficiently scoped outcome. A quiz about binary-search definition is not full implementation proof; a repo artifact by itself is not proof that the learner can explain it.

### 8.2 Proposed adaptive policy

| Observation | Suggestion | Avoid |
|---|---|---|
| No data | Optional diagnostic or first core learning step | Label weak/0% mastery |
| Incorrect recall after lesson | Review explanation or worked example, short delayed retrieval | Same identical question until memorized with no distinction |
| DSA needed hint | Targeted reasoning/implementation check and later independent variation | Count as independent solve |
| Independent same-task success | Appropriate variant if goal requires transfer; otherwise continue existing review ladder | Declare entire topic mastered |
| Fresh variant successful | Record scope, support, date/version; consider subsequent check only as policy warrants | Treat success as guaranteed interview readiness |
| Implementation complete, defense unknown | Optional explain/trade-off prompt against rubric | Auto-assume communication skill |
| Old valid evidence | Indicate age; offer refresh when relevant | Automatically set mastery to zero |
| Missed task without attempt | Recovery, no skill assessment | Mark knowledge weakness |
| External unsupported or self-reported | Accept activity report labeled; suggest optional corroborating task | Mislabel as verified |

Assessment forms should be minimal enough to use routinely. Preserve existing DSA outcome options. More detailed methods (local test, manual rubric, external result, self-report) are provenance, not all new mandatory choices. If correctness cannot be checked, use "not evaluated" rather than fabricated score.

### 8.3 Review scheduler evolution

**V1:** preserve current fixed review ladder and queue. Add typed review activities and reason codes; only add validated tasks whose effort belongs to the scheduler. Preserve existing outcome-triggered intervals and pause behavior. Separate due_at, scheduled slot, completion and any defer reason in the conceptual contract; map to actual schema.

**V1.1 (pilot):** compare different review task mixes for a matched skill group. Keep same-item short recall and fresh variant distinct. Replay historical and synthetic review demand; cap review minutes, ensure no duplicates and preserve explicit backlog. Define review close/supersede policy for activity version changes. Never silently dismiss due tasks.

**V2 (conditional):** for short, scored recall only, consider FSRS-like estimation after sufficient legitimate review data and licensing/security review. Compare with existing fixed ladder on chronological held-out histories: calibration, prediction loss, review minutes and delayed outcomes. Use explicit consent, simple policy fallback, and no extrapolation to coding/project mastery. If it adds complexity without measurable gain, do not ship.

### 8.4 Content metadata for review and practical checks

Each approved reviewable activity should eventually specify canonical activity and skill IDs, outcome type, prerequisites, expected effort and support level, prompt/reference content version, rubric version, evaluation method, accessibility alternatives, resource status and whether it is a fresh/seen item. The Roadmap content registry and evidence contract own this metadata. Authors should write or curate original/authorized tasks, not scrape proprietary exercise banks. Assessments require independent content review and task test where applicable.

A practical activity is not a read-only link. For example, backend deployment milestone might require: run a small service locally, demonstrate one failing and passing test, document trade-off, then explain deployment constraints. Mark automated/local/manual/self-report outcomes separately; do not introduce arbitrary untrusted server execution. Project workspaces own project artifacts; planner owns activity dates and budget.


## 9. Cross-module contracts and data architecture

### 9.1 Ownership and integration

```text
                         approved content / role requirements
 Roadmap registry -------------------------------------------+
 Role Analyzer --- proposal + user-confirmed priorities ----+ |
 DSA sheets / Core CS / language / practical content -------||---+
 Projects / DebugLab / mock practice --- submitted evidence ||   |
                                                            v v  v
                    Canonical activity/skill registry + evidence ledger
                                     |
                              validated candidates
                                     v
                  Existing My Plan generator and adjuster
                     preview -> user confirm -> revision
                                     |
                       Today | Plan | Reviews | Evidence
                                     |
                            learner returns outcomes
                                     +------> evidence ledger
```

| Module | Owns | My Plan consumes / publishes |
|---|---|---|
| Roadmaps | approved skills, DAG, learning milestones, content/resource metadata and roadmap scope | skill/activity proposals; scheduled activities, separate evidence summary; never sets dates directly |
| Role Analyzer | extraction/mapping to canonical skill proposals and resume match evidence | user-confirmed target/priorities; no readiness score or automatic plan mutation |
| DSA sheets | sheet membership, canonical problem linkage, attempt outcomes and completion sync | stable IDs, status, effort, hint/solution/independent evidence; plan discovers already-complete tasks |
| Notes / CS / language (JS/TS etc.) | reviewed content, practice exercises/quizzes, results | approved scope and evidence by evaluation method |
| Project workspace | project milestones, artifact links, rubric, learner notes | schedulable milestone parts; completion and evidence events; no second calendar |
| DebugLab (phase 11, after validated integration) | safe debugging activities and evidence | candidate/practical results only after its own release gates |
| Simulations (phase 12) | practice prompts, timing requirements and evaluation | uninterrupted blocks, rubric evidence with evaluation provenance; no hiring predictions |
| Knowledge Engine | validated retrieval and citations under existing data-access rules | approved private/user context only within authorized single request boundary |
| Dashboard | non-authoritative presentation of plan/evidence | versioned summaries, never computes magic scores or sets dates |

Future modules are conditional on their own implementation and quality gates. Do not fabricate links, activity IDs, or mock results to demonstrate the integration. No new vector store, graph database or service split is required solely for this module.

### 9.2 Conceptual data contract

This is a mapping specification, not an instruction to create nine new collections. Inspect current schemas and extend only missing fields, using centralized validation and existing persistent model conventions.

```ts
type EvidenceRecord = {
  id: string;
  ownerId: string;              // server derived, never client asserted
  skillId: string;              // registry canonical ID
  activityId: string;
  activityVersion: string;
  outcomeType: "recall" | "implementation" | "transfer" | "defense";
  outcome: "demonstrated" | "partial" | "not_demonstrated" | "not_evaluated";
  support: "independent" | "hint" | "solution" | "unknown";
  method: "test" | "rubric" | "external_record" | "self_report";
  promptExposure: "seen" | "fresh" | "unknown";
  rubricVersion?: string;
  provenanceRef?: string;       // authorized private reference; no raw resume
  occurredAt: string;
  recordedAt: string;
  sourceEventId: string;        // unique/idempotent in ownership scope
  supersedesId?: string;        // corrections append, not silently rewrite
};
type ActivityCompletion = {
  ownerId: string; activityId: string; version: string;
  state: "not_started" | "partial" | "complete";
  sourceEventId: string; completedAt?: string;
};
type Candidate = {
  activityId: string;
  skillIds: string[];
  requirementIds: string[];
  expectedMinutes: number;      // server-validated, includes components once
  splittable: boolean;
  minimumSegmentMinutes?: number;
  prerequisiteIds: string[];
  kind: "learn" | "practice" | "review" | "project" | "rehearsal";
  reviewId?: string;
  reasonCodes: string[];
};
type PlanPreview = {
  previewId: string;
  planBaseVersion: number | null;
  inputFingerprint: string;
  catalogVersion: string;
  evidenceRevision: string;
  schedulerPolicyVersion: string;
  schedule: unknown;            // existing schedule type
  scopeDiff: unknown;           // kept / omitted / changed with reasons
  forecast: unknown;            // estimate, range when justified, infeasible state
  explanationCodes: string[];
};
```

Consider a score payload only when a real instrument/rubric defines scale and validity, e.g. 3 of 5 quiz items correct; do not create generic competency percentages. Completion and evidence may arrive in one idempotent source event, but remain distinct projections. Evidence records should contain the minimum information needed for provenance, purpose, interpretation and correction. All new types and enums must reconcile with existing shared evidence contract; additions require compatibility mapping, not replacement.

### 9.3 API/integration surfaces (conceptual names only)

| Intent | Contract |
|---|---|
| Preview create/adjust | Validate goal, availability, requested scope, current revisions and protected commitments. Deterministic preview, diff and explanations. Guest access follows rate limits |
| Confirm preview | Authenticated ownership, expected version and fingerprint, idempotency key, atomic commit or stale/conflict; no client-authoritative dates |
| Read Today / Week / reviews | Versioned projections from authoritative dates and review state; no mutation on GET |
| Log outcome | Validate activity/ref/method; server records owner/date/provenance, dedupe source event; existing completion/review updates follow defined atomicity or safe retry |
| Read suggestions | Deterministic eligible candidates and reason; read-only until user chooses action |
| Export/delete | Include plan and evidence per existing lifecycle; delete/tombstone dependent user-private refs appropriately |

Before writing implementation tickets, identify existing route/controller names, models and functions. Reuse current endpoint patterns and protections; do not blindly implement these as new URLs. The existing Planly-style recovery, preview/confirm and sync contracts are crucial and should not be bypassed.

### 9.4 Migration plan

1. Inventory actual code, generated catalogs, migrations and baseline tests (README references docs/plans/MY_PLAN_PLAN.md, planGenerator.js, planAdjust.js, build:plan-catalogs, build:plan-choices, TESTING.md, server/scripts/plan-fuzz.js; verify exact paths).
2. Define field additions with nullable/unknown defaults. Freeze a representative anonymized/synthetic legacy fixture; no use of real private data without consent. Backfill registry IDs only from reviewed alias mappings; unresolved IDs remain explicitly unresolved.
3. Add read compatibility for legacy plans and existing reviews. No implicit history or mastery migration from completed sheets.
4. Compute shadow suggestions/preview diff without commit. Compare with baseline for identical old inputs; expected differences documented and owner-reviewed.
5. Enable only for pilot users/flag. New-schema evidence events can coexist with old UI summaries; versioned writers prevent unsafe edits.
6. Roll back via flag to baseline planner flow. Preserve new legitimate attempts/history; old readers must ignore unknown safe additions. Avoid destructive rename/deletion until real compatibility verified.

---

## 10. Reliability, privacy, performance and cost

- One scheduler and one review owner. Prevent race between sheet sync, review outcome, plan confirm and clock transition. Use source-event idempotency and atomic version checks. If evidence arrives after preview, surface stale input where material to plan, rather than guessing.
- Dates: define local planning-day function with injected clock and timezone, UTC timestamps for events, explicit local-day keys where current model uses them. Test midnight, daylight-saving (including non-India timezones), travel/zone changes, leap day and pause. Don't silently alter existing timezone behavior.
- User data ownership enforced at every access. No raw resume storage where current policy forbids; do not log private prompts, code, artifacts, evidence IDs or PII to shared analytics unnecessarily. Private evidence does not enter shared retrieval index. Test authorization boundaries, account export/deletion and retention. Do not transmit private project contents to an LLM by default.
- Primary flows deterministic and runnable with zero LLM calls; no daily AI re-generation, embedding every click, or expensive inference for reviews. Reuse single existing AI budget authority for explicitly invoked optional suggestions, explanations or analysis; deterministic fallback available. Use allowed templates/citations and no AI-created assertions of verified skill. Budget, rate-limit, dedupe and record per existing privacy policy.
- Never execute untrusted code on PrepStack server. Existing trusted/safe task verification, local instructions, manually reviewed rubrics or external constructs only until separately security-reviewed infrastructure exists.
- Validate all durations, dates, IDs, enum values, finite horizon, fan-out, resource links and request size. Never follow untrusted redirects as authoritative learning content. Approved substitute retains original ID/history and evidence compatibility check.
- Preview performance: measure representative small, typical and 52-week or beyond documented horizon cases on target free-tier infrastructure. Proposal: first define baseline p50/p95, then aim not to regress materially; target roughly under 1s for typical server preview only if measured feasible. Pagination/virtualization for long histories and review queue, avoid per-row N+1 queries. Cache public catalog data by version; private summaries by user and revision with strict isolation.
- Accessibility: WCAG-aligned keyboard navigation, focus after actions, labels, sufficient contrast, error feedback, zoom and mobile checks; respect reduced motion. Test at 360px and common desktop widths. Dates/time ranges use locale and accessible text.
- Plan growth: use bounded candidate resolution and explicit 52-week/long-horizon estimate behavior already documented. Never truncate silently. No runaway review queue rendering. Archive old schedule revisions while preserving required history per existing lifecycle.

---

## 11. Development order, tests and rollout

### 11.1 Fit to Content Upgrade Master Plan v2 rev 3

Phase 0 checks the live sign-in, preview, save and Today flow, then runs the [current-product learner pilot](../../docs/research/STUDENT_CHECK.md). Phase 2A supplies shared IDs and evidence contracts. Phase 10D uses verified activities and adds adapters from Phases 8–9 and 10A/B as those inputs become available. Run the clarity and recovery work before expanding adaptive rules. Later module integrations follow their own master roadmap gates.

| Work package | Deliverables | Blocking gate |
|---|---|---|
| MP-A: Phase 0 baseline | Record the live revision, verify the live flow and observe placement students and job switchers on the current product | Record baseline findings and choose issues to address |
| MP-B: Phase 10D clarity and recovery | Address observed confusion around fit, Today, scope changes and missed days; repeat the same tasks without coaching | Keep existing schedule behavior for legacy requests and verify protected progress |
| MP-C: shared evidence/candidate integration | Registry adapters, typed provenance, deterministic read-only suggestion reasons, optional checks | Canonical IDs and validated evidence contract from preceding phases |
| MP-D: task-type-aware adaptive review | Approved review task mix and variant prompts, bounded backlog UI, explicit scheduling additions | Review policy documented, differential replay, robust tests; no silent interval rewrite |
| MP-E: learning follow-up | Compare adaptive practice and feedback with the baseline using matched activities and delayed checks | Record learner outcomes, effort, performance, privacy and cost before expanding |
| MP-F: optional experiments | Bounded pace calibration, maintenance mode, brief recall algorithm | Adequate data, separate design review, positive evidence vs baseline, safe rollback |

Effort estimates require repository audit and reviewer availability. As a rough, non-binding planning envelope: audit 2–4 focused days; clarity/recovery UI and test updates 1–2 weeks; shared evidence integration 1–2 weeks after prerequisites; adaptive review/pilot hooks 1–2 weeks; pilot 2–4 weeks. Scope is incremental and overlaps only where dependencies permit; not a release commitment. Don't postpone correctness for a date estimate.

### 11.2 Testing matrix

| Category | Scenario / assertions |
|---|---|
| Differential | Same generator inputs, current stable policy, identical plan dates/completions/locks; any intentional UI-only changes don't alter plan |
| Determinism | Same request, catalog/evidence revisions and injected clock produce same choices and reasons; stable tie-breaks |
| Capacity | 0, 15, 45, 90 min days; irregular weekly time; exact rounding; buffer not accidentally reserved twice; no over-allocation including optional work |
| Capacity fuzz | Random durations, prerequisites, availability, locks, splits and review demand; invariant checks over every date, deterministic seed & reproduction |
| Feasibility | Hard deadline with insufficient effort; scope trim and extend choices; infeasible with clear missing core; no false fit |
| Dependencies | Cycle detected and rejected, prerequisite before dependent, inaccessible resource/substitute, alias collision |
| Progress | Partial segments; external sheet completion; logged outcome before sync/after sync; no double credit/minutes; independent vs hint labels |
| Review | No due tasks, many due tasks, oldest backlog, failure/hint/success by existing ladder, bounded daily allocation, no indefinite starvation or silent disappearing tasks |
| History | Past activities immutable; no reset on revisit, role switch, failed transfer or changed skill alias; follow explicit correction/superseding policy |
| Recovery | Missed day, two weeks, lowered/raised availability, maintenance if enabled, short interview sprint, pause/resume, sprint return |
| Locks | Protected/uninterrupted session can't fit; no partial scheduling; existing confirmed history unchanged |
| Time | Midnight, zone change, DST, leap day, week boundaries, expired preview, pauses across dates; clock injectable |
| Concurrency | Two tabs confirm stale preview; double-click confirm; external evidence/sheet sync arrives during preview; network/offline retry; version conflict and dedupe |
| Security | Other user ID/token/ref; guest cannot write; malformed input; source spoof; deletion across plans/evidence; no private logs/index leakage |
| Availability | Dead link, missing content ID, unsupported adapter, missing evidence; safe substitution or defer with reason |
| UX | Busy day, unreadable fit, no task, empty history, backlog, sync pending; keyboard/reader/mobile; clear action and honest states |
| Performance | Long horizon, thousands of tasks/history events, no per-card network/AI request, free-tier profiling |
| Recovery / deploy | Migration and rollback, browser refresh retains correct plan, stale cache invalidation, deliberate service failure |

Extend the existing fuzz/sweep scripts where appropriate, rather than creating isolated test infrastructure. Include fixed fixtures with expected schedule and reason codes. Re-run the real baseline tests and report actual command/output after implementation. Generated scenarios are useful for invariants, not evidence of user learning or security alone.

### 11.3 Shadow simulation

Construct synthetic learner calendars (fresher, worker, inconsistent availability, experienced, large review backlog, near deadline, multi-roadmap). Generate deterministic events: skip, fail, hint, success, mixed durations, time change, pause/resume, stale preview. Compare baseline and proposed policies: max daily utilization, omitted core work, deferred-review age, movement of locked work, number of plan revisions, explanation completeness, estimated scope and actual simulated minutes. Use multiple seeds and scenarios including highly adverse schedules.

Do not simulate learner assessment outcomes as evidence of real mastery improvements. Simulation tests mechanics, invariants and likely workload trade-offs. A synthetic improvement is not a student outcome.

### 11.4 Rollout

Internal fixtures → owner review → read-only shadows → small consented pilot feature flag → independent human review and accessibility checks → gradual release with baseline fallbacks. Stop rollout for over-allocation, unexplained mutation, duplicate credit, missed protected sessions, scoring misrepresentation, inaccessible Today, authorization/data leak, or substantial performance/cost regression. Fix and re-test before expansion.

---

## 12. Measurement and validation

### 12.1 Primary product metrics

Do not optimize total tasks completed, time in app, or streaks alone. Use a small dashboard of distinct observable quantities, collected minimally with clear purpose and consent as needed.

| Metric | Definition / measurement | Important limitation |
|---|---|---|
| Feasible plan rate | Valid previews satisfying hard constraints / evaluated previews; also count correctly labeled infeasible cases separately | Infeasible requests aren't engine failures if clearly explained |
| Over-allocation / protected violations | Count and severity in automated invariants and confirmed plans | Release target zero known violations, not zero evidence-free risk |
| First useful action | Time/steps from plan open to first actual learning activity | Don't optimize click speed at expense of understanding |
| Scope comprehension | Can learners correctly identify what fits, what is deferred and why? Moderated task check | Qualitative sample, not a general population estimate |
| Delayed recall | Correct or rubric-based response after delay on matched content; report time and support condition | Does not imply fresh application |
| Fresh transfer | Correctness/approach/independence on new appropriately matched variants | Rubric quality and prior exposure matter |
| Evidence integrity | Share of records with valid provenance/version/outcome; audit self-report labeling | More records ≠ more learning |
| Review burden | Review minutes, due vs scheduled, overdue age and carryover distribution | Backlog may be correct response to insufficient available time |
| Recovery usefulness | User can obtain feasible adjusted plan after disruption, understands trade-offs, reports burden | User acceptance isn't evidence of learning |
| Estimate calibration | Error distribution by task type, median actual/estimate and range coverage if enough data | Biased by incomplete/optional duration data |
| Reliability | Failed/stale confirmations, sync error recovery, latency, cost per active learner | Normalize by workload and collect without private content |
| Retention/use | Voluntary repeat study sessions with reason for leaving if provided | Never equate retention with educational success |

### 12.2 Proposed real-learner pilot

Start with the existing Phase 0 pilot on today's product. Include placement students and job switchers, obtain consent, keep identifying data to a minimum and allow withdrawal. Use a follow-up cohort only as capacity allows. Record the actual sample sizes and compare each change against the relevant baseline.

**Two phases:**

1. **Current-product and Phase 10D usability.** Observe preview and omissions, starting today's task, changing what to study and recovering after missed days. Repeat those tasks once the fixes are ready and record where participants hesitate or need help.
2. **Learning follow-up.** Once reviewed assessment activities are available, use matched task sets and a fresh delayed check. Record actual effort, hints, backlog and outcomes with the same rubric across conditions.

Predefine metrics, delay, rubric, selection, missing-data treatment and ethical rules. Use descriptive results and participant narratives; small pilots cannot establish broad causal effects or job outcomes. If initial comparison has severe confounds or sparse data, say so. Share de-identified aggregate findings and actual observed trade-offs. Improve task mix and navigation before algorithm complexity.

### 12.3 Graduate a feature only if

- UX audit finds users can predict and understand consequences.
- No known scheduling, privacy, security or evidence-integrity blocker.
- Delayed recall/transfer checks are valid for the specific selected skills and do not become mechanically inflated.
- Proposed adaptation provides useful recommendations relative to baseline and doesn't produce unsustainable review demand.
- Reviewer signs off on source content, rubric and accessibility.
- Owner approves feature scope and release. Otherwise retain baseline and list open issues.

---

## 13. Decisions not to build, evaluation rubric and release gate

### 13.1 Do / don't

**Build first:** transparent capacity, simple Today, recoverability, evidence aware review recommendations, canonical integration, test coverage.

**Do not build first:** generic chat assistant that rewrites the plan each day; another scheduler/database; gamified punishment, leaderboards or forced streaks; personal "learning style" claims; mandatory long test; automatic skip from self-report; universal mastery percentage; hiring probability, employer-specific cutoff, guaranteed retention; infinite overdue review tasks inside Today; deep-link placeholders with no content; FSRS for hour-long coding/project tasks; arbitrary hosted code execution; hidden AI mutation; per-view paid inference; proprietary copied content/UI.

Consider maintenance mode only if recovery research/pilot shows learners need it and planner supports it safely. Accept one-day availability edit and existing pause flow first.

### 13.2 Honest product scorecard (not an externally validated ranking)

Review My Plan 2.0 with the following weighted design rubric. Assign 0 = absent, 1 = prototype, 2 = partial, 3 = works for happy paths, 4 = tested robustly and understandable, 5 = validated against user needs and maintained. Multiply by weight / 5 for a score out of 100, only after actual audit. Do not assign a product score based on documentation alone.

| Criterion | Weight | Evidence required |
|---|---:|---|
| Realistic scheduling and scope transparency | 20 | Constraint tests + understanding of trade-offs |
| Recovery and control | 15 | Missed-work flows, stale checks + learner test |
| Retention/transfer practice | 20 | Correct task types, evidence quality + delayed pilot |
| Cross-module coherence | 15 | Stable IDs, no duplicate work or credit, live integrations |
| Usability/accessibility | 15 | Keyboard/mobile and task-completion observations |
| Reliability/privacy/cost | 15 | Invariants, actual tests, deployment measurements and review |
| Total | 100 | Verified inputs only |

Current documented design is notably strong on deterministic planning, recovery, preview/confirm and capacity. Unknowns remain about actual code/production reliability, real user outcomes and the maturity of cross-module evidence. It would be misleading to assign it 8/10 or promise that the new design becomes 10/10 solely from this document.

### 13.3 Final implementation checklist

- [ ] Actual code baseline verified, constants and invariants documented; owner confirms priorities.
- [ ] Existing data, plan dates, history, review behavior and user controls preserved.
- [ ] Canonical skill IDs / activities approved, unresolved IDs explicitly handled.
- [ ] One scheduler and one review authority; no silent writes; all change previews version checked.
- [ ] Capacity, backlog, omissions and deadline trade-offs visible and truthful.
- [ ] Each task and evidence type has reviewed content, method and provenance.
- [ ] No unsupported or fabricated readiness claims; all self-report labeled.
- [ ] Auth, account deletion, privacy, accessibility, rate/cost limits verified.
- [ ] Test suite, fuzz, differential replay and migration/rollback actually executed.
- [ ] Pilot completed or rollout expressly limited to experimental; findings and unresolved issues recorded.
- [ ] Owner approval and independent review requirements met; no fake release status.

---

## 14. Resource index

### Competitor public sources

- **C1 — takeUforward Planly feature presentation / pricing:** https://takeuforward.org/pricing — weekly sprints, goal, tracking, missed work; commercial source and tier dependent.
- **C2 — takeUforward public dashboard:** https://takeuforward.org/dashboard — public adaptive-plan description; no authenticated scheduler test.
- **C3 — takeUforward Google Play app listing:** https://play.google.com/store/apps/details?id=com.takeuforward — Planly daily tasks, goal/level/time, some TUF+ features; listing updated Dec 18, 2026.
- **C4 — Grind 75 planner:** https://www.techinterviewhandbook.org/grind75/ — interactive public list, hours fit, difficulty and topics.
- **C5 — Grind 75 background / FAQ:** https://www.techinterviewhandbook.org/grind75/about and https://www.techinterviewhandbook.org/grind75/faq — why prioritization and customization.
- **C6 — Educative Personalized Paths:** https://www.educative.io/blog/learn-to-code-personalized-learning-plans — provider description dated Mar 10, 2026.
- **C7 — AlgoMonster practice:** https://algo.monster/problems — pattern explanations, templates, code/test tools.
- **C8 — AlgoMonster progress:** https://algo.monster/my-stats — public default stats and skill breakdown; do not interpret lack of evidence as weakness.
- **C9 — LeetCode Top Interview 150:** https://leetcode.com/studyplan/top-interview-150/ — topic-based list and Start.
- **C10 — LeetCode 2023 study-plan feature update:** https://leetcode.com/discuss/post/3482910/Feature-Updates-%2522PLAN%2522-your-coding-journey-to-achieve-more%21/ — provider description; use current study-plan page to avoid conflating historical versions.
- **C11 — NeetCode Core Skills:** https://neetcode.io/practice/ — implementation task sets with progress and difficulty.
- **C12 — Anki deck options, FSRS and desired retention:** https://docs.ankiweb.net/manual/deck-options — workload trade-off.
- **C13 — Anki FSRS FAQ:** https://faqs.ankiweb.net/frequently-asked-questions-about-fsrs.html — history/intervals, material-specific presets.
- **C14 — RemNote Exam Scheduler:** https://www.remnote.com/feature/exam-scheduler — prioritized cards with deadline-specific study phases; provider claims.
- **C15 — RemNote scheduler design:** https://help.remnote.com/en/articles/9102040-understanding-the-exam-scheduler — exam vs indefinite retention objective; updated Aug 3, 2026.
- **C16 — Hello Interview guided practice:** https://www.hellointerview.com/practice/overview and https://www.hellointerview.com/practice/code-review — exercise types and feedback reference.
- **C17 — Hello Interview AI-enabled interview preparation:** https://www.hellointerview.com/learn/ai-coding/overview/how-to-prepare — local repo/timed practice examples.
- **C18 — LeetCode Discuss, reset question:** https://leetcode.com/discuss/post/6391435/Why-can%27t-I-reset-my-progress/ — individual learner question, not definitive feature absence.

### Public learner reports (qualitative only)

- **R1 — Balancing LeetCode with a full-time job, Nov 13, 2024:** https://www.reddit.com/r/leetcode/comments/1gq0yms/
- **R2 — Study intensity, burnout and reduction, Jun 30, 2022:** https://www.reddit.com/r/leetcode/comments/voa4bs/
- **R3 — Spaced repetition and memorizing code vs reasoning, Apr 28, 2026:** https://www.reddit.com/r/leetcode/comments/1sycoct/
- **R4 — Forgetting solved problems / tool creator, Mar 4, 2026:** https://www.reddit.com/r/leetcode/comments/1rkcxng/ — promotional bias.
- **R5 — Recognizing new patterns / AlgoMonster recommendation, Jan 18, 2026:** https://www.reddit.com/r/leetcode/comments/1qft3d3/
- **R6 — Returning learner, structure and pattern advice, Oct 2, 2024:** https://www.reddit.com/r/leetcode/comments/1fujnz1/
- **R7 — Comparison of DSA learning resources, Nov 27, 2024:** https://www.reddit.com/r/leetcode/comments/1h1dzxt/ — TUF sheet/pedagogy anecdote, not Planly-specific.

### Learning science

- **S1 — Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques.** https://doi.org/10.1177/1529100612453266 — broad evaluation of techniques; distributed practice and practice testing.
- **S2 — Donoghue & Hattie (2021), A Meta-Analysis of Ten Learning Techniques.** https://doi.org/10.3389/feduc.2021.581216 — corroborating meta-analysis, with context and variability.
- **S3 — What Works Clearinghouse, Organizing Instruction and Study to Improve Student Learning (2007).** https://ies.ed.gov/ncee/wwc/PracticeGuide/1 — spacing, worked-example alternation, retrieval and related recommendations; individual evidence ratings.
- **S4 — Pan & Rickard (2018), Transfer of Test-Enhanced Learning: Meta-Analytic Review and Synthesis.** https://pubmed.ncbi.nlm.nih.gov/29733621/ — transfer evidence and boundaries.
- **S5 — Buehler, Griffin & Ross (1994), Exploring the Planning Fallacy: Why People Underestimate Their Task Completion Times.** https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf — task time estimates and prior experience.

### PrepStack internal reference inputs

- User-supplied README, existing My Plan capabilities; current code must be independently audited.
- Content Upgrade Master Plan v2 rev 3, dated 21 Dec 2026, user-provided planning document.
- [Roadmaps companion](ROADMAP_MODULE.md), including the Backend pilot and conditional FDE research.
- GitHub repository: https://github.com/SahilSameer18/prepstack — source of truth for implementation once accessible and inspected; the public repository URL could not be retrieved through the research tool; this report did not execute its code or authenticate a deployment.

### How to maintain the research

Recheck provider documentation, product editions and public UI before implementation and on major releases; capture dates and direct evidence rather than copying claims. Interview actual PrepStack learners to confirm the gaps. Track observations and decisions in a versioned research log, including disproven hypotheses. Keep the source links and distinctions between provider claims, independent evidence, anecdotes and proposal.

---

**Final decision:** Build a transparent, realistic, learner-controlled and evidence-aware preparation planner. Win by using the existing architecture to connect what to learn, when to practice and what has actually been demonstrated. Do not promise a job, an interview pass, or mastery from following a schedule.

---

## 15. Public review follow-up: evidence gaps and product validation

**Added 21 December 2026 after the owner emphasized My Plan as PrepStack's central module.**

### 15.1 Direct answer about research coverage

The first edition included selected public learner reports and a gap analysis. Its strength was broad product and architectural planning; its public-review evidence was exploratory. It did not establish a representative set of reviews specifically about adaptive interview planners. No PrepStack-specific user-review corpus, customer interviews, analytics, support tickets or observed study sessions was supplied or analyzed. Competitor/product reviews cannot establish that PrepStack's own implementation works or fails.

This follow-up adds targeted searches for Planly, study-plan workload, Anki backlog and RemNote exam scheduling. It does not assign invented prevalence or satisfaction scores. An empty targeted search is a coverage limitation, not evidence of no complaints. Do not interpret review count, votes or search ordering as market frequency.

### 15.2 Added evidence register

| ID / public source | Type and observation | Caveat / response context | PrepStack consequence |
|---|---|---|---|
| R8: RemNote “Exam scheduling”, Sept 2026, https://www.reddit.com/r/remNote/comments/1wo3iop/ | Direct scheduler user feedback: repeated selected topics while other topics remained unseen, desired breadth and capped workload, confusing/extreme daily estimate | The thread includes a responder describing investigation, clarification of the displayed daily maximum and support interaction; poster later says changed settings improved things but topic-distribution concern remained. Identity not independently verified. Current fix status unknown | Test topic starvation and actual daily caps separately. Explain maximum/forecast versus today's actual commitment. Show unintroduced core topics and why postponed. Don't generalize thread to every RemNote user |
| R9: RemNote “Set Exam Time?”, Dec 13–14 2026, https://www.reddit.com/r/remNote/comments/1yjxaua/ | Direct scheduler feedback: two exams on the same day at different times, review workload front-loaded; asks to remove completed exam from Today | A responder explains date-only exams and day-before scheduling, relays suggestion and gives Remove Exam Date workaround. Thread retrieved in search; full open unsuccessful. Current feature status and responder identity not independently verified | If actual interview times are supported, respect date+time+zone. If only dates supported, state cutoff assumption explicitly. Completed/cancelled events must stop driving sprint urgency |
| R10: Anki “I'm healing…catching-up method”, Sept 15 2026, https://www.reddit.com/r/Anki/comments/1whc79h/ | First-person positive report: backlog was overwhelming and documented catch-up method helped restart | Flashcard context, individual outcome, no causal evaluation or coding-performance test; full open unsuccessful, search text available | Recovery must be discoverable in Today, keep backlog visible and permit a manageable daily chunk |
| R11: Anki “tips on how to get back”, Mar 2026 search snapshot, https://www.reddit.com/r/Anki/comments/1rld04r/ | Individual describes large due count discouraging return | Search excerpt, not a controlled finding; do not infer a product-wide churn rate | Usability-test re-entry after long absence; avoid forcing all overdue work into the first day |
| R12: Grind75 recommendation in “Your idea of best 3–4 month LC study plan”, Dec 12 2022, https://www.reddit.com/r/leetcode/comments/zk2hgo/ | Positive public recommendation values weekly important questions based on time available | Older individual comment, not direct proof of estimator accuracy or current feature behavior | Preserve simple time/scope setup and verify how learners interpret estimates |
| R13: “Any tips for not forgetting problems?”, Jan 25 2023, https://www.reddit.com/r/leetcode/comments/10l4rnb/ | Mixed discussion recommends spaced review, notes on intuition rather than code, challenge beyond memorized solution | Advice/experience rather than efficacy data. Some comments conflict; no universal intervals established | Support short approach recall AND fresh implementation variants, distinguish them in evidence |
| R14: “My leetcode 75 day prep progress reset”, Oct 13 2022, https://www.reddit.com/r/leetcode/comments/y2mz4c/ | Historical reports of apparent lost/reset progress after absence | Old product edition; commenters speculate about cause. No proof of current LeetCode behavior or intentional policy | Regression-test missed-day recovery, sync and saved history; don't accuse current competitor of resetting progress |
| R15: Planly testimonial indexed through third-party social mirror, https://we.twstalker.com/devDivyansh_28 | Attributed user praises finishing a first sprint, reducing procrastination and using revision notes/quizzes | Relative dates, original not verified, attribution and paid relationship unknown; reshared by product-associated account. Low-confidence lead only; exclude from independent satisfaction evidence | Investigate sprint/accountability value in first-party interviews. No claim of verified retention or general speed improvement |

Also rechecked R1 (working learner and Grind75): public page confirms the learner's time/energy constraint. It is evidence of a scheduling need, not an objective defect in Grind75's estimate. No reproducible PrepStack defect is established by any of these sources.

### 15.3 Planner-specific review coverage remains uneven

- **Planly:** public provider claims and a low-confidence positive social lead. No substantial independently verified Planly-specific complaint/review corpus found in targeted searches. General TUF/Striver praise does not fill this gap.
- **Grind75:** explicit positive recommendation on time-based structure and working-learner scheduling difficulty. No measured estimate-error distribution.
- **Educative personalized planner:** public feature description; targeted review search did not yield usable feature-specific results in this pass. Course-wide praise or pricing criticism cannot prove planner quality.
- **AlgoMonster:** useful public opinions about patterns and interaction, limited evidence about personal calendar/recovery behavior.
- **Anki / RemNote:** more direct review/scheduler usability reports. These are adjacent products with different task types, so transfer only the relevant design/test lessons.
- **PrepStack:** requires its own usage evidence. Public research informs design questions and failure cases; it does not validate the implementation.

### 15.4 Prioritized gap register with falsifiable checks

Priority is a proposed engineering order based on user harm and centrality, not inferred popularity. Code-audit each item before labeling it a missing feature; the existing planner already addresses several.

| Priority / need | What to verify in current PrepStack | Concrete acceptance scenario |
|---|---|---|
| P0: trustworthy time promise | Buffer, review allowance, all task types, partial/optional work and rounding use same daily capacity | Lower a 90-minute day to 30 minutes; the confirmed plan fits audited allowance, every displaced item has status and reason, protected work not silently altered |
| P0: recover after absence | Existing catch-up, pause/resume and immutable history | Miss 14 days; re-enter with 30 min/day and 20 due items. Today remains within allowance, queue retains remainder, user can choose a feasible scope/date trade-off |
| P0: preserve trust in progress | Dedupe, history, corrections, sync, preview version | Complete in sheet during open preview; old preview cannot overwrite new progress; repeat event doesn't duplicate completion or review |
| P0: topic coverage | Existing minimum topic coverage plus review-heavy behavior | Weeks of due reviews cannot silently prevent core topics from ever appearing. Show coverage shortfall or require explicit scope choice; zero unreported starvation |
| P0: honest evidence | Unknown, hinted, independent, repeated and fresh outcomes kept distinct | Reproduces old solution but fails matched fresh task: completion retained; transfer unproven; targeted next check proposed with accurate reason |
| P0: existing sprint and resume | Preserve saved plans and existing date and review adjustments | Resume a paused main plan after an active sprint and verify its progress and review dates |
| P1: understandable adaptation | Explanation, preview diff and user control | Learner can explain why recommended task changed, what moved and what happens if declined |
| P1: appropriate effort | Existing pace classes vs real duration by activity | After multiple legitimate duration observations, optional calibrated preview shows measured impact and fallback; never rewrites plan without confirm |
| P1: easy re-entry | Today queue and recovery discoverability | Returning participant finds a manageable first task and recovery action without help; backlog count alone doesn't block them |

P0 means “must verify before claiming a trustworthy central planning experience.” It does not mean every capability needs new implementation. Existing features that pass are retained and exposed clearly.

### 15.5 Concrete study plan for PrepStack users

The earlier 12–20 person cohort is a recruitment suggestion, not an evidence threshold that makes the module perfect. Start with five moderated sessions to discover severe misunderstandings; revise, then recruit varied users for the longer pilot described in section 12. Make the following tasks and questions part of the study script:

1. Create a real plan for the next two weeks. Ask what each time total includes and what they expect if they fall behind.
2. Ask what actually happened the last time they abandoned preparation. Request a specific recent example, not opinions about an imagined perfect planner.
3. Reduce tomorrow's availability and ask them to predict what will change before confirm.
4. Present a synthetic missed week and backlog. Observe which option they choose and whether they can find the first realistic action.
5. Show a completed skill with fresh-transfer evidence missing. Ask what they believe the UI proves.
6. Ask the learner to change what they intend to study next week. Record whether they want to change timing, order, topic coverage, depth or a resource. Check whether the existing choices meet that need and what they expect the preview to preserve.
7. Ask what they currently track outside PrepStack and why. Bring that need into the product only when a consistent job is demonstrated.
8. At delayed follow-up, test recall and a fresh matched variant with recorded support; ask about actual time and reasons tasks were moved or abandoned.

Use non-leading wording: “What do you think happens here?” instead of “Is our recovery feature useful?” Observe behavior before explaining. Record confusion and counterexamples as well as praise. Support exports, interviews or analytics require authorized access; none has been collected in this research.

If learners can make the intended change with existing controls, improve how those controls are found and explained. If several learners need a scope change or equivalent resource swap that the current controls cannot express, propose a bounded edit and show its effect on prerequisites, coverage, dates and saved work before confirmation.

**Proposed release expectations.** Resolve known capacity, history and authorization blockers. Verify that learners can explain what fits, start their next task and recover without coaching. Add evidence-label and delayed-learning checks when assessment ships. Set numerical targets after the baseline.

### 15.6 Revised recommendation

Keep My Plan as PrepStack's central coordinator. Use the current-product pilot to prioritize scheduling clarity, scope changes and recovery. Add more adaptive behavior when verified activities and follow-up evidence support it.

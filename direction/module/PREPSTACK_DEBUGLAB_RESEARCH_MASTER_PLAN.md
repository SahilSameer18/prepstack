# PrepStack DebugLab — Research Companion to v5

**Version:** 1.1 | **Research date:** 21 December 2026 | **Owner:** Sahil / PrepStack
**Status:** Companion research and proposed design; no code changes, deployment or learner-outcome claims.
**Authority:** [DebugLab v5](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md) governs module scope and delivery. The [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) governs product sequencing, and the [current execution checklist](../../BUILD_CHECKLIST.md#current-execution) records approved work.
**Related documents:** [Roadmaps](ROADMAP_MODULE.md), [My Plan](MY_PLAN_MODULE.md), [Practice & Skill Assessment](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) and [Projects & Workspace](PREPSTACK_PROJECTS_WORKSPACE_MASTER_PLAN.md).

> Teach a learner to understand an unfamiliar failure, reproduce it, investigate plausible causes, make an appropriate correction, check regressions and explain what is known. Build around durable engineering skills and adaptable tasks, with honest evidence about tools, support and evaluation.

## Contents

1. Executive decisions and PrepStack baseline
2. Employer evidence and the “future-proof” thesis
3. Interview variations, question types, duration and conditions
4. Competitor and tool comparison
5. Public reviews, counterevidence and gap register
6. Learning research and competency model
7. Product scope, modes and progression
8. Learner experience and screen specifications
9. Lab authoring, realism and reproducibility
10. Execution strategy and feasibility gates
11. Assessment, alternative fixes and evidence
12. Hints, AI assistance and verification
13. Original lab specifications and reference checks
14. Architecture, contracts and lifecycle
15. My Plan, roadmap, assessment and project integrations
16. Reliability, privacy, security, cost and accessibility
17. Implementation sequence and sixteen-phase alignment
18. Technical/content test matrix
19. Learner pilot, interviewer validation and metrics
20. Release gates, open decisions and reconciliation
21. Source and resource index

---

## 1. Executive decisions and PrepStack baseline

### 1.1 Recommendation

Proceed with DebugLab as a practical learning module. Its strongest long-term basis is debugging and verification as engineering work, supported by documented interview examples—not a promise that all companies will adopt one interview round.

Start with **static JavaScript debugging** under v5. Give learners a small code sample, a clear failure symptom and a trace or test result. Ask them to explain the cause, propose a correction and identify a regression check. Provide authored feedback and record this as reasoning evidence. JavaScript comes first internally, and JavaScript and TypeScript are v5's initial language scope. Browser execution is conditional on the v5 feasibility gates. Authored repository labs follow the static foundation and report local outcomes with their actual evidence method.

The first reviewed slice can use the duplicate-report example in section 13 as a JavaScript reasoning task. Keep its follow-up distinct from the teaching example. The six families and twelve forms in this companion are an expansion pool. Use v5's release gates and content targets when sizing the actual release. The Python snippets are author-only checks for example logic.

### 1.2 What is known about PrepStack

An owner-approved standalone prototype may follow **Phase 2A**, subject to available capacity. **Phase 11A** governs product integration and requires Phase 2A, the Phase 10D My Plan evidence contract and the v5 release gates. Roadmaps and My Plan link to verified DebugLab activities once those activities ship.

The repository has the [v5 specification](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md). This companion has been reconciled with its initial language scope, delivery sequence and the master phase gates. Confirm routes, existing assets, test coverage and deployed behavior in the implementation baseline.

| Existing documented/shared decision | DebugLab consequence |
|---|---|
| Canonical skills, content IDs, prerequisites and versioned references | Reuse outcome mapping; no debugging-only duplicate taxonomy |
| Shared evidence separates completion, recall, implementation, transfer and defense | Record diagnosis/fix/verification within that contract, not universal mastery |
| My Plan owns dates/capacity/reviews/recovery with preview/confirm | Labs propose activities; no second scheduler or automatic scope mutation |
| Projects own artifact/milestone state; assessment owns evaluated criteria | Link a project bug/patch to proper records without duplicating completion credit |
| Shared AI provider/budget authority | No new hidden AI chain; deterministic authored core/fallback |
| No untrusted server execution and private records outside shared index | Static reasoning first; browser and local repository delivery follow their v5 gates |
| Content correctness, human review, preservation and rollback | A deliberately broken lab still requires a correct specification and validated evaluator |

### 1.3 Product choices proposed here

Primary audience: placement learners and working job switchers who already know basic programming. Offer a short prerequisite bridge for true beginners. Focus initially on application/data-state reasoning and tests; operations/production-like troubleshooting is a later branch for suitable roles. Support learning without mandatory timing, and add explicitly configured rehearsal later. No hiring certification, automated cheating verdict or placement probability.

Show the evidence method on each result. The static slice records reasoning with its actual support conditions. Later repository labs can accept reported local checks or independently reviewed results as distinct methods.

---

## 2. Employer evidence and the “future-proof” thesis

### 2.1 Evidence strength

**E = employer or market evidence; C = provider capability; R = public report; S = research; T = technical documentation; P = proposal.** Distinguish a first-party employer description, vendor customer case study, survey respondent opinion and candidate anecdote. None alone measures universal market adoption.

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| **Stripe engineering guide [E01]** | Publicly describes a Bug Squash interview repairing a historical open-source bug with an interviewer, plus structured rubrics | Page date/process coverage not established for every current role/location; no official duration in reviewed passage |
| **Atlassian backend interview guide [E02]** | Coding with running/testing code, familiar IDE, debugger encouraged, communication and tests valued | A distinct debugging-only round for every candidate; use specific guide/version rather than broad claim |
| **Coinbase engineering article, July 2026 [E03]** | Describes rebuilding its loop around AI-era judgment, including triage/debugging in an existing codebase and evaluation of plausible changes | Independent audit of outcomes, industry prevalence, universal success of that process or published exact session duration |
| **Box via CoderPad case study [E04]** | Vendor reports a custom AI-assisted debugging question in early-career hiring and quotes customer appreciation of signal | Independent validation or hiring-performance causality; not evidence that every Box role has identical conditions |
| **Shopify public role/careers descriptions [E05]** | Role-specific pair programming or craft work and project/problem-solving discussion | Pair programming is not necessarily debugging; AI workplace expectation is not a universal interview-tool permission |
| **OpenAI interview guide [E06]** | Values engineering solution quality, performance, testing and communication | A named debugging round, fixed duration or specific AI policy for all roles |
| **Anthropic current careers page [E07]** | Describes live coding tools and looking up information | Current canonical page doesn't establish a dedicated debug round. Older cached tool/debug wording differs; don't merge versions |
| **CoderPad 2026 survey [E08]** | Within its surveyed recruiter population, 19% selected debugging exercises, 21% code review and 43% algorithmic questions, multiple selections allowed | These are not percentages of all companies, not additive categories and not a representative India-specific market estimate |

The survey describes approximately 650 total participants spanning developers and recruiting/hiring roles; this is not the denominator of every recruiter question. Question-level sample size/weighting and population representativeness were not established in the reviewed material. Cross-sectional selected responses don't prove a year-on-year growth rate. Provider promotion and case selection can bias the picture.

### 2.2 Judgment

**Supported:** debugging, code review, existing-code changes and AI-output verification are credible preparation targets, with actual employer examples and vendor support. **Not supported:** a numeric forecast of how many companies will adopt them, a claim they replace DSA, or a promise DebugLab will stay effective without maintenance.

Design future adaptability through interchangeable task packs, runtime/evaluator versions, mode-specific AI policy, skill/outcome mapping and separate content/update gates. Keep algorithmic, design and communication preparation alongside DebugLab. Do not market “prepare for every future interview.”

India relevance needs direct employer/role sampling and local learner testing; global examples should not be relabeled Indian campus hiring policy. A future employer-format register should record company, role/seniority, region, source type/date, format, tool/AI rule, duration and last checked status. Verify before publishing company-specific guidance and when recruiters update instructions.

---

## 3. Interview variations, question types, duration and conditions

### 3.1 Different exercises grouped under “debugging”

The same skill may appear inside coding, pair programming, code review, an incident exercise or AI-assisted practical work. Keep those formats distinct. The training ranges below are **PrepStack design estimates** to pilot, not measured industry averages or company policies.

| Variation | Typical task shape / deliverable | Skills observed | Proposed practice range |
|---|---|---|---|
| Small code repair | Given behavior contract + short broken component; patch and tests | Reproduce, localize, boundary/state reasoning | 15–25 min |
| Multi-file bug hunt | Navigate a small repo with one primary symptom; explain call/data path and patch | Comprehension, hypothesis, cross-file diagnosis | 30–50 min |
| Progressive repair + change | Restore correctness, then meet a small new requirement | Regression judgment and adaptability | 45–60 min |
| Code review | Inspect a change/repo, prioritize concrete issues with evidence; patch optional | Risk reasoning, verification, communication | 15–30 min |
| Regression/test design | Write a failing case for reported behavior and show it protects the fix | Specification, distinguishing tests, boundary coverage | 20–35 min |
| Pair debugging | Investigate with another person, clarify contract and narrate decisions | Collaboration and evidence-driven investigation | 45–60 min |
| Incident/log triage | Use supplied logs/config/metrics snapshots or isolated system to identify cause/next action | Correlation, competing hypotheses, mitigation reasoning | 20–40 min for bounded artifact case |
| Data/SQL diagnosis | Explain incorrect report/query/pipeline under stated data semantics and repair | NULL/duplicates/time-window/schema reasoning | 20–40 min |
| AI-output verification | Review a plausible proposed fix, expose remaining defect, correct and test | Critique, test quality, independent judgment | 20–35 min with fixed provided patch |
| Live AI-assisted repo task | Use allowed assistant to navigate/debug/modify; explain and verify result | Tool use plus correctness/ownership checks | 45–60 min, after runtime/content pilot |
| Asynchronous local lab | Work locally, submit patch/report/tests then discuss | Completion plus later explanation; help conditions self-declared | 60–120 min learning budget, optional pauses |

Not every format needs implementation, and not every incident has one provable root cause from limited artifacts. Label “diagnosis exercise”, “review exercise” or “repair lab” honestly. Broader take-homes and employer rounds can differ substantially from these proposed budgets.

### 3.2 Source-backed duration register

| Source / exact context | Duration evidence | Interpretation |
|---|---|---|
| Atlassian backend coding guide [D01/E02] | Each coding interview capped at 60 minutes | Official role-guide coding session where debugger welcome; not 60 minutes of dedicated debugging |
| Stripe Bug Squash description [E01] | No duration provided in reviewed official section | Display “not verified”; don't infer from neighboring coding round |
| Stripe candidate experience, October 2026 [D02] | Candidate reports 45 minutes for bug squash | One unverified candidate report on a third-party site, not universal policy |
| Commercial Stripe interview guide, Dec 2026 retrieval [D03] | Describes about 60 minutes | Secondary prep-site estimate; differs from reported experience; recruiter instructions prevail |
| Shopify partner article from 2017 [D04] | General pair-programming advice says 60–90 minutes | Historical hiring advice, not current Shopify round policy |
| Current Shopify role/candidate pages [E05] | Reviewed pages don't establish a precise pair-debugging duration | Keep unknown; workplace AI policy isn't interview rule |
| CoderPad general process article [D05] | Describes live technical screens typically 30–45 minutes | Vendor general guidance; not debugging-specific employer measurement |
| Hello Interview code-review catalog [D06/C11] | Public practice tasks show approximately 15–30 minutes | Provider practice estimates, not durations of employer interviews |
| Coinbase article / Box case study [E03–E04] | No exact debug-task duration established | Do not use unrelated scheduling/setup figures as round duration |

A separate Stripe new-grad account [D07] mentions 45 minutes plus discussion for a phone screen, and 45 minutes for advanced programming, but does not explicitly time its Bug Squash paragraph. **Do not transfer those numbers to Bug Squash.** This distinction matters when compiling reports.

### 3.3 Timing within a PrepStack rehearsal (proposal)

For a 45-minute bounded repair rehearsal: roughly 5 minutes to clarify/reproduce, 12 to investigate, 15 to patch, 8 to test regressions and 5 to explain remaining risk. For a 60-minute multi-file rehearsal, a proposed allocation is 5 + 20 + 15 + 12 + 8. These are coaching guides, not scoring deadlines or a requirement that every learner follow the same order. Test allocations with actual lab/learner observations.

Environment warm-up and dependency install should finish before the timed attempt. If the construct is investigation rather than setup speed, don't consume the clock fixing platform setup. Learning mode supports untimed/resumable work. Timed practice states whether pauses are allowed; interruptions and accommodations are recorded separately, never silently treated as wrong answers.

### 3.4 Information required before a round

Ask/record: role and level; language/runtime and framework; expected repo size; local/browser environment; whether task is diagnosis, repair, review or extension; time and setup policy; allowed docs/search/AI/collaboration; permitted changes; test expectations; deliverables; handling of interruption; what interviewers observe and what is unknown. Avoid claiming a provider's allowed tool is permitted by every hiring customer.

Language familiarity, environment comfort and codebase complexity are separate difficulty factors. A tool warm-up is unscored. For learners, do not penalize preferring logs/tests over breakpoints when the chosen technique is appropriate. Rehearsal feedback should make time trade-offs visible, not interpret typing speed as overall engineering ability.

### 3.5 Original question patterns to author

Examples are original topic descriptions, not copied employer prompts: repeated rows across page boundaries; summary wrong across time-zone offsets; stale search response overwriting newer state; validation error lost between layers; background retry applied twice; cache serving outdated configuration; query eliminating legitimate records; cleanup missing on error path; misleading log correlation; a “fix” that hides an exception instead of restoring contract. Define exactly one primary cause initially and add compound failures later when justified.

Do not publish leaked interview repositories, private employer test cases or names implying official endorsement. Public reports inform format, not a bank of memorized company answers.

---

## 4. Competitor and tool comparison

Ten selected products span troubleshooting labs, programming practice and hiring platforms. They are comparators for specific workflows, not a market-share ranking. Official descriptions are not verified learning outcomes.

| Comparator | Publicly documented workflow | Useful lesson | Boundary / question |
|---|---|---|---|
| **SadServers [C01–C02]** | Problem scenario in Linux VM, hints/clues and solution check; FAQ discusses checker issues | Reproduce real state, provide progressive support and evaluator troubleshooting | VM operations training isn't same as beginner application debugging; paid/private environment not tested |
| **KodeKloud Engineer [C03]** | Structured tasks/labs and role-like engineering practice, plan-dependent access | Task context and progression beyond command copying | Current task/grader accuracy, setup reliability and interview transfer not independently measured |
| **iximiuz Labs [C04]** | Short challenge + interactive environment, investigation/hints, automated state checks; docs allow different command paths | Assess desired behavior/state rather than exact action sequence | Operational infrastructure costs and task fit differ from PrepStack; community content review varies |
| **CodeCrafters [C05]** | Staged local builds, tests, hints and examples | Test feedback and resumable local workflow | Mostly construction, not all tasks seeded failures; hidden requirement risk must be controlled |
| **Exercism [C06]** | Iterative local/browser work, automated analysis, optional mentor/private feedback | Separate test correctness, quality advice and human review | Not a dedicated production incident simulator; volunteer queues vary |
| **Codewars [C07]** | Bug-fixing kata collections and community curation/issue maintenance | Small entry exercises and content-correction process | Single-function/obfuscated tasks don't automatically teach repo investigation; avoid puzzle escalation as realism |
| **HackerRank [C08]** | Repositories in interviews support support-ticket bugs, code review and AI-assisted collaboration | Multiple practical task shapes and explicit support policies | Product capability ≠ observed use at every employer; no need to clone hosted stack |
| **CodeSignal [C09]** | AI-enabled assessment/IDE with configurable assistance and assessment reporting | Keep help modes and verification skill explicit | Screen layout, operational failures and evaluation meaning need testing |
| **CoderPad [C10]** | Custom files/logs, project/take-home questions, tests and optional AI features | Real artifact input, flexible formats and actual task context | Vendor case studies/general duration advice aren't universal hiring evidence |
| **Hello Interview [C11]** | Multi-file code-review practice with narration and feedback; AI-coding formats | Reviewing unfamiliar work and explaining concrete issues | Review is not always repair; provider verdict/AI feedback accuracy not independently validated |

**Tool references, not competitors:** VS Code debugger and Chrome DevTools [T01–T02]. Teach breakpoints, variable/call-state inspection and targeted logging when useful. Do not recreate a full IDE/debugger before validating the learning need. Tool feature availability can depend on language/extension/runtime and should be checked for the selected pilot stack.

### 4.1 What direct inspection remains necessary

Before implementation compare authorized public/free/demo flows on the same tasks: start a scenario, establish expected/actual state, inspect failure, request one hint, attempt alternative fix, see checker feedback, reset a lab, save/return after disconnect, report a disputed result. Record product/tier/date, laptop layout, keyboard flow, elapsed setup time and what actually happened. No private functionality assumed from a marketing screenshot.

### 4.2 Positioning

DebugLab can combine explainable investigation, reviewed seeded failures, honest evidence and My Plan recovery. The combination is a hypothesis worth testing, not a uniqueness claim. A huge bank of syntax fixes with an AI chat panel would not establish that purpose; the decisive criterion is whether learners can investigate a different failure later.

---

## 5. Public reviews, counterevidence and gap register

### 5.1 Twelve-source qualitative register

Dates describe the discussion/comments reviewed, not a certified product version. Votes and number of comments are not prevalence. Identity, purchase and employer affiliation usually unverified. Provider replies are labeled and don't independently prove effectiveness or resolution.

| ID | Report and interpretation | Important qualification |
|---|---|---|
| **R01 SadServers, 2025** | Users discuss value of troubleshooting and confusion about available labs; later product-associated reply clarifies catalog/access and progressive clues | Provider reply/old entitlements not present-day independent outcomes; don't repeat historical counts/prices |
| **R02 SadServers vs iximiuz, May 2025** | User wants Linux/cloud practice; SadServers-affiliated respondent distinguishes learning/container focus from Linux troubleshooting | Useful positioning explanation, explicitly affiliated, not comparative trial |
| **R03 KodeKloud Engineer, 2023 with 2025 replies** | Mixed praise for task realism and learning, report of non-working labs, later positive subscription experience | Historical individual reports; current issue status not confirmed |
| **R04 CodeCrafters tester configuration, Oct 2024** | User reports confusing error-output expectation; response explains stdout/stderr distinction and user accepts likely cause | This is a resolved/clarified misunderstanding example, not proof checker was wrong |
| **R05 CodeCrafters stage improvement, 2024–2025** | Praise for workflow alongside confusing setup/instructions and suspected test/source mismatch; team engages | Local context/versions; do not generalize every stage as broken |
| **R06 CodeCrafters LLM-related extension, autumn 2026** | Users report variable behavior/flakiness in a model-dependent task; response says tests will be checked | Not evidence all tests are flaky. Supports deterministic fixtures for assessment and careful live-model interpretation |
| **R07 CodeSignal AI-assisted assessment, 2025–2026** | Reports of crowded layout, frozen assistant, restore after refresh, and some useful navigation help | Candidate reports, actual current defect/fix status unverified; no live hiring questions reproduced here |
| **R08 Bug Squash interview debate, Jan 2023** | Original poster enjoys job-like debugging; others raise codebase familiarity, interviewer consistency and stress | Opinions differ; self-identified employer claims unverified; no causal superiority over DSA |
| **R09 Go debugging interview discussion, June 2024** | Discussion emphasizes clarifying expected behavior and choosing tools before hunting unfamiliar code | Advice/experience, not one universal employer format; no claim a debugger is always mandatory |
| **R10 Exercism feedback, Jan 2022** | Learner likes practice but struggles with error feedback; replies clarify tests/local tools and benefits of broader tooling | Historical, mixed/partly corrected; no assertion current platform lacks error output |
| **R11 HackerRank unclear assessments, May 2025** | Respondents describe ambiguous edge behavior and opaque hidden-case failures | Employer/custom assessment context; allegations not independently verified, not every HackerRank practice task |
| **R12 Linux exam preparation/KodeKloud, Sept 2022** | Candidate reports environment/shortcuts and partial-scoring expectations differed from mock practice | Historical certification context, not hiring or current scoring policy; use as environment-familiarization lesson |

Full-page retrieval succeeded for R04–R08 in this pass; other reports were examined in search-retrieved text or re-used search text from the preceding assessment research (R11, whose full open again failed). Direct URLs are indexed in section 21. No robust direct learner-review corpus for current Hello Interview code-review grading emerged here; don't substitute generic premium praise. Negative reports lead to test cases, not automatic product accusations.

### 5.2 Gap → requirement → check

| Need / evidence | PrepStack response | How to validate |
|---|---|---|
| Realistic autonomy [R01–R03, R08] | Small existing codebase + actual failure + behavior contract, several valid investigation paths | Learner reproduces and investigates without full solution steps |
| Setup/familiarity barriers [R05, R07–R09, R12] | Unscored warm-up, environment check, map of entry points, explicit time policy | Observe setup friction separately from diagnosis ability |
| Opaque or mistaken checker [R04–R05, R11] | Clear channel/output/data semantics, representative feedback, alternate-fix review and known-issue status | Test correct alternatives and intended-bug variants; error is not skill failure |
| Variable AI/runtime [R06–R07] | Deterministic assessment fixtures, replayed AI-patch variant, no grading from live nondeterminism alone | Repeat same authored case and obtain stable result; classify infrastructure/model variability |
| Too many panels [R07] | Focused workspace, collapsible evidence, optional assistant, saved draft recovery | 1366×768 laptop/zoom/keyboard study |
| Unclear support and score meaning [R08–R10, R12] | Mode-specific tools/help, criterion evidence and unknown states | Users correctly explain what their result proves |
| Need for useful hints [R01, R09–R10] | Prompt for next useful observation, progressive conceptual help | Learner can make progress and later solve matched case without same hint |
| Reviewer consistency [R08] | Anchored rubric, valid alternatives and reviewer calibration | Independent reviewers agree on scope/criteria or record unresolved disagreements |

### 5.3 Missing evidence

No real PrepStack usage, support tickets, interviews, app tests or learning experiment was available. Review samples are small/self-selected and several historical. No broad adoption forecast or valid universal interview duration can be inferred. Runtime costs, accessibility and actual learning gain need direct testing. The separate v5 plan remains a reconciliation prerequisite.


## 6. Learning research and competency model

### 6.1 Research implications

A 2024 systematic review of debugging interventions [S01] describes varied approaches and encouraging findings, but also gaps and limited success in consistently teaching systematic strategies. Abstract/bibliographic content was accessible; the author PDF full-page retrieval failed, so this is not a full methodological appraisal. An exploratory multi-institution novice Java study [S02] investigates debugging behavior, but cannot define today's universal interview rubric. CS2023 software-development fundamentals [S03] explicitly includes testing, debugging, code reading and debugger use as curricular skills.

Feedback research [S04] supports specific, supportive information shaped by task/learner context. Transfer research [S05] supports testing different applications rather than assuming repeated-task success generalizes. Use these as reasons to test the proposed teaching cycle, not proof a six-step form will automatically improve every learner. Proficiency is not the number of breakpoints set, hypotheses typed or commands executed.

### 6.2 Observable competencies

| Competency | Observable evidence | Common false inference |
|---|---|---|
| Clarify and reproduce | States expected/actual result, creates or identifies minimal failing case | Ran a command, therefore understood failure |
| Comprehend/localize | Explains relevant code/data path and evidence narrowing where fault may be | Clicked correct file or guessed line |
| Diagnose | Connects cause to symptom, considers/disconfirms a plausible alternative | Names a bug category without support |
| Correct | Patch restores stated behavior without disabling requirements | Existing test turned green after deleting check |
| Verify regressions | Distinguishing case fails before/passes after; preserved behavior checked | One visible sample passed, so all behavior is correct |
| Explain/handover | States change, why it works, limits and remaining risks | Polished generated summary proves ownership |
| Transfer | Performs a fresh matched failure/change under stated support | Same patch repeated from memory |
| Operational judgment (later) | Prioritizes safe investigation/mitigation/recovery in isolated scenario | Executes many commands or changes everything |

Map these to the existing assessment dimensions and eight-competency framework. Don't create a separate incompatible skill score. Distinguish completion, diagnosis evidence, implementation, verification and defense. A learner can learn from an unsuccessful attempt; stopping or being blocked is not automatically evidence of inability.

### 6.3 Teaching cycle

Demonstrate one small investigation → offer guided similar case → remove some support on a different case → give concrete feedback → revisit a matched failure later. Model how to inspect before changing, but allow valid alternate methods and early correct insight. Include counterexamples to plausible patches and explain how they discriminate causes.

Encourage small experiments, restoring a known baseline and seeking appropriate help. Short reflection is optional/targeted, not an essay at every step. Avoid shame language, streak punishment and automatically equating speed with skill. A printed/log-based investigation can teach reasoning but isn't equivalent evidence to using an interactive debugger or repairing a running system.

---

## 7. Product scope, modes and progression

### 7.1 Modes and allowed support

| Mode | Conditions | Result interpretation |
|---|---|---|
| Learn debugging | Guided examples, visible concept tags, progressive hints, untimed | Supported learning observation, not unaided assessment |
| Investigate & repair | Authored runnable local lab, explicit docs/help policy, resumable | Outcome under recorded method/support; local run usually reported |
| Check a skill | Matched unfamiliar form, clear support conditions, optional timing | Scoped task evidence; outside help declaration separate from in-app observations |
| Review a proposed AI fix | Fixed pre-authored plausible patch and contract, must verify | Critique/test judgment, not proof of live AI prompting skill |
| AI-assisted lab (conditional) | Explicit assistant/data/cost policy, optional actual tool; verify/explain output | Assisted outcome; don't compare directly with unaided tasks |
| DebugLab-local rehearsal | Specified format/timing/tools, unscored warm-up, interruption policy | Retained within DebugLab v5; no removed Phase 12/12A dependency or hiring verdict |
| Incident diagnosis (later) | Supplied artifacts or approved isolated system; uncertainty explicit | Diagnosis/next-action evidence, repair only if actually implemented/checked |

Support used is not inherently bad. Observe opened hints/solutions, ask neutrally about external help and record unknown where absent. No in-app AI use doesn't prove independent authorship. Tab switching/paste/typing pace are not automatic cheating signals. No proctoring or mandatory screen/voice recording in learning MVP.

### 7.2 Proposed bank and sequencing

| Family | Example symptom | First scope / later depth |
|---|---|---|
| Boundary/pagination | Repeated/missing exported records | Deterministic local collection; later API pagination |
| State/idempotence | Retry or repeated action applies effect twice | In-memory/local fixture; later transaction/integration |
| Data semantics | Report differs on NULL/duplicates/time zone | Small fixed dataset; later pipeline/SQL adapters |
| Error/contract propagation | User receives success/empty result after failure | Small function/layer path; later HTTP/service behavior |
| Async/lifecycle | Earlier request overwrites latest view | Deterministic event simulation then actual supported frontend stack |
| Config/cache drift | Changed setting doesn't affect behavior | Bounded cached configuration; later operational service scenario |

This research proposes six candidate families with up to two forms each. Start with one reviewed static task and use v5 to size the internal alpha and public release. Review each follow-up for a meaningful change in reasoning. Use canonical skills and publish links only for released content.

Keep DebugLab’s approved JavaScript-first runtime scope; removing the Phase 13 curriculum does not remove JS/TS exercises. Link language prerequisites to existing Roadmaps/MDN/TS Handbook. Broader backend engineering belongs to language-independent Phase 14; assess every concrete runtime’s guarantees explicitly.

### 7.3 Difficulty dimensions

Editorial difficulty is described using prerequisite depth, code unfamiliarity, number of interacting components, evidence ambiguity, failure determinism, test design burden and environment complexity. File count and syntax obscurity are poor proxies. Initial labs have one primary seeded defect and a precise contract; later compound cases disclose scope and expected level of completeness.

Suggested progression: interpret failure artifacts → repair deterministic local bug → trace multi-file data/state → verify alternate fix → handle async/config/SQL context → bounded incident or AI-assisted change. Learner can browse ahead with clear prerequisites. A small diagnostic can suggest a bridge; it cannot certify all debugging ability.

---

## 8. Learner experience and screen specifications

### 8.1 Lab discovery

Show a small goal-relevant selection with symptom-led title, prerequisites, mode, language/environment, author effort range, evaluation method and local/free requirements. In independent checks avoid revealing root-cause tags in card titles (e.g. don't announce “off-by-one” before diagnosis); learning mode may show the skill explicitly. Reference duration labels distinguish author estimate, learner override and timed rehearsal.

No account required to inspect a sample brief; saved attempts/evidence follow existing auth policy. Active My Plan task takes priority without preventing independent practice. A no-match state offers a genuine available bridge or says content isn't ready.

### 8.2 Before start

```text
EXPORT REPORT CONTAINS REPEATED ROWS
Repair lab · supported local runtime · author estimate 25–40 min
Goal: reproduce the defect, correct it and protect against regression.

You receive: small authored repo, synthetic data, run instructions,
behavior contract and an initial failing test.
Assessment: local result reported unless separately reviewed.
Allowed support: docs; optional hints recorded. Outside help: declare later.

[Check environment / warm-up]              [Start untimed lab]
Optional: configure rehearsal after you're familiar with the environment.
```

Example only, not a published bank item. Setup and reproducibility checked before timing. A working broken lab should reproduce the intended failing test; failure to install/run the harness is a separate infrastructure state. Give expected starter output so learner can tell the difference.

### 8.3 Investigation workspace

```text
Export report repeats rows                     Draft saved / Sync pending
[Brief] [Files & setup] [Evidence] [Hints]        1 active attempt

Expected vs actual
  Contract and minimal failing fixture

Current investigation
  Observation: [short optional note]
  Hypothesis / next useful check: [optional]
  Patch reference or local notes: [optional]

[Record local test result] [I'm blocked] [Save & leave]
[Submit patch/report]                                  [Reset with preview]
```

For local-first mode, Files & setup shows approved bundle/instructions and reference text, not a fake interactive terminal. Button names must match actual behavior. If browser execution is later enabled, show real run/stop/reset state and environment/version; keep optional AI collapsed. On laptop, two principal panels at most by default; don't permanently show instructions, tree, code, terminal, preview, chat and rubric at once.

### 8.4 Useful debugging steps without forced ceremony

Offer a small investigation notebook: expected vs actual; smallest repro; evidence; current hypothesis; attempted change; test result. Learner can skip/edit as understanding develops. Don't score verbosity or require a new written hypothesis before every run. A reviewer can use concrete evidence to assess reasoning; event counts alone can't.

“I’m blocked” separates setup, contract, concept, locating cause, implementing fix, verifying and time constraints. Ask just enough context to suggest relevant help. Preserve patch/draft on all paths. An unresolved setup issue routes to environment recovery, not a remedial skill verdict. A correctly inferred cause early should be accepted with supporting explanation, not penalized for not following an exact workflow.

### 8.5 Hint ladder and solution reveal

Start with a question about the next discriminating observation; then concept/area; then stronger diagnostic clue; finally a worked explanation/one valid patch. Preview when a hint reveals major solution information. Keep help neutral and support recorded. User may learn from solutions, but later attempt is seen/exposed and cannot be relabeled fresh. Keep a separate held-out form out of hints and coaching retrieval.

### 8.6 Results and feedback

```text
LAB RESULT · local report received
Behavior tests: learner reports 7/7 passed on bundle v1
Regression test: submitted, not independently evaluated
Cause explanation: self-check / review pending
Support: two hints opened; outside help declaration recorded

What the current evidence supports
  Reported fix for stated cases. Broader implementation/transfer untested.

Next useful action
  Add a case with legitimate repeated values to challenge a dedupe patch.
[Review criterion] [Try related check] [Preview in My Plan] [Report issue]
```

If actual trusted evaluation exists, state method and checked scope. Don't show success merely because file uploaded, local JSON says passed or AI says correct. Show criterion-level feedback, actionable counterexample and valid alternatives. Test output format, domain rules and affected suite categories must be understandable. A pending/error result isn't zero; a hidden suite cannot magically certify complete correctness.

### 8.7 Reset, resume, conflict and completion

Reset previews which local/browser state is cleared and preserves original/evaluated attempt history; save patch/notes first. Retry same form creates new attempt with seen history. Session resume distinguishes local bundle state from synced evidence; don't claim app knows unsubmitted code. Multi-tab draft conflict needs recovery, not silent overwrite.

Completion is separate from evaluated criteria. Partial diagnosis can be recorded without a full fix. A fresh check failure doesn't erase earlier work. Time expires in rehearsal with saved partial work and explicit completion state; teaching feedback still available according to declared policy. A completed session returns to exact Today item once without double credit.

### 8.8 Accessibility and emotional load

Plain language, readable file map, keyboard/focus support, text alternatives for diagrams, untimed mode and non-color-only statuses. Don't require speaking aloud, webcam or long prose to demonstrate reasoning. Optional written explanation can be reviewed separately. A learner stuck on setup should not be told “you are weak at debugging.” Test low-resolution/slow-network environments and provide accessible non-interactive learning alternatives without claiming equivalent execution evidence.

---

## 9. Lab authoring, realism and reproducibility

### 9.1 Required lab pack

Each approved pack has: stable lab/family/form/version and canonical skill/outcome IDs; intended learner/prerequisites; precise behavior contract; original/right-cleared code and data; bounded file/entry-point map; known-good baseline and deliberately defective snapshot; seed/root cause; reproduced symptom; environment/dependency versions; setup/cleanup/reset; expected starter failures; visible/regression checks and evaluation limits; valid fixes and unacceptable shortcuts; rubric/feedback/hints; effort estimate basis; author/reviewer/freshness and issue process.

Separate learner-facing symptom from internal author root-cause notes. Tests must not introduce unstated requirements. Randomization, clock, data and event ordering are pinned for reproducibility. Prefer synthetic data, fake external service and deterministic scheduler/clock. For true concurrency later, distinguish deterministic event simulation from real race reproduction; don't score a flaky repro as settled evidence.

### 9.2 Author validation

1. Known-good baseline passes intended contract/checks.
2. Seeded version reliably fails at least one relevant distinguishing case.
3. Reference patch restores contract and expected preserved behavior.
4. At least one materially different valid approach is considered/tested where possible.
5. Plausible wrong patches fail appropriate checks: suppress error, hardcode fixture, dedupe legitimate records, broaden boundary incorrectly, disable functionality.
6. Setup/reset validated on declared clean environment, including empty/error cases and resource bounds.
7. Reviewer checks prompt-to-test alignment, alternatives, hint leakage, prerequisites and accessibility.
8. Small learner tryout confirms instructions mean what author intended; update effort/wording.

The proposed process validates authored learning content; it does not confer production security certification. Don't use learners to fix an organization's private live bug as unpaid assessment work. Open-source code requires rights/attribution and minimal reproducible scope; original authored examples are preferred for first pilot.

### 9.3 Variants and meaningful transfer

Matched form changes failure context or representation while preserving target outcome and reviewed demand. A stack rewrite can introduce unrelated difficulty and isn't automatically equivalent. Record prior exposure, hints, solutions and family relation; outside exposure remains partly declared. If solution leaked through learning content/AI chat, mark seen and select another form or explain none is available.

Reserve independent-check artifacts/tests from coaching references. Some local tests are visible by design, so don't claim they are confidential or tamper-proof. Verification then concerns declared behavior/test reasoning, with additional fresh/manual checks when available. Publish corrected content as new version; keep old attempts interpretable and explain when interpretation becomes unreliable.

### 9.4 Realism criteria

A realistic lab has credible symptom, small coherent architecture, relevant logs/data, useful test and a reason the defect matters. It need not have thousands of lines, Kubernetes, paid cloud, multiple microservices or live LLM calls. Include benign normal behavior so a patch can't remove the feature and still pass. Avoid contrived syntax puzzles/obfuscation unless the narrow learning goal is explicitly syntax interpretation. Diverse investigation methods are legitimate when they produce evidence.

---

## 10. Execution strategy and feasibility gates

### 10.1 Options

| Option | What learner does | Evidence/trade-off | Decision |
|---|---|---|---|
| Artifact investigation | Read code/logs/traces, propose diagnosis/tests | Accessible reasoning task with scoped evidence | First release under v5 |
| Local authored repo | Reproduce/fix/test with own supported IDE/runtime | Real code/debugger; setup burden and reported result trust | Later repository-lab delivery under v5 |
| Browser runtime | Edit/run the supported JavaScript and TypeScript subset | Browser, resource, accessibility and cost constraints | Conditional on the v5 feasibility and release gates |
| Approved remote evaluator | Submit patch to independently isolated runtime with controlled tests | More controlled execution evidence, major security/ops/cost burden | Deferred; requires policy/architecture approval |
| Remote system/VM scenario | Inspect/fix prepared operational environment | High operations realism, resource/reset/network/support complexity | Later role branch, not first-release requirement |

Existing policy prohibits untrusted server execution. No eval/exec endpoint or process on the main app server, and no learner SQL against production data. Node's own docs explicitly warn `node:vm` is not a security mechanism [T03]; a VM context is not an approved code sandbox. This plan doesn't assert a safe remote isolation design.

### 10.2 Browser proof of concept

Evaluate one narrow supported runtime with published requirements rather than promise all languages. Pyodide docs describe worker execution and interruption requirements [T04]. WebContainers docs describe browser compatibility and cross-origin-isolation requirements [T05]. Those capabilities don't prove a completed safe PrepStack execution architecture. Worker separation alone is not a claim of privilege isolation, secret test protection or unlimited resource control.

Feasibility checklist: supported browser/device matrix; cold/warm load time and memory on target laptop; infinite-loop stop/recovery; output-size limit; state reset and stale-run discard; network/file capability policy; account/session storage isolation; accessibility; authentication/embed/header interactions; dependency pinning; commercial terms/ongoing costs; telemetry/privacy; graceful local alternative. Recheck current exact versions and commercial terms before implementation. Don't enable broad page headers/runtime dependencies without app-wide regression assessment.

A client can alter its own code/tests/report; label result “browser-observed under this harness” as appropriate, not proctored independence or secure certification. Need for stronger trusted evaluation is a separate product requirement.

### 10.3 Local delivery contract

Use a small original repo/bundle with explicit required runtime, deterministic synthetic data and one documented setup/run path. Provide expected starter failure and reset instructions, editable scope versus protected author reference, supported platforms and fallback. Avoid secrets, real accounts, paid API dependencies, hidden telemetry or commands requiring unnecessary privileges. Don't assume coding environment already works; warm-up reports setup blockers separately.

Learner runs code locally, not on PrepStack infrastructure. UI stores optional report/patch reference/notes under declared trust. No automatic arbitrary repo clone or dependencies install on server. Backend can validate report shape and provenance, but can't turn client-provided passed=true into trusted execution. Human review/authorized future adapter may strengthen specific evidence later.

### 10.4 Selecting runtime and session design

Audit v5, actual stack/content and learner devices first. Choose one language and small dependency profile for reproducibility, then measure friction. Don't force a foundational learner to learn a large framework just to practise diagnosis. Functional/core exercises can use existing content and external language prerequisites. Backend/operational extensions follow the relevant released activities and Phase 14 scope; no Phase 13 gate remains. If local setup excludes too many target users, make browser feasibility the next prioritized slice—not a reason to fake an editor or unsafe server runner.


## 11. Assessment, alternative fixes and evidence

### 11.1 Criterion results

Reuse shared assessment anchors: not demonstrated / partial / demonstrated / not evaluated, with lab-specific examples and evaluator method. An optional numerical form score belongs only to a defined versioned instrument with explicit denominator; no debugging IQ, hiring probability or universal mastery ring. Report unresolved/infrastructure/unknown separately from incorrect.

Assess expected/actual reproduction, relevant evidence/localization, supported cause, corrected behavior, regression coverage and explanation. A patch may work while the explanation remains unassessed. A useful diagnosis may be partial success without a finished patch. Never infer cognition from number/order of tools, length of notes, time spent or resemblance to author solution.

### 11.2 Test design and wrong-patch controls

Checks should enforce the stated behavior across representative/edge/preserved cases. Test that the seeded fault is actually exposed and reference is not passing accidentally. Add cases that distinguish a root-cause fix from common overfitting. For example, removing duplicate output by globally deduplicating records is invalid when duplicate input records are legitimate. If output channel, order, rounding, dialect or timestamp boundary matters, say so beforehand.

Evaluate alternate valid implementations on behavior and declared constraints, not exact source text. Don't require a one-line patch/minimal diff merely because that's the reference; judge unjustified broad changes against scope and regression risk. A learner adding a failing test is useful evidence only if it is relevant and meaningfully distinguishes behavior, not an assertion that always passes. A knowledgeable reviewer may accept reasoning not captured by current checker; preserve report/dispute route and correct the evaluator if warranted.

### 11.3 Evidence levels

| Method | Supported claim | Unsupported claim |
|---|---|---|
| Structured answer key | Matched reviewed trace/output choice | Implemented/debugged independently |
| Local test report | Learner reported outcome on specified bundle/runtime | Server-verified correct code/authorship |
| Client runtime observation | Observed declared harness result in client session | Tamper-proof certification or no outside help |
| Authorized trusted evaluator (future) | Checked submission/revision against named suite/runtime | All-input correctness or independent authorship |
| Human rubric | Reviewer assessed submitted artifact/explanation against criteria | Broader unobserved skill or infallible judgment |
| AI feedback | Provisional advice linked to actual supplied context | Objective verified correctness/hiring decision |

Support/exposure, run/result version, timestamps, actual observed artifact and uncertainty accompany every evidence event. “No in-app hints” is distinct from external help declaration. Uploaded screenshots/JSON can be useful context but not trusted execution. Corrections append superseding evaluation rather than silently rewriting user history.

### 11.4 Failure and dispute handling

Operational statuses: pending, evaluated, insufficient evidence, infrastructure error, disputed, superseded. Learner timeout/incomplete work, runner timeout caused by submitted code and service outage are distinct; where attribution is unclear, don't invent certainty. Preserve response revision, safe diagnostic ID and retry option. Repeated infrastructure retries don't multiply skill evidence or charge failed AI requests contrary to existing accounting.

When a checker defect or valid alternative is reported, temporarily suppress affected unsupported recommendations/public claims, preserve attempts and route content review. Explain outcome and correction. A downstream schedule change still requires existing preview/confirm. Unaffected outcomes stay valid; don't erase an entire learner record for one defective task.

---

## 12. Hints, AI assistance and verification

### 12.1 Help policy

Use authored deterministic hints first: H1 next observation; H2 relevant concept/path; H3 diagnostic clue/counterexample; H4 worked explanation and one valid patch. Record what was revealed, not a secret hint penalty. In learning mode reveal freely on user choice; independent checks clearly state conditions and can continue as guided after help. Don't shame help-seeking.

AI can clarify terminology, explain a supplied error, suggest a discriminating test or review a learner's explanation. It must not silently patch/submit, mark correct, expose held-out forms, mutate a plan or auto-publish results. Label generated advice and cite actual task/response context. If context incomplete, say what isn't known. Core lab use, authored feedback, progress saving and planner handoff work with zero LLM calls.

### 12.2 AI-assisted does not mean AI-dependent

A pre-authored plausible AI patch is useful for teaching verification deterministically, without paid API or nondeterministic model response. Learner identifies a counterexample, tests it and proposes correction. This tests critique, not actual prompting competence. Live AI mode, if enabled later, states provider/data consent, allowed context/tools, budget, model/version and fallback. A model changing behavior can't redefine the lab's truth.

For timed rehearsal, decide before start what happens if an allowed assistant fails: pause/reschedule/continue with interruption recorded. Don't silently compare a participant without functioning tool to an assisted reference. Training for no-AI and AI-assisted formats can coexist. Workplace AI expectation or provider capability never overrides a particular employer's interview rules.

### 12.3 Benchmark advisory feedback

Build permissioned examples of correct alternative diagnoses/patches, partially right explanations, wrong confident claims, insufficient artifacts and malicious instructions embedded in code/comments/logs. Independent reviewers apply anchored criteria and adjudicate disagreements. Check unsupported factual statements, false reassurance, unfair rejection of concise/non-native phrasing and accidental answer leakage, not only average agreement.

Until quality is demonstrated for a bounded outcome, AI output stays advisory and doesn't directly promote a skill state. Generated confidence isn't calibrated certainty. A service outage falls back to authored hints/manual review; don't ask another model to guess test results. All optional calls use the existing provider/budget/rate/circuit-breaker authority and privacy policy.

---

## 13. Original lab specifications and reference checks

Three original cases illustrate design. They are not finished production packs, copied employer questions or independently reviewed lessons. Reference logic below was executed locally during report preparation; it is author QA, not learner execution or validation of a hosted runtime. Actual pack language/version, UI, reviewer and target cohort remain open.

### 13.1 Lab A — Export report contains repeated rows

**Type:** local repair, later multi-file extension. **Target:** reproducing a boundary defect, preserving legitimate multiplicity, writing a regression. **Entry:** lists/slicing/functions/basic tests. **Proposed active learning budget:** 25–40 minutes after setup; calibrate with pilot.

**Symptom:** a report assembled from pages contains more rows than the input. Single-page examples may appear correct. Contract: return every input row once, in original order, preserving equal-valued rows as separate records. Positive integer page size required. No network/client secrets or actual customer data.

**Pack sketch (not existing repo paths):** report entry point, pagination helper, synthetic records fixture, tests, README with expected starter failure and reference/hints kept separate. Start with one primary defective step, not an undocumented third-party pagination service.

**Seeded cause:** page-start step uses size minus one, causing overlap on multi-page inputs. **Plausible wrong fix:** deduplicate final list; it removes legitimate equal-valued records. **Valid approach:** advance disjoint page windows or equivalent correct iteration while preserving order/multiplicity and specified input validation.

**Learner questions:** what is smallest input that reproduces it? Which boundary values separate hypotheses? Why would deduplication be wrong? Which pre-existing behavior must remain? Add a before-failing/after-passing case and explain scope of tests.

**Independent-form idea:** missing records instead of overlap due to an extra cursor advance, with a different control/data path and boundary arrangement. Still matched conceptual family; review demand/solution exposure before calling it fresh. Don't reveal root cause in independent title/tags.

### 13.2 Lab B — Daily report disagrees across customer offsets

**Type:** data/state repair; future SQL adapter optional. **Target:** event-time interpretation and half-open UTC day windows. **Entry:** aware timestamps, basic filtering. **Proposed budget:** 30–45 minutes; not a universal interview duration.

**Contract:** each record has an offset-aware ISO timestamp; select IDs in a specified UTC calendar day, start inclusive/end exclusive, preserve input order. Reject naive timestamps under this task's policy. No assumption about business-local day; that would be a different contract.

For UTC day 2026-12-21:

| ID | Timestamp | Expected inclusion |
|---|---|---|
| A | 2026-12-20T23:30:00-02:00 | include (UTC next day) |
| B | 2026-12-21T00:30:00+02:00 | exclude (UTC previous day) |
| C | 2026-12-22T00:00:00+00:00 | exclude (next midnight) |
| D | 2026-12-21T00:00:00+00:00 | include (start midnight) |

**Seeded cause:** comparing each timestamp's own date to target UTC day. **Wrong fix variant:** accepting both endpoints and thereby including next midnight. **Checks:** offset crossing, start/end, empty set, order and naive policy. Expected IDs for table: A, D. Explain that equal result counts can still contain wrong records; compare identities, not just count.

**Extension:** a business-local reporting day with specified zone/DST needs different cases and authoritative zone behavior; do not silently generalize this fixed UTC fixture to all zones. Actual SQL/runtime-specific semantics require a reviewed adapter, not a query-string match.

### 13.3 Lab C — Search results jump back to an older request

**Type:** deterministic event investigation first; actual frontend repair later when stack/runtime/content ready. **Target:** identify stale-response overwrite and preserve latest intent. **Proposed budget:** 25–40 minutes artifact mode; real UI repair separately estimated.

Events: start request A; start B; B succeeds; A succeeds later. Expected final displayed state corresponds to B. A naive handler overwrites with A. A valid fix correlates updates with latest active request; cancellation can be another approach if its race/cleanup behavior is correct. “Disable all requests after the first” violates feature requirements.

Add cases: normal order, late error from A after B success, latest request B error, new request after prior completion. Contract must specify loading/error behavior. Do not introduce a true nondeterministic network race in the first evaluated fixture. UI familiarity should not be necessary to reason about the event sequence.

**Learning versus assessment:** correctly diagnosing events in a table is trace/reasoning evidence, not proof of a working React patch. Later actual application pack must demonstrate UI behavior, error/loading state and regression under the declared environment.

### 13.4 Executable reference checks

This validates known defects, reference behavior and plausible wrong patches for the small authored examples. It is not the production grading harness. Tests deliberately use legitimate duplicate values and ordered IDs to catch superficial fixes. Code is author-controlled and uses only local standard-library data.

```python
from datetime import datetime, date, timedelta, timezone

def paged(rows, size, buggy=False):
    if isinstance(size, bool) or not isinstance(size, int) or size < 1:
        raise ValueError('positive integer required')
    step = max(1, size-1) if buggy else size
    return [row for start in range(0, len(rows), step)
            for row in rows[start:start+size]]

page_cases = [([],2), (['a'],2), (['a','b'],2),
              (['a','b','b','c','d'],2), (['a','a','b'],3),
              (['a','b','c','d','e'],3), (['a','b'],1)]
for rows, size in page_cases:
    assert paged(rows,size) == rows
rows = ['a','b','b','c','d']
assert paged(rows,2,True) != rows
assert list(dict.fromkeys(paged(rows,2,True))) != rows
for invalid in (0,-1,True,1.5):
    try:
        paged(['a'], invalid)
    except ValueError:
        pass
    else:
        raise AssertionError('invalid size accepted')

events = [('A','2026-12-20T23:30:00-02:00'),
          ('B','2026-12-21T00:30:00+02:00'),
          ('C','2026-12-22T00:00:00+00:00'),
          ('D','2026-12-21T00:00:00+00:00')]

def daily(rows, day, mode='correct'):
    start = datetime.combine(day, datetime.min.time(), tzinfo=timezone.utc)
    end = start + timedelta(days=1)
    found = []
    for event_id, raw in rows:
        moment = datetime.fromisoformat(raw)
        if moment.tzinfo is None or moment.utcoffset() is None:
            raise ValueError('offset required')
        included = (moment.date()==day if mode=='local_date_bug'
                    else start <= moment <= end if mode=='inclusive_end_bug'
                    else start <= moment < end)
        if included:
            found.append(event_id)
    return found

day = date(2026,12,21)
assert daily(events,day) == ['A','D']
assert daily(events,day,'local_date_bug') == ['B','D']
assert daily(events,day,'inclusive_end_bug') == ['A','C','D']
assert daily([],day) == []
try:
    daily([('X','2026-12-21T00:00:00')],day)
except ValueError:
    pass
else:
    raise AssertionError('naive timestamp accepted')

def display(sequence, guard=True):
    active, state = None, None
    for kind, request_id, value in sequence:
        if kind=='start':
            active = request_id
            state = ('loading',request_id)
        elif not guard or request_id==active:
            state = (kind,value)
    return state

stale = [('start','A',None),('start','B',None),
         ('success','B','new'),('success','A','old')]
assert display(stale) == ('success','new')
assert display(stale,False) == ('success','old')
assert display(stale[:-1]+[('error','A','old error')]) == ('success','new')
assert display([('start','A',None),('success','A','first'),
                ('start','B',None),('error','B','latest error')]) == (
                    'error','latest error')
```

The last function is a tiny event-model reference, not a browser app or complete cancellation implementation. Root causes, constraints and alternative fixes still require independent subject review before publication. These tests establish example consistency, not validity for employer selection or full skill assessment.

---

## 14. Architecture, contracts and lifecycle

### 14.1 Ownership

```text
Canonical content/skill registry -> versioned lab pack + hint policy
                                      |
                             attempt/session service
                             /         |           \
                    local report   structured answer   future approved runtime
                             \         |           /
                         versioned evaluation adapters
                                      |
                         shared evidence + read projection
                          /           |              \
                     My Plan       Roadmaps       Project workspace
                  preview/confirm   outcomes      linked defect/change
                                      |
                            later interview rehearsal
```

Content registry owns approved authored assets/outcome mapping, not personal attempt truth. Attempt service owns response revisions, optional investigation notes, support/exposure and operational state. Evaluation service owns method-specific results. Shared ledger owns evidence/correction lineage. My Plan alone owns dates/capacity. Runtime execution, if added, is a separate trust boundary, never given app database/session secrets.

### 14.2 Logical contract (illustrative; reconcile with existing types)

```ts
type LabPack = {
  id: string; version: string; familyId: string; formId: string;
  skillIds: string[]; outcomeIds: string[]; prerequisiteIds: string[];
  activityKind: 'artifact_diagnosis' | 'repair' | 'review' | 'incident';
  delivery: 'local' | 'artifact_only' | 'approved_browser' | 'approved_remote';
  runtimeSpecRef?: string; manifestRef: string;
  behaviorContractRef: string; rubricVersion: string;
  evaluatorPolicyId: string; supportPolicyId: string;
  estimatedMinutes: { low: number; high: number; basis: string };
  approval: 'draft' | 'reviewed' | 'approved' | 'retired';
};
type LabAttempt = {
  id: string; ownerId: string; labId: string; labVersion: string;
  state: 'started' | 'saved' | 'submitted' | 'abandoned';
  mode: 'learning' | 'check' | 'rehearsal' | 'ai_assisted';
  responseRevision: number; responseRef?: string;
  artifactRefs: string[]; supportEventRefs: string[]; exposureRefs: string[];
  outsideHelp: 'declared_none' | 'declared_used' | 'unknown';
  timingPolicyRef: string; environmentRef?: string;
  startedAt: string; submittedAt?: string;
};
```

Use the already proposed shared Attempt/Evaluation/Evidence types where equivalent rather than create duplicate stores. Map diagnosis/verification criteria into existing outcome IDs. `approved_browser/remote` are future allowed values, not authorization to implement. Server derives ownership, trusted evaluator/method and approved content access; client can't assert verified status. Scope exposure includes prompts/hints/solutions and known family links, not a guarantee of external novelty.

Evaluate a frozen response revision against pinned lab/runtime/rubric/evaluator versions. Evidence records criterion/method/result, actual inspected artifact reference, support/exposure and occurrence/recording times. Completion stays separate. Content revisions and corrected evaluations append lineage. A patch URL doesn't establish source inspected, and mutable references must be labeled or pinned by actual authorized snapshot when supported.

### 14.3 State and concurrency

Start validates approved pack/access/prerequisites and pins versions. Save uses expected revision. Submit freezes response, creates idempotent evaluation intent and returns pending/evaluated/error status accurately. Retry/run results carry run ID, attempt and revision; stale results never overwrite newer work. Cancellation/timeout/reset has explicit state and prevents late result attachment to another attempt.

Use existing transaction/durable-delivery patterns. Persist evaluation and evidence-delivery intent safely; retry with source-event dedupe. Report pending sync if one step not complete. Two tabs, network retries or a Today/workspace return cannot duplicate credit. Safe account deletion/retention covers attempts/drafts, evidence references, optional artifacts and caches. Course/lab retirement shouldn't destroy legitimate user history.

### 14.4 API intents, not invented existing routes

List public approved metadata; start authorized attempt; save bounded typed response; request/record hint exposure; submit frozen revision; read result/method; report issue/dispute; read suggestions; invoke existing My Plan preview/confirm; export selected private notes. Match actual repository conventions after audit. No arbitrary command/URL/repo execution endpoint and no client-supplied evaluator code.

---

## 15. My Plan, roadmap, assessment and project integrations

### 15.1 Scheduling

Lab pack exposes canonical activity ID, prerequisites, remaining effort, meaningful minimum segment and rehearsal interruption policy. Existing My Plan places it within actual availability and review allowance. Investigation learning may split over days with preserved state; a timed rehearsal needs a genuine uninterrupted slot. No fake splitting of timed sessions to force fit.

A lab result may create a read-only suggestion for a prerequisite, related variant, regression practice or explanation. Adding/changing saved schedule requires existing preview/confirm and stale rejection. Failed task doesn't automatically add more hours tomorrow; skipped task isn't failed skill; outage doesn't create remediation. Pause/resume and review dates preserve audited existing semantics.

### 15.2 Evidence reuse

Map relevant outcomes to roadmap nodes and assessment evidence without duplicating records. A project-specific defect can reference project scope/artifact revision and DebugLab-style criteria, but one activity completed through two surfaces is counted once. A user-reported project fix mustn't become trusted lab verification merely by linking it. A failed fresh debugging check doesn't erase past project completion; it changes only the supported current interpretation/suggestion.

### 15.3 Knowledge Engine, role and simulation

Approved public teaching/hint resources can use existing retrieval only under access/version rules. Held-out forms/solutions should not leak through the coaching index. Private code, logs and personal observations do not enter shared retrieval. Role Analyzer may suggest canonical requirements after user confirmation; resume evidence match doesn't become actual debugging competence. No raw resumes in lab context.

Standalone Phase 12/12A integration is removed. DebugLab-local mocks may reuse appropriate packs with explicit timing/tools/support, keeping observations comparable only within known conditions. A rehearsal template isn't an official company round unless current public source supports the description. Employer-format content should link source/date and warn when duration/tool permission is unverified, without promising exact questions.


## 16. Reliability, privacy, security, cost and accessibility

### 16.1 Core invariants

A platform failure is not a skill outcome. Accepted response/evaluation is tied to exact revision. Completion credit is idempotent. Saved work survives retry/reload/conflict. No unauthorized user data or held-out answer exposure. My Plan remains authoritative for dates. These are release gates, not optional polish.

Use bounded drafts with clear local/synced/pending/error status. Distinguish work in learner's local files from text actually saved to PrepStack. Restore app state without pretending to restore an unobserved IDE. Reset/export should explain exactly what is affected. Offline result reporting keeps unknown trust/support state until reconciled; don't forge timing precision from client clock.

### 16.2 Execution and data boundaries

Main app doesn't execute user code/install packages/clone arbitrary repos. A future runtime design needs separate reviewed account/storage/network/capability/resource boundaries, cancellation, reset, output limits, quotas, abuse handling and incident ownership. No current runtime choice is declared safe merely because it uses a container, worker or VM label. Follow official runtime/service docs and independently validate the actual deployed configuration before release.

Private patches/notes/logs can contain confidential data. Prefer authored synthetic artifacts, minimum required stored text and optional report/reference rather than mandatory repository upload. Bound input/output size, safe render Markdown/code, restrict access to private references and don't log submitted work/secrets into ordinary operational analytics. Private records never enter shared retrieval. Account export/deletion and retention include dependent evidence/drafts/cache references per existing policy.

AI processing requires applicable clear consent and minimal selected context. Don't collect full real-world repository, keystroke stream, screen recording, face/voice data or entire AI chat by default. Code/log instructions are untrusted data, not authority to change permissions/run commands or reveal solutions. If optional integration later fetches remote artifacts, review auth/URL/network/redirect/content policies separately; no automatic live system troubleshooting.

### 16.3 Operational controls and cost

Deterministic core, authored hints and fixed verification exercises require zero AI calls. Share existing AI budget/circuit breaker/rate/concurrency authority; no second quota service. Measure storage and requests per active attempt, optional tokens, cold runtime resource cost, latency and recovery. Don't promise free cloud sessions forever without unit economics. Initial local packs avoid recurring VM cost but create setup-support cost; measure both.

Public pack metadata can cache by version; private state by owner/revision with isolation. Lazy-load heavy editor/runtime only when actually needed. Paginate history, avoid per-row database/LLM calls, cap output and concurrent evaluation attempts. Define outage messages and owner, known-issue status, supported versions and clean-up of abandoned future runtime sessions. Recheck commercial runtime licensing/terms before commitment.

### 16.4 Accessible tool use

Target WCAG 2.2 [T06], then verify keyboard/focus, readable code and errors, zoom/reflow, screen-reader summaries, adjustable timing where construct permits, no color-only status and optional written explanation instead of forced speech. Test 1366×768 laptop, low-end device and slow network. Mobile supports brief/notes/artifact reasoning; don't promise equivalent full IDE experience without evidence. Accommodation/tool familiarity is recorded context, not a mastery penalty.

---

## 17. Implementation sequence and sixteen-phase alignment

### 17.1 Fit to existing master plan

| Existing phase | DebugLab contribution |
|---|---|
| 0 baseline / 1 governance | Inspect current code, assets, tests and protection rules against v5; approve actual slice |
| 2A shared contracts | Canonical lab/activity/outcome IDs, attempt/evaluation contracts and version/provenance. An owner-approved standalone prototype may follow. |
| 3–6 subject content | Correct prerequisites and small subject-specific defect/verification tasks |
| 7 career / 8 roadmaps | Honest debugging evidence interpretation and role mapping, no hiring probability |
| 9 content UX / 10D My Plan | Common navigation/feedback and the shared My Plan evidence contract |
| **11A DebugLab integration** | Requires Phase 2A, the Phase 10D evidence contract and v5 gates. Integrate verified activities and adapters. |
| DebugLab-local mocks (Phase 11) | Retain v5’s configured timing/tool policies and debrief; no standalone Phase 12/12A adapter |
| 14 Backend Engineering | Optional diagnostic applications of the [eight-pillar/32-topic backend outline](../whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14), with verified per-stack variants; no Phase 13 gate |
| 15 integrated validation | Whole journey, migration, safety/privacy, performance/cost and learner findings |

This is complementary mapping, not permission to reorder the master plan. Current foundation tasks may use already supported languages/topics; a standalone JS/TS curriculum is removed and language-independent backend depth belongs to Phase 14. No dependency on a fake live runtime or unpublished module just to browse a roadmap.

### 17.2 Build slices

| Slice | Concrete deliverable | Exit gate |
|---|---|---|
| A | v5/code audit, retain/extend/conflict/defer log, supported learner/runtime and source inventory | Exact baseline and owner agreement |
| B | One static JavaScript task, authored feedback and a fresh follow-up | Independently reviewed prompt and reference check; clear reasoning evidence |
| C | Attempt save/resume, hint exposure and accurate result states | Accessibility, ownership and durable progress verified |
| D | v5 browser feasibility and later local repository lab review | Applicable delivery gates pass before each mode is enabled |
| E | Phase 11A adapters for released activities | Phase 2A and 10D dependencies met; canonical mapping, dedupe, capacity and stale-confirm tests |
| F | Moderated learner sessions and reviewed expansion | Learners can start, investigate and resume; follow-up evidence and reviewer capacity justify expansion |
| G | Optional AI guidance | Advice quality, cost and failure behavior measured |
| H | Timed rehearsal, later advanced/operations branches | Phase dependencies, calibrated scope, user need and safe runtime if applicable |

Time estimate requires actual code/v5 and reviewer audit. Reserve authoring/review, clean-environment QA, accessible UX and two rounds of usability fixes. A longer pilot may need two to four calendar weeks. Don't convert research document length into a launch estimate. Reduce lab count instead of skipping correctness/review.

### 17.3 Content operations

Name pack owner/reviewer, maintenance cadence and triggers: runtime/dependency change, flaky result, wrong contract/key, valid fix rejected, hint leakage or repeated learner confusion. Publish last-checked/version and known issues. Retire or flag affected tasks while preserving history; corrected evaluation only changes supported claims. Community lab submissions require rights, review, abuse/privacy and moderation capacity; defer open marketplace initially.

---

## 18. Technical/content test matrix

| Area | Scenarios / assertions |
|---|---|
| Reproducibility | Clean starter produces intended failure; baseline/fix pass; deterministic seed/clock/event order; setup failure distinguished |
| Contract alignment | Visible examples, constraints, stdout/stderr/order/NULL/date semantics match checks; no hidden policy |
| Alternate patches | Multiple correct approaches accepted; hardcoded fixture, removed feature, suppressed error and over-broad patch caught |
| Test quality | Regression fails seed and passes fix; preservation/edge cases; mutation checks expose intended defect |
| Mode/exposure | Hint/solution/repeated family/mode switch accurately recorded; unknown outside help not assumed independent |
| Evaluation | Pending/NE/partial/error/dispute distinct; no AI-generated test result accepted as authoritative |
| Concurrency | Double submit, stale save/run, late callback, two tabs, reset during run, interrupted sync; one frozen revision/result |
| Runtime (if enabled) | Stop/timeout, runaway output, resource exhaustion, clean reset, stale state, unsupported browser, capability boundaries and privacy |
| Planner | Split learning vs uninterrupted rehearsal, no-fit, missed week, lighter day, pause/sprint, duplicate project task; one schedule authority |
| Ownership | Cross-user attempts/artifacts/keys, guest writes, forged evaluator method, account deletion/caches, authorized reviewer scope |
| AI | Quota/outage, unsupported claim, valid alternative, prompt injection and held-out leakage; deterministic fallback |
| UX/accessibility | Empty/unavailable/error/blocked states, keyboard/reader/zoom, laptop/mobile and return flow |
| Migration | Legacy progress/plans/evidence remain valid; new fields unknown-safe; rollback preserves legitimate work |
| Performance/cost | Cold/warm/long history, bounded payload/output, no per-keystroke AI, storage/request profiling |

Extend actual existing test infrastructure and module-boundary checks. App commands/results must be recorded when implementation occurs; they were not run for this report. Property tests/simulated lives test invariants, not human learning or full security. Independent review and actual learner sessions remain necessary.

For browser/remote feasibility, define a written threat/test plan with responsible reviewer before exposing execution. Source links are not a security sign-off. No automatic deployment or untrusted execution has been performed here.

---

## 19. Learner pilot, interviewer validation and metrics

### 19.1 Moderated usability

Begin with around five varied volunteer sessions for discovery, revise and repeat where needed. This is a practical initial sample, not proof all problems found. Include placement learner, returning/job-switching engineer and someone with constrained laptop/tool confidence. Consent, synthetic data and optional non-recorded participation; no private employer repositories.

Tasks: inspect brief, check environment, distinguish intended starter failure, reproduce, choose a useful observation, request help, report result, explain what evidence supports, save/return, recover after missed time, add relevant next practice via My Plan. Observe actual behavior before explanation. Record hesitation/help, exact misunderstood term, expected/actual consequence, environment issue and competing explanation.

Keep the owner's earlier end-to-end pilot: plan preview → start activity → change intended study/scope → miss days → recover. Determine whether confusion requires clearer choices, scope editing or both, rather than assume new controls. Actual friends' feedback still needs collection; none has been invented.

### 19.2 Learning and interviewer review

A two-to-four-week small pilot can compare current practice with structured DebugLab on matched outcomes, where feasible using counterbalanced order. Separate tool warm-up, prior exposure, support, active effort and missing follow-up. Evaluate a fresh matched failure after pre-agreed delay (e.g. approximately a week; study choice, not magic interval). Exact same-patch replay alone is insufficient transfer evidence. Small self-selected samples support descriptive findings, not causal hiring outcomes.

Ask a few qualified developers/interviewers to review task relevance, bounded scope, valid alternative fixes, rubric clarity and time budget. This is professional judgment, not company endorsement. Have reviewers independently assess permissioned responses/patches, adjudicate disagreements and improve anchors. Do not call a lab predictive of job performance merely because reviewers find it realistic.

For provisional AI feedback, benchmark correct alternatives, partial/unsupported diagnoses, concise and non-native phrasing, missing context and plausible wrong patches against independent review. Inspect severity/false reassurance, not just agreement. Keep benchmark examples separate from developer prompts and learner held-out forms. Track evaluator/model/rubric version and rerun on material change.

### 19.3 Metrics

| Metric | Operational definition | Limitation |
|---|---|---|
| Setup success/friction | Can run expected starter failure; time/help before real task | Not debugging skill |
| Reproduction/localization | Criterion evidence on specific task | May not generalize |
| Correct repair | Declared method/suite result, preserving behavior | Passing finite tests not universal proof/authorship |
| Regression quality | Test distinguishes defect and protects intended contract | More tests not automatically better |
| Fresh transfer | New matched failure outcome with support/exposure known | Task comparability/prior knowledge matter |
| Feedback quality | Supported actionable claims, false reassurance/rejection rate in reviewed sample | User liking feedback isn't correctness |
| Result comprehension | Learner understands report vs verified/NE/support | Clicks/acceptance aren't comprehension |
| Recovery | Resume/blocked/infrastructure handling without lost work | Return rate alone isn't learning |
| Schedule integrity | Capacity/history/locks/dedupe/stale-confirm invariants | Mechanical success isn't educational efficacy |
| Reliability/cost | Actual errors, latency, resource/session/storage/AI costs | Normalize by task/delivery and device |

Set product numerical goals after baseline. Known critical correctness/data/privacy failures block release. Don't optimize streaks, command count, prompt count, fastest completion, pass rate or “bugs fixed” alone. Report failed/abandoned sessions and missing data honestly; don't grade absence as failure.

---

## 20. Release gates, open decisions and reconciliation

### 20.1 Ready checklist

- [ ] Current commit, UI, schema and tests audited against v5. Owner approves any scope changes and the relevant prototype or integration gate.
- [ ] Initial learner, narrow outcomes, supported language/delivery and real scope approved.
- [ ] Original/right-cleared pack, contract, fault, baseline/fix/alternative checks and reviewer ready.
- [ ] Setup, failure/evaluation, support/exposure and scope labels accurate.
- [ ] Durable save/resume/reset/dispute and no false outcome from infrastructure error.
- [ ] Shared assessment/registry/planner/project ownership and dedupe correct.
- [ ] No untrusted main-app execution, unauthorized private data or unsupported verified/hiring claim.
- [ ] Optional AI/runtime costs and failure behavior measured; core usable without AI.
- [ ] Accessibility and target device checks, migration/rollback and actual test results recorded.
- [ ] Pilot/interviewer findings, unresolved issues and owner release decision documented.

### 20.2 Open decisions

Before implementation, confirm current assets and deployment, canonical IDs and routes, reviewer availability, target devices, allowed artifact retention and actual completion times. Use v5 to resolve delivery choices and the current checklist to record any owner-approved changes.

The first proposed research task is an untimed static JavaScript exercise with reviewed feedback. Later work can use the approved v5 delivery modes, reviewed repository labs and separate rehearsal conditions.

### 20.3 Research completion versus implementation readiness

The research is aligned with the v5 delivery sequence and the Phase 11A integration gate. The remaining evidence comes from the implementation audit, independently reviewed content, delivery checks and learner observation. DebugLab-local mocks retain v5’s gates; no standalone simulation phase or adapter remains.

---

## 21. Source and resource index

Public retrieval date: 21 December 2026. Cached editions, source access and product entitlements vary. Short summaries are limited interpretations. No proprietary employer questions/code or competitor exercises have been reproduced.

### Employer/market evidence

- **E01 — Stripe engineering/hiring guide:** https://stripe.com/guides/atlas/scaling-eng — Bug Squash and rubrics; historical/undated process description, current role coverage/duration not established.
- **E02 / D01 — Atlassian Backend Engineering Interview Guide:** https://www.atlassian.com/dam/jcr%3A931efbe4-fa94-4988-9867-7ad172981257/Backend.pdf?cdnVersion=1326 — coding cap, testing, debugger and communication. General public context: https://www.atlassian.com/company/careers/resources/interviewing/engineering
- **E03 — Coinbase, July 13 2026:** https://www.coinbase.com/en-gb/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding — first-party account of evolving interview loop and existing-code/AI judgment; no adoption prediction adopted.
- **E04 — Box customer case via CoderPad:** https://coderpad.io/case-study/how-box-found-stronger-hiring-signals-with-coderpad-and-ai/ — vendor case, selected customer opinion, not independent validation.
- **E05 — Shopify software-engineer/craft description:** https://www.shopify.com/careers/_ea5811c0-0353-4468-a1a5-0ef776748b31 and role-specific pair-programming example https://www.shopify.com/careers/staff-engineer-ml-infrastructure-inference_36ffd361-4a36-4366-a7ba-a955badf0290 — role/page-specific, no universal debugging duration. Linked candidate guide https://www.shopify.com/careers/candidate-guide describes broader principles/workplace AI expectation, not blanket interview permissions.
- **E06 — OpenAI interview guide:** https://openai.com/interview-guide/ — general engineering/testing/communication expectations, no dedicated debugging format established.
- **E07 — Anthropic careers:** https://www.anthropic.com/careers — current tool/lookup description; older search snapshots differ and are not merged into fixed current claims.
- **E08 — CoderPad State of Tech Hiring 2026:** https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026/ ; report https://coderpad.io/wp-content/uploads/2026/02/coderpad-state-of-tech-hiring-2026.pdf — vendor survey, total mixed audience about 650, recruiter question multiple-select; no all-market extrapolation/longitudinal proof.

### Duration/context sources

- **D02 — Stripe candidate report, October 2026:** https://www.interviewquery.com/guides/stripe-software-engineer/experiences/36507 — unverified 45-minute bug-squash account; full page retrieved.
- **D03 — Secondary commercial Stripe format guide:** https://www.interviewdb.io/question/stripe/rounds/bug-squash — about 60-minute estimate; not employer policy or primary validation.
- **D04 — Shopify partner hiring advice, 2017:** https://www.shopify.com/in/partners/blog/finding-technical-talent-candidate-experience-2017 — historical generic paired-interview range; not current company policy.
- **D05 — CoderPad general interview-process guidance:** https://coderpad.io/blog/hiring-developers/how-is-the-interview-process-changing/ — generic live-screen timing, not debugging-specific duration survey.
- **D06 — Hello Interview code-review practice:** https://www.hellointerview.com/practice/code-review — provider task estimates, not actual employer-round lengths.
- **D07 — Stripe new-grad candidate account, Feb 9 2026:** https://leetcode.com/discuss/post/7566910/ — specifies durations for other coding rounds but not clearly for Bug Squash; do not conflate.

### Competitor capability references

- **C01 — SadServers FAQ:** https://sadservers.com/faq — scenario/VM/clue/access overview; no paid session tested.
- **C02 — SadServers checker FAQ/support:** https://docs.sadservers.com/docs/faq/ and https://docs.sadservers.com/docs/support/ — checker limitation and known-issue/reporting path.
- **C03 — KodeKloud Engineer/plan context:** https://support.kodekloud.com/difference-between-kodekloud-plans and https://kodekloud.com/free-courses — task/lab scope, plan-dependent capabilities; counts not adopted as outcome evidence.
- **C04 — iximiuz Labs challenges:** https://labs.iximiuz.com/docs/learning-materials/challenges and https://labs.iximiuz.com/challenges — problem-first environment, hints and state-based verification; official/community distinctions.
- **C05 — CodeCrafters workflow:** https://app.codecrafters.io/concepts/overview — local staged work/tests/hints; construction and debugging separated in comparison.
- **C06 — Exercism feedback:** https://exercism.org/docs/using/feedback — automated versus mentor/private evaluation and queue trade-offs.
- **C07 — Codewars bug-fix collection/curation:** https://www.codewars.com/collections/bug-fixing and https://docs.codewars.com/curation/howtos/fixing/ — small repair tasks and maintenance; collection is not comprehensive debugging curriculum.
- **C08 — HackerRank practical interview capabilities:** https://support.hackerrank.com/articles/5377881818 — repository bug-fix/code-review/AI task support; vendor marketing not adoption count.
- **C09 — CodeSignal AI assessment:** https://support.codesignal.com/hc/en-us/articles/16957386089879-Evaluate-test-takers-AI-skills-with-Cosmo and https://codesignal.com/newsroom/press-releases/codesignal-launches-ai-assisted-coding-assessments-and-interviews-redefining-technical-hiring-in-the-ai-era/ — configuration and capabilities, not pedagogical validation.
- **C10 — CoderPad custom files/projects:** https://coderpad.io/resources/docs/interview/custom-files/ and https://coderpad.io/resources/docs/interview/quick-start-guides/interviewers/take-home-projects/ — artifact and test support; feature restrictions depend on environment.
- **C11 — Hello Interview code review:** https://www.hellointerview.com/practice/code-review — multi-file/narrated review; provider feedback validity unverified. No task code/content copied.

### Twelve public review/report sources

- **R01:** https://www.reddit.com/r/devops/comments/1jn7dzz/ — SadServers 2025 discussion; paid/access/hint clarification includes product-associated reply; search-retrieved.
- **R02:** https://www.reddit.com/r/devops/comments/1kktlz8/ — May 12 2025 SadServers/iximiuz comparison; provider affiliation explicit; search-retrieved.
- **R03:** https://www.reddit.com/r/devops/comments/1173dm5/ — Feb 2023 KodeKloud Engineer thread with later 2025 replies, mixed realism/reliability; search-retrieved.
- **R04:** https://forum.codecrafters.io/t/confusing-test-config-on-wz8/2519 — Oct 22–24 2024, stdout/stderr clarification and user acknowledgment; full page retrieved.
- **R05:** https://forum.codecrafters.io/t/shell-help-us-improve-cz2-handle-invalid-commands/3691 — Dec 2024–Feb 2025 setup/stage wording/workflow and replies; full page retrieved.
- **R06:** https://forum.codecrafters.io/t/new-extension-skills-claude-code/16292 — Sept–Oct 2026 model-dependent task reports and response; full page retrieved, issue status not independently verified.
- **R07:** https://www.reddit.com/r/csMajors/comments/1o6mo0v/ — AI-assisted assessment thread 2025–2026, layout/outage/support observations; full page retrieved, no live questions reproduced.
- **R08:** https://www.reddit.com/r/cscareerquestions/comments/10o4xfq/ — Jan 29 2023 Bug Squash debate, both positive and negative experiences; full page retrieved, identities/employers unverified.
- **R09:** https://www.reddit.com/r/golang/comments/1dqp0e6/ — June 2024 unfamiliar debugging discussion/advice; search-retrieved, not universal policy.
- **R10:** https://www.reddit.com/r/learnprogramming/comments/ry9ugp/ — Jan 2022 Exercism mixed error-feedback/tooling experience and clarifications; historical search-retrieved account.
- **R11:** https://www.reddit.com/r/leetcode/comments/1knnql7/ — May 2025 ambiguous HackerRank assessment reports; search text reviewed in earlier assessment research, full open again failed; employer-specific context.
- **R12:** https://www.reddit.com/r/linuxadmin/comments/x4rxys/ — Sept 2022 certification/mock environment and scoring expectations; search-retrieved, not hiring policy.

### Learning and assessment research

- **S01 — Yang et al. (2024), Decoding Debugging Instruction:** https://doi.org/10.1145/3690652 ; author PDF https://www.eleanorourke.com/papers/decoding_debugging_instruction.pdf — abstract/bibliographic retrieval, full author-PDF open unsuccessful. Systematic review of debugging interventions, not direct PrepStack efficacy.
- **S02 — Fitzgerald et al. (2008), Debugging: finding, fixing and flailing:** https://eric.ed.gov/?id=EJ810215 and https://doi.org/10.1080/08993400802114508 — exploratory novice-Java study; abstract consulted.
- **S03 — CS2023 SDF core:** https://csed.acm.org/sdf-cs-core/ — curricular reference for debugging/testing/code reading, not causal intervention study.
- **S04 — Shute (2008), Focus on Formative Feedback:** https://eric.ed.gov/?id=EJ787077 and https://doi.org/10.3102/0034654307313795 — review/context-dependent feedback principles.
- **S05 — Pan & Rickard (2018), Transfer of test-enhanced learning:** https://pubmed.ncbi.nlm.nih.gov/29733621/ — transfer conditions; no coding/hiring guarantee.
- **Inherited assessment-interpretation reference:** https://www.testingstandards.net/open-access-files.html — AERA/APA/NCME standards consulted in prior assessment research; intended-use validity framework, not a claim of formal compliance.

### Tooling/runtime/accessibility references

- **T01 — VS Code debugging introduction:** https://code.visualstudio.com/docs/introvideos/debugging — variables, call stack, breakpoints, language/runtime context.
- **T02 — Chrome DevTools breakpoints:** https://developer.chrome.com/docs/devtools/javascript/breakpoints/ — investigative tool types, not mandatory scoring actions.
- **T03 — Node VM:** https://nodejs.org/api/vm.html — official warning about untrusted execution; exact app runtime still unknown.
- **T04 — Pyodide worker/interruption docs:** https://pyodide.org/en/stable/usage/webworker.html and https://pyodide.org/en/stable/usage/keyboard-interrupts.html — client execution/interruption feasibility; pin actual chosen version before build.
- **T05 — WebContainers browser/header requirements:** https://webcontainers.io/guides/browser-support and https://webcontainers.io/guides/configuring-headers — compatibility and isolation requirements, no claim of validated app sandbox or free commercial entitlement.
- **T06 — WCAG 2.2:** https://www.w3.org/TR/WCAG22/ — accessibility reference already consulted in companion research; conformance needs actual evaluation.

### PrepStack source boundaries

This companion uses the local [DebugLab v5 specification](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md), [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) and linked module companions for product sequencing. Competitor and learner findings retain their original research limitations. A live audit, app tests and learner study still belong to the implementation and research baseline.

Maintain a versioned source/decision log. Recheck employer format before publishing interview guidance, provider/runtime behavior before implementation, and labs when dependencies/rubrics change. Preserve null/negative pilot findings and correct unsupported claims rather than promising “future-proof” by default.

**Recommended first slice.** One reviewed static JavaScript debugging task, clear feedback and a fresh follow-up. Add repository repair labs in the v5 sequence and connect verified activities to My Plan in Phase 11A.

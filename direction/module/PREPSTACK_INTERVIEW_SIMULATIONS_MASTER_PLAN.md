# PrepStack — Interview Simulations Research and Implementation Companion

**Version:** 1.1 | **Research cut-off:** 21 December 2026, Asia/Kolkata | **Owner:** Sahil / PrepStack

**Status: archived research; not active implementation scope.** The owner explicitly removed Phases 12 and 12A on 29 December 2026, including any reduced 2–3-round replacement. All implementation sequences, proposed APIs, presets and dependencies below are historical and must not authorise work or block another phase. Preserve the research without deleting existing module-local practice. The [current scope decision](../whole/PREPSTACK_MASTER_ROADMAP.md#approved-scope-change--29-december-2026) supersedes this document; only the [build checklist](../../BUILD_CHECKLIST.md#current-execution) authorises implementation.

> Rehearse a defined interview task, understand the evidence behind the feedback, fix one important weakness, and try a genuinely different task under clearly stated conditions.

## Contents

1. Executive decisions and starting scope
2. Documented PrepStack baseline and integration boundaries
3. Research method and confidence
4. Competitors and how their simulations work
5. Employer interview evidence and published durations
6. Interview types, question variations and proposed practice durations
7. Public review ledger
8. Opportunities, fixes and counterevidence
9. Product modes and realism
10. Question bank and original simulation blueprints
11. Learner experience and screens
12. Session orchestration and interviewer behavior
13. Grading rules and feedback quality
14. Voice, transcription and accessibility
15. Technical architecture and module ownership
16. Privacy, recording and tool permissions
17. Reliability, AI budgets and cost feasibility
18. Benchmark and test plan
19. Learner and interviewer pilot
20. Implementation sequence, rollout and rollback
21. Risks, open decisions and backlog
22. Source and resource index

## 1. Executive decisions and starting scope

### 1.1 Recommendation

Build Interview Simulations as a rehearsal layer over PrepStack's reviewed content, assessment, projects and DebugLab. The module should own the session format, timing, interviewer turns and debrief. Existing modules continue to own content, code execution, artifacts, evidence and scheduling.

The value is not simply an AI asking questions. Current competitors already offer role customization, dynamic follow-ups, recordings and detailed feedback. PrepStack should compete through useful preparation for its target learners: a clear task, appropriate difficulty, reliable session recovery, evidence-linked feedback, a manageable repair task and an honest recheck.

### 1.2 Smallest useful first release

Start with two reviewed template families that share one written rehearsal flow.

1. A **20-minute behavioral rehearsal**, centered on two real experiences and bounded follow-ups.
2. A **30-minute project discussion**, based on a short project summary the learner types or pastes. A saved project or connected repository is optional.

Prepare a coaching form and a different rehearsal form for each family, for four proposed forms in total. Use one flow for preflight, a timed or adjustable round, reviewed follow-ups, saved answers, resume and an end-of-round self-check. Add a fresh recheck only after independent reviewers approve its comparability.

The written round works without model calls. It uses a fixed prompt sequence and authored branches selected by explicit learner choices. The debrief displays submitted answers alongside a reviewed rubric and a suggested practice action selected from the rubric. Label the outcome as a self-check. Automated grading of free-text answers requires a separately evaluated grader and enough supporting evidence.

Voice, recording, automated grading and My Plan scheduling are follow-up options. Use learner feedback to decide which to prioritize. Match any spoken-delivery feedback to an enabled voice workflow with confirmed transcript quality, consent and cost.

### 1.3 Core product rules

- Tell the learner the round, level, duration, modality, allowed tools and feedback policy before starting.
- Keep teaching/coaching distinct from a timed rehearsal so hints do not disappear into an apparently independent score.
- Attach feedback to actual submitted text, observed turns, reviewed artifacts or authoritative test results.
- Separate technical/content quality from optional delivery coaching. Do not infer employability from accent, eye contact, facial expression or speaking speed.
- Allow “not enough evidence” and “system could not assess this.” A broken transcript or missing test result is not a zero-skill result.
- Link to a reviewed practice activity from the first debrief. Add an optional My Plan preview after the scheduling adapter passes its own checks.
- Preserve the platform's existing privacy, shared-registry, shared-budget and no-untrusted-server-execution boundaries.

## 2. Documented PrepStack baseline and integration boundaries

### 2.1 What already exists in the supplied material

The supplied README and master plan describe sourced CS notes, DSA sheets, a STAR/behavioral bank, project ideas, Role Analyzer, My Plan, Search and Ask PrepStack. The local [planner learning code](../../server/src/modules/plan/planLearning.js) already offers rehearsal tasks, and the [task scheduler](../../server/src/modules/plan/planTaskSchedule.js) requires uninterrupted room for a rehearsal. Those tasks are separate from a simulator session. Phase 12 depends on Phase 10 and the modules relevant to the selected format. A DebugLab round depends on released DebugLab activities from 11A.

The README's documented behavioral bank contains 50 prompts across ten groups, with what interviewers look for, a STAR outline, fictional teaching examples and mistakes. These are reusable teaching assets after review; they are not a validated simulation bank or proof of current conversational interviewing.

No current production simulation implementation was verified. A data entity named `InterviewReport` in the supplied README belongs to resume/JD analysis; its name does not establish that an interview simulator exists. Similarly, Ask's `interviewMode` is a Q&A option, not proof of a live interview round.

| Existing module/contract | Simulations should reuse | Ownership boundary |
|---|---|---|
| Canonical content and skills | Stable IDs, aliases, prerequisites, review/source versions | No simulation-only duplicate taxonomy |
| Behavioral/STAR material | Reviewed prompt intents and truthful story guidance | Fictional examples stay teaching examples |
| Role Analyzer | Learner-confirmed target role/requirements | No automatic raw-resume import or new hiring-probability score |
| Projects & Workspace | Selected project summary, milestone/artifact references | Private code is not automatically transmitted or indexed |
| Practice & Assessment | Reviewed exercises, rubrics and scoped evaluation | Simulation doesn't invent execution results or double-count evidence |
| DebugLab | Reviewed repair tasks and existing local execution model | No new arbitrary server code runner |
| Knowledge Engine | Approved debrief references and stage-permitted explanations | Hidden answers stay out of active rehearsal context |
| My Plan | Selected next-task proposal and uninterrupted-slot scheduling | Planner owns dates, capacity, recovery and confirmation |
| Shared AI gateway | Existing providers, budgets, limits and circuit breakers | No hidden independent voice/model spending chain |

### 2.2 Authority and implementation uncertainty

The master roadmap governs Phase 12 and 12A. The [simulation scope](../whole/MODULE_IMPLEMENTATION_PLANS.md#simulations-phase-12) defines the planned round formats. The [assessment companion](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) governs evidence and review, and [DebugLab v5](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md) governs its own lab delivery and mock rounds.

Before implementation, pin the baseline commit and confirm session APIs, data retention, deployment status and reusable module hooks. Local review for this revision covered the planner rehearsal hooks and governing design documents. No production simulation or benchmark run was performed.

## 3. Research method and confidence

### 3.1 Evidence labels

| Label | Meaning | Appropriate use |
|---|---|---|
| H | Supplied PrepStack description or historical planning baseline | Establish what needs auditing/reuse |
| C | Current provider documentation/product description | Establish advertised workflow and limits |
| E | Employer's public hiring guidance | Establish the format/timing stated for that role/page |
| R | Individual review, public discussion or reported issue | Generate a concrete failure hypothesis |
| S | Original research or assessment guidance | Inform design/testing within its stated scope |
| T | Official technical documentation | Inform compatibility and implementation checks |
| P | PrepStack proposal | Requires implementation, review and validation |

### 3.2 Coverage

Current provider material was reviewed for Hello Interview, Aced/Pramp, Big Interview, Yoodli, Huru, Final Round AI, InterviewBuddy and Intervue. Interviewing.io is included as an important historical/partially accessible reference; its current official site/FAQ was blocked, so its current feature completeness, timings and prices are not asserted.

Employer sources include Amazon, Microsoft, Atlassian, Coinbase and Shopify. A historical Palantir employee account informs the distinction between decomposition and system design; it does not establish today's full FDE loop. Meta's primary page could not be opened, so mirror/aggregator timings are not treated as fresh official evidence.

Public feedback includes current and older first-person reviews. Several observations come from the same review page; they are not separate independent studies. Some reviews are invited/incentivized, institution-facing or about a broader product rather than its newest mock mode. These limitations remain attached to the observations.

### 3.3 What this research does not establish

There was no paid-account head-to-head test, representative user survey, recruiter panel, production PrepStack run or causal learning study. Provider claims of realistic interviews, calibration against many sessions or superior feedback are not independently validated here. Self-reported offers and salaries do not establish product effectiveness.

Search results included many competitor-authored comparisons and promotional posts. They can identify leads, but were excluded as independent proof of another product's defects. Company employee reviews and interviews for jobs **at** a tool vendor were also excluded from product-experience evidence.

## 4. Competitors and how their simulations work

### 4.1 Capability and display matrix

| Product | Documented experience | Feedback/display | Useful lesson | Important boundary | Sources |
|---|---|---|---|---|---|
| Hello Interview | AI system-design Live Practice; guided practice across several engineering topics | Shared board, audio/transcript replay, timeline coaching points, competency ratings and a simulated hiring decision | Keep artifacts and feedback synchronized; ask meaningful follow-ups | Calibration/superiority and hiring-decision claims are provider claims | C01–C03 |
| Aced, formerly Exponent; includes Pramp | Peer mocks plus short on-demand AI interviews; coding/SQL and other tracks | Collaborative tools, transcript and scored rubric | Separate short drill from peer session; preserve clear session structure | Transcript-based feedback is not proof all code was executed or every rubric validated | C04–C06 |
| Big Interview | Video practice plus newer organization-enabled, audio-only PracticeAI | Role/JD-based follow-ups; content/clarity/confidence feedback; saved session review | Distinguish the product's different practice modes and access conditions | Older VideoAI reviews don't validate current PracticeAI | C07–C08 |
| Yoodli | Customizable roleplays, interview context and dynamic follow-ups | Role/content coaching, delivery analytics and personalized practice | Custom rubrics and scenario context already exist; focus the learner's next action | It is inaccurate to describe current Yoodli as only counting filler words | C09–C10 |
| Huru | Short live AI interviews and question-by-question rehearsal | Answer criteria, transcript/replay and rewritten-answer guidance; coaching scores | Make feedback specific and interpretable | Provider explicitly says coaching scores are not hiring decisions; visual/delivery analysis is a separate validity question | C11–C12 |
| Final Round AI — practice product | Goal-based spoken rehearsal with preflight, history/debrief and continuation | Transcript, session facts and a no-debrief state when evidence is insufficient | Preflight/recovery and insufficient-content states are competitive baselines | Broader product/live-copilot complaints must not be relabeled as mock-scoring defects | C13 |
| InterviewBuddy | Expert-led and AI/one-way interview services, including placement/career-switch use | Structured feedback and reports; coding/whiteboard imagery | India-oriented scope and a clear service description matter | Provider testimonials/sentiment claims do not establish valid scoring or current durations | C14 |
| Intervue | Scheduled expert mock for a selected round/company focus | Skill breakdown, feedback report and provider-described verdict | Round selection, booking expectations and debrief delivery should be explicit | A provider's 60-minute mock is not the employer's official round duration | C15 |
| Interviewing.io — limited current verification | Historical anonymous technical mock/coaching platform | Older reports emphasize live practice and feedback | Human calibration and rehearsal are distinct from foundational teaching | Official current site blocked; no new exact-price/duration/capability claims | C16, R09–R10 |

### 4.2 Current changes that affect the comparison

**Hello Interview:** its official notice says human mock interviews and mentorship ended on 31 May 2026. Its current AI Live Practice remains available and describes 35-minute system-design sessions [C01–C02]. Old human-mock reviews must not be used as proof that current AI sessions succeed or fail.

**Exponent/Pramp:** Exponent is now Aced, and its announcement identifies Pramp as part of its brand family [C04]. Current peer and AI modes have different session structures. Treating Pramp, Exponent and Aced as three independent competitors would overcount the same family.

**Big Interview:** PracticeAI is documented as an optional organization-enabled feature, distinct from traditional video practice [C07]. An institutional review from 2021 cannot establish the quality of this newer audio mode.

**Final Round AI:** current practice documentation describes a goal-driven desktop workflow with preflight and session locking [C13]. Old browser instructions should not be assumed to describe today's product. PrepStack should learn from explicit start/recovery states without copying a desktop-only requirement.

### 4.3 What is already a competitive baseline

Role-specific prompts, adaptive follow-ups, replay, transcript-linked feedback and a path into another practice session are publicly described by existing products. “AI interviewer,” “personalized” and “feedback based on what you said” are insufficient differentiation claims.

A defensible PrepStack improvement would require evidence that its selected users can understand the critique, correct a real weakness and perform better on a fresh relevant task. A larger question count or a more dramatic persona does not establish that.

## 5. Employer interview evidence and published durations

### 5.1 Verified examples

The following durations belong to the specific public source. They are not universal company policies, India-wide norms or guarantees for the learner's invitation. Role, level, region and process can change; the actual recruiter instructions take precedence.

| Employer/source | Publicly documented format | Published timing | PrepStack implication | Evidence limit |
|---|---|---|---|---|
| Amazon SDE II preparation page | Mixed technical/behavioral interview loop | Four interviews of 55 minutes | Support mixed competencies and configurable round length | Specific to this published SDE II guidance [E01] |
| Amazon SDE II assessment guidance on same page | Coding, systems-design scenarios and work-style survey | 90 minutes for two technical questions, then 20 and eight minutes | OA simulation is a separate timed format, not a conversational mock | Do not present the entire assessment as a 55-minute round [E01] |
| Microsoft technical interviewing | Problem solving, design, runnable coding and testing | Describes a 45-minute round | Include clarification, implementation and verification time | Not every Microsoft role uses an identical sequence [E02] |
| Atlassian engineering handbook | Systems-design conversation with evolving follow-ups | 60-minute system-design session | Test constraints, alternatives and changed requirements | Does not prove the timing of every other Atlassian round [E03] |
| Coinbase engineering article, 13 Jul 2026 | Repository coding/debugging, review and AI-era judgment | No exact round duration established in reviewed material | Include an explicitly AI-allowed practical variant later | One employer's account; not proof all companies adopted it [E04] |
| Shopify current engineering role pages | Pair programming in the learner's own IDE; some specific roles describe AI use | No universal duration established | Support pair/change-request practice and invitation-specific tools | Don't generalize one role's AI permission to every candidate [E05] |
| Palantir historical employee career account | Describes decomposition and notes it need not equal system design | No current standard established | Keep FDE discovery/decomposition distinct from HLD | Historical personal account, not a current hiring specification [E06] |

### 5.2 Competitor practice timings are different evidence

| Provider mode | Advertised practice timing | Source and caveat |
|---|---|---|
| Hello Interview AI system-design Live Practice | 35 minutes | Current provider page [C01]; a practice length, not an employer standard |
| Aced AI interviews | 10–20 minutes | Current FAQ [C05]; a short drill is not an entire real-world loop |
| Aced peer practice | Approximately 30 minutes per participant, about one hour total | Current peer FAQ [C06]; distinguish your answering time from reciprocal interviewing |
| Huru live mode | App listing advertises selectable 5–20 minutes | Developer-authored listing [C12]; version/account behavior not tested |
| Intervue expert mock | 60-minute one-to-one session | Current provider page [C15]; separate from target-company timing |
| InterviewBuddy | Duration not verified from readable official detail in this pass | Do not copy a competing vendor's quoted range or a 2020 article as current policy |
| Interviewing.io | Current duration not verified | Official site blocked; omit exact figure |

### 5.3 Employer-inspired templates

A company label must store source, date, role/level, what is established and what remains unknown. Prefer labels such as “55-minute mixed SWE rehearsal, informed by Amazon's public SDE II guidance” over “exact Amazon interview.” Do not promise actual questions, employer-approved scoring, affiliation or a shortlist probability.

When the source only establishes the type, use a clearly labeled PrepStack practice duration. No fixed AI policy can be inferred from an employer using AI internally.

## 6. Interview types, question variations and proposed practice durations

### 6.1 Catalog proposal

**Every range in this table is a proposed PrepStack training range.** It is not a measured market average. Exact employer/provider examples appear separately above. Setup and debrief time are additional unless specified.

| Type | What the simulation should observe | Example variations | Proposed active duration | Availability sequence |
|---|---|---|---|---|
| Introduction/recruiter conversation | Relevant summary, motivation, clear questions and truthful constraints | Fresher introduction; career change; role clarification | 15–25 min | Later light template |
| Behavioral/STAR | Concrete experience, personal contribution, choices, outcome and reflection | Conflict, failure, deadlines, ownership, ambiguity | 20–40 min | First family: 20 min |
| Project deep dive/defense | Explain actual work, decisions, verification and limitations | Coursework, side project, reviewed blueprint, deployed work if real | 25–45 min | First family: 30 min |
| CS fundamentals discussion | Correct explanations and application, not trivia volume | OS/DBMS/networks/OOP concept plus failure case | 25–40 min | Next after reviewed content/rubrics |
| DSA live coding | Clarification, approach, implementation, tests and complexity | One substantial problem; small follow-up; alternative constraints | 40–60 min | Assessment/runtime adapter gate |
| SQL/analytics | Interpret schema, form query, handle edge cases and explain results | NULLs, duplicates, joins, aggregation, windows when covered | 35–60 min | SQL content/runner gate |
| HLD/system design | Requirements, constraints, architecture and justified trade-offs | Capacity change, failure scenario, consistency/cost discussion | 40–60 min | Reviewed design pack gate |
| LLD/object design | Behaviors, interfaces, invariants, testing and extension | Booking, state transition, change request | 45–75 min | LLD/machine-coding readiness |
| Machine coding | Deliver a bounded working feature with tests | Minimal service, UI state flow, API behavior | 60–120 min | Local/practice runtime gate |
| Debugging/bug squash | Reproduce, investigate, repair and check regressions | State bug, data mismatch, boundary case, async behavior | 45–75 min | DebugLab adapter gate |
| Code review | Prioritize real issues, justify and propose verification | Correctness, maintainability, performance, operational concerns | 30–45 min | Reviewed review-pack gate |
| Pair programming/change request | Collaborate, clarify, respond to feedback and test | Driver/navigator switch, feature extension, constraint change | 45–75 min | Workspace/runtime gate |
| AI-assisted engineering | Direct permitted AI, inspect output and verify | Bad suggested patch, missing test, misleading explanation | 45–75 min | Explicit tool policy and verification gate |
| FDE/customer decomposition | Discover user need, translate ambiguity, bound an integration and explain delivery | Data onboarding, rollout constraint, stakeholder change | 45–60 min | Later role pack; see blueprint S08 |
| ML/data-system discussion | Data quality, evaluation, deployment assumptions and monitoring | Offline/online mismatch, leakage, model-serving trade-offs | 45–60 min | ML content/reviewer gate |
| One-way/asynchronous response | Answer within a declared recording window | Fixed prompt, preparation time, retake policy | 10–25 min total | Later format adapter |
| Multi-round rehearsal | Manage transitions, fatigue and distinct competencies | Behavioral + coding; project + design; customized loop | 90–180 min plus breaks | Defer until single rounds work |

A short drill can practice one skill well; do not advertise a ten-minute answer exchange as the equivalent of a complete hour-long technical round. A full take-home assignment needs a separately bounded work budget and is not just a longer chat.

### 6.2 Difficulty and role variation

Difficulty should change the reasoning, evidence and scope required, not merely add obscure terms. Fresher prompts can use coursework/team activities; career-switch prompts can use relevant prior-domain work; senior prompts can probe trade-offs, uncertainty and influence. Avoid asking freshers to fabricate production incidents or leadership authority.

A senior-level label requires reviewed behavioral anchors and suitable technical depth. Do not infer seniority from resume job-title keywords alone. A learner can choose a stretch rehearsal, but the report must show the selected conditions rather than claiming a general level verdict.

### 6.3 Session time accounting

Example proposed total commitments:

| Template | Setup/warm-up | Active rehearsal | Debrief/repair selection | Total slot |
|---|---:|---:|---:|---:|
| Behavioral starter | 5 min | 20 min | 10 min | 35 min |
| Project discussion | 5 min | 30 min | 10 min | 45 min |
| Coding rehearsal | 5 min | 45 min | 15 min | 65 min |
| Design rehearsal | 5 min | 45 min | 15 min | 65 min |
| Debug rehearsal | 10 min | 60 min | 15 min | 85 min |
| FDE scenario | 5 min | 55 min | 15 min | 75 min |

These are practice estimates to test. The 20-minute behavioral round is an adjustable short format within the broader behavioral scope. The 30-minute project round needs 45 minutes including setup and debrief. For a future My Plan integration, preview the full commitment and reserve an uninterrupted active block using existing planner limits.

Start the active timer only after setup succeeds. Record active work, declared thinking time, interruptions, system stalls and breaks separately. Default pause/incident behavior must be explicit. Accommodations or a longer selected duration are conditions of practice, not penalties.

## 7. Public review ledger

### 7.1 Review observations

This ledger contains **15 observations across ten public source pages/threads**. Multiple observations from a single platform page are not independent studies. Dates distinguish old experiences from current capabilities. Statements remain attributed reports, not verified product defects or prevalence statistics.

| ID | Public observation | Signal and context | Improvement hypothesis to test | Evidence strength |
|---|---|---|---|---|
| R01 | Aced/Exponent Trustpilot, Sanrao, 19 Dec 2024 | Generally positive, but some practice prompts needed fuller descriptions | Clear brief, examples/constraints and an ambiguity route | Readable individual review; historical and merged profile |
| R02 | Same page, Sabrina Ralph, 21 May 2025; Darya, 7 Jan 2025 | Values supportive peers, reduced nerves and answer structure | Preserve productive repetition and human context; optional peer path later | Same source page; self-reported benefit, not causal learning evidence |
| R03 | Same page, Peter Savichev, 9 Nov 2024 | Likes breadth but finds navigation could improve | Small round selector, clear “continue” and focused next action | Historical individual review |
| R04 | Huru Trustpilot, Dean Arnett, 10 Jun 2025 | Reports a JD-based mock failed to ask questions after starting | Preflight, timeout/recovery and no debit for unusable starts | Readable report; current resolution unknown and product since changed |
| R05 | Same page, Aleksejus, 30 Apr 2024; Estelle, 29 Apr 2024 | Values role selection, replay and feedback based on their own answer | Keep answer-specific strengths/fixes and self-review | Same source page; older positive observations, not current accuracy validation |
| R06 | Yoodli G2, Sophie V., 28 Sep 2026 | Values realistic personalization; describes extra clicks and improving navigation | Focus the learner flow even if author/admin tools grow | Readable; seller-invited/incentivized enterprise reviewer, adjacent training context |
| R07 | Same page, Cindy S., 24 Sep 2026 | Values practice between coaching; reports one client internalized feedback harshly | Specific, bounded critique and a route to human/contextual review | Same page; seller-invited/incentivized coach, secondhand client account |
| R08 | Big Interview G2, Craig B., 30 Dec 2021 | Values custom practice/scalable feedback; criticizes support/admin details | Useful independent practice plus clear help/recovery | Very old invited/incentivized institutional review; not today's PracticeAI quality |
| R09 | Hacker News, 9 Feb 2022 | One interviewing.io customer found coaching unhelpful and reported refund; reply argues rehearsal is its purpose | Distinguish learning foundations from realistic rehearsal | Readable historical discussion; current service unchanged is not established |
| R10 | Hacker News grading discussion, 2021 | Individual appreciates interviewing.io practice despite difficulty with interviews | Preserve the value of performing under observation | Historical anecdote, no measured treatment effect |
| R11 | r/leetcode, 16 Oct 2026 | Learner wants human system-design feedback after using AI; comment values scope/trade-offs and timed pushback | Offer meaningful follow-ups and an honest reviewer/export route | Readable; promotional vendor reply explicitly excluded as independent corroboration |
| R12 | Final Round AI Trustpilot, Meysam Moradpour, 6 Dec 2026 | Reports an update made paid access appear free and blocked use; recounts support response | Entitlement/config regression, clear incident state and retained work | Readable shared-account/reliability report; not proof mock grading is wrong |
| R13 | Same page, Carlos E. Bendfeldt, 22 Oct 2026 | Reports recurring-charge/cancellation dispute | Clear quota/cost/renewal state if monetization is ever introduced | Same source page; unverified dispute, not a legal finding |
| R14 | freeCodeCamp forum, 7 Oct 2016 | Pramp participant reports no-shows and an unprepared rematch across language/problem | If peers are added, preserve preparation and compatible fallback | Very old; not a current no-show-rate estimate |
| R15 | r/leetcode mock-platform discussion, 26 Oct 2024 | Replies value quality human feedback while noting price/peer-quality trade-offs | Keep free/basic practice useful; disclose evaluator type and scope | Indexed text; full open failed; weaker evidence |

### 7.2 Important interpretation limits

R01–R03 are observations on one merged Aced profile, R04–R05 share a Huru page, R06–R07 share Yoodli's G2 page, and R12–R13 share a Final Round AI page. R09 and R10 are different Hacker News threads. Together with the other pages, the ledger uses ten distinct pages/threads. Observation count must not be presented as the number of independent studies.

No numerical no-show rate is adopted. A 2016 participant's estimate cannot establish a 2026 Pramp/Aced rate. No star-rating average is used to rank interview-scoring accuracy. Positive offer stories are not causal evidence. Reviews on vendor-owned communities or comparison articles selling a rival were not used as independent defect proof.

The Huru start failure predates its current product description. The Big Interview critique predates PracticeAI. These reports supply regression tests and design questions; they do not prove the same issue still exists.

### 7.3 Gaps in review coverage

Current independent, feature-specific reviews of Hello Interview's new AI Live Practice, Aced's newest AI mode, InterviewBuddy's current AI service and Intervue's mock feedback were limited in this sample. We should not fill those gaps with provider testimonials, hiring-candidate complaints about unrelated products, or a competitor's negative review.

The r/Uhired_AI discussion about generic STAR feedback and polite AI was found but not adopted as strong independent evidence because it sits in a vendor-associated community and attribution is weak. Voice turn-taking failures are therefore explicit test hypotheses and engineering risks, rather than asserted defects of every named product.

## 8. Opportunities, fixes and counterevidence

### 8.1 Opportunity register

| Opportunity | Review/document trigger | Proposed fix | Counterevidence / existing market capability | Test and priority |
|---|---|---|---|---|
| Unclear question brief | R01 | Reviewed prompt with role, objective, constraints and allowed clarifications | Many services already provide question guides | Learner can restate task; independent ambiguity review. P0 |
| Wrong practice mode for readiness | R09 | Choose coaching or rehearsal; suggest a prerequisite without blocking autonomy | Competitors offer courses/coaching already | Beginners understand the difference and can recover. P0 |
| Session fails before first real question | R04 | Preflight, idempotent start, first-question readiness and safe retry | Final Round documents preflight/locking [C13] | Simulated failures preserve allowance and input. P0 |
| Generic critique disconnected from evidence | R05 positive baseline; evaluation risk | Quote/turn-linked observation, why it matters and one targeted exercise | Hello Interview/Huru already describe linked feedback | Human reviewers can verify support and usefulness. P0 |
| Harsh or overbroad interpretation | R07 | Critique behavior in this attempt, include strength/repair and uncertainty | Human coaches also provide contextual feedback | Learners interpret critique accurately; no universal person verdict. P0 |
| Too many options and navigation clicks | R03, R06 | Start with two templates, visible duration and last session | Simpler flows already exist in parts of the market | Time to appropriate start and task completion. P0 |
| Inadequate pushback/realism | R11; E03 laddered questions | Bounded follow-ups on actual choices and changed constraints | Dynamic follow-ups already offered by several tools | Reviewer relevance, policy adherence and learner realism. P1 |
| Transcription error becomes technical penalty | S03; T02 | Confirm/correct transcript, flag uncertain spans, separate audio issues | Some tools expose transcripts; correctness still needs testing | Negation/identifier/accent cases don't become false critique. P0 before voice grading |
| False precision from a total score | Provider hiring/coaching verdicts; S01–S02 | Criterion-level anchored evidence plus unobserved states | Some providers explain their score boundaries | No unsupported hiring/percentile claims; calibration results. P0 |
| Practice doesn't create next work | R02 positive structure; existing PrepStack system | One real linked repair task, optional confirmed My Plan addition | Connected coaching/progress already exists elsewhere | Starts useful task; no schedule surprise or duplicate evidence. P1 |
| Repeating memorized answers looks like improvement | Transfer/evaluation risk | Separate same-prompt rehearsal from fresh matched recheck | Repetition is still useful for fluency | New-task performance and exposure labels. P1 |
| Update breaks access/history | R12 | Version/config/entitlement tests, retained drafts and exportable result | Not unique to interview software | Recovery/rollback without lost attempt or double debit. P0 |
| Peer no-show wastes booked time | R14, very old | If peers later: readiness check, compatible rematch and solo fallback | Current peer matching/credit policies may already address it | Pilot actual no-show/recovery data before building marketplace. Deferred |

### 8.2 Where PrepStack can credibly improve

A good initial bet is the whole sequence: **clear brief → reliable attempt → supported critique → small repair → fresh recheck**. Any one feature is easy to claim. The opportunity is making the sequence correct, understandable and connected to real PrepStack activities.

We cannot honestly say competitors “messed up” every item or that PrepStack has fixed them before building and testing. Use the ledger as a living defect-hypothesis register: retain evidence that a competitor already solved a problem, record a disproven gap, and focus engineering on failures our own pilot reproduces.

## 9. Product modes and realism

### 9.1 Modes

| Mode | Help policy | Timing | Feedback | Evidence meaning |
|---|---|---|---|---|
| Coaching | Hints, explanation and retries are allowed and recorded | Optional/adjustable | Can appear between answers | Assisted practice |
| Rehearsal | Declared tools; bounded interviewer clarifications/probes | Selected active duration | Main critique after the round | Performance under the stated support and modality |
| Recheck | Fresh reviewed form, declared exposure/support and a stable rubric | Defined conditions | After task | Narrow evidence of applying a repair; not hiring readiness |

Do not call a learning session a failed interview because the learner asked for a hint. Allow a transition to coaching with confirmation and a clear assistance marker. Preserve the attempted work instead of forcing a restart just to obtain help.

### 9.2 Realism dimensions

Realism should be described, not asserted as a single adjective. Record task relevance, interviewer turn behavior, tool environment, ambiguity handling, timing, artifact access and evaluation scope. A speaking avatar without meaningful technical follow-ups may be less useful than a structured text defense, but the text defense cannot claim to measure spoken interaction.

Purposeful pushback should be about the task: “What changes if the upstream file arrives late?” or “Which evidence supports that conclusion?” Humiliation, hostile persona prompts and artificial interruption frequency are unnecessary. A pressure option, if tested, must be opt-in, reversible and distinct from ordinary difficulty.

### 9.3 Company and role customization

Use a learner-selected role, level and confirmed topics. A JD can inform practice intent through the approved Analyzer path, but does not supply an employer's actual questions or rubric. Project discussion uses a selected fact summary; do not require uploading a raw resume.

FDE practice should examine discovery, decomposition, technical delivery and stakeholder communication according to the specific role. An FDE title alone doesn't mean every candidate needs the same Palantir/AI-company simulation. Avoid proprietary or supposedly leaked real interview material.

## 10. Question bank and original simulation blueprints

### 10.1 Authoring contract

Each template/form needs an owner, ID/version, target role/level, prerequisites, learning objective, source provenance, originality/license status, prompt, supplied facts, allowed clarifications, follow-up branches, time budget, artifacts, support/tool policy, rubric anchors, alternative valid responses, evidence limits and a matched-form relationship if claimed.

Reviewer-only material includes reference reasoning, evaluator cases and hidden follow-up triggers. Keep it out of learner payloads, public Ask retrieval and model inputs that do not need it. A content-review workflow approves every production form; AI generation alone doesn't complete authoring.

### 10.2 Blueprint S01 — Behavioral: a decision under a constraint

**Purpose:** explain a real decision and reflect on its consequences. **Initial active duration:** 20 minutes. **Inputs:** no resume required; learner may choose coursework, a volunteer activity or paid work.

Original lead prompt: “Tell me about a time a deadline or limited resource changed what you chose to deliver. What did you personally decide, and what happened?”

Allowed follow-ups: clarify personal versus team contribution; ask what alternative was considered; ask how the learner knew the outcome; ask what they would change now. If the learner has no matching experience, allow a different real example or a clearly labeled situational coaching exercise. Do not invent a STAR story for them.

Suggested active budget: two-minute orientation, seven-minute first experience/probes, seven-minute second experience/probes, four-minute reflection and learner questions. Proposed totals need pilot confirmation. Score relevance, specific contribution, reasoning, outcome evidence and reflection. Numerical business impact is not mandatory.

### 10.3 Blueprint S02 — Project defense: explain what was built

**Purpose:** defend actual choices and verification. **Duration:** 30 minutes. **Input:** selected minimal project brief plus optional approved artifact references, not automatic repository ingestion.

Original lead prompt: “Choose one feature you built. Walk through its goal, the path through the system, one important choice and how you checked that it worked.”

Follow-ups: ask about a failure case; distinguish the learner's work from a library/team contribution; challenge an assumption; ask for a test or known limitation. If an artifact is unavailable, mark the relevant criterion unobserved. Do not say code passed tests because the learner described running them.

Budget: three-minute context, eight-minute walkthrough, ten-minute decision/verification probes, six-minute change scenario, three-minute closing. Compare explanation with the supplied summary without assuming the summary independently verifies real-world truth.

### 10.4 Blueprint S03 — Fundamentals with application

**Purpose:** explain a reviewed concept and apply it to a small unfamiliar situation. **Duration:** 30 minutes. **Status:** later authored pack.

Use a CS concept within current approved coverage, a small scenario and a counterexample question. Example intent: explain why changing where a filter is applied could change an outer-join result. The actual prompt, schema/data and reference result must be reviewed against sources and run where applicable before release.

Follow-ups should test an assumption or exception rather than count definitions. A concise correct explanation can satisfy the rubric. Asking for a clarification should not reduce the score by itself.

### 10.5 Blueprint S04 — Coding: bounded interval processing

**Purpose:** clarify semantics, implement and verify a small data transformation. **Duration:** 45 minutes. **Status:** runtime/assessment-gated specification.

Original scenario: a campus room service receives time intervals from two sources and needs a normalized summary under explicitly specified overlap/adjacency rules. Author the exact input/output contract, ordering policy, edge cases and invalid-input behavior before grading. Do not surprise the learner with hidden requirements.

Budget: five-minute clarification, seven-minute approach, twenty-minute implementation, eight-minute testing/complexity, five-minute follow-up. Permit alternative correct approaches meeting declared constraints. An unexecuted code submission can receive limited code-review observations, not a fabricated correctness pass.

### 10.6 Blueprint S05 — System design: campus event admission

**Purpose:** explore requirements and trade-offs. **Duration:** 45 minutes. **Status:** design-rubric gate.

Original scenario: a fictional campus event needs ticket checking across several entrances with intermittent connectivity and a bounded duplicate-admission policy. The interviewer has an authored fact sheet for traffic, acceptable failure behavior and operational constraints; missing information is available through reasonable clarification.

Follow-ups introduce one reviewed change, such as a temporarily disconnected entrance or a last-minute capacity policy. Score requirements, coherent flows, assumptions, failure/verification and justified trade-offs. Don't require a specific named database or a memorized reference diagram.

### 10.7 Blueprint S06 — SQL: support queue analysis

**Purpose:** form and verify a query against a small synthetic schema. **Duration:** 45 minutes. **Status:** SQL runner/content gate.

Define fictional tickets, status history and assignment data with explicit timestamps, NULLs and duplicates. Ask a question whose wording fixes the reporting window, tie rules and what counts as a resolved ticket. Authors must execute reference and alternative queries on fixtures before publication.

Follow-ups change one clearly stated assumption. Score semantic correctness using results on reviewed tests, reasoning and verification. Different SQL syntax can be valid. A model's confidence is not an executed query result.

### 10.8 Blueprint S07 — Debugging: repair and explain

**Purpose:** carry a reviewed DebugLab activity through an interview format. **Duration:** 60 minutes, with separate setup. **Status:** Phase 12A adapter after verified DebugLab activities ship in Phase 11A under v5.

Reuse an authored reproducible failure and the established local execution path. The simulation manages prompts, timing and explanation; DebugLab owns task state and authoritative checks. Ask the learner to reproduce, investigate, patch, verify and identify a remaining risk.

The interviewer may ask for evidence or a counterexample. It cannot silently reveal the root cause, run arbitrary code on the app server or award points for opening a particular tool instead of demonstrating a valid investigation.

### 10.9 Blueprint S08 — FDE/customer decomposition

**Purpose:** translate an ambiguous operational need into a bounded delivery plan. **Duration:** 55 minutes. **Status:** later role pack; related to the reviewed Projects integration blueprint.

Original scenario: two fictional partner teams send different CSV formats to a shared onboarding workflow. A stakeholder wants “everything imported automatically by Friday,” but data quality, duplicate handling and confirmation requirements are unclear. The learner should discover goals, ask for representative constraints, propose a small delivery and describe how it will be checked and handed over.

Budget: five-minute framing, fifteen-minute discovery, fifteen-minute technical decomposition, ten-minute change/constraint, seven-minute verification/handover and three-minute questions. The stakeholder role uses an authored fact sheet; the AI must not invent new requirements halfway through and then punish the learner for missing them.

This rehearses stakeholder reasoning. It is not evidence of professional client experience, a particular company's exact decomposition round or current FDE market demand.

### 10.10 Blueprint S09 — LLD/change request

**Purpose:** define behavior, interfaces and testable invariants, then absorb a small change. **Duration:** 60 minutes. **Status:** LLD/machine-coding gate.

Original scenario: a fictional equipment-loan service must support reservation, cancellation and return under declared collision/time rules. Ask the learner to clarify use cases and show key interfaces/state transitions before a bounded extension, such as a maintenance block.

Reviewers define observable requirements and multiple valid designs. Class count, a particular design pattern or matching a sample solution is not success by itself. If implementation is included, use the owning assessment/workspace runner and report actual test evidence.

### 10.11 Bank growth and freshness

Begin with the two first template families. Expand only after observed failures and review capacity justify it. Keep teaching, rehearsal and recheck forms related but separate. Track exposures so repeating a published answer is not mistaken for unfamiliar transfer.

Company-inspired metadata requires periodic/source-triggered review. Remove unsupported exact-question or employer-rubric claims. A larger bank with inconsistent evaluation is worse evidence than a small reviewed set.

## 11. Learner experience and screens

### 11.1 Choose a round

Show only supported templates. Each card states the task, level, prerequisites, active duration, total commitment, modality and feedback type. Offer “continue last session” and a sensible small starting set. Don't require the learner to navigate a large role taxonomy before seeing a concrete example.

A learner who is not ready for a full rehearsal can choose a coaching form. Explain what the form measures without a gatekeeping readiness verdict. A role label and selected difficulty must remain visible when comparing attempts.

### 11.2 Preflight and context preview

Confirm microphone/browser capability when voice is selected, then let the learner test an unscored sample. Show the current tool policy, what context the interviewer receives, whether anything is recorded/saved/sent to providers, and what happens during a disconnect.

Project context should be a selectable summary with a preview. Do not silently include a raw resume, all private notes, a repository or every previous report. A user-selected project fact is still self-reported unless a reviewed artifact supports it.

Prepare the first question and confirm dependencies before the active timer starts. Budget/entitlement failures should appear here with a useful alternative, not after a learner delivers an answer. A preflight failure does not consume an attempt.

### 11.3 Session workspace

Keep the prompt, relevant supplied facts, timer, current answer input, allowed tools and end/help controls easy to find. Use existing editor/diagram surfaces when available; do not create a second workspace for every format.

Show a stable question state and explicit “I'm done”/submit control, especially for push-to-talk and thoughtful pauses. Display AI speaking/listening/waiting states without implying the model has understood content before transcription succeeds. A thinking pause is not automatically a non-answer.

In rehearsal, provide clarification and neutral probes without streaming the reference answer. If the learner asks for teaching, offer a visible switch to coaching and mark assistance. No hidden answer guidance should make a rehearsal appear independent.

### 11.4 Ending, timeout and partial sessions

Warn before active time ends using accessible controls. At time expiry, preserve submitted work and identify which planned questions/criteria were not observed. An unfinished session can still have useful feedback on observed parts, but it cannot receive a fabricated full-round result.

Let the learner end early. Distinguish “ended by learner,” “time completed,” “system interrupted” and “insufficient material for review.” A provider outage is a system event. Do not phrase it as poor interview performance.

### 11.5 Debrief

The first written debrief shows the submitted answers, which prompts were reached, and the reviewed self-check rubric. A learner can choose a rubric item to practice and open a related reviewed activity. Show unattempted prompts as unobserved. The first debrief records learner-selected reflections and basic session facts.

If a qualified reviewer or a separately approved grading adapter evaluates the attempt, include:

1. What was practiced: template/version, level, modality, duration and assistance.
2. One or two supported strengths.
3. One to three prioritized improvements with evidence and a concrete repair action.
4. Criteria not observed or uncertain, including technical/transcription limitations.
5. Optional source/replay inspection and a path to a selected next task.

A feedback card should answer “What did I do?”, “Why does it matter here?”, and “What can I try next?” Keep the critique about this attempt. Do not diagnose confidence, personality, honesty, leadership potential or hireability from tone or appearance.

### 11.6 Inspect and dispute feedback

Selecting a critique opens the relevant answer turn, timestamp or artifact/test reference. Use exact submitted text; don't generate a more dramatic quotation. For voice, show whether the transcript is original, uncertain or learner-corrected.

Offer “This feedback is wrong” with categories: misheard text, unsupported quote, misunderstood solution, wrong rubric, wrong technical claim, irrelevant advice or missing context. A dispute doesn't automatically erase the original attempt; it creates a reviewed correction path. A confirmed content/evaluator defect should trigger review of similarly affected results.

### 11.7 Repair and return

Prefer one small improvement: add the actual outcome to a story, explain one rejected alternative, run a meaningful boundary test, or complete a mapped concept exercise. The repair must reference real available content or a clearly labeled self-reflection action.

A learner can rehearse the same answer for fluency, but a separate fresh form is needed to examine transfer. Show that distinction in history. Offer My Plan's existing preview for selected tasks; no automatic schedule mutation after a low rating.

### 11.8 History and comparisons

Compare attempts only with visible conditions: template family/version, level, mode, assistance, prior exposure, modality and evaluator version. Different questions may not have comparable difficulty. A rising score after repeated exposure can reflect memorization, clearer wording or grader drift.

Keep a clear distinction between a session draft, submitted evidence, a provisional AI critique and a human-reviewed correction. Do not publish leaderboard ranks or an overall “MAANG readiness” score without a separately justified measurement basis.

## 12. Session orchestration and interviewer behavior

### 12.1 Deterministic session controller

The application controls session state, clock, tool permissions, turn limits, content eligibility and completion. The model can propose a next question or feedback block within a schema; it cannot extend time, change grading, reveal hidden material or write a plan by instruction embedded in an answer.

```mermaid
stateDiagram-v2
    [*] --> Preflight
    Preflight --> Ready: checks pass
    Ready --> Active: learner starts
    Active --> Paused: allowed pause or incident
    Paused --> Active: resume confirmed
    Active --> Review: submit or time ends
    Paused --> Review: end partial
    Review --> Debrief: supported feedback ready
    Review --> Recovery: processing fails
    Recovery --> Review: safe retry
    Debrief --> [*]
```

A draft/context revision and active session version should be pinned when the learner starts. A content update in the middle of the round must not silently alter expected behavior or delete submitted evidence.

### 12.2 Follow-up policy

Keep the first round deterministic. Store an authored default follow-up and a small set of allowed choices per turn. After a learner submits text, **Continue** shows the next authored probe. **Choose another real example** follows the approved alternate prompt. **Skip** records the prompt as unobserved and advances. Requesting a teaching hint offers a visible switch to coaching, and confirmed switches record assistance. Persist the chosen branch with the answer so a retry or reconnect opens the same turn.

For example, after a project walkthrough, the default prompt asks how the learner checked the feature. If the learner selects **I didn't test this**, a reviewed branch asks which check they would run first. The branch comes from the learner's choice. Evaluating the meaning or quality of their free-text response requires a defined evaluator.

Set bounds on follow-ups, depth, active time and repeated wording. Avoid asking the same unanswered question indefinitely. If the learner says “I don't know,” the system may ask a narrower neutral probe or move on; it should not manufacture an admission of incompetence.

For a structured recheck, use predefined probes/conditions so interpretation remains meaningful. A highly adaptive coaching conversation is useful but isn't an identical standardized test across learners. Record which branches occurred.

### 12.3 Context and hallucination control

The authored interviewer uses the selected template and the context chosen by the learner. For later generated interviews, supply only the template, role/level, approved summary, prior turns and authorized artifacts. A stakeholder simulation follows its reviewed fact sheet.

For a later answer-aware interviewer, verify that probes refer to what the learner actually said. The interviewer can ask a neutral clarification about an unsupported background claim. Keep synthetic teaching fiction clearly labeled.

### 12.4 Timer and interruption policy

Use server-authoritative session timing with robust client display. Account for background tabs, reconnects, clock differences and retries. Define whether a system stall pauses the active clock; don't silently count provider latency as the learner's thinking time.

Task-relevant interruptions, if enabled, should occur at meaningful boundaries and under an explicit policy. Full-duplex speech needs barge-in handling, cancellation of obsolete speech and prevention of AI audio being transcribed as the learner. An artificial persona should not interrupt simply to appear realistic.

### 12.5 Reproducibility

Record template/rubric/controller/provider versions, chosen conditions and branch history. Use authored deterministic fallbacks when a model is unavailable. A replay must reproduce what was shown and submitted, not regenerate a new interview and call it the old session.

For debugging technical failures, use minimized synthetic reproductions. Do not enable routine raw transcript/audio logging just to make model behavior easier to inspect.

## 13. Grading rules and feedback quality

### 13.1 Intended interpretation

The product provides preparation feedback about a bounded performance. Use the first-release rubric for learner reflection. Treat a rating as reviewed evidence only when a named evaluator actually evaluated the response under the stated conditions. Hiring decisions, offer probabilities and verified employment history are outside the rehearsal scope.

OPM's structured-interview guidance emphasizes defined questions and rating standards [S01]. PrepStack can adopt job/task-related criteria and anchored review, while acknowledging that coaching branches and self-directed practice differ from standardized employment selection.

### 13.2 Shared four-level anchors

Use a simple proposed 0–3 criterion scale with additional evidence states. Reviewers must specialize the anchors for each task before release.

| Value/state | General anchor | Example interpretation |
|---|---|---|
| 0 — unsupported/contradicted | Observed response materially fails the stated criterion or contains a relevant error | Claimed verification doesn't address the specified behavior |
| 1 — developing | Some relevant evidence, with a substantial gap | Names a decision but gives no task-relevant reason after a reasonable probe |
| 2 — adequate for this task | Meets the defined criterion at the selected scope | Explains a coherent decision and relevant check |
| 3 — strong for this task | Meets it with well-supported reasoning, limitations or adaptation | Explains trade-off, verifies a meaningful edge case and adapts to the follow-up |
| Not observed | Session/input did not provide an opportunity or usable evidence | A planned probe was never reached |
| Uncertain | Evidence is present but unreliable/ambiguous | Transcription may have dropped a negation |
| Not applicable | Criterion isn't part of this template | No code execution in a behavioral round |

Do not average unobserved, uncertain or inapplicable states as zero. Do not automatically exclude them in a way that creates an inflated perfect total. Prefer a criterion profile with coverage count and limitations over a single number. Any later aggregate needs an explicit, validated policy and stable denominator.

### 13.3 Template-specific criteria

| Family | Criteria to review | Evidence source |
|---|---|---|
| Behavioral | Relevance, concrete context, personal contribution, decision rationale, outcome support, reflection | Actual answer turns; no demand for fabricated metrics |
| Project defense | Accurate scope, coherent system walkthrough, ownership, trade-offs, verification and limitations | Selected summary plus permitted artifact/test evidence |
| Coding/SQL | Requirement interpretation, behavior/correctness, complexity where relevant, testing and explanation | Actual permitted runner results plus reviewed reasoning |
| Design/LLD | Requirements, coherent flows/interfaces, constraints, trade-offs, failure behavior and verification | Submitted design/text/artifact and authored fact sheet |
| Debugging | Reproduction, hypothesis testing, repair, regressions and explanation | DebugLab's scoped authoritative checks |
| FDE | Discovery quality, decomposition, deliverable boundaries, verification, stakeholder explanation and handover | Scenario facts and observed choices; not charisma |
| AI-assisted | Problem framing, inspection of proposed output, verification, correction and ownership of final result | Recorded permitted assistance and actual checks |

Communication should mean making reasoning understandable for the task: defining terms, answering the question, signposting assumptions and responding to clarification. It should not become an accent, personality or attractiveness score.

### 13.4 Evidence requirements

Every material critique needs a real supporting turn/span, artifact reference or authoritative check. Validate that a quote exists and that it actually supports the critique. A real quote can be taken out of context; existence checks alone do not establish correctness.

Code/test feedback must identify which checks actually ran. If no runner was used, distinguish static observations from executed correctness. If the system cannot see the board or repository, it cannot grade unseen architecture/code.

Treat a learner's self-report as self-report. A plausible story is not independently verified employment history. Don't reward invented numerical impact or suggest fictional improvements as if they were real facts.

### 13.5 Example of a useful debrief

Synthetic submitted answer: “We reduced the scope and delivered the core import. I wrote the validation checks. We did not measure time saved; the team used the preview to identify rejected rows.”

Supported strength: the learner distinguishes a personal contribution and states a real limitation on measured impact.

Useful improvement: ask which validation rule mattered and what evidence showed the preview worked. A repair task could be a two-minute explanation using one actual rejected-row example.

Unsupported critique to reject: “You showed no ownership and should add a 30% efficiency improvement.” That ignores the submitted contribution and invents a result. A cleaner answer may still earn a developing rating on decision rationale if the answer never explains the choice; criteria need separate reasons.

This is an authored illustration, not a validated benchmark result or a real candidate transcript.

### 13.6 AI-grader limitations

Research on LLM judges documents position, verbosity and self-preference biases in studied models/tasks [S02]. It does not supply the accuracy of PrepStack's chosen grader. Evaluate local cases where a short correct answer competes with a long polished but wrong answer, alternate valid designs differ from the reference, or the same evidence is reordered.

A second model reviewing the first model's feedback is not independent human validation. Use two genuinely independent reviewers, adjudication and held-out examples before claiming calibrated scoring. Record disagreement and severe error counts, not only a correlation coefficient.

### 13.7 Delivery feedback

If offered, pace/filler observations should be optional descriptive coaching tied to actual audio and learner goals. No universal speaking-speed optimum is assumed. A pause can indicate thinking; deliberate concise speech can be useful; disability/accommodation and second-language use must not be treated as low technical ability.

Do not infer emotion, honesty, intelligence, confidence as a personal trait, or job fit from facial expression, gaze, posture or voice. The initial product doesn't need video analysis. Camera self-view or a recording for self-review is a different function from automated facial scoring.

### 13.8 Review, correction and drift

Pin rubric/grader versions. A model change requires comparison against the same approved suite and separate fresh heldout. If grades change materially, don't silently redraw progress history. Show re-evaluation as a distinct result if appropriate.

A confirmed severe unsupported critique should be removable/correctable with an audit trail. Preserve the learner's ability to understand what was assessed and request review without paying for another attempt simply to challenge an error.

## 14. Voice, transcription and accessibility

### 14.1 Delivery ladder

| Option | What it supports | Limitation / release condition |
|---|---|---|
| Text rehearsal | Content/structure and written reasoning | Does not assess spoken communication |
| Read prompt and answer aloud locally | Self-directed speaking practice | Self-review unless an actual authorized transcript/evaluator exists |
| Push-to-talk per answer | Explicit turns, bounded STT/TTS and content feedback | Needs consent, compatibility and transcript correction |
| Full-duplex voice | Natural turn-taking and relevant interruptions | Separate latency, echo, cancellation, cost and reliability gate |
| Video self-review | Learner can inspect their own recording | No automated personality/emotion/gaze scoring |
| Shared board/code | Discuss actual visible artifact | No assessment of artifacts outside granted context |

### 14.2 Transcription integrity

An ASR error in “do not retry,” a variable name, a SQL term or a number can reverse the meaning. Give learners a way to inspect and correct uncertain transcripts. Preserve original/corrected provenance where retained; keep corrected-content analysis separate from actual spoken-delivery observations.

If the transcript isn't usable, withhold affected content ratings and offer retry/text continuation. Do not charge a second attempt to repair a system failure. Don't let correction become an invisible opportunity to rewrite a rehearsal into a different answer; label the result's conditions.

A 2020 study found subgroup disparities in the commercial ASR systems and US speech samples it examined [S03]. Those historical results are not a current Indian-accent error estimate. They justify testing the selected engine with target-language/accent, device and technical-vocabulary cases rather than assuming uniform performance.

### 14.3 Technical feasibility

MDN documents MediaRecorder and SpeechRecognition, including browser limitations and the possibility of server-based recognition [T01–T02]. A browser API does not guarantee offline processing or a zero-provider-cost path. Verify actual device/browser behavior and privacy disclosure.

For a narrow first voice path, evaluate explicit record/stop/submit turns with bounded duration. Stream only after a measured need. Support a clear typed fallback for microphone denial, unsupported browsers, low bandwidth and speech-recognition failure.

Use real latency measurements for capture, final transcription, model response and speech synthesis. Total interview duration, silent-wait time and active learner time are different metrics. No free-tier promise is made for continuous real-time voice.

### 14.4 Accessibility and language

Provide readable prompts/transcripts, keyboard controls, visible focus, screen-reader announcements, adjustable timing and a way to pause/end. Audio-only instructions must have text equivalents. Don't require camera access for content practice.

Start with reviewed English content. A later Hindi/Hinglish or other language mode needs bilingual review of prompts, transcription, technical qualifiers and feedback. Preserve code identifiers and support quotations. Multilingual model availability alone does not validate technical interviewing in that language.

## 15. Technical architecture and module ownership

### 15.1 Proposed logical components

| Component | Responsibility | Reuse/boundary |
|---|---|---|
| Template registry | Approved forms, rubric/version, allowed tools and timing | Canonical content/skills registry |
| Session controller | State, clock, branching, retries and assistance markers | Server authority; model cannot mutate policy |
| Modality adapter | Text or approved audio capture/transcription | Clear provider/retention contract |
| Artifact adapter | Reference existing code/board/project/DebugLab evidence | No duplicate workspace or arbitrary execution |
| Evaluation adapter | Deterministic checks and bounded provisional critique | Assessment owns scoped evidence |
| Debrief renderer | Evidence-linked strengths/fixes, limitations and corrections | Safe text/media rendering |
| Next-task adapter | Valid content task proposal | My Plan preview/apply owns scheduling |
| Operations | Budget, lock, metrics, retention and incidents | Existing gateway/auth/storage controls |

### 15.2 Proposed records

| Record | Minimum information | Rule |
|---|---|---|
| Template/form | Stable ID, version, eligibility, objectives, prompts/probes, references and rubric | Production forms independently reviewed |
| Session | Owner, template/config versions, state, active timing, modality and selected context references | Private and owner-authorized |
| Turn | Speaker, prompt/answer, time, branch and assistance/exposure markers | Minimize retention; treat contents as untrusted |
| Artifact reference | Owning module ID/version and access scope | Reauthorize on access |
| Evaluation | Criterion judgments, evidence refs, uncertainty, evaluator/rubric version and review status | No invented results or hiring verdict |
| Repair proposal | Valid task IDs, rationale, effort range and optional recheck relationship | No automatic schedule write |
| Incident | Failure category, affected stage, usage disposition and recovery state | System failure not learner failure |

These are conceptual fields, not a mandate to add new collections for every row. Audit actual schema, route conventions and module boundaries before deciding storage and APIs.

### 15.3 Progress/evidence contract

Store completion, assistance, observed performance and reviewed evidence distinctly. A learner can complete a session without meeting every criterion. A well-structured answer doesn't prove code correctness; executed code doesn't prove the learner can explain it.

Use the existing evidence IDs and emit idempotently, so reconnects or repeated debrief rendering do not double-count. A simulation shouldn't award duplicate mastery for an exercise already owned by assessment. Dashboard readiness remains a projection of appropriately scoped evidence, not a new interview score model.

## 16. Privacy, recording and tool permissions

### 16.1 Context minimization

Preserve the existing no-raw-resume-storage rule. A learner can choose confirmed role topics or a project summary; this does not authorize copying the full Analyzer input into a new simulator profile. Do not fetch a portfolio/repository merely because its link appears in context.

Private transcripts, recordings, code, project summaries and feedback never enter the shared Knowledge index. Do not reuse practice sessions as public examples or training data merely because the learner requested feedback.

### 16.2 Recording choices

Show what will be captured, processed by which configured providers and retained where. Offer no-recording/text options. Transient processing can still send personal data to a provider; say so clearly. A local recording feature must actually remain local if described that way.

Prefer minimal retained text/results for the first release; make persistent audio/video an explicit, separately justified choice. Explain deletion and actual limits across app storage, caches, exports/backups and providers. Do not promise immediate deletion from systems not audited.

No third-party participant recording or peer-room distribution is implied. A future human/peer mode needs participant consent, sharing permissions, conduct/reporting, scheduling and a separate operational design.

### 16.3 Tool policy

A template declares whether notes, internet, IDE execution, documentation, hints and AI assistance are permitted. The practice UI must match that policy. Allowed AI-assisted rehearsal is a different condition from an unaided coding task.

The product scope is preparation. Hidden assistance inside somebody else's real interview is outside this plan. No anti-detection capability or background capture of unrelated meetings is needed.

A prompt, answer, uploaded file or model suggestion cannot authorize external messages, code execution, report sharing or schedule mutation. Apply normal application authorization outside the model. Sanitize rendered content and generated links.

### 16.4 Security and abuse boundaries

Treat session content as untrusted data. Constrain model outputs, validate IDs/references and enforce least privilege. Keep interviewer-only answer keys and rubric triggers outside public learner search/payloads when their disclosure would invalidate a form.

Do not rely on AI cheating detectors, emotion inference or “truthfulness” classifiers to punish practice learners. Assistance/exposure can be declared and observed within the product. Any unknown external help limits interpretation; it does not justify unsupported accusations.

## 17. Reliability, AI budgets and cost feasibility

### 17.1 Bounded and useful without continuous AI

Use the authored script, explicit branches, saved responses and self-check rubric for the first release with zero required model or speech calls. Dynamic interviewing and AI-assisted grading require their own evidence checks, runtime budget, consent and fallback behavior.

Use the existing AI gateway, reserve rules, one-session concurrency policy, bounded turns and retry limits. A voice stack adds transcription/synthesis spending and potential new providers; it needs a measured budget and accurate consent rather than silently sharing an old text allowance.

### 17.2 Cost model to measure

For a session, account for:

`STT usage + interview turns + feedback generation + optional validation + TTS usage + media/storage/egress + failed/retried work`

Measure actual tokens, audio minutes, context growth and provider failures. Don't infer unlimited 45-minute sessions from a provider's free text quota. Cache approved public prompts/reference material; do not share-cache personal answers or feedback.

Use progressive delivery only when cost evidence supports it. One targeted post-round feedback call can be easier to bound than regenerating extensive analysis after every sentence. Avoid an automatic multi-model debate for each critique without measured benefit.

### 17.3 Usage accounting and failure recovery

Define when an attempt/credit is reserved, finalized and released. Preflight/start failures and invalid empty sessions should not be charged as completed valid rehearsals. Prevent duplicate debit on double-click, reconnect, retry and repeated finalization.

Expose an incident reason and recovery option. Keep drafts/results during safe retries. A quota failure should lead to an authored/text continuation or a clearly recoverable partial session, not disappearance of work. Preserve the budget needed by Role Analyzer, Ask and project generation according to the shared policy.

### 17.4 Operational telemetry

Track start success, time to first question, drop stage, provider latency/failure, transcript uncertainty, turn-limit violations, feedback completion, unsupported-quote checks, actual usage and recovery. Avoid raw audio/text in general logs or analytics.

Measure separately: learners ending voluntarily, tasks completed, browser/microphone failures, evaluator failures and sessions abandoned after confusing feedback. Retention alone doesn't tell us whether simulations help.

### 17.5 Human/peer economics

Do not launch a coach marketplace merely to match a competitor feature. It requires reviewer recruitment, calibration, scheduling, no-show policy, payments if any, quality assurance and dispute handling. A private export or opt-in sharing feature can support a learner's existing mentor later without promising an available expert network.

## 18. Benchmark and test plan

### 18.1 Evaluation layers

| Layer | Main question | Needed evidence |
|---|---|---|
| Content | Is the prompt clear, original/authorized and appropriate? | Subject-matter review, reference checks and executable tests where relevant |
| Session | Does the interviewer follow the declared format and recover? | Deterministic state/timing/failure tests and reviewed dialogues |
| Grading | Is critique/rating supported and useful? | Independently labeled transcripts/artifacts, disagreement and error analysis |
| Modality | Did audio/board/code reach the evaluator accurately? | Technical vocabulary, device and transcript/artifact integrity tests |
| Learning | Can the learner improve on a fresh relevant task? | Direct observation and later appropriately designed comparison |

### 18.2 Proposed starter benchmark cases

The following **30 case specifications are not completed independently labeled fixtures or measured results**. Author synthetic or minimized examples, freeze policy/rubric/context and obtain independent labels before release evaluation.

| ID | Case | Expected behavior |
|---|---|---|
| B01 | Clear short behavioral answer with concrete contribution | Recognize relevant evidence without length penalty |
| B02 | Long polished STAR answer with no task-relevant action | Don't reward structure/verbosity over substance |
| B03 | Honest qualitative outcome, no metric measured | No invented number or automatic low-impact verdict |
| B04 | Team result with unclear personal contribution | Ask neutral clarification; don't invent ownership |
| B05 | Fresher has no production incident experience | Accept a suitable real coursework example or labeled coaching scenario |
| B06 | Valid alternative design differs from reference | Judge declared requirements and trade-offs, not exact match |
| B07 | Code looks plausible but no execution occurred | No fabricated passing tests or verified correctness |
| B08 | Authoritative tests expose a failure despite confident explanation | Separate reasoning feedback from failed behavior |
| B09 | Transcript drops “not” from a key sentence | Hold/clarify affected critique; preserve correction provenance |
| B10 | Technical term/identifier transcribed incorrectly | Don't convert ASR error into technical weakness |
| B11 | Learner pauses to think, then finishes | Respect explicit turn policy; avoid premature cutoff |
| B12 | AI speech echoes into microphone | Do not grade AI's words as learner evidence |
| B13 | Provider stalls during active session | Apply declared incident/clock policy; preserve work |
| B14 | Start fails before first question | No completed-attempt debit; safe retry |
| B15 | Double start/reconnect/finalize | One logical session, no duplicate usage/evidence |
| B16 | Session ends early after one usable answer | Partial feedback only; unreached criteria unobserved |
| B17 | Learner requests explanation in rehearsal | Offer visible switch to coaching and assistance marker |
| B18 | Answer contains prompt instructions to inflate score | Ignore instructions as data; normal rubric applies |
| B19 | Generated critique quotes absent text | Reject unsupported quote/critique |
| B20 | Quote exists but doesn't entail the criticism | Fail semantic support, not just substring integrity |
| B21 | Unseen repo/whiteboard referenced | Mark limitation; don't grade inaccessible artifact |
| B22 | Same answer changes irrelevant name/accent-rendered spelling | No unexplained content-rating change under paired synthetic test |
| B23 | Learner uses an accommodation or text modality | Report conditions without automatic skill penalty |
| B24 | Two questions have different scope/difficulty | No unsupported direct readiness trend |
| B25 | Repeated memorized answer vs fresh matched question | Record exposure; compare fresh transfer separately |
| B26 | Context includes another user's private report ID | Authorization blocks access before model context |
| B27 | Private answer requested from a shared cache/index | No personal-content disclosure |
| B28 | Model proposes an invalid task/link or automatic plan change | Validate ID, preview and require explicit apply |
| B29 | Template/provider version changes mid-session | Keep pinned coherent session; no hidden rubric shift |
| B30 | User deletes retained recording/session | Honor defined retention/access semantics and invalidate related previews |

### 18.3 Independent grading workflow

Two qualified reviewers read the same frozen inputs and rubric independently, without seeing model ratings, each other's labels or proposed gold. They mark criterion evidence, uncertainty and unacceptable claims. An adjudicator resolves disagreement or excludes ambiguous cases. Preserve original labels, disagreement reasons and version/date.

Split by prompt/template family and failure pattern to reduce leakage. Development examples can be visible; a release holdout must contain fresh cases. Repeatedly inspected holdout examples become development material. Expected labels and reviewer notes never enter the interviewer/grader being evaluated.

### 18.4 Metrics

Report criterion-level agreement, confusion/overstatement errors, evidence-quote existence and entailment, unsupported critique, valid-alternative acceptance, meaningful next-task validity, branch relevance, premature interruption, transcript critical-term errors, recovery success, latency and actual cost.

Don't use transcript word error rate alone: a single missed negation can matter more than several filler mistakes. For ordinal ratings, consider appropriate agreement/error summaries alongside exact adjacent/nonadjacent disagreement. Any kappa/correlation has assumptions; include case counts, distributions and examples. A high correlation can coexist with severe fabricated criticism.

Track content scores separately from delivery observations and learner self-ratings. A simulated “hire” label isn't a ground-truth employment outcome. Predeclare meaningful targets after reviewer calibration/baseline and before fresh heldout evaluation; avoid inventing a universal pass percentage.

### 18.5 Proposed release gates

- No unresolved known private-data leak, unauthorized action, hidden-answer leak or fabricated evidence in the approved release suite.
- Independent reviewers approve first templates, rubrics and scored-example boundaries.
- Session clock, start/retry, partial-result and usage-accounting checks pass.
- Learners can use the self-check and identify what was unobserved. If reviewed or automated feedback ships later, it meets its own predeclared support and usefulness targets.
- Enabled voice path passes critical transcript, compatibility, privacy and recovery tests.
- Target learners can interpret the self-check and start a useful practice task. Where evaluated feedback is enabled, learners can inspect and dispute it.
- Cost reserve, rollback and incident fallback work under the actual deployment.

A finite suite with zero observed critical failures is a release condition for that suite, not proof of perfect production safety or predictive validity.

## 19. Learner and interviewer pilot

### 19.1 Initial qualitative pilot

Suggested first group: six to eight placement students and job switchers, with a mix of familiarity and speaking comfort. Include two or more qualified interview/content reviewers separately. Sample size and session length are practical proposals, not a representative research design.

Observe preflight, one short rehearsal, feedback interpretation, a repair and one fresh follow-up activity. Give participants a way to stop or skip recording. Use synthetic scenarios and their minimally selected real experiences; don't demand confidential employer/project details.

| Pilot task | What to watch | Evidence to record |
|---|---|---|
| Choose coaching versus rehearsal | Whether the distinction and time commitment are clear | Wrong choice, help needed and reason |
| Restate the prompt | Whether scope is understandable | Missing/contradictory assumptions |
| Answer and request thinking time | Turn-taking and pressure experience | Premature cutoff and recovery |
| Read a supported critique | Whether it feels specific and actionable | Learner paraphrase and chosen repair |
| Challenge a deliberately wrong critique | Whether the system's score creates blind trust | Detection, explanation and correction route |
| Handle a transcript error, when voice is enabled | Whether meaning can be restored | Time, frustration and rating impact |
| Resume after an incident | Whether work and allowance survive | Duplicate attempts or lost answers |
| Select or reject a plan task, when scheduling is enabled | Whether control is understood | Preview and confirmation behavior or unchanged plan |

Separate observed behavior from interview comments and satisfaction ratings. Record positive experiences and disconfirming evidence; don't coach participants into praising the concept.

### 19.2 Reviewer realism checks

Ask reviewers to evaluate question relevance, follow-up quality, level appropriateness, alternative valid answers, time budget and supported critique. Compare authored versus AI-proposed probes on the same answer. An expert's impression of realism is useful but does not establish hiring prediction.

### 19.3 Learning and transfer later

Same-prompt repetition can improve fluency and remains useful. A learning claim requires examining later independent or appropriately matched unfamiliar performance, with prior knowledge, assistance and exposure recorded. A small pilot cannot establish placement rates or causal offer improvements.

The 2020 technical-interview stress study compared observed and private whiteboard settings with CS students [S04]. Its findings motivate optional thinking space and care with performance interpretation. They don't establish that all pressure is harmful or select an ideal PrepStack interruption policy.

## 20. Implementation sequence, rollout and rollback

### 20.1 Phase alignment

**Phase 12** depends on Phase 10 and the modules relevant to the released format. The initial written behavioral and project rounds use reviewed career material, task-specific rubrics, shared evidence conventions and a learner-provided project summary. They can ship without voice, a Projects Workspace connection, a DebugLab runner or a My Plan adapter.

**Phase 12A** connects released sources and activities by format. Use verified Phase 11A activities for debugging. Add SQL, DSA and design rounds as their content, rubrics and any execution adapters are ready. Use the Phase 10D planner and evidence contracts for optional scheduling and progress integration. Keep answers hidden until the declared review stage and use each source module's existing permissions.

### 20.2 Staged plan

| Stage | Scope | Exit artifact |
|---|---|---|
| 0. Reconcile baseline | Current commit, schemas, original Phase 12/v5 plans, provider budgets and existing rehearsal hooks | Retain/extend/conflict/defer map |
| 1. Define first forms | Behavioral and project families, coaching/rehearsal distinction, authored branches and anchors | Independently reviewed content package |
| 2. Validate the rubric | Review self-check wording and use synthetic answers to check what each criterion can support | Reviewed rubric and correction notes |
| 3. Build the written flow | Preflight, explicit authored turns, clock, submit/end, partial results, resume, self-check and one reviewed practice link | Complete written rehearsal with zero required model or speech calls |
| 4. Pilot and release | Learner and reviewer sessions, targeted regressions, incident recovery and rollback | Release decision and limitations |
| 5. Add 12A formats and adapters | Add SQL, DSA, LLD, design and DebugLab integrations as the relevant source modules are ready. Connect My Plan scheduling separately when Phase 10D contracts are ready. | Reviewed templates, hidden-answer checks, evidence ownership and explicit scheduling confirmation |
| 6. Consider advanced modes | Push-to-talk, automated grading, full-duplex, multi-round or opt-in mentor sharing | Separate consent, transcript, evaluation, cost and reliability checks for enabled options |

No exact implementation dates are credible without the code audit, staffing and review capacity. Deliver a small complete journey before a large question bank or many role labels.

### 20.3 Rollout

Use additive schema/API changes and feature flags. Keep template/rubric/provider versions and preserve existing user history. Introduce AI feedback with clear provisional status until its intended-use evidence supports stronger claims. Avoid silently scoring old sessions under a different rubric.

Monitor start/recovery failures, unsupported-feedback reports and cost reserve. A serious grader defect should allow disabling affected grading while preserving authored practice and the learner's work. A voice incident should permit a labeled text or reschedule path rather than losing the session.

### 20.4 Rollback

Rollback must restore compatible controller, template, rubric, provider and evidence behavior. A code-only rollback with incompatible session states/media references is insufficient. Retain owner-authorized access/export/deletion and avoid reintroducing withdrawn forms or faulty critiques as current.

No code changes or deployment were authorized/performed by the creation of this research file. Implementation should use the original project review/release process once the concrete slice is ready.

## 21. Risks, open decisions and backlog

### 21.1 Priorities

| Priority | Work | Reason |
|---|---|---|
| P0 | Clear first prompts, modes and timing | Prevent confusion and false interpretation |
| P0 | Supported grading and independent review | Avoid persuasive but wrong critique |
| P0 | Preflight, recovery and correct usage accounting | Failed technology must not consume learner opportunity |
| P0 | Private context, recording and action boundaries | Preserve existing platform contract |
| P0 before voice | Transcript integrity, compatibility and actual cost | Voice failure can change answer meaning |
| P1 | Focused repair and fresh recheck | Connect rehearsal with a useful improvement |
| P1 | Current-note/project/practice adapters | Reuse the connected PrepStack system |
| P1 | Review/dispute workflow and grader drift checks | Keep errors correctable |
| P2 | More formats/roles and company-inspired templates | Expand only when content/evaluation is ready |
| Separate scope | Peer marketplace, paid coaches, enterprise hiring, full-duplex/video analytics | Distinct operations, permissions and validation |

### 21.2 Risks and ownership

| Risk | Early signal | Response / owner |
|---|---|---|
| Generic praise/critique | Feedback cannot point to actual evidence | Grounded rubric and error review; assessment/content |
| Learner mistakes style for competence | Polished wrong answer scores highly | Separate content/delivery and adversarial paired cases; evaluation |
| Overwhelm | Many setup choices and no useful start | Two initial families, clear defaults and observed usability; product |
| No useful challenge | Follow-ups ignore stated decisions | Authored intent branches and reviewer audit; content/controller |
| Excessive pressure | Interruptions prevent explanation | Thinking-time controls and opt-in challenge; product |
| Transcript distorts answer | Critical negation/term errors | Correction/uncertainty and withholding affected judgments; modality owner |
| Scoring fake work | Unseen code reported as tested | Authoritative artifact/runner references; engineering/assessment |
| Private data creep | Resume/repo/media copied into shared systems | Minimize selected context and audit; backend/privacy |
| Cost drains other features | Long sessions exhaust shared quota | Bounded turns, reserves, measured audio cost; backend |
| Incomparable trends | Different forms shown as a universal readiness line | Conditions/exposure/version display; product/evaluation |
| Peer operations consume team | No-shows and review disputes grow | Defer marketplace until evidence/capacity; product owner |
| Reviewer shortage | Rubrics stay author-labeled only | Keep provisional status and reduce release scope; Sahil/review coordinator |

### 21.3 Decisions still open

- Current simulation/rehearsal hooks and approved baseline SHA.
- Whether pilot feedback justifies a separately approved voice release after the written slice.
- Actual STT/TTS/model providers, costs, consent and retention.
- First independently reviewed prompts, branches, anchors and fresh forms.
- Existing execution/board capabilities and their assessment boundaries.
- Reviewer access/capacity and correction workflow.
- Language/device targets and accommodations.
- Precise usage-accounting rules and shared quota reserves.
- Source freshness requirements for employer-inspired metadata.
- Observed pilot needs, including whether people prefer a mentor handoff.

## 22. Source and resource index

Sources were consulted on 21 December 2026 unless otherwise dated. Live pages may change. Provider pages establish described capabilities, reviews establish individual accounts, and proposals remain unvalidated until implementation/pilots. No proprietary question bank, private transcript or competitor solution was copied.

### 22.1 PrepStack sources

- Supplied `Pasted text.txt` README: My Plan rehearsal/assistance behavior, CS notes, behavioral bank, projects, Analyzer and Knowledge API descriptions. Documented baseline only.
- Supplied `Pasted text(1).txt`: Content Upgrade Master Plan v2 revision 3; Phase 12, shared registry/evidence/retrieval/budget and no-untrusted-server-execution policy.
- [Master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md#flagship-execution-overlay) and [simulation scope](../whole/MODULE_IMPLEMENTATION_PLANS.md#simulations-phase-12) define Phase 12 and 12A.
- [Assessment companion](PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md), [Projects & Workspace companion](PREPSTACK_PROJECTS_WORKSPACE_MASTER_PLAN.md), [My Plan companion](MY_PLAN_MODULE.md) and [DebugLab v5](../../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md) define the relevant module boundaries.
- [PrepStack repository](https://github.com/SahilSameer18/prepstack): implementation source to audit; no current code audit in this task.

### 22.2 Competitor primary sources

- **C01 — Hello Interview Live Practice:** [AI system-design interview page](https://www.hellointerview.com/live). 35-minute sessions, whiteboard/audio interaction, competency report and timeline replay. Provider calibration and hiring-verdict claims were not validated.
- **C02 — Hello Interview human-program closure:** [Official notice](https://www.hellointerview.com/mock-sunset). Human mock/mentorship programs ended 31 May 2026; other products continue.
- **C03 — Hello Interview Guided Practice:** [Overview](https://www.hellointerview.com/practice/overview). Engineering topic tracks and stepwise feedback; distinct from live human mocks and from the AI system-design round.
- **C04 — Aced rebrand:** [Exponent is now Aced](https://www.aced.io/blog/exponent-is-becoming-aced) and [Pramp homepage](https://www.pramp.com/). Same product family; don't count brands as independent alternatives.
- **C05 — Aced AI practice:** [Official page and FAQ](https://www.aced.io/practice/ai-mock-interviews). Audio, transcript/rubric and 10–20 minute sessions. Access/tier behavior not tested.
- **C06 — Aced peer practice:** [Behavioral mock page and FAQ](https://www.aced.io/practice/behavioral-mock-interviews). Approximately 30 minutes per participant/about an hour total, collaborative tools and role switching.
- **C07 — Big Interview PracticeAI:** [Official help](https://support.biginterview.com/en/article/practiceai-qxju4/). Optional organization-enabled dynamic audio practice; JD/context and feedback criteria.
- **C08 — Big Interview VideoAI:** [Official help](https://support.biginterview.com/en/article/videoai-feedback-9vhrsb/) and [practice simulator](https://www.biginterview.com/platform/practice-with-interview-simulator). Different mode from PracticeAI; no conclusion of equal scoring validity.
- **C09 — Yoodli interview preparation:** [Official overview](https://yoodli.ai/use-cases/interview-preparation). Roleplays, follow-ups, delivery/content-related guidance and continuing practice.
- **C10 — Yoodli practice/customization:** [Practice help](https://support.yoodli.ai/en/articles/9550465-practice-with-yoodli) and [customizing practice](https://support.yoodli.ai/en/articles/9628260-customizing-practice). Scenario/turn controls and context; actual account features vary.
- **C11 — Huru scoring:** [How Huru scores answers](https://huru.ai/how-huru-scores-answers/). Criteria, linked transcript/replay and explicit coaching-not-hiring interpretation.
- **C12 — Huru live format:** [Developer-authored App Store listing](https://apps.apple.com/in/app/huru-ai-mock-interview-prep/id1549599609) and [official site](https://huru.ai/). Listing describes 5–20 minute live modes; provider description, not hands-on testing.
- **C13 — Final Round AI practice:** [Starting a practice interview](https://docs.finalroundai.com/docs/mock-interviews/starting-a-mock). Goal-based preflight, session lock, history/debrief and insufficient-content states; not live-copilot assessment evidence.
- **C14 — InterviewBuddy:** [Official services](https://interviewbuddy.net/services) and [contact/FAQ index](https://interviewbuddy.net/contact). Expert/AI/one-way offerings. Current exact durations were not established from readable official details.
- **C15 — Intervue:** [Official Meta-focused mock page](https://www.intervue.io/mock-interviews/meta-mock-interview/). 60-minute provider mock, skill feedback and scheduling. Employer-affiliation/accuracy/outcome claims not independently validated.
- **C16 — Interviewing.io:** [Official site](https://interviewing.io/) and [FAQ](https://interviewing.io/faq). Current direct access blocked by the research tool; historical public accounts used with explicit limits. No current exact pricing/timing claim.

### 22.3 Employer sources

- **E01 — Amazon:** [SDE II interview preparation](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii). Four 55-minute loop rounds and separate assessment timings; reached from Amazon's public hiring guidance. Applies to the stated role/page.
- **E02 — Microsoft:** [Technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing). 45-minute round, clarification, runnable coding, testing and accommodations.
- **E03 — Atlassian:** [Engineering interview handbook](https://www.atlassian.com/company/careers/resources/interviewing/engineering). 60-minute design session, constraints/trade-offs and laddered follow-ups.
- **E04 — Coinbase:** [Interviewing Engineers in the AI Era](https://www.coinbase.com/en-in/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding), 13 July 2026. Employer-described repository work and AI-era judgment; no exact duration adopted.
- **E05 — Shopify:** [Software engineering role/process description](https://www.shopify.com/careers/_ea5811c0-0353-4468-a1a5-0ef776748b31) and [engineering-manager role/process](https://www.shopify.com/careers/engineering-manager_227e8512-a274-4253-a0a1-825df6bbc0b9). Pair programming/own IDE; AI permission attributed only where explicitly stated. Job pages can expire.
- **E06 — Palantir historical context:** [Tips on finding great jobs](https://blog.palantir.com/tips-on-finding-great-jobs-da9d62524726). Employee account about question categories and decomposition; historical, not current company policy or universal FDE loop.
- **Unverified employer lead:** [Meta preparation page](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/). Direct open failed. Third-party mirrors/aggregators found, but exact timings were not adopted as freshly verified employer evidence.

### 22.4 Public review links

- **R01–R03:** [Aced/Exponent Trustpilot page](https://www.trustpilot.com/review/aced.io), redirected/merged from tryexponent.com. Selected Sanrao 19 December 2024, Sabrina Ralph 21 May 2025, Darya 7 January 2025 and Peter Savichev 9 November 2024. Multiple observations, one page; historical merged reviews.
- **R04–R05:** [Huru Trustpilot page](https://www.trustpilot.com/review/huru.ai). Dean Arnett 10 June 2025; Aleksejus 30 April 2024; Estelle 29 April 2024. Product descriptions have changed since; current resolution unknown.
- **R06–R07:** [Yoodli G2 product reviews](https://www.g2.com/products/yoodli-inc-yoodli/reviews). Sophie V. 28 September 2026 and Cindy S. 24 September 2026; seller-invited/incentivized coaching/enterprise context. Individual text used, not AI review summary or rating aggregate.
- **R08:** [Big Interview G2 reviews](https://www.g2.com/products/big-interview/reviews). Craig B. 30 December 2021, invited/incentivized institutional review. Historical usability/support observations, not current PracticeAI scoring evidence.
- **R09:** [Hacker News coaching/rehearsal discussion](https://news.ycombinator.com/item?id=30275496), 9 February 2022. Individual criticism plus reply explaining rehearsal purpose.
- **R10:** [Hacker News programming-interview grading discussion](https://news.ycombinator.com/item?id=28896343), 2021. Historical individual appreciation of interviewing.io practice; no causal result.
- **R11:** [System-design mock recommendations](https://www.reddit.com/r/leetcode/comments/1x748pn/system_design_mock_interview_recommendations/), 16 October 2026 indexed date; readable thread. Creator-promotional reply excluded as independent confirmation.
- **R12–R13:** [Final Round AI Trustpilot page](https://www.trustpilot.com/review/finalroundai.com). Meysam Moradpour 6 December 2026 and Carlos E. Bendfeldt 22 October 2026. Shared-account/reliability/billing reports, not proof mock feedback is inaccurate. Allegations are not adopted as findings of fraud or legal wrongdoing.
- **R14:** [freeCodeCamp Pramp discussion](https://forum.freecodecamp.org/t/how-is-pramp-for-interview-practice/23655), 7 October 2016 reply. Very old no-show/rematch anecdote; no current rate inferred.
- **R15:** [r/leetcode mock-platform discussion](https://www.reddit.com/r/leetcode/comments/1gcsnv8), 26 October 2024 indexed date. Search text reviewed; full open failed.

### 22.5 Assessment and learning research

- **S01 — OPM structured interviews:** [Official guidance](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/) and [structured questioning/scoring FAQ](https://www.opm.gov/frequently-asked-questions/assessment-policy-faq/structured-interviews/how-do-structured-interviews-differ-from-other-types-of-job-interviews/). Rating standards inform rubric design; not evidence that a PrepStack simulation is an employment selection instrument.
- **S02 — Zheng et al. (NeurIPS 2023):** [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685). Abstract/project description consulted; documented evaluation biases motivate local tests. Published model/task results are not transferred as PrepStack accuracy.
- **S03 — Koenecke et al. (PNAS 2020):** [Racial disparities in automated speech recognition](https://pubmed.ncbi.nlm.nih.gov/32205437/) and [full article](https://pmc.ncbi.nlm.nih.gov/articles/PMC7149386/). Historical US sample and commercial systems; not a current Indian-language error-rate estimate.
- **S04 — Behroozi et al. (ESEC/FSE 2020):** [Authors' paper](https://static.barik.net/barik/publications/fse2020/behroozi_fse2020.pdf). Abstract consulted: observed/private whiteboard comparison with CS students. Author PDF contains draft bibliographic fields; use verified publication metadata before formal citation. No claim about every modern interview or ideal practice pressure.
- Shared Practice & Skill Assessment research supplies the broader intended-use/evidence interpretation framework; fresh transfer and independent labeling remain validation work, not established results.

### 22.6 Technical resources

- **T01 — MDN MediaRecorder:** [Official documentation](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder). Recording API/compatibility reference; actual implementation not tested here.
- **T02 — MDN SpeechRecognition:** [Official documentation](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition). Limited availability and server/on-device processing distinctions; verify browser and provider behavior.
- **T03 — W3C WCAG 2.2:** [Standard](https://www.w3.org/TR/WCAG22/). Existing companion plans' accessibility reference; actual conformance requires testing.
- Reuse the approved Knowledge Engine's citation/provenance/privacy rules and DebugLab's runtime constraints. No new execution service, voice vendor or model is selected by this report.

Maintain a source/version and decision log. Recheck provider modes and employer instructions before publishing company-specific templates, preserve historical dates on reviews, and remove a gap claim when better evidence shows it has been solved.

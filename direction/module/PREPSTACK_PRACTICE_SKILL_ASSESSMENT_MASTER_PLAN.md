# PrepStack — Practice & Skill Assessment Master Plan

## Current execution and refinement boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

**Version:** 1.1 | **Research date:** 21 December 2026
**Owner:** Sahil / PrepStack | **Status:** Research and proposed implementation specification
**Purpose:** Build trustworthy evidence for learning and for the existing My Plan scheduler.
**Companions:** [Master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md), [Roadmaps](ROADMAP_MODULE.md) and [My Plan](MY_PLAN_MODULE.md).

> Help a learner attempt a meaningful task, understand the outcome, improve, and demonstrate an appropriately scoped skill again. Every claim should say what was assessed, under which conditions, by which method and how recently.

## Contents

1. Decision, scope and current baseline
2. Research method and evidence limits
3. Competitors: practice, assessment and interface patterns
4. Public review evidence and gaps
5. Assessment principles and learning research
6. Product requirements and MVP scope
7. Learner journeys and screen specifications
8. Assessment blueprint and item authoring
9. Scoring, evidence and feedback policy
10. Diagnostic and next-practice selection
11. Original worked examples and QA fixtures
12. Architecture, data and integration contracts
13. Execution options, reliability, privacy and cost
14. Implementation sequence and migration
15. Testing and real-learner validation
16. Metrics, release decisions and unresolved questions
17. Source and resource index

---

## 1. Decision, scope and current baseline

### 1.1 Product recommendation

Create one shared practice and assessment layer across existing learning content. Give learners guided practice, independent checks, delayed checks on matched variations, and clear feedback. Publish typed evidence to the shared contract and propose next activities through the existing My Plan flow when its adapter is ready.

**First release.** Assess one narrow DBMS outcome using the relational indexes lesson proposed for the Backend roadmap pilot. Teach learners to reason about when an index helps a given query, using an explicit database version, schema, data and query plan. Author a guided example, an independent task and a fresh follow-up. Use reviewed feedback and existing quiz or local practice surfaces where they fit. Keep this flow free of required AI calls and hosted code execution.

My Plan is the central coordinator. Assessment supplies observations and eligible activities; My Plan owns time, feasibility, review slots, preview and confirmation. Roadmaps own skill requirements and prerequisites. Neither a good quiz result nor a completed sheet automatically proves role readiness. Assessment usefulness comes from the quality of tasks and feedback, not the size of a question bank.

### 1.2 Documented baseline — retain and extend

The supplied README and current planning documents were read for this report. The GitHub repository URL could not be retrieved through the research tool; no current commit, running deployment or tests were audited. “Documented” below means present in those supplied sources, not independently verified implementation behavior.

| Documented existing asset | Extension | Protection |
|---|---|---|
| Five DSA sheet trackers, external question links, difficulty/filter/search and progress sync | Add attempt support/exposure/outcome and original scoped checks; reuse problem identity | No sixth duplicate sheet, no copying external statements or solutions, preserve completion history |
| 64 CS note sections across DBMS, CN, OS, OOP and System Design; five-question quizzes | Inventory quiz IDs, item quality and answer exposure; add reviewed parallel checks gradually | Old quiz completion remains history; don't relabel it implementation mastery |
| My Plan deterministic generator/adjuster, pace, capacity, fixed review ladder and catch-up | Consume evidence and offer a relevant next check within existing allowances | One scheduler; no automatic date/scope mutation; preserve preview/confirm and stale checks |
| Existing DSA outcome, notes-quiz score and reported practice | Map to the common evidence schema with accurate provenance | Self-report remains labeled; no unsupported verification |
| Optional learning practice and uninterrupted rehearsals | Launch appropriately scoped check from Today; return outcome idempotently | Count activity minutes once, preserve partial parts and locked sessions |
| Role Analyzer uses a closed skill list and resume evidence match | Map user-confirmed requirements to skills and checks | Resume match is not demonstrated skill; do not use raw resume by default |
| Project ideas, roadmap checkpoints, behavioral bank | Future reviewed project/defense tasks and role-based practice | Idea generation is not assessed project delivery; future modules gated |
| Shared content/skill registry, prerequisite DAG and evidence contract in upgrade plan | Use canonical IDs, versions, author/reviewer metadata and adapters | No competing taxonomy, vector store, scheduler or AI budget authority |

The upgrade plan says the Knowledge Engine's deployment status is unverified, and DebugLab and language-independent Backend Engineering have their own phases; standalone simulations (12/12A) and the JS/TS curriculum (13) are removed. This report does not assume they are live. Existing reviewed content is preserved; corrections have versioned history. Task counts in this report are proposed pilot scope, not additions already written.

### 1.3 Intended audience and boundaries

Primary learners: Indian campus-placement freshers, learners preparing for SDE roles, working engineers returning to interviews, and users following approved role roadmaps. Make language plain, steps resumable, access affordable, and environment requirements clear. Specific company formats require dated employer evidence before publication; no universal “MAANG-ready” cutoff.

First purpose is formative learning and planning. A later timed rehearsal can approximate a particular format with explicit conditions. Hiring certification, proctoring and employer selection are separate products requiring much stronger validity, policy and operational support. Do not publish candidate rankings or a universal employability percentage from these checks.

---

## 2. Research method and evidence limits

### 2.1 Sources and interpretation

Reviewed official public product pages, public practice interfaces, assessment/help documents, selected learner discussions and research on testing, feedback and transfer. Competitors were selected for relevant behaviors, not ranked by traffic or market share. Ten products are compared; CodeSignal's learning and hiring-assessment surfaces are distinguished. HackerRank's Prep Kits, Certify and legacy single-skill certification documentation are also distinguished.

Labels used throughout:

- **C:** provider documentation/public page; establishes advertised or shown behavior, not effectiveness.
- **R:** public learner report/opinion; unverified identity or affiliation, not a representative sample.
- **S:** research or professional assessment standards; evidence is context-dependent.
- **P:** PrepStack proposal; must be tested against the actual product and learners.
- **B:** supplied PrepStack baseline documentation; code/deployment confirmation pending.

No premium subscription was purchased or authenticated competitor session tested. Some Reddit full-page opens failed; search-retrieved discussion text remains explicitly labeled. Crawl snapshots and product editions can differ. Current exact tier entitlements, execution details, private diagnostics and algorithm accuracy remain unverified unless stated. Empty searches do not establish absence of reviews or features.

### 2.2 Questions used to assess each comparator

What does the learner see before an attempt? Are goals, language, constraints and examples clear? What help is available and how is it recorded? Does passing tests mean only this submission or a broader skill? What happens after a failed test, valid alternative approach, lost connection or disputed grade? Is there a genuinely different later check? Can a learner return to the plan with an understandable next step? How much of the practice is free and accessible? Which of those questions could public evidence actually answer?

### 2.3 Review selection

Targeted searches included product-specific practice/feedback reviews and cross-product difficulties with hidden tests, pattern memorization, unfamiliar tasks and AI-assisted environments. Positive, negative and mixed accounts were kept when relevant. Self-promotion and provider replies are flagged. Do not infer complaint prevalence from votes, number of snippets or search rank. One discussion thread is one source even when it has several comments. Dates refer to posts/comments where search supplied them; some threads contain later responses.

This report analyzes competitor feedback, not PrepStack customer feedback. No first-party usage analytics, interviews, tickets or product-session observations were available.

---

## 3. Competitors: practice, assessment and interface patterns

### 3.1 Comparison matrix

| Product / official evidence | Public display and workflow | Useful design lesson | Limit or question to validate |
|---|---|---|---|
| **LeetCode** [C01–C03] | Explore chapters and quizzes, coding problems with prompt/editor, Run on editable examples, Submit on system tests, results | Distinguish trial runs from evaluated submissions; connect concepts to implementation | Acceptance proves tests passed under that task/environment, not independent transfer. Current help does not establish a universal personalized evidence-to-calendar loop |
| **NeetCode** [C04] | Curated practice lists, Core Skills implementation exercises, topic/difficulty groups and solved counters | Implement fundamentals as well as solve topic problems; familiar low-friction lists | Solved status alone says little about help/exposure; premium pedagogy and adaptation not fully tested |
| **AlgoMonster** [C05–C07] | Foundation/core-pattern progression, explanations and templates; Speedrun selects techniques/templates via MCQs rather than coding | Low-cost pattern checks can accompany implementation; guide beginners to foundations | MCQ recognition is a distinct observation. Independent diagnostic validity and scoring algorithm not established in this research |
| **takeUforward** [C08] | DSA practice list with topics, patterns, company filters, resources and progress; broader learning/planning integration advertised | Relevant direct competitor for placement prep; integrate practice with existing sheets | Company tags/counts are not verified interview probabilities; quality/coverage of tests and mastery model not established |
| **CodeSignal** [C09–C12] | Learn: guided practice/Cosmo; assessment practice: format/IDE familiarization; GCA: timed prompt and IDE with assessment report | Separate learning support, format familiarization and defined assessment conditions | Employer screening score is not a generic learning-state model. Its score/subskills have specific documented interpretations; do not reuse its scale |
| **HackerRank** [C13–C15] | Prep Kits combine role practice + tutor, mock tests, AI interviews and certification; Certify documents tutor restrictions during assessment | Make modes and permitted support clear; graded result should lead to feedback | Some OA complaints concern employer-authored tests. Do not attribute every problem to practice product. Tier and product rules differ |
| **Hello Interview** [C16–C17] | Stepwise design/practical tasks, narration, rubric-like feedback; local-repo and browser AI-coding formats documented | Assess reasoning and decisions on learner's own work; accept alternate approaches | Provider feedback quality and hire/no-hire judgments not independently validated. PrepStack should not predict employer verdicts |
| **GreatFrontEnd** [C18–C19] | Filtered JS functions/UI/algorithms, quiz and design practice; browser coding, solutions/test cases, resume/progress | Role-specific tasks extend beyond generic DSA; task instructions and tests matter | Surface complexity and support burden need validation; counters on public get-started page may be illustrative, not current user's data |
| **Exercism** [C20–C22] | Local CLI or browser exercise, tests, immediate analyzer feedback, optional human/private feedback and iteration | Separate code correctness, quality advice and human judgment; label method and support queue | Mentor response varies with queue; don't make optional feedback a critical progression blocker |
| **DataLemur** [C23] | Search/filter SQL and data questions by category/difficulty, per-question context and examples | SQL should have explicit data, output semantics and multiple valid queries | Public company associations aren't proof of current hiring coverage; statement/result correctness still needs independent author QA |

A “not established” gap is not a claim that a competitor lacks the feature. No head-to-head learner-outcomes experiment was run. These are relevant reference products, not a validated global top-ten ranking.

### 3.2 LeetCode / NeetCode / TUF: preserve familiar entry, improve interpretation

The simplest entry is a clear task list with difficulty, status, expected effort and one Start action. LeetCode's help distinguishes custom/example Run from Submit against all system tests [C02]. NeetCode's public Core Skills includes structure and algorithm implementation [C04]. TUF exposes topic/pattern/company filters [C08]. PrepStack already has external sheet links and progress: retain that navigation and add an attempt layer around it.

A completed external problem may be self-reported; an accepted submission may have followed a solution; a repeated problem may test recall rather than transfer. Ask a small number of neutral questions on return—help used, seen before, outcome—and show that provenance. Don't force a lengthy reflection form after every easy task. Hide pattern labels by default in an independent check when pattern recognition is the measured outcome; guided practice can show them.

### 3.3 AlgoMonster: pattern selection versus implementation

Speedrun explicitly uses multiple-choice technique/template questions instead of writing code [C06]. This is a useful efficient exercise with limited scope. PrepStack can use a short discrimination task after examples, then require implementation or a fresh explanation to assess broader application. Correct option selection doesn't by itself demonstrate code construction, verification or time complexity reasoning. Marketing claims that patterns cover any interview question are not adopted as technical guarantees.

The supplied upgrade plan previously references AlgoMonster diagnostics. Public research in this pass supports progression, pattern practice and Speedrun; it did not establish a validated diagnostic instrument or current private diagnostic behavior. Treat those earlier references as unverified until directly inspected.

### 3.4 CodeSignal and HackerRank: learn from format, bound claims

CodeSignal documents its current GCA as four questions in 70 minutes and allows questions in any order [C09]. The current reporting scale is 200–600; its documentation explicitly says subskill proficiency is directional and not for hiring decisions [C10]. This is provider-specific scoring, not a target scale for PrepStack. Older public complaints using 800-era scores belong to historical editions.

HackerRank Prep Kits document role practice with tutoring and separate mock/certification stages [C13]. Certify describes AI tutor availability during practice rather than certification [C14]. These product distinctions support explicit modes. Their integrity restrictions are not a requirement for ordinary PrepStack learning. Tabs, pasting, accessibility tools and slow typing are not valid automatic evidence of cheating or lack of knowledge.

### 3.5 Practical feedback references

Hello Interview advertises stepwise, rubric-based feedback across design and practical tracks [C16]; its AI-coding guidance includes both local work and browser formats [C17]. GreatFrontEnd presents JS/UI tasks, tests and quizzes [C18–C19]. Exercism explicitly separates immediate automated analysis from mentor/private feedback [C21]. Together these suggest useful practice should include reasoning, implementation, tests and explanation, with evaluation method visible. Do not collapse multiple forms into an unexplained score.

For SQL, the source table, dialect, NULL behavior, ordering and duplicate semantics determine correctness. A tidy query is not evidence until expected behavior has been checked against adequate fixtures. DataLemur is a workflow reference [C23], not a source to copy company-branded tasks from.

### 3.6 Later direct UX audit

Before major UI changes, inspect permitted free/public demos or authorized accounts using the same protocol: choose a task, request a hint, attempt an alternate solution, fail an edge case, retry, resume after disconnect and find next practice. Record what is observable, version/date, tier, keyboard behavior, mobile/laptop layout, explanation/appeal and failure recovery. No premium behavior should be invented from screenshots. Use original PrepStack layout and content.

---

## 4. Public review evidence and gaps

### 4.1 Evidence register

These are anecdotal experiences and advice. They do not establish product-wide defects, learning efficacy or frequency. Keep provider/product context in every interpretation.

| ID / source and date | Report, paraphrased | Interpretation and caveat |
|---|---|---|
| **R01** AlgoMonster/NeetCode recommendations, Oct 2024 | Returning learner asks for structure; commenters praise pattern explanations and curated practice before more questions | Positive support for progression and “why”; identities/paid use not verified; not diagnostic validation |
| **R02** NeetCode Pro value discussion, Dec 2024 | Learner wants systematic study; some purchasers praise organization but say free walkthroughs already provide much of the useful material | Value opinions, historical price; supports making the first useful practice loop accessible, not a claim content is ineffective |
| **R03** Hello Interview premium discussion, Jan 2025 | Commenters value feedback on their own design; one praises handling an alternative to reference solution | Positive, self-selected reports; AI-feedback accuracy and transfer improvement not measured |
| **R04** GreatFrontEnd review thread, comments 2025–2026 | Mixed praise plus complaints about busy UI, thin instructions, tests/support; product-associated replies acknowledge issues and describe changes, including removing premium ads | Includes response context, no assumption defects persist; one thread, not multiple independent studies |
| **R05** HackerRank unclear assessments, May 2025 | Respondents report ambiguous edge conditions and little useful debug feedback; alleged inputs outside stated constraints | Employer/custom OA context, allegations unverified; create author QA and feedback test cases, don't accuse all HackerRank practice |
| **R06** HackerRank hidden cases question, Nov 2023 | Learner passes visible tests but struggles to understand hidden failures | Real learning need; hidden tests can legitimately test edges. Avoid copying advice about bypassing test secrecy; use authored teaching feedback |
| **R07** CodeSignal fairness thread, Nov 2022 | Sarcastic title praises fairness while body complains of score variation across sittings | Historical score/edition; title is not positive endorsement. Task variation and ability both possible; no psychometric conclusion from anecdote |
| **R08** CodeSignal unverified result, July 2026 | Candidate claims a genuine attempt was not verified and describes frustration with response | One-sided report; actual reason/accuracy not known. Relevant to transparent status and review process, not evidence to reverse integrity verdict |
| **R09** CodeSignal AI-assisted assessment thread, 2025–2026 | Participants describe crowded laptop layout, an AI assistant freezing and session restoration after refresh | Full-page corroborates existence of comments, not underlying defect/current status. Supports resizable workspace, reliable recovery and infrastructure-error state |
| **R10** CodeSignal Learn, Feb 2024 | Early learner calls gamified practice enjoyable across topics | Positive early experience, much thread concerns invites; no delayed-learning outcome or present feature validation |
| **R11** Exercism Go experience, Oct 2021 | Comments discuss old slow mentoring progression; later comment clarifies optional mentoring no longer blocks learning | Historical behavior must not be reported as current. Current docs independently describe immediate/mentor feedback differences |
| **R12** LeetCode review-system discussion, Apr 2026 | Learner using spaced reviews feels they recall code rather than derive approach | General study behavior, not specifically NeetCode defect; test fresh matched forms and reasoning |
| **R13** SQL practice difficulty, Oct 2022 | Learner using DataLemur/StrataScratch struggles moving to medium/hard; creator suggests foundations and pattern experience | Beginner bridge opportunity; creator advice promotional/affiliated, not independent effectiveness proof |
| **R14** Remembering solved problems, Dec 2025 | Learner says short notes on reasoning/complexity and planned revisits helped | Self-report, no comparison/control; offer brief reflection and delayed check rather than assume measured benefit |

Full-page opens succeeded for R03, R04 and R09; others were reviewed through search-retrieved text in this pass. URLs in section 17 let future reviewers re-open sources. No direct current TUF practice-evaluation review set or robust AlgoMonster negative-review sample emerged in targeted searches. Do not manufacture balanced sentiment or infer no problems. Sparse evidence itself is an open research gap.

### 4.2 Gap → requirement → validation

| Gap / source | Proposed requirement | Concrete validation |
|---|---|---|
| Structure helps but “more problems” can feel directionless [R01–R02, R13] | Small goal-linked practice sequence, prerequisite bridge, transparent next action | Returning learner can choose appropriate first step and explain relevance without moderator |
| Feedback on own answer is valued [R03] | Criterion-level feedback quoting the learner's actual reasoning/work | Reviewer checks each feedback claim against evidence; valid alternative approaches accepted |
| Visible tests pass, hidden fail [R05–R06] | Separate run/submit, show failure category, representative counterexample in learning mode and actionable next step | Deliberately flawed solution yields correct, non-misleading feedback; infrastructure errors never become skill failure |
| Misleading sense of mastery [R12, R14] | Seen/exposure and support tracked; fresh form after delay | Same-item success does not automatically mark transfer; held-out form tests intended concept |
| Test edition/task variability [R07] | Versioned task families, scoped reports, no unvalidated longitudinal score comparisons | Changing form/dialect/rubric leaves prior result interpretable; comparison eligibility checked |
| Confusing integrity verdict [R08] | Explicit evaluation conditions and status; learner correction/report path | “Could not evaluate” and “infrastructure failure” distinct from incorrect, no unsupported cheating accusation |
| Workspace overload / reliability [R04, R09] | Focused attempt surface, collapsible context, recoverable drafts/session | 1366×768 laptop, zoom/keyboard, disconnect/reload and degraded AI tests |
| Human review availability [R11; C21] | Optional review with pending status, keep learning possible | No blocked whole track waiting for volunteer; no promise of instant human response |
| Value of free resources [R02] | Working free core loop; no required paid AI or subscription to external exercise | New learner can complete a meaningful authored check and see useful feedback at zero external cost |

### 4.3 What is distinctive enough to pursue

Many competitors already have quizzes, judges, tutors, review and practical tasks. PrepStack can differentiate through a coherent link between **goal → scoped task → interpretable evidence → useful feedback → feasible next practice in My Plan**. The exact bundle's advantage remains a hypothesis until tested. Do not market uniqueness based on a feature absent from public documentation.


## 5. Assessment principles and learning research

### 5.1 What a result may mean

Assessment standards emphasize evidence for the *intended interpretation and use* of a score [S01]. A task result used to choose a next lesson needs different validation from a hiring decision. A fair interface should avoid unrelated language complexity, confusing instructions or device friction becoming the main reason for poor performance. This report uses those principles as design guidance, not a claim of formal standards certification.

| Observation | Supported statement | Unsupported leap |
|---|---|---|
| Correct choice on a pattern MCQ | Selected appropriate technique among these choices | Can independently discover/implement it |
| Original code passes defined tests | Passed stated suite in stated environment/method | Correct for all inputs or authored without help |
| Explained an invariant against rubric | Demonstrated these reasoning criteria on this task | All reasoning across that skill is mastered |
| Repeated earlier problem successfully | Recalled/applied previously seen work | Transfer to unfamiliar task |
| Fresh matched variant solved with recorded support | Applied selected concept in this bounded new form | Guaranteed future interview success |
| Project artifact exists | Artifact submitted; specific checked requirements met | Learner independently authored/understands every line |
| Quiz correct but failed implementation | Recall and application results differ | Prior result must be erased or learner “cheated” |

### 5.2 Learning implications

Research synthesis favors practice testing and distributed practice in many settings [S02]. Feedback research supports actionable, specific information shaped to the task and learner; timing and detail are context-dependent [S03]. Retrieval can support transfer, but not automatically for every task or context [S04]. IES guidance supports spacing and alternating worked examples with problem solving, reducing scaffolding as learners develop expertise [S05].

Translate this into a cycle: explain/worked example → supported attempt → independent scoped check → feedback → delayed matched check. This cycle is a proposal informed by the research; it has not been validated as an optimal technical-interview protocol. Avoid magic review intervals, universal time limits and “90% mastery” claims.

### 5.3 Integrity without punitive learning

In guided practice, asking for help is expected. In an independent check, show allowed references and disclose that outcome independence is partly self-reported without proctoring. Track help explicitly used in PrepStack and ask about outside help neutrally. “No in-app hints opened” is an observation; “no external help used” is a declaration; neither proves independent authorship.

Do not classify tab switching, paste, language fluency, typing speed or device choice as cheating. Don't use face/voice recordings or opaque behavioral surveillance in MVP. AI-assisted practical work can become a later separate mode with its own outcomes: verify generated output, test, explain and modify. It must not be compared as unaided coding. If allowed-support policy changes mid-attempt, preserve work, mark conditions changed and let learner restart or continue as guided practice.

---

## 6. Product requirements and MVP scope

### 6.1 Core modes

| Mode | Purpose and support | Evidence policy |
|---|---|---|
| **Explore / warm-up** | One public example, short untimed activity, no saved personal history without account | Explain what is and isn't assessed; guest transient result |
| **Learn & practice** | Notes/examples, visible skill tags, progressive hints, retries | Guided observation, support recorded; no claim of unaided performance |
| **Check a skill** | Explicit narrow outcome, no revealing tags if recognition measured, optional timed condition | Record exact task, support, exposure, evaluator and response; scoped evidence |
| **Revisit / transfer check** | Delayed parallel form, uncued where appropriate, same or modestly changed context | Distinguish near transfer from broader practical transfer; family/exposure checked |
| **Rehearsal (later)** | Selected tasks under explicit time/rules, uninterrupted block in My Plan | Format practice only, no universal readiness or employer pass prediction |

A review is scheduled work in My Plan, not a sixth mode with another calendar. The reviewed task can use any appropriate mode. Existing quizzes remain accessible even if pilot checks aren't ready.

### 6.2 First outcome and expansion candidates

The first outcome is relational index reasoning. Teach filtering and basic query-plan reading as prerequisites. Have the learner explain a reviewed example, make an independent choice on a different query, and later apply the same reasoning in a fresh case. Evaluate their reasoning within the stated database and data assumptions and accept justified alternatives. Keep the follow-up prompt out of guided feedback. The lesson, fixtures and rubric still need to be authored, executed and independently reviewed.

The eight outcome families below are candidates for later batches. Four families would mean up to 16 items, and eight would mean up to 32, using four forms per family. Both counts are authoring estimates for expansion. Choose later batches based on the first outcome's findings and review capacity.

| Family | Narrow outcome | Suitable forms and evaluation |
|---|---|---|
| DSA: array boundaries/invariants | Track valid range and handle empty/single inputs | Deterministic trace + rubric + local/external implementation report |
| DSA: dictionary counting | Maintain counts and handle repeated/missing keys | Trace/dry run + original small implementation task |
| DSA: binary-search boundary | Define predicate/invariant and first/last qualifying index | Deterministic trace + explanation + matched variation |
| DSA: stack state | Trace push/pop state and detect invalid operation | Trace + correct construction/explanation |
| DBMS: SQL join semantics | Preserve unmatched rows, account for NULL and duplicates | Fixed-data output check + local SQL fixture + reasoning |
| DBMS: transaction reasoning | Explain a specific interleaving/anomaly and remedy within stated assumptions | Trace and accepted-alternatives rubric; database/isolation specified |
| OS: process/thread behavior | Reason about defined shared/private state in a small scenario | Reviewed scenario and short explanation; no unsupported platform assumptions |
| CN: HTTP caching | Apply stated cache directives in a bounded request scenario | Header trace and rationale; source/date/version reviewed |

Use existing content as teaching references after quality checks. Independent forms and delayed forms require original/authorized prompts. Language-specific implementation evidence is limited to the language/runtime checked. A learner using another language can report practice with accurate limitations. Full SQL/machine-coding, DebugLab and language-independent backend activities follow their own release gates rather than appearing as placeholder “live” assessments. Removed Phases 12/12A/13 supply no activities or dependencies; existing module-local self-review remains.

### 6.3 Requirement traceability

| ID | Requirement | Observable acceptance |
|---|---|---|
| AS01 | Clear task contract | Skill, mode, expected effort, environment/support and outcome scope before Start |
| AS02 | Minimal start friction | Guest can try one meaningful free task; login to save follows existing policy |
| AS03 | Preserved attempt history | Retry creates new attempt/iteration; never silently overwrites evaluated work |
| AS04 | Typed evidence | Recall, implementation, transfer and defense separate; completion retained |
| AS05 | Trustworthy feedback | Correctness and advice identify method; claims cite actual task/response evidence |
| AS06 | Valid alternatives | Rubric supports multiple correct approaches; report/appeal path |
| AS07 | Held-out variants | Exposure family and feedback tracked; leaked form no longer considered held out |
| AS08 | Honest operational states | Failed execution/network/AI is not an incorrect skill answer |
| AS09 | Unified planner | Suggest next activity with effort/reason; existing preview/confirm owns calendar |
| AS10 | Time/accessibility control | Untimed learning, declared timing conditions, keyboard and laptop/mobile behavior |
| AS11 | Safe cheap operation | Deterministic core with no LLM calls; no untrusted server code execution |
| AS12 | Versioned content/evaluator | Historical result interpretable after correction or rubric change |
| AS13 | Private ownership | User access/deletion policies include attempts, artifacts and evidence |
| AS14 | Feedback useful in practice | Learner can explain failure and make meaningful next revision without being handed solution immediately |

### 6.4 Explicit exclusions from MVP

No custom cloud judge, general code-execution endpoint, proctoring/certification, universal score, elaborate IRT/BKT/knowledge-tracing model, mandatory AI tutor, scrape of question banks, automatic grading of all open text, forced diagnostic, fully automated project authorship verification or rank leaderboard. These exclusions follow the current architecture and cost constraints. Add complexity only when a measured need and evaluation evidence justify it.

---

## 7. Learner journeys and screen specifications

### 7.1 Practice hub

Use existing PrepStack navigation and design system. One Practice entry can aggregate existing sheets, notes quizzes and new approved tasks, rather than duplicate them. Offer goal-linked “Continue”, “Check a skill”, “Review due” and a searchable task list. Each task card shows one meaningful outcome, form/type, expected effort, support mode, source/evaluation status and availability. Company tags are optional context, never interview probabilities. Unknown duration is labeled rather than guessed.

If no My Plan exists, practice is still possible. Offer to add an activity through plan preview after result. If a plan exists, prioritize its current task; avoid competing recommendation panels. Notes and roadmap entry points can open the same canonical activity.

### 7.2 Before attempt

```text
CHECK A SKILL
Binary-search boundary · Reasoning and trace
About 8–12 min · Untimed by default

You will trace a short algorithm and explain an invariant.
This does not test a full coding interview.
Allowed help: none for this check; switch to guided mode any time.
Freshness: no previous attempt in this account; tell us if seen elsewhere.

[Try a warm-up]                        [Start check]
```

Times are proposed author estimates to calibrate, not measured user-duration promises. Say “new in your history” rather than guaranteeing the learner has never encountered it. Exact prerequisites listed, environment tested before timer if timing exists, exit/save behavior explicit.

### 7.3 Attempt surface

```text
Binary-search check                         Saved locally · Sync pending
[Prompt] [Examples]                           Optional timer hidden

Task and constraints
Trace the defined steps for the given input.
Answer: [index / choice / short response]
Explain the rule you maintained: [text]

[Save & leave] [I need help]                     [Submit check]
```

On wide screens use readable prompt/response panels. On 1366×768 laptop provide collapsible context and no persistent third AI/chat panel; don't crowd terminal, editor, preview and instructions into one surface by default. Mobile can support short trace/quizzes; mark long code/local tasks “desktop recommended” while offering accessible reading/draft alternative. Do not claim full IDE parity on mobile without testing.

Before a hint that gives away the method, clearly switch/mark guided conditions. Learner keeps work and sees the effect on evidence. Avoid a punitive failure dialog. No hidden timer startup during instructions. Assessment submission and revealing answer are distinct actions. Warn about unsaved network state using plain status.

### 7.4 Feedback screen

```text
RESULT · Binary-search boundary
Trace: 2 of 3 defined cases correct (answer-key checked)
Invariant explanation: awaiting review / self-checked
Support: no in-app hints; outside help not yet reported

What to inspect
Your result for “all values below target” returned the last index.
The task's contract uses the array length when no position qualifies.
[Explore a counterexample] [Show hint] [See worked reasoning]

Next suggestion
Practice the not-found boundary, then try a matched fresh form later.
Estimated effort: 10 min · Why: observed boundary error
[Practice now] [Preview in My Plan] [Report an issue]
```

A pending rubric criterion stays ungraded. Do not invent a numeric explanation score. Exact-match feedback should quote a real case/result; content authors write distractor and misconception explanations. When the suite may be insufficient, say “passed the checked cases” rather than “your algorithm is correct for every input.” Success should still identify remaining unassessed dimensions. One actionable next step is better than a generic essay.

### 7.5 Diagnostic journey

Ask goal plus comfort level or infer approved scope from user-selected roadmap; optional baseline check has 3–5 short items within a clearly estimated 8–15 minutes, adjustable/skip-able. This only samples selected outcomes. Start with entry-level check and branch by prerequisite outcomes, not inferred IQ/personality. An unfamiliar environment warm-up is unscored. “Don't know yet”, “seen this before”, “need help” and “stop” are valid options.

Results: “We sampled these 3 outcomes; here is what was observed; these other areas remain untested.” Propose a foundation bridge or targeted check, don't certify the role or skip entire modules from one item. Paused/incomplete diagnostics retain partial observations but never fill missing answers as incorrect. A small diagnostic is a starting recommendation, not a validated psychometric placement test.

### 7.6 Retrying, disagreement and return

Retry same task: explain that it is now seen; record new iteration but don't manufacture new independent evidence. A fresh check selects a different approved matched form where possible. If none exists, honestly offer a seen review or wait for authored content. Feedback disputed: keep original result, mark dispute, allow learner to explain and provide accepted variant evidence, route to content owner. Correction adds a superseding evaluation and relevant suggestion change. Never delete legitimate history or silently change a saved plan.

If AI unavailable, show deterministic result and reviewed explanation. If evaluator failed, preserve draft and show retry status; don't schedule remedial learning based on outage. From result, return to the same Today item with idempotent completion/evidence. If result was outside plan, show whether adding further work would use remaining capacity or require preview. Existing completion/split rules apply.

### 7.7 Skill evidence view

For each goal-relevant outcome show: tested tasks and dates, number/variety of observations, help/exposure, evaluator/method, language/environment, latest valid results, limitations and next check. Use readable states: untested, observed with support, demonstrated on stated task, conflicting observations, pending evaluation, or needs an updated check. Avoid a single opaque green ring. Do not declare forgotten after elapsed time; age is factual and a reason to offer retrieval.

---

## 8. Assessment blueprint and item authoring

### 8.1 Map claim → task → observation

Before authoring an item, write the narrow claim, observable response, evaluation method, plausible misconceptions, acceptable alternatives, language demands, effort and why this evidence informs a next activity. Example: “Can identify first index satisfying monotonic predicate under given contract” is testable; “is good at algorithms” is not a usable claim.

Each approved task needs:

1. Stable canonical activity/item/family/skill/outcome IDs, source/rights and content version.
2. Intended population, prerequisites, difficulty rationale and expected effort components.
3. Clear prompt, input/output/edge semantics, environment/dialect/runtime and permitted help.
4. Author answer, alternatives, rubric with anchors, misconception codes and feedback ladder.
5. Examples and validated tests/fixtures; limits of coverage and evaluation method.
6. Exposure policy, family/form relationship and whether it is for practice or held-out check.
7. Accessibility alternatives and dependencies; no irrelevant trick language.
8. Author, independent reviewer, executed example evidence where applicable, last checked date/status and recheck triggers.

Difficulty is initially editorial with rationale; later item statistics describe the participating cohort. “Easy/medium/hard” is not a calibrated or directly comparable scale across products or languages.

### 8.2 Item types

| Type | Best use | Evaluate | Avoid |
|---|---|---|---|
| MCQ / multi-select | Recognize concept, distinguish alternatives | Exact key/defined partial policy | Treat lucky guess as implementation proof; ambiguous partial credit |
| Trace / predict output | State transitions, invariants, bounded behavior | Typed canonical answer or checked structured result | Undefined behavior or unspecified platform without explaining assumptions |
| Short explanation | Causal reasoning, complexity, trade-offs | Anchored human rubric or self-review; AI advice provisional | Keyword matching as proof of understanding |
| Implementation task | Construct correct behavior | Approved isolated evaluator later, or clearly reported local/external outcome now | Claiming untrusted uploaded test result is server-verified |
| Debug / test design | Locate fault, justify patch, propose distinguishing test | Reviewed rubric and checked fixture where available | Only asking which line looks wrong without causal evidence |
| SQL | Apply data semantics with explicit dialect and fixtures | Expected result semantics; local fixture report initially | Comparing query strings or ignoring row multiplicity/NULL |
| Design / defense | Explain requirements, trade-offs, failure handling | Criterion rubric with acceptable approaches and counterexamples | Requiring one canonical architecture or LLM hire/no-hire label |

### 8.3 Variants and leakage

Changing variable names is not a meaningful fresh task. A matched variant should exercise the same bounded outcome with a different situation, edge arrangement or representation, reviewed for comparable demands. A broader practical task is transfer evidence of its own scope, not psychometrically equivalent by assertion.

Maintain family/form IDs and exposures to prompt, hint and solution, including teaching examples that reveal the same reasoning. Reserve form B from training, feedback and AI retrieval used to generate coaching. If a held-out form's solution was exposed in that learner's context, mark it seen and choose another or report no fresh form available. Account history cannot establish lack of outside exposure; store learner declaration separately.

Variant difficulty differences, repeated testing and fatigue affect score comparisons. Report task/form and conditions, not a rising score chart implying calibrated improvement. If a rubric or task changes materially, produce a new version; invalidate only affected interpretations with audit record and explain to learner.

### 8.4 Content QA workflow

Draft → automated structural checks → author test/fixture execution → independent subject review → accessibility/readability check → small learner tryout → approved. AI can propose items but cannot approve its own work. Reference and deliberately flawed solutions must be checked against fixture cases; mutation testing can verify tests catch intended bugs. If the team cannot validate a task's evaluation, publish it as guided discussion with appropriate label or hold it back.

Subject reference starting points (not blanket endorsement of all claims): MIT OCW algorithms; PostgreSQL documentation for SQL dialect and transaction examples; OSTEP for OS; RFC 9111 for HTTP caching; MDN for web behavior. Claim-level references and exact runtime/version recorded per task. Use original prompts and authorized resources. Do not copy commercial banks, scrape solutions, rebrand company leaks, or infer licensing from public visibility.

---

## 9. Scoring, evidence and feedback policy

### 9.1 Keep separate dimensions

Record completion, recall/reasoning, implementation, fresh application/transfer and defense as separate observations consistent with the shared contract. Each evaluated criterion has a result, method and scope. Skill summaries are projections over the evidence ledger, not manually edited truth.

Suggested narrow rubric anchors (proposal): **0 = criterion not demonstrated in submitted response; 1 = partly demonstrated; 2 = demonstrated against the task rubric; NE = not evaluated / insufficient material**. Each criterion needs subject-specific anchor examples. NE is not zero. For self-assessment, label the same anchor as learner-reported. If no rubric exists, don't score the explanation.

Optional total belongs only to that fixed instrument/version with stated denominator and treatment of NE; it is not a role score. Example: “2/3 trace cases correct; explanation ungraded” is better than averaging unknown explanation to an invented 67% skill. Accuracy, elapsed time, hint use and support are separate fields, not opaque penalties.

### 9.2 Evidence provenance

| Method | What can be asserted | What cannot be asserted |
|---|---|---|
| Server answer-key check | Response matched reviewed key for exact item/version | Independent reasoning or authorship |
| Approved test runner (future) | Submission passed listed suite under recorded runtime/limits | General correctness, independent authorship or whole skill mastery |
| Human rubric review | Reviewer judged submitted artifact/answer against named rubric | Unobserved work or all future performance |
| Self-report/local test report | Learner reported outcome/support; optionally shared artifact | Trusted execution or independent verification |
| Authorized external import (future) | Verified provider event under known schema if integration supports it | Help conditions not provided, own implementation without corroboration |
| AI feedback | Model suggested an interpretation/coaching with trace to submitted work | Human-reviewed or objectively verified result |

“Observed no in-app hint” and “declared no outside help” must remain distinct. Task exposure has internal history plus declaration, not an absolute fresh guarantee. If optional AI offers substantive help after submission, subsequent attempts on that family reflect exposure. Preserve immutable occurrence/recorded timestamps and corrections.

### 9.3 Feedback ladder

1. **Verification:** exact checked outcome or “not evaluated”; show scope and evaluated cases.
2. **Locate issue:** criterion/behavior, relevant submitted fragment and representative case.
3. **Conceptual nudge:** what assumption to inspect; no complete answer by default.
4. **Stronger hint/worked example:** learner chooses; support and exposure recorded.
5. **Reflection:** one short optional question about cause or distinguishing test.
6. **Next task:** targeted repair, foundation bridge, fresh check or normal progression, with effort/reason.

In practice, reveal representative failing cases after attempt as appropriate. In a timed rehearsal, rules may delay detailed feedback until completion, but the eventual explanation should be useful. Preserve private test contents only for explicitly held-out tasks; do not offer ways to extract third-party hidden inputs. Provide authored feedback families such as boundary, duplicates, NULL semantics, complexity, concurrency assumption, specification misunderstanding and evaluation infrastructure error.

### 9.4 AI role and disagreement handling

Core grading uses reviewed answer keys or legitimate evaluator observations. AI may explain a deterministic outcome or propose rubric feedback on open text with consent and budget. All AI output is labeled provisional; output must point to task/response fragments and rubric criterion, avoid unsupported claims, and admit insufficient evidence. A response with a valid unfamiliar approach must not be penalized for differing from reference phrasing. AI's own confidence is not calibration.

Before enabling automated rubric decisions, compare against independently reviewed examples including valid alternatives, partial reasoning, hallucinated claims, non-native phrasing, concise answers and irrelevant verbosity. Inspect disagreement types and severity, not just aggregate agreement. If insufficient quality or reviewers unavailable, keep AI coaching advisory and open-text results self/human-reviewed. No fallback from failed deterministic evaluator to an invented LLM verdict.

On dispute or known item defect: mark result disputed/affected, stop unsupported recommendations from that criterion, allow correction by authorized reviewer, append new evaluation, retain original. Notify affected learners if interpretation materially changes. Rescheduling still follows My Plan's explicit preview/confirm.

---

## 10. Diagnostic and next-practice selection

### 10.1 Start with rules, preserve uncertainty

Use a small, transparent selector over approved tasks and canonical prerequisites. No need to train a mastery model on sparse data. A diagnostic samples a few outcomes; untested skills remain unknown. Self-rated familiarity can affect which optional entry task is offered but doesn't directly award evidence.

For each requirement inspect: relevant valid attempts, criterion result, task exposure, support/method, recency, conflicting observations and untested prerequisites. Propose a task that resolves an actionable uncertainty within user goal and practical availability. A missed session is a planning event, not a failed skill check. A timed-out network request is not a learner failure.

### 10.2 Deterministic recommendation table

| Input observation | Candidate next task | Explanation |
|---|---|---|
| No relevant evidence | Optional entry check or introductory practice | Outcome untested |
| Concept trace incorrect | Short explanation/worked example then different trace | Observed state/contract misconception |
| Guided implementation successful | Independent scoped check when learner chooses | Demonstrated with support; independence unknown |
| Same form repeated successfully | Different matched form if available | Same-item recall observed; transfer not sampled |
| Correct code but weak test reasoning | Distinguishing-test task, not redundant full coding set | Verification criterion not demonstrated |
| SQL result wrong on unmatched rows | Join/NULL case and later fresh data variant | Specific result-semantics error |
| High confidence but incorrect answer | Explain mismatch without shaming, targeted check | Confidence and outcome differ; no diagnosis of trait |
| Conflicting valid results | Small disambiguating check, show both observations | Evidence mixed; don't erase one |
| Old evidence | Offer relevant delayed check within current review policy | Evidence age, not an assertion of forgetting |
| Infrastructure/evaluation failure | Retry/resume/report with no skill downgrade | Outcome could not be evaluated |

Apply prerequisites, approved content, access, language/environment, exposure and available forms first. Among eligible recommendations respect goal priority, evidence need and coverage/fairness; deterministic stable tie-break. Don't endlessly repeat one weak topic while never sampling other core outcomes. If no suitable task exists, say so and offer an honest alternative. Never fabricate “fresh” content or a content URL.

### 10.3 Integration with My Plan

Assessment publishes an evidence event and a suggestion with canonical activity ID, outcome target, reason, prerequisite, duration/splitting and review relevance. My Plan reuses its allocator and review ladder. Current scheduled task completion/evidence update follows existing atomic/idempotent contracts. Adding a new session, reducing other scope or changing future dates opens a preview. The learner may decline or practice outside the plan; actual extra work is recorded once and today's capacity/optional-practice rules respected.

No assessment service sets its own next_review_at behind the existing review authority. Any new review policy is versioned, piloted and compared with existing fixed gaps. A new evidence event may change a read-only suggestion immediately; it must not silently rewrite confirmed commitments.


## 11. Original worked examples and QA fixtures

These examples were written for this specification. They illustrate narrow assessment design, not a finished reviewed production bank. Local reference checks were executed during report preparation; no learner code was executed. They still require independent content review and usability testing. Reference QA is different from verifying a learner's local result.

### 11.1 DSA: first qualifying index

**Claim:** reason about the first index at which a sorted sequence meets a threshold, including empty/no-match cases. **Prerequisites:** indexing, sorted order, loops. **Mode:** short trace and explanation; implementation optional as a separate task.

**Original prompt:** A packing station keeps sorted package weights. Return the first zero-based position whose weight is at least a requested threshold. If no weight qualifies, return the number of packages. Duplicates are allowed; the input may be empty. Give results for the specified cases, then explain which positions have been ruled out at each step of your search. No actual shipping or company dataset is used.

| Weights | Threshold | Expected index | Why useful |
|---|---:|---:|---|
| [] | 7 | 0 | Empty-input contract |
| [3,7,7,11] | 7 | 1 | First duplicate |
| [3,7,7,11] | 8 | 3 | Between values |
| [3,7,7,11] | 12 | 4 | No match |
| [3,7,7,11] | 2 | 0 | Before all values |
| [7] | 7 | 0 | Singleton match |
| [7] | 8 | 1 | Singleton no match |
| [5,5,5] | 5 | 0 | All duplicates |

A trace answer key validates only returned positions on these cases. An explanation rubric should separately check the qualifying contract, excluded ranges and termination argument. A working linear scan satisfies output correctness but not a separately declared logarithmic-search objective; don't hide that requirement. If complexity is assessed, state it before the attempt and evaluate reasoning separately.

**Guided hint 1:** distinguish “a qualifying position” from “the first qualifying position.” **Hint 2:** consider what an answer equal to the sequence length means. **Worked guidance:** maintain a candidate interval and exclude positions based on the threshold predicate. Record hint exposure.

**Parallel-form proposal:** find the last index at most a bound, returning -1 when absent. This changes boundary and sentinel reasoning; it is near transfer, and must be reviewed for difficulty before claiming comparable forms. This task family is related to the teaching example, so disclosing this guidance means it is not pristine held-out evidence. A production held-out form needs independent authoring/review and no solution exposure in that learner's coaching context.

**Evidence limits:** passing numeric traces doesn't demonstrate writing code. A user-provided local implementation result is reported practice unless evaluated through an approved method. Even reviewed code on a small suite is limited to its task and tested conditions.

### 11.2 SQL: retain teams with zero open tickets

**Claim:** use an outer join and aggregate to preserve all left-side entities while counting matching rows. **Scope:** SQL join/NULL semantics, not all DBMS. **Fixture dialect tested here:** SQLite in Python's standard-library sqlite3; no claim of actual PostgreSQL execution. Production task must state its chosen dialect/version.

**Original prompt:** Show each team's ID and number of open tickets, including teams with zero. Order by team ID. Count ticket rows, not unique statuses. IDs are unique within each table. Status is a non-null string, either 'open' or 'closed'.

```text
teams(id, name)
10 | Atlas
20 | Birch
30 | Cedar

tickets(id, team_id, status)
1 | 10 | open
2 | 10 | closed
3 | 20 | closed
4 | 10 | open

Expected result
team_id | open_count
10      | 2
20      | 0
30      | 0
```

One valid reference:

```sql
SELECT tm.id AS team_id, COUNT(t.id) AS open_count
FROM teams AS tm
LEFT JOIN tickets AS t
  ON t.team_id = tm.id AND t.status = 'open'
GROUP BY tm.id
ORDER BY tm.id;
```

Accept other semantically correct approaches, including suitable conditional aggregates or correlated subqueries. Compare result semantics rather than query strings. Here ordering is explicit; in another task without ORDER BY, don't incorrectly require row order. Keep output column labels/normalization policy explicit; types, duplicates, precision, NULL and dialect-specific syntax must be deliberate.

**Misconception checks:** COUNT(*) over this left join produces a row count for an unmatched team, unlike COUNT(t.id). Moving the right-side status condition into WHERE can remove zero-count teams. These wrong variants were tested against the fixture; they must be reported as specific task-semantic issues rather than generic “bad SQL.”

**Feedback:** “Your output omitted team 30, which has no ticket row. Check whether your filtering happens before or after the outer join.” Then optional hint and worked explanation. A fresh check needs different data/conditions, not just renaming Atlas. Include another fixture with no tickets, multiple open rows, only closed rows and mixed teams. Test key constraints and dialect assumptions in author QA.

### 11.3 Reproducible reference check

The following checks were run during this report's preparation. They verify the authored examples only. They do not validate the whole bank, UI, model grading, security, runtime service or learner outcomes.

```python
from bisect import bisect_left
import sqlite3

cases = [([],7,0), ([3,7,7,11],7,1), ([3,7,7,11],8,3),
         ([3,7,7,11],12,4), ([3,7,7,11],2,0),
         ([7],7,0), ([7],8,1), ([5,5,5],5,0)]
for values, threshold, expected in cases:
    assert bisect_left(values, threshold) == expected

db = sqlite3.connect(':memory:')
db.executescript('''
CREATE TABLE teams(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE tickets(id INTEGER PRIMARY KEY, team_id INTEGER,
                     status TEXT NOT NULL);
INSERT INTO teams VALUES(10,'Atlas'),(20,'Birch'),(30,'Cedar');
INSERT INTO tickets VALUES(1,10,'open'),(2,10,'closed'),
                          (3,20,'closed'),(4,10,'open');
''')
query = '''SELECT tm.id AS team_id, COUNT(t.id) AS open_count
FROM teams tm LEFT JOIN tickets t
ON t.team_id=tm.id AND t.status='open'
GROUP BY tm.id ORDER BY tm.id'''
assert db.execute(query).fetchall() == [(10,2),(20,0),(30,0)]
assert db.execute(query.replace('COUNT(t.id)', 'COUNT(*)')).fetchall() != [
    (10,2),(20,0),(30,0)]
wrong = '''SELECT tm.id, COUNT(t.id) FROM teams tm
LEFT JOIN tickets t ON t.team_id=tm.id WHERE t.status='open'
GROUP BY tm.id ORDER BY tm.id'''
assert db.execute(wrong).fetchall() == [(10,2)]
db.close()
```

---

## 12. Architecture, data and integration contracts

### 12.1 Ownership

```text
Approved content + canonical skills + task families/rubrics
                           |
                  Attempt/session service
                  /         |           \
       answer-key check   reported work   future approved evaluator
                  \         |           /
                  versioned evaluations
                           |
                    shared evidence ledger
                           |
                  read-only task suggestions
                           |
             existing My Plan preview / confirm
                           |
                 Today -> next learning task
```

- Content registry owns items, relationships, sources, versions and approval.
- Attempt service owns saved work, exposure and support events, response revisions and session state.
- Evaluation adapter owns method-specific outcome and operational status. An adapter cannot expand its trust level beyond its source.
- Shared evidence ledger owns normalized observations and correction lineage.
- Planner owns date/capacity/review feasibility and saved schedule; project workspace owns project artifacts/milestones; dashboard presents projections.
- Role Analyzer proposes canonical requirements with user consent; resume evidence never becomes skill performance.

Use existing module boundaries, MongoDB models, validation, auth, async task patterns and budgets. Exact paths/endpoints require actual repository audit. No file paths below are invented as existing implementation locations.

### 12.2 Logical schema (map to existing shared types)

```ts
type AssessmentItem = {
  id: string; version: string; familyId: string; formId: string;
  skillIds: string[]; outcomeIds: string[];
  mode: 'guided' | 'check' | 'review' | 'rehearsal';
  responseType: 'choice' | 'trace' | 'text' | 'artifact';
  evaluatorPolicyId: string; rubricVersion?: string;
  prerequisiteIds: string[];
  effortMinutes: { min: number; max: number; basis: string };
  helpPolicyId: string;
  visibility: 'practice' | 'held_out';
  approval: 'draft' | 'reviewed' | 'approved' | 'retired';
  references: string[]; rightsStatus: string;
};
type Attempt = {
  id: string; ownerId: string; activityId: string;
  itemId: string; itemVersion: string; formId: string;
  state: 'started' | 'saved' | 'submitted' | 'abandoned';
  responseRevision: number; responseRef?: string;
  supportEventRefs: string[]; exposureRefs: string[];
  outsideHelpDeclaration: 'none' | 'some' | 'unknown';
  timingCondition: 'untimed' | 'timed' | 'adjusted';
  startedAt: string; submittedAt?: string;
};
type Evaluation = {
  id: string; attemptId: string; responseRevision: number;
  status: 'pending' | 'evaluated' | 'insufficient_evidence' |
          'infrastructure_error' | 'disputed' | 'superseded';
  method: 'answer_key' | 'human_rubric' | 'self_report' |
          'ai_advisory' | 'approved_runner' | 'authorized_external';
  evaluatorVersion: string; rubricVersion?: string;
  criteria: Array<{
    criterionId: string;
    result: 'not_demonstrated' | 'partial' | 'demonstrated' |
            'not_evaluated';
    supportingResponseRefs: string[];
    feedbackCode?: string;
  }>;
  occurredAt: string; recordedAt: string;
  supersedesEvaluationId?: string;
};
```

This is an illustrative contract, not a schema migration to apply verbatim. Use the existing evidence event envelope and add only missing method/provenance concepts with compatibility mapping. Do not create duplicate “source of truth” for outcome history. Server derives owner and trusted method/evaluator; client cannot assert human-reviewed or approved-runner outcomes. Reference types must resolve to authorized objects, not arbitrary private URLs. A frozen response revision ties an evaluation to exactly what was assessed.

An emitted evidence event includes canonical activity/skill/outcome IDs, evaluation ID, relevant content/rubric/evaluator versions, outcome/support/exposure, provenance and timestamps plus unique source-event key. Completion is a distinct event/projection. A repeated API request or callback cannot create new evidence credit. Correction appends a superseding event; deterministic projections exclude invalidated interpretations but preserve audit.

### 12.3 State and transaction rules

Start pins approved content/version/support policy. Save increments a response revision with optimistic version check. Submit freezes that revision and creates a pending evaluation idempotently. Sync races must not evaluate newer text as if it were the submitted revision. Evaluator success, insufficient evidence, disputed result and system failure are distinct. An evaluation may be superseded after review without rewriting the user's submission.

Use existing transactions or established durable-event/retry mechanisms. If evidence publishing is asynchronous, persist the evaluation and its delivery intent durably; project pending state clearly and retry idempotently. Never mark a plan task complete only in UI when durable writes failed. Multi-tab saves detect conflict with recovery/export of local draft, not silent last-write overwrite.

Dates are stored consistently with current app rules; attempt events use authoritative timestamps and known time zone context where needed. Timer elapsed time is not skill evidence by itself. Accessibility or pause conditions accompany timed comparisons. Account deletion removes private drafts, attempts, evaluations and dependent evidence/attachments according to existing lifecycle and minimal operational retention policy.

### 12.4 Service surfaces (intent, not required new URLs)

| Intent | Server contract |
|---|---|
| List tasks / start | Public approved metadata only; private attempt requires auth/ownership; pin versions, no answer key leak |
| Save response | Validate shape, size, allowed fields and expected revision; reject conflict with recoverable message |
| Submit | Owner, frozen response revision, permitted evaluator, idempotency key and valid state |
| Read result | Explain evaluated vs pending/error, method/version, exact task scope and authorized feedback |
| Request hint / reveal | Record exposure/support through server-authoritative flow; handle offline exposure conservatively |
| Report/dispute | Append issue with item/evaluation version, review status; do not let client overwrite trusted result |
| Suggest next | Read-only canonical activity candidates + reason/effort; no calendar writes |
| Preview plan change | Existing planner API and stale-confirm safeguards |

Use a logical adapter interface: supports(item, conditions), evaluate(frozenAttempt), normalize(result), explain(outcome). Enforce adapter trust server-side, not arbitrary implementation supplied by a client. Later runner/external integration cannot masquerade as the existing simple local-report adapter.

---

## 13. Execution options, reliability, privacy and cost

### 13.1 Execution decision table

| Approach | MVP decision | Trade-off |
|---|---|---|
| Reviewed choice/trace answer keys | Use first; deterministic server evaluation of structured answers | Scalable and cheap but narrow; protect independent forms from accidental reveal |
| Existing external practice links + reported outcome | Reuse | Low operational cost; outcome/support not independently verified |
| Downloadable/local original fixture | Offer with setup and expected checks | Authentic local work; client test report is not trusted execution evidence |
| Human/self-reviewed explanations | Use with explicit label and optional review queue | Rich reasoning; reviewer availability and consistency matter |
| AI coaching | Optional only after benchmark and consent/budget | May be helpful but can misread alternatives; provisional, fallback required |
| Browser evaluation | Feasibility study only for bounded use after safety/performance review | Any proposed execution must isolate learner content and survive infinite loops/resource abuse; browser results cannot prove authorship or secret test confidentiality |
| Hosted multi-language runner | Defer; separate approved infrastructure/security/operations project if later needed | Must be independently isolated from app/data/secrets and have strict resource/network limits; ordinary app server is not a code sandbox |

The existing upgrade policy prohibits untrusted server execution. Do not add eval/exec endpoints or run learner SQL against production data. Any future browser/runner design needs its own verified threat model and official runtime/service documentation before implementation. This report does not claim a particular sandbox design is safe. Subject-task examples here execute only report-author reference code in an ephemeral local fixture.

### 13.2 Failure behavior

Persist bounded drafts with clear local-vs-synced status; authenticate saved history. Do not place private answers in shared caches. Resume after disconnect/reload; for timed sessions apply declared policy and show interruption, rather than grading an infrastructure pause as inability. Handle duplicate submissions/callbacks, delayed results, expired content versions and removed external links. If the result cannot be evaluated, save work and offer retry/report; don't generate remediation from error.

A stuck optional AI panel must not block submission or feedback. Answer-key result and authored feedback remain usable without external provider. Queue status must distinguish pending human review from evaluator outage. On error, expose safe user message and internal diagnostic ID, not private inputs or secrets.

### 13.3 Privacy and access

Use existing authentication/authorization, owner-scoped queries, rate limits and deletion. Avoid mandatory code/artifact upload for external/local practice; store minimal necessary results and optional learner notes. Short-answer text and source code can contain secrets/private work: show clear input guidance, sanitize rendering, bound size, and never send to AI or shared retrieval by default. No raw resume as assessment context. Any AI processing uses explicit applicable consent and existing provider/data handling rules.

Attempt responses, personal weaknesses and artifacts do not enter the public knowledge index. Staff review access should be limited, purposeful and logged through existing policy. Do not reuse real responses as benchmark examples without permission and appropriate de-identification. Do not collect screen recordings, biometrics or full AI chat history by default. Keep evidence/aggregate analytics separate; operational logs contain request IDs/status rather than submitted work.

### 13.4 Cost and performance

Core flows require zero LLM/embedding calls. Use reviewed templates, answer keys, bounded pages and versioned public content caching. Pin hidden/held-out content access appropriately; no client bundle of future private answer keys. Reuse existing app-wide AI budget authority, rate/concurrency limits, timeout and deterministic fallback. No second provider chain or assistant call on every keystroke.

Before setting quotas or latency promises, measure existing free-tier capacity. Record storage/requests per active learner and per completed session; text-size limits and retention declared. Initial engineering goal: no material regression in Today/notes/sheet performance and quick structured-check feedback, with measured p50/p95 before release. Bundle heavy editor/runtime only on needed task types; don't force a multi-megabyte IDE on a short quiz. Long attempt histories paginated; no per-row LLM or database queries.

### 13.5 Accessibility and inclusive evaluation

Use WCAG 2.2 as the target reference [T04], then actually test keyboard navigation, labels/error announcements, zoom/reflow, contrast without color-only cues, screen-reader-readable code/diagrams and adjustable timing where the construct permits. Offer text explanation alternatives to forced voice/video. Plain English first; glossary/translation can aid learning, but a translated scored form needs separate review for equivalent meaning and recorded version. Don't compare unreviewed translations as equal instruments.

Mobile short practice and laptop task surfaces have separate acceptance checks. A learner's difficulty with the workspace is not automatically low skill. Test slow network, cheap laptop and screen-reader behavior with learners, not just simulated screenshots. Accommodation is a condition to report, not a score penalty.


## 14. Implementation sequence and migration

### 14.1 Fit into the existing upgrade order

This research specifies a shared capability, not a separate rebuild or a reason to reorder approved work. Phase numbers are stable workstream labels. The current owner-approved execution order is **8 → 7 → 6 → 5**, then the existing later dependencies; the older numerical SQL-before-LLD list is not the current build order. The [existing Phase 6 specification](../whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6) now defines 6.0–6.7 and retains all 12 guides / eight cases / ten assignments. Written planning is complete; the initial UI was superseded and reference-led visual approval remains pending. Define assessment contracts in the shared foundation; improve items within their subject phases; expose coherent UX with content UX; connect recommendations through adaptive planning. Later practical modules implement adapters only when their content and evaluators pass their own gates.

### 14.2 Slices and concrete deliverables

| Slice | Work | Exit evidence |
|---|---|---|
| A: baseline audit | Inspect existing quizzes, progress records, evidence behavior and tests. Use the existing Phase 0 My Plan pilot on the live product. | Record the current implementation and learner findings before comparing changes |
| B: common contract | Canonical mapping, versioned attempt/evaluation, method trust and idempotency, legacy read projection | Existing progress unchanged, schema/security/compatibility checks |
| C: first release | Relational indexes lesson, one independent check, reviewed feedback and a separate delayed check | Reviewer signs off, examples and alternatives run, learners can complete the flow |
| D: optional first expansion | Up to four reviewed families, selected after the first outcome is evaluated | Content QA and learner feedback support expanding |
| E: optional broader bank | Up to eight reviewed families, including reserved forms | Valid alternatives, exposure rules and assessment limits are documented |
| F: My Plan integration | Connect the first verified outcome when Phase 10D is ready. Check the Today return, count work once, and preview next practice within existing limits. | Existing progress and recovery are preserved in end-to-end checks |
| G: measured follow-up | Repeat the Phase 0 My Plan tasks after F and compare next-step comprehension, delayed performance and workload | Record findings and decide whether to expand D or E |
| H: conditional extensions | Approved SQL practical checks, debugging, project defense, AI-assisted tasks, later runtime adapters | Separate subject/runtime/reviewer/cost gates; no silent expansion |

Complete A–C for the first outcome. Run F and G when the integration is ready. D and E can be approved after that evidence and are optional. Estimate authoring and review time after outlining the first lesson, fixtures and rubric.

### 14.3 Migration and compatibility

- Inventory all existing item/section/problem IDs, completion state, quiz scores and outcome event paths. Preserve originals and record alias mapping before writes.
- Map old quiz score to “historical quiz result; method/conditions unknown” where necessary; don't synthesize independent implementation or fresh-transfer evidence.
- Old sheet completion and review dates remain valid under current policies. Additional attempt records are optional until user participates. No forced full re-test.
- Add nullable/unknown metadata, tolerate older records, pin new versions only for new attempts. Existing notes/links remain discoverable.
- Build read-only shadow summaries and recommendation comparisons before writing to plans. Compare with legacy behavior under identical old inputs.
- Migrate in bounded, idempotent batches only if needed; audit counts/references and orphan handling. No new database solely for assessment graphing.
- Feature flags control new hub/checks/adapters. Rollback restores original paths while preserving legitimate new user work and evaluation history; old readers ignore safe additions. Destructive schema removal deferred.

### 14.4 Suggested first implementation tickets

1. Audit existing quizzes, completion sync and evidence types; write baseline map and tests to extend.
2. Review the relational indexes outcome with an independent reviewer. Author the lesson, reference fixture, guided example, independent task, separate fresh follow-up and scoring rubric.
3. Implement version-pinned structured attempt, idempotent submit and accurate result/error states.
4. Add progressive hints/exposure, seen/retry metadata and clear support declaration.
5. Normalize evidence to existing shared contract; separate completion and provisional evaluation.
6. Add feedback and issue-report UI with valid-alternative/correction path.
7. When Phase 10D is ready, connect the reviewed outcome through the existing My Plan candidate and preview/confirm flow.
8. Verify migration, no duplicate work, capacity, outage, ownership and accessibility scenarios.
9. Repeat the Phase 0 learner tasks with assessment available and record whether the new feedback helps.
10. Expand only to reviewed pilot items and run delayed-check study before broad claims.

---

## 15. Testing and real-learner validation

### 15.1 Mechanical tests

| Area | Important scenarios / required assertion |
|---|---|
| Content schema | Unknown skill alias, missing rubric/key, invalid answer normalization, unsupported language/dialect, unapproved form; reject publication |
| Keys and fixtures | Correct reference succeeds; intended bug variants fail appropriately; no contradictory sample, hidden condition or undefined output |
| Alternatives | Different correct implementation/query/explanation isn't rejected for syntax/wording; genuine missing criterion identified |
| Exposure/support | Hint, solution, teaching example, same family retry, offline hint uncertainty; no automatic fresh/independent promotion |
| Result scope | Wrong/partial/unknown/pending/error distinct; no grade from AI outage or missing response |
| Versioning | Edited prompt/key/rubric after start, retired item, corrected evaluation; previous attempt remains interpretable |
| Idempotency | Double submit, callback retry, event delivery replay; single evaluated revision and no repeated completion/evidence credit |
| Concurrency | Two-tab save/submit, late autosave, sheet sync during check, stale planner preview; conflict explicit, drafts recoverable |
| Plan integration | Practice scheduled/unscheduled, partial splits, due reviews, lighter day, pause, catch-up and sprint; no double minutes/date mutation |
| Diagnostic | Skip/stop/don't know, missing prerequisite, confidence mismatch, no valid next form; unknown not converted to failure |
| Evidence projections | Seen vs fresh, reported vs checked, provisional vs reviewed, conflicting observations; deterministic summary and suggestion |
| Corrections | Dispute and item defect prevent unsupported recommendation; superseding result doesn't erase history or silently reschedule |
| Reliability | Network loss/reload, expired auth, saved local draft vs server, interrupted timer, unavailable external task/AI; no fake score |
| Access/privacy | Cross-user attempt/evaluation/item-key access, forged method/status, export/delete, cache isolation and unauthorized artifact reference |
| Rendering/input | Bounded inputs, code/markup shown as text, unsafe links and prompt-injection content don't execute commands or gain evaluator trust |
| Accessibility | Keyboard completion, focus/error announcement, zoom/contrast, screen reader, plain language and untimed alternative |
| Performance | Low-end laptop/mobile trace task, many attempts, large draft limit, repeated submit and free-tier budget; no per-keystroke inference |
| Rollback | Old quizzes/sheets/My Plan remain functional, new legitimate evidence preserved, no broken canonical links |

Extend existing test infrastructure and module-boundary checks. Snapshot tests alone cannot verify correct feedback or suitable tasks. Property tests help check evidence idempotency/version and schedule invariants, but content, rubrics and real usability need separate review. Record actual test commands/results at implementation time; none of the app tests were run for this report.

### 15.2 Evaluation-quality benchmark

Before allowing any automated open-text scoring to influence recommendations, build a permissioned benchmark. Initial proposal: around 40–60 diverse responses across the pilot outcomes, including correct alternatives, near-correct boundaries, confident wrong answers, short/non-native phrasing, irrelevant verbosity, copied-looking but valid content, ambiguous evidence and malicious instructions in text. This is a starter quality set, not a powered validation sample.

Have two qualified reviewers independently apply criterion anchors to a subset or all feasible responses; record disagreements and adjudication. Measure exact/adjacent criterion agreement, systematic false-success and false-failure cases, unsupported feedback statements and consistency on valid alternative approaches. If using agreement coefficients, state sample size, class balance and uncertainty. Do not treat agreement alone as proof that rubric/task measures the intended skill.

Keep development examples separate from held-out evaluation responses, and keep learner fresh-form pool separate from AI coaching retrieval. Version model, prompt, rubric and benchmark. Re-test on material change. If quality is inadequate, keep feedback advisory and objective checks narrow. Human review also needs anchors and consistency checks; it isn't automatically infallible.

### 15.3 Content pilot and delayed performance

Run a few unscored tryouts first: do instructions mean what authors intend, do novices know how to respond, is time estimate realistic, and can a learner identify next action after feedback? Observe whether the task measures the claimed skill or just confusing vocabulary/tool familiarity.

For a two-to-four-week volunteer pilot, recruit varied freshers, working job switchers and returning learners. Use consent, minimum necessary data and a manageable time commitment. Compare current practice with proposed flow on matched skill/task sets; counterbalance order where feasible and avoid retesting the exact solved prompt as the sole outcome. A delayed check at pre-agreed operational intervals (for example about one and two weeks) can assess retention/near transfer; those delays are study choices, not universal optimal spacing.

Record prior exposure, help, actual active effort when volunteered, environmental problems and incomplete participation. Keep rubric reviewers blind to condition where possible. Missing follow-up is missing, not wrong. Small-sample findings are descriptive; task difficulty, prior experience, repeated testing and voluntary duration data can confound comparison. No claim of placement causation.

### 15.4 Owner-requested My Plan learner pilot

Run the [Phase 0 My Plan pilot](../../docs/research/STUDENT_CHECK.md) on today's product after the live journey passes. Include placement students and job switchers. Observe preview, starting a task, changing what to study and recovery after missed days. Record where learners hesitate and what help they need.

Once the first reviewed assessment and the Phase 10D adapter are available, repeat those same tasks. Add the assessment-specific tasks below and see whether learners understand the feedback and choose an appropriate next activity. Record the baseline and follow-up observations separately. Use permissioned examples from earlier informal feedback as questions to investigate.

| Session task | Observe without explaining first | What finding would suggest |
|---|---|---|
| Preview a realistic goal and available time | Can they identify scope, omissions, evidence unknowns and first task? | Confusion before task may require clearer choices, not roadmap editing |
| Start and finish one scoped check from Today | Find instructions/support, distinguish incorrect from ungraded, understand feedback | Assessment friction versus planner/navigation friction |
| Change what they intend to study | What do they mean: priority, date, optional depth, resource, prerequisite or entire role? Can existing preview accomplish it? | Different needs require different controls; don't assume drag-and-drop graph editor |
| Miss several days, then return | Can they find manageable recovery and know what moved? Does backlog overwhelm? | Recovery presentation, realistic capacity and review fairness |
| Encounter a weak or unknown result | Do they believe it proves incapability, or understand its limited scope? | Evidence wording and feedback need correction if overinterpreted |
| Add a role/roadmap requirement | Do they expect same skills to count across paths? Can they see what is actually new? | Canonical evidence reuse and scope comparison |
| Return after adjustment | Can they resume unfinished attempt and see consistent history? | Saved-state and sync integrity |

Record: task success/partial/blocked, first wrong turn, hesitation, requested help, exact misunderstood label, expected consequence and actual consequence. Ask “What would you do next?” or “What do you think will change?” before suggesting a control. Separate observation from interpretation and proposed fix. Track whether assistance from moderator changed outcome.

**Roadmap editing decision rule:** if users primarily want different hours/order/priority and existing allowed choices can satisfy their need, improve those choices and explanations. If repeated concrete tasks require changing actual learning scope or substituting a genuinely equivalent resource, design constrained scope/resource edits with dependency/coverage preview. If both occur, support both at the appropriate level. Don't ship unrestricted prerequisite deletion because someone said the plan felt rigid. Validate with concrete observed tasks and preserve user control over overrides with consequences visible.

Study-note template:

```text
Participant / consent code:
Background and actual goal:
Task and initial plan conditions:
Observed actions and hesitation:
Verbatim comment (permissioned):
Help given by moderator:
What learner expected / what happened:
Likely issue: content | assessment | choice clarity | schedule | scope editing | other
Evidence strength / competing explanation:
Proposed fix and follow-up test:
```

### 15.5 Release and stop conditions

Block release for known wrong answer keys/reference examples, destructive history/progress change, unauthorized access, duplicate credit, system error labeled as skill failure, misleading evidence independence, unsupported final AI grading, inaccessible primary flow or plan changes outside confirmation. Hold specific flawed items/forms without taking down unaffected learning content. Maintain owner/independent reviewer sign-off per existing upgrade governance.

Pilot can be explicitly experimental with limitations stated. Broader release requires functional/content/UX/privacy/performance evidence and a responsible content owner, not a deadline or a bank-size target. A strong pilot result does not justify universal job-readiness language.

---

## 16. Metrics, release decisions and unresolved questions

### 16.1 Measure meaningful outcomes

| Metric | Definition | Don't confuse with |
|---|---|---|
| Feedback correctness | Audited claims supported by response, rubric and actual evaluator | Length/confident tone of feedback |
| False success / failure | Incorrectly credited or rejected criterion against reviewed benchmark | User disagreement alone as final ground truth |
| Useful correction | Learner can locate issue and improve a targeted subsequent attempt | Repeatedly guessing same MCQ |
| Delayed recall | Performance after stated delay on defined content/conditions | Completion count |
| Fresh application | Matched fresh-form outcome, exposure/support/method documented | Replaying learned solution |
| Independence transparency | User correctly interprets checked/reported, help/exposure and ungraded states | No in-app hint used as authorship proof |
| Start/return friction | Time/steps/help to start, submit and resume a task | Raw daily active users |
| Coverage | Goal outcomes sampled versus unknown, with valid task availability | Number of questions in product |
| Plan usefulness | Suggestions fit available time and learner can explain relevance/trade-off | Suggestion acceptance as proof of learning |
| Operational integrity | Invalid/duplicate evidence, orphan writes, lost drafts, error misclassification | Test-case pass percentage alone |
| Cost / access | Measured session cost/storage/latency, free core completion | Mandatory expensive AI usage |

No meaningful universal numerical quality target should be chosen without baseline and review capacity. Set zero tolerance for known critical data/authorization/wrong-key defects and retain incident response. Predeclare pilot measures and success/stop decisions before interpreting results; publish limitations and adverse findings.

### 16.2 MVP ready checklist

- [ ] Actual repository baseline and old behavior reviewed; owner confirms slice and scope.
- [ ] Every published item has approved claim, key/rubric, references, rights, versions and independent reviewer.
- [ ] Examples/test fixtures executed and alternatives checked; ungraded remains ungraded.
- [ ] Evidence method, support/exposure, uncertainty and date visible and accurate.
- [ ] Prior sheet/quiz/plan history remains intact, no invented backfill mastery.
- [ ] When planner suggestions ship, verify capacity, duplicate prevention and explicit confirmation.
- [ ] Core works with zero LLM calls and no untrusted server execution.
- [ ] Retry/resume/version/conflict/dispute/outage behaviors verified.
- [ ] Accessibility, target laptop/mobile flows and deletion/access rules checked.
- [ ] Current-product pilot recorded. Verify first-outcome usability before wider release, and complete the My Plan follow-up before expanding the integrated flow.
- [ ] Review owner, correction process, rollback and source-refresh responsibilities assigned.

### 16.3 Decisions still requiring actual audit/learner evidence

Existing quiz schemas and IDs, baseline commit/deployment, exact shared evidence types, route/model ownership, count of reusable high-quality items, review staffing, allowed-language coverage, measured browser/local feasibility, artifact retention and free-tier limits remain open. Decide whether prototype needs objective implementation execution at all before funding runner infrastructure. Determine actual need for roadmap editing through the pilot rather than assumption. Validate task relevance for specific roles before labeling role coverage.

No rating of current PrepStack or promised future superiority is assigned from documentation alone. This plan assumes interview/placement learning remains the primary goal, uses the existing stack and scheduler, and prioritizes DSA/core-CS first. These are proposed product choices, adjustable after code audit and user evidence.

---

## 17. Source and resource index

All sources below were consulted through public search/page retrieval on 21 December 2026 unless explicitly marked additional author reference. Public retrieval may reflect a cached snapshot. Links are resources and evidence entry points, not guarantees of current tier access. No proprietary exercises/solutions have been copied.

### Official competitor sources

- **C01 — LeetCode Explore:** https://leetcode.com/explore/ — chapters/quiz/course navigation. **C01b — official course introduction:** https://leetcode.com/discuss/post/2580423/New-Data-Structures-and-Algorithms-CONTENT%21/ — historical announcement of DSA content, not present-day outcomes validation.
- **C02 — LeetCode custom tests, Run/Submit:** https://support.leetcode.com/hc/en-us/articles/32442719377939-How-to-create-test-cases-on-LeetCode — explicit test workflow.
- **C03 — LeetCode state/undefined behavior debug explanation:** https://support.leetcode.com/hc/en-us/articles/360011834174-I-encountered-Wrong-Answer-Runtime-Error-for-a-specific-test-case-When-I-test-my-code-using-this-test-case-it-produced-the-correct-output-Why — representative official explanation; not universal diagnosis.
- **C04 — NeetCode Core Skills/practice:** https://neetcode.io/practice/ — implementation sets, topic/status/difficulty UI. Counts deliberately not used as superiority evidence.
- **C05 — AlgoMonster overview:** https://algo.monster/problems — pattern-based practice description.
- **C06 — AlgoMonster Speedrun:** https://algo.monster/problems/speedrun — MCQ techniques/templates in place of coding.
- **C07 — AlgoMonster roadmap:** https://algo.monster/problems/roadmap — foundations versus core-pattern entry and ordered progression.
- **C08 — TUF DSA practice:** https://takeuforward.org/practice/dsa — topic/pattern/company organization and progress.
- **C09 — CodeSignal GCA structure:** https://support.codesignal.com/hc/en-us/articles/360040370853-What-should-I-expect-when-I-take-the-General-Coding-Assessment-GCA-and-how-is-it-structured — current format, timing and environment; updated Oct 2026 search snapshot.
- **C10 — CodeSignal score interpretation:** https://support.codesignal.com/hc/en-us/articles/13408542717079-Understanding-Assessment-Score — scale and documented limits on subskill use. Related: https://support.codesignal.com/hc/en-us/articles/1500001320521-What-is-an-Assessment-Score-and-how-do-I-interpret-a-test-taker-s-GCA-assessment-score
- **C11 — CodeSignal practice formats:** https://support.codesignal.com/hc/en-us/articles/12984563824279-Practice-Content-Overview — IDE/format familiarization.
- **C12 — CodeSignal Learn:** https://support.codesignal.com/hc/en-us/articles/21142640509335-A-Guide-to-CodeSignal-Learn and https://support.codesignal.com/hc/en-us/articles/41329274118167-Learn-Academy-FAQ-for-Learners — guided learning/Cosmo and boundaries; organization configuration varies.
- **C13 — HackerRank Prep Kits:** https://help.hackerrank.com/articles/1723224478-introduction-to-prep-kits — practice, mocks, interviews and certification. Integrity restrictions here are product-specific, not PrepStack requirements.
- **C14 — HackerRank Certify:** https://support.hackerrank.com/articles/2960935422-get-started-with-certify — practice/tutor versus certification distinction.
- **C15 — HackerRank single-skill certification FAQ:** https://www.hackerrank.com/skills-verification/faq?skill=nodejs_basic — distinct certification product/version context; not interchangeable with all Prep Kit rules.
- **C16 — Hello Interview Guided Practice:** https://www.hellointerview.com/practice/overview — stepwise/narrated practice and feedback across tracks.
- **C17 — Hello Interview AI coding practice:** https://www.hellointerview.com/learn/ai-coding/overview/how-to-prepare — local repo and browser formats; hire/no-hire claim not adopted.
- **C18 — GreatFrontEnd question formats:** https://www.greatfrontend.com/questions and https://www.greatfrontend.com/questions/quiz — function/UI/quiz/design selection and tests.
- **C19 — GreatFrontEnd entry/progression:** https://www.greatfrontend.com/interviews/get-started — public preparation navigation; no assertion that sample progress describes a signed-in user.
- **C20 — Exercism:** https://exercism.org/ — local/CLI and browser practice, automated and human feedback.
- **C21 — Exercism feedback docs:** https://exercism.org/docs/using/feedback and https://exercism.org/docs/using/feedback/mentor — immediate analysis versus queued mentor/private feedback.
- **C22 — Exercism test runners:** https://exercism.org/docs/building/tooling/test-runners — test-execution role; not a deployment-security blueprint for PrepStack.
- **C23 — DataLemur practice:** https://datalemur.com/questions — SQL/data task list, categories, difficulty and example links.

### Public learner reports (selected, qualitative)

- **R01:** https://www.reddit.com/r/leetcode/comments/1fujnz1/ — returning-learner resource/structure discussion, Oct 2 2024.
- **R02:** https://www.reddit.com/r/leetcode/comments/1hnl8ja/ — NeetCode Pro value discussion, Dec 27 2024.
- **R03:** https://www.reddit.com/r/leetcode/comments/1i1mvrp/ — Hello Interview premium/guided feedback, Jan 15 2025 thread with later responses.
- **R04:** https://www.reddit.com/r/webdev/comments/15bltby/ — GreatFrontEnd reviews, mixed thread with comments and product-associated replies across years; specific 2025 complaints/2026 replies in search retrieval. Do not infer unresolved current status.
- **R05:** https://www.reddit.com/r/leetcode/comments/1knnql7/ — unclear HackerRank assessment conditions, May 16 2025 comments; underlying employer/test not verified.
- **R06:** https://www.reddit.com/r/csMajors/comments/187g6zi/ — hidden test debugging difficulty, Nov 30 2023; no circumvention advice adopted.
- **R07:** https://www.reddit.com/r/csMajors/comments/ytgbft/ — sarcastically titled CodeSignal fairness complaint, Nov 2022; historical edition/score.
- **R08:** https://www.reddit.com/r/leetcode/comments/1v82cwi/ — CodeSignal unverified-result complaint, July 27 2026; one-sided account.
- **R09:** https://www.reddit.com/r/csMajors/comments/1o6mo0v/ — AI-assisted assessment environment discussion, thread/comments 2025–2026; layout/reliability observations only, no reproduction of live assessment tasks.
- **R10:** https://www.reddit.com/r/csMajors/comments/1at4dq1/ — early positive CodeSignal Learn impression, Feb 17 2024; much of thread is invite discussion.
- **R11:** https://www.reddit.com/r/golang/comments/qctaao/ — Exercism experience and historical/updated mentoring progression, Oct 2021 thread; use current docs for present behavior.
- **R12:** https://www.reddit.com/r/leetcode/comments/1sycoct/ — review repetition versus reasoning, Apr 28 2026; general learning behavior, not product defect.
- **R13:** https://www.reddit.com/r/dataanalysis/comments/y795in/ — SQL difficulty progression, Oct 18 2022; creator response identified as affiliated.
- **R14:** https://www.reddit.com/r/leetcode/comments/1pye4ig/ — reflection/revisit self-report, Dec 29 2025; no measured causal effect.

### Assessment and learning research

- **S01 — AERA / APA / NCME, Standards for Educational and Psychological Testing (2014):** https://www.testingstandards.net/open-access-files.html and https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf — intended score interpretations, reliability and fair access. Relevant validity/fairness passages consulted; report does not claim exhaustive coverage or standards certification.
- **S02 — Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques:** https://doi.org/10.1177/1529100612453266 — practice testing/distributed practice synthesis. Companion broader meta-analysis: https://doi.org/10.3389/feduc.2021.581216 (Donoghue & Hattie, 2021). These were consulted in the preceding My Plan research; current assessment design applies their bounded implications.
- **S03 — Shute (2008), Focus on Formative Feedback:** https://doi.org/10.3102/0034654307313795 ; public copy consulted: https://andymatuschak.org/files/papers/Shute%20-%202008%20-%20Focus%20on%20Formative%20Feedback.pdf — review of useful feedback and context dependence.
- **S04 — Pan & Rickard (2018), Transfer of Test-Enhanced Learning:** https://pubmed.ncbi.nlm.nih.gov/29733621/ — retrieval/transfer meta-analysis and boundaries.
- **S05 — IES / WWC (2007), Organizing Instruction and Study to Improve Student Learning:** https://ies.ed.gov/ncee/wwc/PracticeGuide/1 — spacing, worked examples/problem-solving and retrieval recommendations; evidence ratings vary.

### Primary technical / accessibility author references

- **T01 — HTTP caching:** https://www.rfc-editor.org/rfc/rfc9111 — source for future reviewed caching items; individual claims still require precise section/version review.
- **T02 — PostgreSQL table expressions:** https://www.postgresql.org/docs/current/queries-table-expressions.html — outer-join/WHERE semantics; pin production task's dialect and version. SQL fixture in this report executed in SQLite only.
- **T03 — OSTEP:** https://pages.cs.wisc.edu/~remzi/OSTEP/ — primary OS learning reference; relevant chapter/task claims to be reviewed individually.
- **T04 — WCAG 2.2:** https://www.w3.org/TR/WCAG22/ — design/test reference; actual conformance requires evaluation.
- **Additional author starting points, not a claim-level verification:** MIT OCW algorithms, official runtime/language documentation and existing PrepStack source ledgers. Review exact sections and exercise rights before use.

### PrepStack baseline sources

- User-supplied README (“Pasted text.txt”): My Plan, DSA trackers, CS quizzes, existing progress/evidence and architectural constraints; documentation rather than fresh code/deployment audit.
- Content Upgrade Master Plan v2 rev 3 (“Pasted text(1).txt”): phase order, eight competencies, registry/evidence/planner ownership, execution/privacy/content review protections.
- [My Plan companion](MY_PLAN_MODULE.md) describes the scheduler, evidence and recovery scope for integration.
- [Roadmaps companion](ROADMAP_MODULE.md) records the proposed Backend milestone and role research.
- Repository entry point: https://github.com/SahilSameer18/prepstack — retrieval unsuccessful through public research tool in this pass. No code changes, app test execution, authenticated product audit or learner study performed.

### Research maintenance

Before implementation, re-open exact sources and product editions for consequential claims, inspect permitted free/demo flows and record what was actually observed. Review discussion responses/corrections and resolved issues, not only complaints. Refresh evidence when a product, task, rubric, runtime or intended use changes. Keep a decision log linking source → proposed requirement → implementation → test or learner observation. Negative/null pilot findings are as important as positive ones.

**Implementation decision:** begin with a small, reviewed, affordable practice loop and trustworthy scoped evidence. Connect it to My Plan through existing contracts. Expand only where content quality, evaluation and observed learner needs support the next step.

# Behavioral guide source notes (11 Nov 2026)

## Gap-correction authoring — 26 December 2026

All fifteen planned contexts now have distinct complete question entries (IDs 51–65), not merely follow-ups: moving roles; containing/recovering from a running-app failure; comparing a technical decision; an actual disagreement with a senior person; influence without authority; technical-debt prioritisation; reducing scope while preserving critical checks; stopping a wrong-problem project; mentoring toward independence; interface/data compatibility during changed requirements; cross-team dependencies; evaluating a process improvement; conflicting request owners; feature ownership through handover; and reversible decisions with missing information. Related older prompts remain intact.

Each has a fictional student and workplace example, a question-specific outline, two mistakes and two authored follow-ups. These are original teaching situations, not leaked employer questions or evidence of interview frequency. Existing Microsoft, Amazon, Atlassian and MIT source scopes apply. The dedicated technical rubric uses the existing plan's practice weights, with no calculated hiring score. Private stories are never imported into Knowledge or automatically attached to Ask.

The deterministic export includes all 65 public answers and 16 public defense/framework supplements. Technical Ask still excludes them unless Career is explicitly selected. [Focused results](../../../TESTING.md#cross-module-gap-correction--26-december-2026). Self-review is complete; independent review of these additions and live ingestion are not claimed.

Facts about how to answer are restated in our own words. The questions, STAR outlines and example answers are written by us for students; the example answers are made-up examples (no real company, person or number is claimed) and the page labels them "use it as a guide, not a script". Status: read by us; two AI reviewers (not an outside reader).

## Pages read (11 Nov 2026)
- MIT CAPD, "Using the STAR method for your next behavioral interview" (loaded, article read): STAR = Situation, Task, Action, Result. Suggested split about 20% situation, 10% task, 60% action, 10% result. Interviewers want real behaviours, a clear personal role ("I" not "we"), specific examples tied to the job. Mistakes: bending the truth, "we" answers that hide your role, answers that are too general, memorised scripts, not linking the story to the job. No total length given; no licence line.
- Wikipedia "Situation, task, action, result" (CC BY-SA 4.0): the four letters; Task may be replaced by Target in some methods; areas: conflict, time management, problem solving, interpersonal skills. The "Behavioral interview" page is a 404; "Job interview" read in part (first 40k of 289k characters, rest by summary): behavioral questions ask about past handling of job-relevant situations, past behaviour predicts future behaviour.
- Harvard FAS Mignone Center, "Interviewing" guide (loaded): behaviour themes: working with different people, being highly motivated, handling differing opinions, working under pressure, a difficult co-worker, creative problem solving, leadership, a mistake or failure. Mistakes flagged: being vague, rambling, no concluding outcome or lesson, blaming others, generic personality traits instead of behaviours. This page uses Situation, Action, Result (no Task).
- Indeed, "10 Behavioral Interview Questions (With Sample Answers)", updated June 2026 (loaded): STAR; themes: team conflict, admitting a mistake, deadlines, failure and learning, going beyond your role, leading or motivating, a task you were not trained for, a goal you achieved, a hard decision, your problem-solving process; tips: be honest, review your accomplishments, keep answers to about 1 to 2 minutes. Terms: informational only; no licence.
- GeeksforGeeks "Behavioral Interview Question and Answers" (3 Aug 2026): themes: challenges, pressure, mistakes, goals, disagreement, team vs solo work, motivating a teammate. Quality notes: sample answers are generic with no specifics, several invite memorising, its extra list leans toward customer-facing roles. Used only to check which themes are asked.
- InterviewBit HR interview questions (first ~40k of 90k characters verbatim, rest by summary): STAR spelled out; checks: honesty and ownership, self-awareness, taking criticism, culture fit, pressure; mistakes verbatim: don't bluff, don't disparage past employers, avoid cliché answers, cap weaknesses at two. Factual slips found in its non-technical questions (lion "king of the jungle", an unsourced salary figure) are not used.
- Google re:Work, "A guide to structured interviewing for better hiring practices" (updated Mar 2026): behavioral questions ("Tell me about a time...") test past experience; hypothetical questions test reasoning on new problems; scoring uses a rubric; interviewers look for reasoning not one right answer. No licence line.
- Amazon "Leadership Principles" (16 principles, including Ownership, Bias for Action, Learn and Be Curious, Dive Deep, Have Backbone; Disagree and Commit, Deliver Results, Earn Trust): used only to name themes (ownership, going deeper to the cause, committing after disagreement, learning). No text copied. Copyright Amazon.

## Not read or unverified
Indeed second half; The Muse (403); freeCodeCamp (404); Berkeley, UNC, McGill career pages (no question lists); Vault guide. "Why this company" and "Where do you see yourself in five years" themes come from InterviewBit and Indeed lists only. Whether our 60/20/10/10 time split suits Indian campus interviews is not checked.

## Wording and design choices (ours)
- 10 groups of 5 questions: Personal, Teamwork, Conflict, Failure and learning, Leadership, Ownership, Deadlines and pressure, Ambiguity and learning, Feedback, Motivation. The old "Problem Solving" group was split across Ownership and Ambiguity and learning; ids 1 to 22 stay, ids 23 to 50 are new.
- Each question: what the interviewer is looking for (our one-sentence reading of the pages above), four STAR hints, an example answer of two to four sentences, and two mistakes. Written in easy words for a reader with no technical background.

## Terms of use
Wikipedia CC BY-SA 4.0 (nothing copied). Other pages: copyright notices; we restate themes and advice and copy no wording.

## Phase 7.2 research and teaching audit — 26 December 2026

Audience: students, switchers and software developers with 0–4 YOE. This batch is original practice guidance, not an employer question bank or evidence of hiring outcomes. Existing 50 question IDs, questions, categories, outlines, examples and mistakes remain byte-unchanged; the supplemental client material adds 100 authored follow-ups, 50 fictional workplace answers and 15 project-defense areas with 45 prompts.

### Sources actually inspected

| Source | What it supports | Limit |
|---|---|---|
| [Microsoft interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips) | Role-specific examples, learning, collaboration, clarifying questions and explaining reasoning; company culture context. | Employer guidance, not a universal score or interview-success study. |
| [Amazon recruiting-manager guidance](https://www.aboutamazon.com/news/workplace/amazon-interview-best-tips) (26 January 2024) | Past-event STAR, clear personal contribution, genuine successes/failures and data when applicable. | Amazon-specific guidance; no requirement to invent numbers or memorize answers. |
| [Atlassian engineering interview handbook](https://www.atlassian.com/company/careers/resources/interviewing/engineering) | Explain choices, constraints, help-seeking, project experience and progressively deeper follow-ups. | Its engineering process includes roles beyond our audience. Do not impose senior distributed-systems scope on students. |
| [MIT CAPD STAR](https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/) | Specific honest past examples, own actions and relevant outcomes; read during this research session. | A later fetch failed. No new fixed timing/percentage rule is imposed; original ledger above records the earlier read. |

Community search leads (not representative studies): r/cscareerquestions thread `1nat9i8` asks whether every question needs STAR; r/csMajors thread `qkuarr` asks how to prepare examples without much experience. Indexed text supplied research leads; full discussions were not independently verified. No frequency, prevalence or causal claim comes from them.

### Audit corrections and overlap decisions

The previous UI called every outline STAR, including introductions and hypotheticals. Use present–past–next for introductions, point–example–relevance for strengths/preferences, gap–action–progress for weaknesses, clarify–options–action–check for hypothetical/approach questions, and interest–evidence–fit for motivation. These are PrepStack teaching aids, not official company scoring models. Preserve original STAR hints for actual past-event questions.

**Historical interpretation, corrected in the gap work:** the fifteen themes were initially represented only by follow-ups. That was insufficient. Full standalone IDs 51–65 are now implemented; the mapping below identifies related older questions, not substitutes for the new entries:

| Candidate context | Existing question IDs / defense area |
|---|---|
| Leaving a role | 49 |
| Incident | 8; reliability |
| Technical decision | 21; technology/trade-offs |
| Senior disagreement | 14, 28 |
| Influence without authority | 27, 36 |
| Technical debt | 41 |
| Speed versus quality | 41 |
| Failed project | 5, 31 |
| Mentoring | 24, 33 |
| Changing requirements | 43 |
| Cross-team work | 19, 23 |
| Process improvement | 34, 37 |
| Conflicting priorities | 12, 40 |
| Ownership | 37 |
| Incomplete information | 42 |

Project defense covers overview, architecture, tools, database, API, authentication/permissions, testing, performance, security, recovery, deployment, contribution, trade-offs, assistance and improvements. Original small-project examples explain what to show, what is not yet implemented and when measurement is unavailable. No external code is executed. The first implementation used general behavioral self-review. The gap correction restores a dedicated technical project rubric with the proposed weights labelled as practice emphasis; no employer weighting or readiness score is claimed.

Owner approved **current-page memory with Copy only**, not device/account persistence. Story Bank includes Clear, separate stories and self-assigned competency labels. Internal view switches keep drafts; refresh/leaving clears them. Personal text never goes into URLs, analytics or API requests from these components. Browser/OS capabilities and third-party browser extensions remain outside an app-level guarantee; avoid claiming that no software can ever observe a draft.

### Verification and release boundaries

[TESTING.md](../../../TESTING.md#phase-72-behavioral-and-project-defense--26-december-2026) records executed checks. Original content is self-reviewed, not independently reviewed or learner-validated. No production deployment is performed. The shared server question bank and its Knowledge chunks are unchanged; that first pass had not indexed the new practice material; the later gap correction exports public teaching and enables explicitly scoped Career Ask. No manifest regeneration, Atlas seed or embedding call is claimed or required for this unchanged ingestion source. Scheduling, attempt logs and Today are untouched.

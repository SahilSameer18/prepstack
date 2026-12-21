# My Plan: user-feedback research, competitor audit and improvement opportunities

**Research date:** 11 December 2026.  
**Product:** PrepStack, with My Plan as the focus.  
**Status:** Research and recommendations. No application changes or implementation approvals.  
**Owner constraint:** Improve the experience without committing to additional paid services.  
**Main evidence:** 23 products screened, 20 public feedback sources logged below, current PrepStack code inspected, three live Grind 75 configurations observed, and seven fresh read-only PrepStack generator scenarios.

## 1. The conclusion

Your friends are right that many websites provide roadmaps, preparation plans, progress tracking and AI assistance. Those features alone do not establish uniqueness.

PrepStack already has substantial scheduling and recovery behavior: time budgets, protected progress, reviews, deadline changes, pauses, substitutions and practical roadmap activities. The opportunity is to make that machinery understandable, controllable and useful to someone who is actually trying to learn.

The strongest direction supported by this research is:

> Help me choose relevant work, understand what to do, practise at the right level, remember what I learned, and continue after interruptions without rebuilding my preparation life.

The first improvements should be **planner clarity, controlled curriculum customization and better guidance when a learner struggles**. An unrestricted chatbot and an ATS score should not displace those needs.

This is an evidence-based product direction, not proof that PrepStack has better learning outcomes than competitors. No comparable cross-platform outcome study was found or conducted.

## 2. How the research was conducted

### Evidence types

| Label | Meaning | What it does not prove |
|---|---|---|
| **Observed** | A public workflow was operated and its output read in the browser. | Internal correctness, paid features or long-term outcomes. |
| **Published** | An official product page, help article, manual or announcement describes the capability. | That every advertised behavior works well in practice. |
| **User report** | A public original post, comment, issue or review describes someone's experience. | Verified identity, representative frequency, causality or current reproducibility. |
| **Code-confirmed** | The present local implementation exposes the behavior or limitation. | Deployment parity or student comprehension. |
| **Recommendation** | A proposed product response to the evidence. | An approved feature, a measured benefit or a commitment to build. |

Public feedback was sought across Reddit, LeetCode Discuss, takeUforward Community, GitHub issues, a browser-extension listing and Trustpilot. Promotional product launches, creator-authored claims and curated success stories were not treated as independent proof of learner satisfaction.

Some direct page opens were blocked. Where the search service exposed the indexed post text, that text was reviewed and the ledger marks it accordingly. No paywalls were bypassed, paid accounts purchased, competitor accounts created, or private user data accessed. A source's relative date can differ between its indexed and live versions; retrieval date is the reliable common timestamp here.

This is a broad qualitative audit. It is not a systematic review of every website or a representative survey of interview candidates. Repeated themes guide priorities; comment counts and upvotes are not converted into demand percentages.

## 3. User feedback: the main research findings

### 3.1 Learners value fewer decisions, not merely more choices

A LeetCode user praised study plans for reducing time spent selecting problems and avoiding binge-and-burnout cycles. Another asked for upcoming plan problems on the homepage because finding the current plan was distracting. These are useful positive and negative signals about the same need: make the next useful action obvious. See F01 and F02.

**PrepStack implication:** preserve the simple Today screen. Make changes and explanations discoverable from the appropriate Plan/task surfaces, rather than filling Today with new widgets. The problem to solve is unnecessary navigation and uncertainty.

### 3.2 A plan must reflect prior knowledge and relevant content

The Planly user in F03 had substantial Python experience but received Java Basics at the start of the roadmap. They asked how to change the language or skip that material. A reply said topics could be deleted, but that reply is not an independently tested feature specification.

**PrepStack implication:** item-level editing is insufficient when the learner wants to customize a whole learning path. Offer understandable curriculum choices and language-appropriate guidance, while protecting dependencies and completed work.

### 3.3 Beginners can struggle even when a roadmap is well organized

F04 and F05 describe difficulty independently solving the early problems in NeetCode's list. F06 supplies an important counterpoint: a learner recommends using explanations first, then returning for independent attempts. F15 praises Structy's gradual progression and repeated no-hint practice.

The lesson is not that a particular list is universally bad. Learners enter with different foundations. A neat sequence does not guarantee that the next exercise is teachable for the person using it.

**PrepStack implication:** separate learning, guided practice and independent practice. A learner who is stuck needs an appropriate worked example or prerequisite exercise, not just the same difficult problem moved to tomorrow.

### 3.4 Completion and transferable ability are different

F08 and F09 describe completing hundreds of problems while still struggling with unfamiliar Medium questions. Their self-reports do not establish a population failure rate, but they identify a limitation of completion-based progress.

**PrepStack implication:** show the distinction between work completed, work done with help, successful recall and independently attempted variants. Existing self-reported learning checks are a foundation to build on; they must not become an unsupported interview-readiness percentage.

### 3.5 Revision competes with new learning for real time

F10 describes writing down questions for later review but not returning to them. F11 describes the practical difficulty of fitting preparation around employment. F12 asks how long to attempt a problem, when to use a solution and how to avoid forgetting it again.

**PrepStack implication:** budget reviews as work and explain the trade-off when they reduce fresh material. A low-capacity schedule should explain what can realistically be covered, rather than make the student feel that a shorter plan means personal failure.

### 3.6 Requests for a chatbot often contain several different needs

F13 discusses controlled hints. F14 asks for help that remembers mistakes and adapts practice; respondents describe personal scripts, CSV logs and AI memory tools. Some replies promote their own tools, so they are evidence of workarounds rather than proof of commercial effectiveness.

These needs should be separated:

1. **Product help:** How do I change my plan or recover from missed days?
2. **Planning explanation:** Why this task, why these minutes, and why was something omitted?
3. **Learning help:** Explain a concept or provide a small hint.
4. **Attempt feedback:** Find a flaw in my reasoning, code or tests.

The first two can largely be served using the planner's existing state and documented rules. The latter two require better instructional material, a human, an external tool, or a carefully evaluated AI service.

### 3.7 Good content can still leave the learning workflow unclear

In F16, a Hello Interview customer asks how to sequence the reading and practice. Replies recommend different approaches. The important observation is the uncertainty itself; this small thread does not establish one universal instructional order.

**PrepStack implication:** every activity should communicate what to do, what to produce, when help is appropriate and what counts as finished. Existing objectives help, but the overall learning loop must also be understandable.

### 3.8 Progress preservation is part of trust

F18 reports frustration with an older LeetCode study-plan reset behavior. This is historical feedback, not a claim that today's LeetCode still has that behavior. Its enduring product lesson is that interruptions and deadlines should not erase the learner's effort.

**PrepStack implication:** preserve the current progress/history protections. Make those protections visible before users change topics, rebuild or pause; do not weaken them when adding customization.

## 4. Public feedback ledger

These are **20 source items**, not 20 verified participants or 20 independent studies. Multiple sources discuss the same product; selected comments can disagree. Paraphrases below summarize only the relevant experience.

| ID | Source and access | What was reported | Product implication |
|---|---|---|---|
| F01 | [LeetCode: Love the study plan feature](https://leetcode.com/discuss/post/1542097/love-the-study-plan-feature/), indexed post text | Less problem-selection time, less bingeing, appreciation for gradual difficulty. | Preserve clear sequencing and a direct next action. Positive evidence. |
| F02 | [LeetCode: highlight upcoming study-plan problems](https://leetcode.com/discuss/post/2073528/feature-request-highlight-upcoming-study-plan-problems-on-homepage/), indexed post text | Finding the current plan involves distracting navigation. | Discoverability can matter more than another planning feature. |
| F03 | [Planly: Python in Plany](https://takeuforward.org/community/posts/python-in-plany), live original post and reply | Experienced Python learner wants to avoid the initial Java material. | Curriculum relevance and clear customization. One user report; deletion reply unverified. |
| F04 | [NeetCode learner: Help a Newbie with His Approach](https://www.reddit.com/r/leetcode/comments/1mumbbv/), indexed discussion text | Early Mediums feel inaccessible; unsure how to connect concepts and solutions. | Entry-level scaffolding and a useful stuck path. |
| F05 | [Beginner: Am I doing fine?](https://www.reddit.com/r/leetcode/comments/1d7g2dw/), indexed original post/comments | Understanding explanations does not yet enable independent solving. | Separate understanding a solution from producing one. |
| F06 | [How to master LeetCode for beginners](https://www.reddit.com/r/leetcode/comments/1kgnilp/how_to_master_leetcode_for_beginners_the_simple/), indexed discussion text | A learner reports benefit from explanation-led exposure followed by independent re-solving. | Support a learning pass and a practice pass. A proposed method, not validated success data. |
| F07 | [Critique of awesome lists and roadmaps](https://www.reddit.com/r/learnprogramming/comments/1edmwds/), indexed original post | Broad maps feel overwhelming; asks to distinguish essentials from additional detail. | A roadmap should help choose, not make everything appear mandatory. |
| F08 | [Completed 300 problems, inconsistent on Mediums](https://www.reddit.com/r/leetcode/comments/1gpz9gq/completed_300_problems_still_cant_solve_mediums/), live discussion and original poster's replies | Repeated familiar problems do not ensure unfamiliar-problem performance. | Track assistance and application separately from completion. |
| F09 | [Done around 300 and still struggle](https://www.reddit.com/r/leetcode/comments/16grj46/), indexed original post | Similar transfer difficulty after completing a recognized list. | Corroborates the theme; does not establish how common it is. |
| F10 | [Time division: solving, learning and reviewing](https://www.reddit.com/r/leetcode/comments/1g75yl1/), indexed original post/comments | Review work accumulates while new questions consume available time. | Make review capacity and prioritization understandable. |
| F11 | [Practice alongside a full-time job](https://www.reddit.com/r/leetcode/comments/1dla1pf/), indexed original post/comments | Work and study compete; routines differ substantially. | Respect actual availability rather than prescribe one universal daily target. |
| F12 | [Confused about preparation while working](https://www.reddit.com/r/leetcode/comments/1qio92f/confused/), indexed original post/comments | Uncertain what to solve, how long to try, when to seek help and when to revise. | Provide an attempt protocol as well as a timetable. |
| F13 | [AI hints for DSA practice](https://www.reddit.com/r/leetcode/comments/1womruu/ai_hints_for_dsa_practice/), indexed original post/comments | Wants small hints without receiving the full answer. | Guidance should preserve the learner's effort and agency. |
| F14 | [Claude/AI, calibrated learning and repetition](https://www.reddit.com/r/leetcode/comments/1wllvjh/has_anyone_used_claudeai_for_spaced_repetition/), live original post and selected replies | Learner wants persistent mistake context; replies describe scripts and CSV-based tracking. | Persistent learning context is valuable; a generic chat window is not sufficient. Some replies are maker reports. |
| F15 | [Is Structy DSA worth it?](https://www.reddit.com/r/leetcode/comments/1k5jxrm/is_structy_dsa_worth_it/), live post/comments | A purchaser praises gradual progress and revisiting old problems without hints. | Positive signal for appropriate progression and deliberate review. |
| F16 | [How to use Hello Interview](https://www.reddit.com/r/leetcode/comments/1wts81h/how_to_use_hello_interview/), live original post/comments | Unsure how to combine articles, notes and design practice; advice differs. | Content quality does not eliminate workflow uncertainty. |
| F17 | [Blind 75 creator's discussion and feedback](https://www.reddit.com/r/leetcode/comments/uy7moq/), indexed thread/comments, historical | A commenter praises time customization and requests company tags. | Goal relevance matters. Historical feature request, not evidence that a current product lacks it. |
| F18 | [LeetCode: study-plan reset and lost progress](https://leetcode.com/discuss/post/1588196/Data-Structures-Study-Plan-Resets-and-You-Lose-Progress/), indexed post, historical | Learner objects to restarting after a time limit. | Progress preservation and recovery are trust features. Not a current bug claim. |
| F19 | [Educative reviews](https://www.trustpilot.com/review/www.educative.io), review-page text | Includes praise for gentle introductory exercises and complaints about commercial/content experiences. | Keep useful beginner progression separate from billing complaints; this page does not evaluate PAL specifically. Self-selected reviews. |
| F20 | [Planly preview rendering issue in Zen Browser](https://github.com/zen-browser/desktop/issues/15564), published issue, closed | Reporter describes overlapping preview elements in a particular browser. | Cross-browser reliability matters. Do not describe a closed, browser-specific report as an active universal defect. |

### What was deliberately not concluded

- That most users dislike a competitor, or that a few posts establish a market-wide failure rate.
- That a founder's testimonial establishes learning gains.
- That every request should become a feature.
- That no independent feedback exists for a smaller product merely because this pass did not find credible examples.
- That the owner-reported feedback from friends is a representative study. It is useful early evidence and should be retained alongside exact examples when available.

## 5. Competitor landscape: 23 products screened

The products below overlap with different parts of My Plan. They are not 23 identical competitors. The closest scheduling overlaps deserve deeper attention; course providers, trackers and general productivity tools provide adjacent lessons.

Unless marked otherwise, capabilities are **published descriptions**, not hands-on verification of a paid account. No absence should be inferred from a blank or unverified capability.

| # | Product / category | Relevant published or observed mechanism | What PrepStack can learn |
|---|---|---|---|
| 1 | [takeUforward Planly](https://takeuforward.org/community/posts/explore-zenkai-a-complete-guide-to-takeuforward-s-latest-rollout), close planner overlap | Describes goal/deadline/time inputs, sprints, daily activities, quizzes and rescheduling. | These are competitive expectations, not exclusive PrepStack features. |
| 2 | [PrepVisor](https://prepvisor.in/roadmap/), close planner overlap | Describes daily role/timeline/hour planning and schedule rebalancing. [Pricing](https://prepvisor.in/pricing/) advertises feature/usage gates. | Role relevance and connected guidance; published claims do not establish output accuracy. |
| 3 | [AlgoMonster](https://algo.monster/), adaptive coding course | Describes a skill quiz, company-targeted roadmap and learning-history-aware guidance. Public [setup](https://algo.monster/path/setup) exposes a foundation question. | Adapt starting work to the learner, then connect lessons and practice. |
| 4 | [Educative Personalized Paths](https://www.educative.io/blog/learn-to-code-personalized-learning-plans), adaptive course paths | Describes onboarding, weekly goals, assessments and adjustable pacing. | Make starting-point and progress feedback understandable; actual diagnostic validity was not tested. |
| 5 | [Grind 75](https://www.techinterviewhandbook.org/grind75/), time-budgeted DSA planner | Observed hours/weeks/difficulty/topic controls, immediate results, weekly groups and progress buttons. | Strong public discoverability and useful control without a long onboarding process. |
| 6 | [LeetCode Study Plans](https://leetcode.com/discuss/post/3482910/Feature-Updates-%22PLAN%22-your-coding-journey-to-achieve-more%21/), integrated practice | Historical official documentation describes weekly targets/calendar; newer [release notes](https://leetcode.com/discuss/post/5736503/feature-release-notes-by-leetcode-9awg/) describe Smart Lists. | Lists, planning and execution connect closely. Do not infer today's access rules from an old announcement. |
| 7 | [NeetCode Roadmap](https://neetcode.io/roadmap), ordered DSA learning | Public topic graph and problem lists with explanations. | Make dependencies and the learning sequence visible. A roadmap alone is not a calendar. |
| 8 | [AlgoMaster](https://algomaster.io/learn/dsa/how-to-build-a-study-plan), guided preparation content | Publishes preparation timelines and deliberate study routines; [tracking advice](https://algomaster.io/learn/dsa/how-many-problems-to-solve) distinguishes independent solves and review. | Explain how to practise, not just what to tick. No adaptive calendar engine established here. |
| 9 | [Hello Interview](https://www.hellointerview.com/dashboard), personalized preparation checklist and practice | Public dashboard describes company/role checklists; [guided practice](https://www.hellointerview.com/practice/overview) offers stepwise feedback. | Clear task expectations and interview-like application. Paid grading quality was not benchmarked. |
| 10 | [roadmap.sh](https://roadmap.sh/community), editable learning maps | Community/custom roadmaps; [editor and progress tools](https://roadmap.sh/teams); [AI generation](https://roadmap.sh/ai/roadmap). | Custom roadmaps are already available elsewhere. Make customization useful to execution. |
| 11 | [Codolio](https://codolio.com/help-center/article/getting-started), cross-platform tracker | Describes question notes/tags/reminders, sheets and linked platform profiles. Its [extension](https://codolio.com/help-center/article/codolio-chrome-extension-your-coding-companion) works on practice pages. | Reduce duplicate tracking and tab-switching. A tracker is not necessarily a curriculum scheduler. |
| 12 | [RisingBrain](https://risingbrain.org/), placement ecosystem | Public positioning emphasizes pattern-first DSA, core subjects, aptitude, practice and mentorship. | A recognizable learner audience and guided sequence can distinguish a broad platform. Personal calendar behavior not established. |
| 13 | [Design Gurus](https://www.designgurus.io/), interview courses | Publishes coding/system-design learning and a staged study routine with concrete completion criteria. | Prefer meaningful deliverables to generic reading tasks. No equivalent adaptive calendar verified. |
| 14 | [InterviewBit](https://www.interviewbit.com/practice/), integrated preparation | Advertises personalized study plans, progress, assessments and mocks. [FAQ](https://www.interviewbit.com/pages/faq/) explains prerequisites. | Set entry expectations and connect practice to the plan. Current recovery behavior unverified. |
| 15 | [Aced, formerly Exponent](https://www.tryexponent.com/blog/exponent-is-becoming-aced), coaching/practice | Official page describes an AI coach, study-guide generation, concept help and mock practice. | A chatbot is already common; relevant context and useful feedback matter more. |
| 16 | [Interview Cake](https://www.interviewcake.com/ai-coding-interview-practice), practice/course | Describes multi-file coding formats including debugging and feature work; identifies exercises as original practice. | Practical engineering is a separate opportunity that requires good exercises, not a planner checkbox. |
| 17 | [Structy](https://www.structy.net/), beginner DSA instruction | Emphasizes gradual progression; its [course sequence](https://structy.net/problem-index) includes beginner recursion and small exercises. | Improve the path into difficult interview problems. |
| 18 | [Formation](https://formation.dev/faq), adaptive mentorship service | Describes assessment-driven roadmaps and tailored repetitions with mentors. | High-quality adaptation includes feedback and assistance. This human-supported service is not a direct free-product benchmark. |
| 19 | [StudyPlanly](https://www.studyplanly.com/faqs), general study planner | Describes calendar/revision/mentor workflows, but also says payments are not enabled and includes a no-server-yet label. | Useful concept reference; maturity and advertised sync/AI behavior were not established. Do not rank it as a fully verified commercial rival. |
| 20 | [Reclaim](https://help.reclaim.ai/en/articles/4292868-using-priorities-to-control-how-tasks-get-scheduled), calendar automation | Official article explains scheduling by priority, availability and due date, explicitly labeled legacy 1.0. | Explain conflicts and trade-offs; this is a conceptual reference, not verification of current 2.0 workflows. |
| 21 | [Anki](https://docs.ankiweb.net/preferences.html), memory practice | Manual documents adjustable day boundaries, including a default 4 AM rollover. | Late-night day handling and review scheduling are established ideas, not unique claims. |
| 22 | [LeetTrack](https://chromewebstore.google.com/detail/leettrack/dokoejnfjpabhcegbenoffagajbanhcd), practice extension | Listing describes attempt logs, FSRS review scheduling and interview-date planning. | Low-friction attempt recording. Published listing, not installed or validated. |
| 23 | [LeetSRS](https://leetsrs.com/), practice/review extension | Describes per-attempt ratings, review scheduling, established problem lists and browser-local data. | Review assistance and familiar lists are not an exclusive niche; avoid requiring duplicate work. |

**The other meaningful competitor is the learner's own workflow:** a recognized problem list, a spreadsheet/Notion file, a calendar and a general AI assistant. F14 provides actual examples of people assembling this themselves. PrepStack needs to make that workflow easier and more coherent than maintaining it manually.

## 6. Corrections to earlier competitive assumptions

1. **Planly cannot be reduced to a content-to-finish-date tool.** Its current published description includes deadlines, available time, daily work and rescheduling. The older local experiment remains a dated observation of that version, not a universal current limitation.
2. **Grind 75 is more capable than a static table without saved progress.** Its [creator explanation](https://www.techinterviewhandbook.org/grind75/about) describes customization; its [changelog](https://www.techinterviewhandbook.org/grind75/changelog) documents localStorage completion progress. Browser-local storage differs from account sync, but it is still progress storage.
3. **Revisiting topics is not exclusive to PrepStack.** Grind's [FAQ](https://www.techinterviewhandbook.org/grind75/faq) discusses interleaving/repetition; Anki and coding extensions address reviews more directly. A result-dependent review calendar is more specific than a general recommendation to revise.
4. **Do not claim a competitor's outputs hallucinate simply because it uses AI.** That requires actual evaluated outputs and a defined error test. This audit did not establish that claim for PrepVisor.
5. **Do not claim an untested competitor lacks freeze, timezone settings or deadline extension.** Absence from a public page means unverified, not nonexistent.
6. **Do not retain old prices as current facts.** This research evaluates public access/feature descriptions where available; old promotional prices and plan names are not a reliable current comparison.
7. **Free access alone is not sufficient differentiation.** Free lists, trackers and browser-local review tools already exist. The useful argument is coherent execution and recovery at an accessible cost.

## 7. Fresh output checks

### 7.1 Grind 75: three live configurations

Observed in the browser on the research date. All topics and difficulties remained enabled, with the default difficulty ordering and weekly grouping. Topic selection was opened and inspected. No completion data was entered.

| Configuration | Displayed questions | Displayed estimated time | Easy / Medium / Hard |
|---|---:|---:|---|
| [8 weeks, 5 hours/week](https://www.techinterviewhandbook.org/grind75/?hours=5) | 50 | 40 hours | 22 / 24 / 4 |
| [8 weeks, 13 hours/week](https://www.techinterviewhandbook.org/grind75/?hours=13) | 120 | 104 hours | 31 / 77 / 12 |
| [4 weeks, 7 hours/week](https://www.techinterviewhandbook.org/grind75/?hours=7&weeks=4) | 37 | 28 hours | 18 / 19 / 0 |

These results demonstrate responsive time-budget selection. They do not establish that a particular beginner can complete the work in those hours. The site's estimate explicitly includes an assumption about time checking the answer.

### 7.2 PrepStack: seven fresh generator scenarios

These are read-only executions of the current real generator and content loader, not invented output or live-account tests. Common settings: start **Monday 14 December 2026**, standard pace, one-topic style, no solved problems and no known-topic exclusions. Placement cases use **Blind 75**. Inputs are assumptions selected for comparison, not observed student behavior.

| Case | Availability and scope | Saved task records | Unique DSA problems | DSA problems split | Curriculum hours placed | Extra mock/behavioral hours | Omitted curriculum items |
|---|---|---:|---:|---:|---:|---:|---:|
| A | 8 weeks; 1 h Mon–Fri; weekends off; DSA only | 40 | 26 | 13 | 24.67 | 0 | 49 |
| B | 8 weeks; 2 h Mon–Fri, 3 h Sat, Sun off; DSA only | 76 | 58 | 14 | 59.83 | 6 | 17 |
| C | 4 weeks; 1 h Mon–Fri, 2 h Sat, Sun off; DSA only | 27 | 18 | 9 | 17.33 | 0 | 57 |
| D | B's hours; DSA + OS, DBMS, CN, OOP and system design | 83 | 44 | 7 | 59.88 | 4.5 | 66 |
| E | Frontend role, 8 weeks; 1 h Mon–Fri, 3 h Sat, Sun off | 73 | 0 | 0 | 38.60 | 0 | 165 |
| F | 12 weeks; 4 h Sat and Sun, no weekdays; DSA + OS/DBMS | 76 | 49 | 7 | 55.80 | 12 | 35 |
| G | 12 weeks; 30 min Mon–Fri, weekends off; DSA only | 70 | 21 | 21 | 19.83 | 0 | 54 |

All seven returned `saveEligibility.allowed: true` within the 600-record limit. That means the schedule is saveable under current rules, not that it is sufficient preparation for the advertised career goal.

**Important distinctions:**

- Task records include split parts and extras. Case G's 70 records are not 70 distinct problems.
- Case E schedules about **14.3% of estimated curriculum minutes**: 2,316 / 16,196 × 100. That is curriculum coverage, not a skill score or an employment probability. Its first practical activity is on 16 December, after the initial learning work.
- The table separates curriculum time from extra mock/behavioral time. Due reviews are not pre-completed exercises in this initial generation; their capacity is reserved and later actual reviews depend on results.
- The code reserves 70% of stated time for new work, 15% for reviews and 15% unplanned. Packing and prerequisite constraints can leave additional room unused. These are product defaults, not empirically established ideal percentages.
- Grind uses a different question pool, prioritization, time estimates and weekly organization. Therefore **50 versus 26 questions does not prove that either output is more accurate**. A common availability input is not an identical curriculum benchmark.
- Case G reveals a usability concern: many short fragments may be difficult to resume, even when the minute arithmetic is valid. This research does not classify fragmentation alone as a scheduling bug.

### Reproduction notes

The run used `generatePlan(input, getPlanData())` and `saveEligibility(plan)` from the current local modules. Hours were supplied as seven-element arrays in Monday-to-Sunday order, with `restDay: null`; zero-hour days expressed unavailable days. The temporary run output is under ignored `.tmp/competitor-benchmark-2026-12-11.json`. It is supporting local evidence, not a new tracked application artifact.

The seven cases are a focused product-output sample. They do not replace the earlier invariant/regression suites or provide a new accuracy percentage.

## 8. Where My Plan currently stands

### Strengths supported by the implementation

| Strength | Evidence in the present code | Qualification |
|---|---|---|
| Explicit capacity and omissions | [Generator](../../../server/src/modules/plan/planGenerator.js), [coverage view](../../../client/src/components/plan/PlanCoverage.jsx) | Time assumptions need learner calibration and clear explanation. |
| Recovery with preserved work | [Recovery module](../../../server/src/modules/plan/planRecovery.js), [recovery UI](../../../client/src/components/plan/StudyRecovery.jsx) | Strong local capability; not proven unique or universally understood. |
| Preview before consequential changes | [Routes](../../../server/src/modules/plan/plan.routes.js), [dialogs](../../../client/src/components/plan/StudyDialogs.jsx) | Protect this pattern in future editing features. |
| Result-dependent review and recovery | [Adjustment module](../../../server/src/modules/plan/planAdjust.js) | Exact ladder/timing assumptions are not scientifically validated for every learner. |
| Practical roadmap activities | [Milestones](../../../server/src/modules/plan/roadmapMilestones.js), [generation](../../../server/src/modules/plan/planGenerator.js) | A written project objective is not externally assessed project quality. |
| Optional self-checks, repair and application work | [Learning module](../../../server/src/modules/plan/planLearning.js), [learning UI](../../../client/src/components/plan/StudyLearning.jsx) | They already exist. Do not propose rebuilding them as entirely new features. |
| Simple daily execution surface | [Today](../../../client/src/components/plan/StudyToday.jsx) | Preserve its tasks/time/one-Start rule; other controls belong elsewhere. |
| Multiple established resources | [Content loader](../../../server/src/modules/plan/planData.js) | Internal sheet progress linkage is not automatic remote LeetCode synchronization. |

### Concrete gaps and friction

**G1. Curriculum editing does not match the user's mental model.** The builder's known-topic controls exclude DSA topics. They do not let a learner tailor all roadmap lessons or steps. The current options loader explicitly says only DSA practice topics can be excluded. Individual move/skip/minute controls exist, but are not a full curriculum editor. Sources: [planData.js](../../../server/src/modules/plan/planData.js), [builder](../../../client/src/components/plan/PlanBuilderForm.jsx), [schema](../../../server/src/modules/plan/plan.validators.js).

**G2. There is a confirmed language mismatch in foundation guidance.** `startingChecks` tells the learner to work in their preferred language, but the linked language guide is a fixed MDN JavaScript Functions page. That is unsuitable as the only foundation reference for a Python or Java learner. This was confirmed by reading and calling the function; no fix was made. Source: [planLearning.js](../../../server/src/modules/plan/planLearning.js).

**G3. A saveable plan can represent a small portion of a large goal.** Case E is structurally valid but covers only a small fraction of the estimated frontend curriculum. The product should communicate the achievable scope plainly before saving. A technical coverage warning may not answer a beginner's question: “What will I actually be able to do after this?”

**G4. Existing learning/recovery controls can be hard to discover.** Learning checks and adjustments are placed in the Plan surface alongside other settings. Your friends' report of confusion is direct local feedback; code inspection suggests discoverability as a hypothesis. Their exact point of confusion still needs observation. Do not describe that hypothesis as a newly reproduced UI bug.

**G5. Time calibration is based on self-reported effort, not measured study duration.** The learning module uses recent completed activities and more/less effort feedback to offer a bounded estimate adjustment. This is useful, but does not establish that 70 minutes is the right duration for every Medium problem. Source: [planLearning.js](../../../server/src/modules/plan/planLearning.js).

**G6. Many fragments can obscure meaningful progress.** Case G produces 70 records for 21 problems. Existing part labels are correct, but learners may still benefit from seeing complete exercises and a useful resumption cue. This is a product hypothesis requiring a small usability check, not proof of incorrect numbering.

**G7. Self-reported success is not independently verified competence.** The model stores assistance, explanation/testing reports and attempts, and can suggest application work. It does not automatically establish interview performance from those reports. Source: [model](../../../server/src/modules/plan/plan.model.js), [learning module](../../../server/src/modules/plan/planLearning.js).

**G8. Planning explanation is fragmented.** Task objectives, coverage warnings and change previews each explain part of the system. A learner still needs an accessible explanation of the overall loop: learn, attempt, use help appropriately, record the result, review and recover. This is where contextual help could provide value before a general chatbot.

### Comparative assessment

- **Scheduling/recovery:** substantial capability, with a useful combination of controls. No global superiority ranking is established.
- **Curriculum control:** partial; DSA exclusions and individual-task edits do not satisfy the broader roadmap-editing request.
- **Learning guidance:** existing foundations and practical tasks are useful; language relevance, scaffolding and visibility need improvement.
- **Feedback on actual work:** limited compared with products that offer evaluated practice, integrated execution or mentors; their advertised scoring quality also needs independent evaluation.
- **Uniqueness:** a crowded category. A convincing difference must emerge from a noticeably better preparation workflow and credible examples of learner benefit.

## 9. Recommended opportunities, in priority order

These are proposed decisions for discussion. They do not change the existing build order or authorize implementation.

| Priority | Improvement | Why the evidence supports it | Smallest useful scope | What would demonstrate improvement |
|---|---|---|---|---|
| P0 | Explain the preparation loop and existing controls | F01/F02/F12/F16 and friends' confusion | Clear Plan/task help for starting, getting stuck, changing work and missing days; contextual links to existing controls. | Learners can complete those actions and explain the result without the owner coaching them. |
| P0 | Correct language relevance | F03 and confirmed G2 | Ask or infer an explicitly chosen practice language; use the right reference or clearly label supported languages. | Python/Java users do not receive unexplained JavaScript-only foundation guidance. |
| P1 | Add controlled roadmap customization | F03/F07 and friends' request | At curriculum level: include, prioritize, defer or mark familiar; show dependencies, available time and a preview. | Users can remove irrelevant material and confirm the resulting schedule without losing progress. |
| P1 | Explain achievable scope before saving | F07/F11 and Case E | Plain summary of what fits, what remains and whether the plan is a foundation phase or broader revision. | Learners correctly describe the plan's limits; fewer misunderstand it as complete job readiness. |
| P1 | Make “I am stuck” actionable | F04/F05/F12/F15 | A small help path: identify the gap, open a suitable example/prerequisite, attempt again, record assistance. Reuse existing repair recommendations. | Learners can resume productive work rather than repeatedly postponing the same exercise. |
| P2 | Expose evidence-aware progress | F08/F09/F14 | Distinguish completed, assisted, recalled and independently applied work using existing evidence where possible. | Learners understand which topics need practice without interpreting a completion bar as mastery. |
| P2 | Improve short-session continuity | F10/F11 and Case G | Show the whole exercise, which part is next and a concise stopping/resumption note. | Learners can resume a split task without reconstructing the entire previous session. |
| P2 | Reduce duplicate tracking | F02/F14 and tracker/extension alternatives | Start with useful export/import or clearer resource handoff; evaluate an extension only after this friction is observed. | Less repeated data entry and fewer abandoned updates; no unsupported remote-sync claim. |
| Later | Context-aware AI tutor | F13/F14 and friends' request | First identify which of the four help jobs is unmet. Add a bounded service only if its value and operating budget are established. | Useful assistance, controlled answer leakage, acceptable cost and clear privacy behavior. |
| Separate | Resume/JD or ATS-related work | Friends' additional request | Clarify the desired resume check and existing Role Analyzer overlap. | A concrete resume need is met; it is not used as a substitute for making My Plan clear. |

### Roadmap editing: a safer product definition

Start with **“Customize what I study”**, not an unrestricted visual graph editor.

1. Show the current curriculum as understandable topics and milestones.
2. Let the learner state relevance: study, prioritize, defer, or already familiar.
3. Warn when a selection removes a prerequisite; give an understandable choice rather than silently fixing it.
4. Keep completed evidence, stable task identity and locked commitments intact.
5. Refit only eligible unfinished work and show the time/coverage changes before confirmation.
6. Keep a way to review the previous plan state through the existing history/protection model.

“Already familiar” should not automatically mean “proven proficient.” Optional checks can provide more evidence without forcing a long assessment before the first useful session.

### A useful help experience without a new paid model

Use truthful **Plan help** rather than calling predetermined answers AI. Useful actions include:

- Explain these time estimates and the reserved review room.
- Explain why part of the curriculum was omitted.
- Show how to change hours, select a later deadline or pause.
- Explain a review versus new practice versus a split continuation.
- Open the existing task objective, related notes, quiz or repair recommendation.
- Explain what information the learner should record after using hints.

This avoids new per-message model charges. It still requires design, content maintenance and ordinary hosting resources; it is not literally cost-free to operate.

An optional future export could let a learner deliberately share selected plan context with their own assistant. That should be explicit, exclude sensitive material by default and never be described as an in-product tutor with guaranteed memory or accuracy.

## 10. What the learning evidence supports

The user reports explain needs; learning research helps evaluate possible responses.

- [Karpicke and Blunt's retrieval-practice study](https://pubmed.ncbi.nlm.nih.gov/21252317/) supports investigating active retrieval rather than relying entirely on rereading. It does not prove a coding-interview outcome or a particular PrepStack review duration.
- [Cepeda and colleagues' spacing research](https://digitalcommons.usf.edu/psy_facpub/1766/) shows that spacing and the intended retention interval interact. It does not validate one fixed review ladder for every problem and learner.
- [Microsoft's technical interview guidance](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) includes problem solving, design, implementation and testing. This supports practice that asks for explanation and tests, beyond a solved count. It describes one employer's guidance, not every interview.

Do not promise that replacing the review algorithm, adding an AI model, or increasing the number of tasks will automatically improve hiring outcomes.

## 11. How to validate the next changes

Use a short observed session before expanding the feature set. Include a beginner, a learner who already knows some roadmap material, a working learner and someone returning after a gap. These are proposed scenarios, not a claim that a handful of people represents the market.

| Task to observe | Evidence to record | What not to substitute for evidence |
|---|---|---|
| Create a relevant plan | Can they explain what it includes and omits? | “The page looks good.” |
| Customize the curriculum | Do they find the right control and predict what will change? | Merely checking whether a button exists. |
| Start a session and get stuck | Can they find appropriate help and continue? | Counting how many tutor messages they send. |
| Finish with hints | Do they accurately record assistance and understand the follow-up? | Treating an accepted solution as independent performance. |
| Miss several days | Can they recover without losing confidence in saved progress? | Only checking that the rebuild request returns success. |
| Return to an earlier topic | Can they explain or apply the idea independently? | A familiar multiple-choice answer alone. |

Record the screen/action where confusion happens, the learner's expected behavior, their actual action, the assistance needed and whether the task was completed. This creates actionable local evidence and lets future priorities follow observed problems.

For ongoing evaluation, distinguish product comprehension, task completion, return-to-study behavior and independent practice outcomes. Keep these measures separate; do not merge them into an unexplained universal readiness score.

## 12. Recommended decision

Discuss a focused next release around three connected outcomes:

1. **I understand my plan and know how to use it.**
2. **I can tailor the curriculum to what I need.**
3. **When I struggle or fall behind, I know the next useful action.**

The existing planner already supplies much of the underlying machinery. Improving its clarity and relevance is a more evidence-supported immediate opportunity than competing on the number of AI features.

The longer-term opportunity is a preparation workspace that connects realistic planning, useful practice evidence and reliable recovery. That remains a direction to earn, not a claim of an uncontested market.

## 13. Verification and limits of this report

- Current source was inspected read-only in the local workspace, including the builder, schemas, routes, generator, learning/recovery logic, model and study surfaces.
- Three public Grind 75 outputs were operated and read in the browser. Paid competitor schedules, recovery edge cases and AI graders were not executed.
- Seven current PrepStack outputs and the foundation-check reference were executed without database access, production requests or environment-file reads.
- Older local research was consulted as historical context. Its dated outputs and prices were not silently relabeled current.
- Some source pages were available only as indexed text. Access limitations are recorded; a search failure is not treated as absence of a feature or feedback.
- The report contains no new product code, dependency, seed, migration, deployment or paid-service commitment. Application test suites were not rerun for this research/documentation task.
- Existing owner files under `IMP` and unrelated workspace changes were preserved. The master plan remains a separate document; this report does not mark its proposed capabilities implemented.

**Final assessment:** My Plan has credible functionality and a useful engineering base. Its next competitive improvement should be visible in the learner's experience: relevant work, understandable decisions, productive help and preserved momentum.

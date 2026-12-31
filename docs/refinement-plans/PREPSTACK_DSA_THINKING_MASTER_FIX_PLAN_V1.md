# PrepStack — DSA Thinking Master Fix Plan v1.0

**Date:** 28 December 2026  
**Status:** Proposed implementation specification; no source-code changes authorized by this document.  
**Owner:** Sahil Sameer / PrepStack  
**Product:** DSA Thinking, a first-class module **inside PrepStack**, not a separate platform.  
**Execution:** Exactly eight implementation phases, each independently gated.  
**Operating constraint:** ₹0/month incremental mandatory infrastructure; reuse the existing PrepStack architecture and content where sound.  
**Core goal:** Help a learner independently understand, derive, select, implement, verify and adapt approaches to unfamiliar interview problems.

> **Teach the thinking behind solutions, not just the solutions.**  
> Make the experience large in usefulness and depth of coverage, not in compulsory reading length.

## Executive decisions

| Decision | Direction | Why |
|---|---|---|
| Identity | PrepStack DSA Thinking | One integrated preparation ecosystem, not a competing product |
| Audience | Complete beginners through interview-ready developers | The same curriculum must support different starting points |
| Teaching | Observe → reason → try → explain → transfer, flexibly applied | Understanding must lead to independent application |
| Curriculum | Data structures, algorithmic strategies and thinking skills cross-linked | Topics and named patterns alone cannot diagnose reasoning gaps |
| Content scope | Concise, connected, interactive explanations; optional deeper detail | User explicitly rejects textbook-like full-length lessons |
| Practice | Guided, independent, mixed, transfer and interview-relevant | Learners need both strategy acquisition and strategy selection |
| Genuine questions | Interview-relevant links, verified provenance and original educational adaptations | Reliability and usefulness matter more than question counts |
| UI | Premium, clear, interactive, mobile-ready amber identity | Reduce confusion and help users take action |
| Adaptive learning | Evidence-based, integrated into existing PrepStack mechanisms | A learner's mistakes should determine the next activity |
| Architecture | Corrective, incremental, preserve valid existing assets and behavior | Avoid rewriting merely for aesthetics or introducing parallel systems |
| AI | Optional, nonessential; authored feedback and deterministic checks first | Accuracy, privacy and cost |
| Release | Vertical slice, test with learners, then expand | Demonstrate teaching quality before multiplying content |

**Interpretation of the owner's unfinished wording “we will not completely”:** this plan assumes it means *do not completely rebuild the existing module or copy competitors wholesale*. It preserves useful work and replaces only what fails the revised standard. This is an explicit interpretation, not a confirmed additional constraint. The owner has confirmed eight phases.

## Contents

- 1–5: Current state, problem, vision, principles and scope
- 6–10: Student and teacher first-principles research, evidence, learner feedback and competitors
- 11–17: Curriculum, pedagogy, content and worked examples
- 18–23: Practice, question provenance, verification and assessment
- 24–29: UX, visuals, learner journeys, accessibility and adaptive integration
- 30–35: Architecture, contracts, persistence, privacy and migration
- 36: Exactly eight implementation phases
- 37–42: Release criteria, evaluation, risks, before/after and research register

---

# 1. Baseline: what exists and what must be fixed

## 1.1 Evidence and scope

Previous repository audit in this conversation inspected the main branch snapshot identified as commit `d76610e23d734635403fcd76bea8958c5b46abbc` (26 December 2026). The live website was inspected again on 28 December. The following figures are **dated audit observations**, not a newly measured inventory or evidence of current production behavior after that date:

| Prior observed inventory | Count / status |
|---|---|
| Topic areas | 15, plus foundations |
| Pattern / approach guides | 35 |
| Variations | 125 |
| Reasoning tasks | 105, largely self-reported in the prior audit |
| Practice sets | 17 |
| Connected DSA sheets | 5 |
| Individual reasoning attempt persistence / independent grading | Not established in the prior audit |

Repository reference: [PrepStack](https://github.com/SahilSameer18/prepstack), [audited commit](https://github.com/SahilSameer18/prepstack/tree/d76610e23d734635403fcd76bea8958c5b46abbc). Live reference: [DSA Thinking](https://prepstack-ss.vercel.app/dsa/thinking).

Do not assume any new API, route, model, storage or feature exists simply because it appears later in this plan. Phase 1 must recheck the actual checkout, update the inventory and document integration contracts. No new independent full source audit was completed for this document; a GitHub code-search attempt did not return matching results. This plan consolidates the earlier audit, observed UI and research, not a claim of a fresh exhaustive repository inspection.

## 1.2 Owner feedback and diagnosed problems

- Owner's subjective UI rating: **2/10**; the experience is difficult to understand and confusing even to its creator.
- Content needs substantially better clarity, connected reasoning, beginner accessibility, interactivity and useful depth.
- Current long lists and technical labels can require domain knowledge before the learner knows what to do.
- Existing topic guides and variants are valuable foundations; they should be reviewed, not discarded.
- Self-reported completion is not the same as independently demonstrated competence.
- Visual polish cannot fix an incomplete teaching or feedback loop.
- A student who knows a solution after reading it may still fail when the label, wording or constraints change.
- The navigation must expose the module naturally; typing a URL must not be required.

## 1.3 Preserve, change, add, defer

| Preserve after verification | Change | Add | Defer |
|---|---|---|---|
| Existing module identity, routes/links | Navigation, information hierarchy, wording | Short interactive discovery lessons | Full programming language courses |
| Existing content IDs, sheet references and valid explanations | Topic/pattern organization where confusing | Mixed and transfer practice | Full cloud code judge |
| Useful variation families | Validate and reorganize tasks | Structured feedback and evidence | Paid LLM dependency |
| Existing progress and account architecture | Separate reading from demonstrated skill | Diagnostics, adaptive recommendations | Competitive rankings/certifications |
| Existing design tokens, auth, routing and shared components | Mobile and desktop learning flow | Accessible visualization primitives | Animation for every minor concept |
| Existing PrepStack planning/review capabilities | Integrate rather than duplicate | Source registry and content CI | Massive question replication |

Do not delete historical items, invalidate prior completion, or reset user plans to simplify migration.

# 2. Product mission and non-goals

## 2.1 Mission

A learner should be able to encounter an unfamiliar algorithmic problem, understand its contract, create small examples, identify useful properties, develop at least one correct approach, improve it where possible, justify correctness and complexity, implement it in a familiar language, test edge cases and adjust to a changed requirement.

A complete beginner should be able to start reasoning from concrete examples without already knowing DSA jargon. However, implementation requires basic programming skill. Provide bridges to relevant fundamentals rather than promise programming competence without instruction and practice.

## 2.2 Not the goal

- Not a full computer science textbook or a full programming tutorial.
- Not a replacement for DSA Sheets or external coding practice.
- Not a list of keywords mapped mechanically to algorithms.
- Not a platform promising interview success or unsupported readiness scores.
- Not a generic visualizer that students only watch.
- Not an AI answer generator.
- Not a copy of Brilliant, VisuAlgo, LeetCode, NeetCode, AlgoMonster or takeUforward.
- Not a new independent app, login, database or recommendation system.

## 2.3 Measurable product outcome

The user demonstrates better independent reasoning on unseen, comparable problems after learning. Completion statistics, activity streaks and subjective confidence are secondary indicators, not proof.

# 3. Relationship to PrepStack

| Module | Core responsibility | Connection to Thinking |
|---|---|---|
| DSA Sheets | Curated actual coding problems and preparation coverage | Link appropriately challenging problems; retain canonical solved status in sheet system |
| DSA Thinking | Develop reasoning, strategy selection, transfer and verification | Own thinking-specific activities and skill evidence |
| My Plan | Manage preparation priorities and available time | Recommend reasoning tasks with clear reasons; never silently overwrite a saved plan |
| Revision | Reinforce knowledge at intervals | Schedule recall, contrast and novel variations where integration exists |
| CS Notes / Roadmaps | Knowledge foundations and learning routes | Contextual links; no duplicative full lessons |
| Dashboard | Unified status and next actions | Surface concise progress and recommended activity |
| Skill Graph (where available / planned) | Relationships and prerequisite evidence | Map concepts and thinking competencies; do not invent current implementation |
| Interview simulation (where available / planned) | Practice under interview conditions | Reuse independent challenges and verbal defense |
| DebugLab (planned / separately governed) | Real code comprehension, debugging, tests, engineering judgment | Share relevant competencies and review mechanisms; retain distinct content and tasks |

**Boundary:** a learner who solves a Thinking exercise should not automatically get a LeetCode problem marked accepted. A learner who marks a sheet problem solved should not automatically be labeled an independent reasoning expert.

# 4. Product principles

1. **First principles before templates.** Derive from the problem, not from the title of an algorithm.
2. **Evidence before claims.** Measure observable actions, record provenance.
3. **Short but connected.** Each explanation has a purpose, an example and a logical connection to the next idea. Avoid abrupt disconnected sentence cards.
4. **Active before passive.** A learner should predict, modify, choose, explain or test when it adds value.
5. **Scaffolding without dependency.** Assistance gradually disappears; no mandatory hint tax or time punishment.
6. **Multiple valid approaches.** Evaluate correctness and constraints instead of one expected keyword.
7. **Contrast good and bad cases.** Show when a method is suitable and where assumptions fail.
8. **Transfer before mastery.** Reassess unfamiliar cases without revealing pattern labels.
9. **Accessible by default.** Meaningful text alternatives, keyboard use, readable mobile layouts and reduced motion.
10. **Accuracy-first and zero-cost.** Deterministic grading and reviewed content are core; optional AI never blocks practice.
11. **Integrate, don't duplicate.** Extend existing catalog, planner, review and auth contracts only where justified.
12. **Depth is selective.** Teach enough to reach independence; allow optional deep dives rather than compulsory lengthy reading.

# 5. Two perspectives and two first-principles models

We build from both directions and combine them in every activity.

# 6. First principles from the student's perspective

## 6.1 Begin with the human, not the syllabus

Assume a student may have never studied CS, may know only basic syntax, may be learning English as an additional language, may have a phone rather than a laptop, or may have already solved hundreds of problems but still be dependent on editorials. The system must not conflate these people.

| Human need | First-principles reasoning | Product consequence |
|---|---|---|
| Understand the task | You cannot solve a problem you cannot represent | Small examples, input/output, glossary, visual problem contract |
| Know how to start | A correct result can be reasoned manually before code | Ask what a person would do with 3–6 items |
| See the missing idea | Fast methods exploit structure or avoid work | Animate or inspect repeated work, then discover a reusable observation |
| Understand why | Memorized templates fail when assumptions change | Invariants, elimination reasoning, state definitions and counterexamples |
| Get unstuck | Unproductive struggle overwhelms or wastes time | Contextual, progressive hints and just-in-time prerequisites |
| Become independent | Guided success is not independent success | Fade hints, remove topic cues, provide novel problems |
| Remember | Familiarity with a solution can be misleading | Active recall and delayed transfer |
| Trust progress | A wrong answer does not define ability | Specific evidence, uncertainty, improvement path, no shame or inflated scores |
| Finish real prep | Interviews require communication, code and tests | Link to actual interview practice and changed constraints |

## 6.2 Student's mental progression

1. **What am I being asked?** Identify inputs, output and requirements.
2. **Can I solve a tiny example manually?** Draw, count, list options, trace.
3. **What makes a simple correct approach?** Derive an exhaustive or direct method where appropriate.
4. **Where is the work or bottleneck?** Compare repeated calculations, repeated search, state revisiting, and complexity.
5. **Which property helps?** Ordering, monotonicity, overlap, connectivity, constraints, independence, repeated states.
6. **Which strategy fits and why?** Consider alternatives; explicitly reject unsuitable methods.
7. **Can I implement and check it?** Translate reasoning to code; verify correctness and corner cases.
8. **What if something changes?** Adapt when input properties or objective differ.

This is a mental toolkit, **not an eight-step mandatory screen sequence**. Some problems are best solved directly, without brute force or optimization. Some have multiple equally suitable approaches. Expert users can bypass familiar scaffolding.

## 6.3 Learner segments and entry routes

| Segment | Example starting gap | Experience |
|---|---|---|
| A: no CS background | Does not know index, state, loop | Short no-code reasoning, micro-bridges, terminology introduced after use |
| B: novice coder | Knows syntax, cannot decompose | Trace small examples and complete reasoning steps |
| C: topic learner | Knows DS/algorithms, cannot select | Compare methods, find property, explain applicability |
| D: interview learner | Can solve familiar problems, struggles on variations | Unlabeled mixed tasks, follow-ups, time management, real coding transfer |
| E: experienced developer | Needs specific refresh / speed | Skip foundations, direct pattern explorer and challenge |
| F: returning learner | Has weak retention or missed days | Resume exact activity; optional recall before next challenge |

A self-selected entry choice is useful but not a permanent label. Use optional short diagnostic to refine it. A beginner who already knows arrays can skip that bridge; an experienced developer weak at recursion can revisit it.

## 6.4 Language and emotional accessibility

- Introduce plain English first, technical term in parentheses after the idea.
- Prefer “move the right boundary forward” to unexplained “advance R to maintain invariant.”
- Define terms like contiguous, subarray, subsequence, constraint, valid, duplicate and invariant at first use.
- Do not say “obviously,” “just apply,” “trivial,” or “you should know.”
- Make wrong attempts useful; separate the error from the person.
- Avoid compulsory code language choice until needed. Offer examples in languages PrepStack actually supports; confirm catalog in Phase 1. Candidate prioritization is Java, JavaScript and C++/Python only according to actual demand and verification capacity, not a promise to implement all.
- Optional translation/glossary can be added after accuracy and accessibility checks; no mandatory automated translation.

# 7. First principles from the teacher's / product perspective

## 7.1 Begin with the target behavior

An educational interaction should exist only if it helps a learner understand, practice, retrieve, discriminate, verify or demonstrate a competency.

Design backward:

1. Define the transferable competency.
2. Identify prior knowledge required.
3. Identify typical misconceptions and reasons for incorrect answers.
4. Construct a tiny worked example showing the underlying principle.
5. Ask learners to make a concrete decision, prediction or explanation.
6. Provide responsive feedback and optional hints.
7. Reduce support and create an unfamiliar task.
8. Record only evidence actually observed, link to further practice and reassess later.

## 7.2 Teacher's checklist

| Requirement | Why | Implementation |
|---|---|---|
| Correctness | Incorrect diagrams can teach false rules | Verified reference traces, edge cases and alternative solutions |
| Context | Facts alone do not transfer | Show where an idea comes from and what it accomplishes |
| Scaffolding | Starting from a blank editor may overload novices | Worked examples, partial traces, ordering tasks, then independent |
| Selection | Named lessons give answers away | Hide pattern clues during mixed practice |
| Contrast | Similar wording may require different reasoning | Paired examples and counterexamples |
| Explanation | Correct output may be guessed | Ask why and what must remain true; graded structured responses where possible |
| Feedback | Right/wrong without reasons teaches little | Specific cause and next resource |
| Measurement | Completion alone is weak evidence | Record attempt mode, hints, novelty and outcome |
| Retention | Immediate recall may fade | Delayed practice and review |
| Time | Learners have limited preparation time | Short optional paths; no friction-filled steps |

## 7.3 Combined operating model

```mermaid
flowchart TD
 S[Student goal and starting knowledge] --> G[Identify prerequisite and skill gap]
 G --> W[Concrete explanation or worked example]
 W --> P[Active prediction or reasoning]
 P --> F[Specific feedback]
 F --> A[Less-guided application]
 A --> T[Unfamiliar or contrasting problem]
 T --> E[Observable evidence]
 E --> R[Personalized next practice / review]
 R --> G
 A --> C[Linked coding interview practice]
```

The teacher designs the conditions; the student performs the reasoning. The product must not silently substitute a solution for a student's thinking.

# 8. Research: what learning science supports

Research is not a guarantee of product performance. Different sources examine different populations, including school mathematics and introductory programming, not necessarily adult Indian interview candidates. Apply the principles as testable design hypotheses.

| Finding / source | Evidence strength and limitation | Decision for PrepStack |
|---|---|---|
| Lister et al., multinational novice programming study (2004): weak code tracing and completion among introductory students | Direct programming evidence; foundational skill, not all interview outcomes | Test tracing before advanced problem solving; bridge weaknesses |
| Sentance, Waite, Kallia PRIMM (2019): school study involving 493 students in 13 schools; Predict/Run/Investigate/Modify/Make | Relevant programming pedagogy; younger population and classroom context | Use short prediction, inspection, modification and independent tasks |
| Hundhausen et al. (2002): meta-study of 24 algorithm visualization experiments | Directly relevant to visualization; older tools, mixed conditions | Require meaningful use rather than passive animation |
| Renkl et al. (2004): fading worked solution steps | General learning evidence; context-dependent | Progressively remove support; don't treat every learner the same |
| Margulieux et al. (2019): subgoal-labeled programming worked examples pilot | Direct CS1 evidence; pilot not proof for all tasks | Explain what reusable steps accomplish rather than line-by-line recital |
| Rohrer et al. (2020): randomized 54-class math study, delayed test 61% vs 38% for mixed vs blocked practice | Strong controlled result in mathematics, not DSA efficacy | Use labeled learning early, unlabeled mixed practice later |
| Dunlosky et al. (2013): review of learning techniques | Broad support for retrieval and distributed practice; complex DSA transfer still needs validation | Use recall, spacing and delayed unfamiliar practice |
| Sinha & Kapur (2021): meta-analysis of 53 studies, average advantage for appropriately designed problem-solving-before-instruction | General evidence; productive failure depends on design and prior knowledge | Offer short discovery attempts for prepared learners; scaffold complete beginners |
| Shute (2008): formative feedback review | General education evidence; task/context affects timing | Specific, timely, supportive feedback; delayed feedback in independent assessments |
| Chi, Feltovich, Glaser (1981): experts categorize physics problems by principles rather than surface features | Analogy from physics, not direct DSA proof | Teach deep properties rather than keyword matching |
| Ericson et al. (2022): systematic review of Parsons problems | Programming-specific; tasks simplify coding, do not replace full generation | Optional code-block ordering and completion with transfer to real code |
| CAST UDL guidelines (2024): multiple representations, clear vocabulary and accessibility | Design guidance, not an effect size | Provide readable text, visual alternatives and flexible interaction |

**Important tension:** worked examples help beginners; discovery problems can help prepared learners. Do not choose one universal method. The rule is to match support to current knowledge and gradually remove it.

# 9. Real learner feedback and implications

Public posts are qualitative, self-selected and not independently verified. They are useful for identifying pain points, not for estimating prevalence or claiming that other platforms fail all learners. Dates reflect the source reports/search results.

| Public report | Reported problem (paraphrased) | Feature response | Validation |
|---|---|---|---|
| [Reddit, Dec 2025](https://www.reddit.com/r/leetcode/comments/1ph4wif/) | Years of practice, difficulty understanding statements, generating brute force, tracking variables and remembering | Comprehension, trace bridges, manual reasoning, retention | Diagnostic separates causes |
| [Reddit, May 2026](https://www.reddit.com/r/leetcode/comments/1te3365/) | Understands explanations but cannot see how optimizations were discovered | Derivation labs and observation prompts | New problem reveals whether insight transferred |
| [Reddit, Jul 2026](https://www.reddit.com/r/leetcode/comments/1v84oc4/) | Can often find brute force but cannot develop optimal solution for unfamiliar medium problems | Bottleneck identification and constraint comparison | Independent optimization activity |
| [Reddit, Sep 2026](https://www.reddit.com/r/learnprogramming/comments/1wfat4w/) | Around 200 completed problems; jumps to algorithm labels before understanding structure | No labels in mixed mode, requirement extraction, counterexample prompts | Approach selection and rationale |
| [Reddit, Dec 2026](https://www.reddit.com/r/leetcode/comments/1ymdhpn/) | Around 400 problems; understands code after seeing solution, struggles with modified problems | Unseen variants, retrieval and deliberate practice | Delayed transfer outcome |
| [Reddit, Mar 2025](https://www.reddit.com/r/leetcode/comments/1j7ye7z/) | Forgets solutions after days; relies on explanations | Reconstruct key insight from memory, not reread code | Delayed assessment |
| [Reddit, Jul 2026](https://www.reddit.com/r/leetcode/comments/1v9pkjs/) | Can identify some patterns but struggles to find invariants or implement unfamiliar problems | Distinguish strategy choice, correctness and implementation evidence | Separate skill feedback |

Owner feedback: UI 2/10, confusing words, lack of beginner-friendliness and inadequate interaction. This is direct stakeholder feedback, not a general user survey. Conduct first-hand PrepStack observation in Phase 1 and pilot in Phase 8.

Interview relevance: [Microsoft technical interviewing guidance](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing) emphasizes breaking down problems, clarifying requirements, planning, correct code, testing and complexity. It supports our target behaviors; individual company rounds differ.

# 10. Competitor analysis and visual takeaways

## 10.1 Competitors are not identical products

| Product and primary source | Observed / documented offering | What to take | What not to copy or assume |
|---|---|---|---|
| [LeetCode study plans](https://leetcode.com/studyplan/) / [Top Interview 150](https://leetcode.com/studyplan/top-interview-150/) | Curated interview sets, categorized problems, deeper topical study plans | Provenance, links, problem quality, real independent coding | Do not clone question text, proprietary tags/editorials or full judge |
| [NeetCode](https://neetcode.io/) | Roadmaps, organized pattern lists, courses, explanations and practice | Simple learning order, a few strong representative exercises | Do not clone graph, videos or proprietary explanations |
| [takeUforward A2Z](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) | Broad topic sequence, brute-force-to-optimized explanation, practice and revision | Clear sequence, derive better approaches and show complexity | Do not assume topic-wise teaching is universally inferior; retain useful topical structure |
| [AlgoMonster flowchart](https://algo.monster/flowchart) | Decision-oriented algorithm selection with explanatory nodes | Ask property-based questions, present candidate approaches | Never present a rigid flowchart as guaranteeing the correct algorithm |
| [Interview Cake](https://www.interviewcake.com/programming-interview-questions) | Progressive hints and explanations for interview-style problems | Contextual hints, reveal insight step by step | Don't copy protected questions or explanations; no forced hint ladder |
| [Brilliant CS](https://brilliant.org/cs/) | Visual, interactive, plain-language conceptual learning and personalized practice as described by site | One meaningful action, responsive feedback, concrete examples | Don't create a visually indistinguishable interface or assume effectiveness claims are independently verified |
| [VisuAlgo](https://visualgo.net/en/) | Algorithm visualization, interactive inputs, generated quizzes and answer verification | Accurate, manipulable state, step control, check predictions | Respect its stated restrictions on forking/hosting client files; build original visualizations |
| [Hello Interview](https://www.hellointerview.com/dashboard) | Interview-oriented preparation checklists, pattern refresh and practice; [guided practice overview](https://www.hellointerview.com/practice/overview) | Clear stages, real interview context and feedback | Do not infer DSA feature coverage from unrelated system design or AI-coding formats |
| [HackerRank](https://www.hackerrank.com/domains/algorithms) | Algorithm practice and assessment ecosystem | Structured problem contracts and correctness checks | No scraping or cloning protected employer tasks |
| [CodeSignal](https://codesignal.com/) | Skills practice and assessment ecosystem | Objective assessment and clear skill requirements as research direction | Verify current task formats and terms before using them |

Last reviewed: 28 December 2026 for the earlier web research on the first eight products. HackerRank/CodeSignal are additional source candidates, not a fully audited feature comparison in this document.

## 10.2 Specific visual patterns to study, not duplicate

| Reference | Visual/interaction idea | PrepStack design decision |
|---|---|---|
| Brilliant | Diagram paired with a short question, immediate response | Integrate an interactive object inside a connected lesson; no decorative animation |
| VisuAlgo | Visual state changes with playback, input and quiz | Preserve stable positions, show previous and current state, provide manual controls and accessible trace table |
| AlgoMonster | Branching properties for choosing an approach | Optional reasoning explorer with multiple candidates, conditions, counterexamples and “not enough information” |
| NeetCode | Visible roadmap and categories | Clear overview with prerequisites; avoid huge unexplained node network for a beginner |
| LeetCode | Consistent problem statement, sample cases, difficulty | Consistent problem contract and links to the source; keep code practice where it belongs |
| Interview Cake | Graduated assistance | Hint buttons show one helpful observation, not immediate full solution |
| takeUforward | Concrete brute force and optimization progression | Show the reason for improvement instead of simply displaying two code blocks |

These are **visual reference descriptions**, not newly captured competitor screenshots. Visit the linked primary pages and review current states at Phase 1; record a dated screenshot only when permitted and useful. Do not hotlink third-party visual assets, import UI code, or create a visually indistinguishable clone. The earlier concept mockups are available in Section 25.

## 10.3 Competitive hypothesis

There is real existing pattern-based instruction. Our opportunity is a coherent combination of beginner-friendly short interactive discovery, principle-based strategy selection, verified interview practice, independent transfer, explainable adaptive recommendations and PrepStack-wide integration.

No claim of unique market ownership or superiority without comparative testing. Research competitor strengths, build original features and evaluate user outcomes.

---
# 11. Curriculum architecture

## 11.1 Three independent but linked axes

- **Concept axis:** data structures, algorithms, language basics, complexity.
- **Strategy axis:** reusable properties and solution approaches.
- **Thinking axis:** reasoning behaviors the learner demonstrates.

A pattern can use several data structures. A concept can support several strategies. A problem can have several correct approaches. Model many-to-many links, not a single parent. Retain existing topic browsing as a familiar entry route; add an approach explorer and thinking challenges rather than force an unfamiliar syllabus.

## 11.2 Foundation bridge (no CS background)

| Bridge | Intuitive example | Minimum skill check |
|---|---|---|
| Instructions and sequence | Follow steps to arrange books | Predict order of actions |
| Values and variables | A labeled box holding a number | Update and read state |
| Conditions | Decide whether a value meets a rule | Select correct branch |
| Repetition | Check every box in a row | Trace a small loop |
| Arrays / indexing | Numbered row of boxes | Identify a valid zero-based index |
| Equality / ordering | Compare two values | Distinguish duplicate from position |
| Functions / return | A small machine with input and result | Trace argument, return |
| State change | Keep a running total | Track before/after |
| Runtime and memory | Count operations and temporary storage | Compare two simple approaches |
| Problem contract | Small input/output story | Determine what is requested, including boundaries |

No full syntax course. One short explanation, one example and an optional check per bridge. Allow direct access and skip options. Recommend a suitable programming foundation resource if the learner cannot implement yet.

## 11.3 Target topic and strategy map

This is the intended long-term catalog, not a requirement to publish every row in one phase. Map existing 15 areas, 35 guides and related items before adding duplicates.

| Topic / family | Core patterns and reasoning | Representative failure or distinction |
|---|---|---|
| Arrays | Linear scan, running state, prefix/suffix, partition, two pointers, fixed/variable window, Kadane, cyclic/index mapping where applicable | Contiguous vs arbitrary subsequence; negatives; duplicates; overflow |
| Strings | Frequency counts, windows, pointers, prefix matching, palindrome, optional advanced matching | Character model/encoding, empty string, repeated characters |
| Hashing | Membership, frequency, complement, grouping, mapping state | Extra memory; distinct indices; collisions/complexity assumptions |
| Sorting | Comparator, ordering, merge, partition, stability | Mutation, sorted property vs original index requirements |
| Binary search | Exact/first/last, bounds, monotonic predicate, answer search | No monotone condition; off-by-one; feasible interval |
| Linked lists | Node operations, reversal, fast/slow, merge | Null, cycles, aliasing, losing next pointer |
| Stack / queue | LIFO/FIFO, matching, monotonic structures, BFS frontier | Order and inclusivity; duplicate values |
| Heap / priority queue | Extremes, top-K, stream processing, merge sorted sources | Maintaining only what is needed; heap vs sort |
| Recursion | Base case, smaller problem, call stack, return, induction intuition | Missing base, no progress, redundant states, stack overflow |
| Backtracking | Choice, constraint, exploration, undo, pruning | Completeness, duplicates, incorrect undo, invalid pruning |
| Trees / BST | DFS, BFS, postorder aggregation, sorted-order invariant, LCA, path reasoning | Null child, skewed tree, BST assumptions |
| Graphs | Modeling, reachability, connected components, BFS, DFS, cycles, topological order, shortest paths, union-find | Directed vs undirected; weighted vs unweighted; negative edges; disconnected graphs |
| Greedy | Ordering, feasibility, exchange or stay-ahead reasoning | Local choice can be wrong; provide counterexample |
| DP | State meaning, transition, base case, order, memoization/tabulation, optional reconstruction | Incorrect state, invalid order, missing transitions, impossible states |
| Intervals | Sorting, merging, scheduling, sweep events | Open/closed endpoints; conflicting or touching ranges |
| Bit / math | Boolean masks, XOR facts, divisibility, modular arithmetic | Signed width, overflow, assumptions and edge values |
| Matrices | Coordinates, traversal, neighbor boundaries, grid graph, 2D prefix | Ragged vs rectangular assumptions, row/column confusion |
| Tries / advanced | Prefix structure and specialized strategies | Memory cost, character assumptions; prioritize based on actual relevance |

Topic list exceeds historic area count because it explicitly distinguishes cross-cutting families; merge into existing taxonomy during audit rather than blindly adding navigation entries.

## 11.4 Property-first explorer

Instead of a single hard-coded algorithm-selection tree, offer guided questions that produce multiple **candidate** strategies:

| Observed property | Candidate approaches | Check before adopting |
|---|---|---|
| Sorted input or monotone feasibility | Binary search, two pointers | Can a region be safely eliminated? |
| Repeated range sum/count | Prefix sums, window | Is the requested range static/fixed/variable? Can state be updated? |
| Need membership or frequency | Hash set/map, sorting | Memory constraints, ordering, duplicate requirements |
| Need repeatedly retrieve extrema | Heap, monotonic queue/stack, sorting | Online vs offline, expiry, ranking requirements |
| Unweighted graph shortest path | BFS | Equal cost? If weighted, examine alternative algorithms |
| Many smaller overlapping states | Memoization/tabulation | State captures everything necessary, order well-founded |
| Local decisions seem plausible | Greedy | Can correctness be justified or disproved? |
| Need enumerate combinations | Backtracking, pruning, DP | Output size, constraints, completeness |

Never auto-assert “this is the only solution.” Show why a property is relevant, tradeoffs, prerequisites and a counterexample. The explorer is an optional learning/reference tool, **off by default in independent assessment**.

# 12. Thinking competency model

| ID | Competency | Observable evidence |
|---|---|---|
| T01 | Understand the contract | Select/describe correct input, output and constraints |
| T02 | Represent and trace | Construct tiny cases, track states, predict outputs |
| T03 | Decompose | Define subproblems / steps, valid base conditions |
| T04 | Generate a correct baseline | Reason about complete enumeration/direct method |
| T05 | Identify useful properties | Identify overlap, ordering, monotonicity, state reuse or graph structure |
| T06 | Select/compare strategies | Justify approach, reject invalid candidate, compare alternatives |
| T07 | Optimize | Identify bottleneck and safe improvements |
| T08 | Reason correctness | Maintain invariant, prove elimination, identify valid recurrence/greedy property |
| T09 | Analyze complexity | Estimate work and memory from actual operations |
| T10 | Implement / translate | Complete code or provide externally verified/manual linked evidence |
| T11 | Test and find counterexamples | Construct discriminating cases and check results |
| T12 | Transfer and adapt | Solve novel variant or changed contract |
| T13 | Explain / defend | State rationale and tradeoffs; manual/self/peer rubric where automated evidence unavailable |

Retention is a separate dimension (timestamp and retest), not a new skill. Map IDs to canonical PrepStack skill model if already present; prevent duplication with DebugLab and shared competencies, while recognizing context differences.

# 13. Flexible teaching format (not textbook)

Each learning unit follows a **design contract**, not rigid UI steps.

Required in authoring:
- One specific objective: what the learner will be able to do.
- Prerequisite list and suggested bridge.
- Concrete problem or intuitive example with explicit contract.
- Core insight in natural language, connected explanation of why.
- At least one meaningful learner action when it contributes to objective.
- Correctness condition and relevant limitation/counterexample.
- Feedback for common mistakes.
- Short independent follow-up or link to a suitable one.
- Source / originality / version and grading evidence.

Optional where useful: runnable trace, multiple approaches, code, complexity, deeper proof, terminology cards, further interview practice. For pattern lessons, include code or pseudocode and implementation link where relevant. A small comprehension exercise need not include all stages. Use 3–12 minute learning segments as proposed pacing, not a strict time limit; advanced content may be longer when justified. Never split a coherent explanation only to satisfy a screen count. Give a reading-only equivalent and direct jump links.

## 13.1 Writing style examples

| Avoid | Prefer |
|---|---|
| “Use sliding window for contiguous subarray optimization.” | “Two neighboring ranges share most values. Keep the previous sum and update only what changed.” |
| “Maintain an invariant.” | “The total must always equal the values currently inside the range. That rule is our invariant.” |
| “DP is optimal substructure + overlapping subproblems.” | “Decide what a smaller answer represents. If future answers repeatedly need it, save it instead of recalculating.” |
| “Just use BFS.” | “Every move costs the same, so visit nodes by number of moves. The first time we reach the target, its distance is minimal.” |
| “This problem is trivial.” | “Begin with three values and try each possibility.” |

Connect examples to explanation. Put a useful diagram next to the relevant sentence; do not hide reasoning in unrelated long tabs. Avoid unexplained jargon, generic AI prose and filler badges.

## 13.2 Support fading

| Level | Learner action | Assistance |
|---|---|---|
| Observe | Predict or inspect a small example | Worked trace with explanation |
| Complete | Fill a missing step or select a correct reason | Some state and constraints shown |
| Apply | Solve a related changed input | Optional contextual hint |
| Choose | Solve without pattern label | No method shown; optional voluntary switch to guided |
| Transfer | Handle structurally different problem or requirement | Independent, feedback after commit |

Do not lock expert users into prior levels. An independent attempt using hints becomes guided evidence; it is still useful, not a penalty. Maintain separate states for abandoned, skipped, completed, assisted and independent.

# 14. Teaching unit A — fixed-size range (flagship)

**Objective:** derive an efficient method for the largest total of exactly three consecutive elements, and understand why overlap permits incremental update.

Problem: values [2,4,1,7,3,5], k=3. Pick exactly three neighboring values. Return the largest sum. Assume a valid integer k between 1 and the number of elements.

1. Manual: first sum 2+4+1=7; second sum 4+1+7=12; third 1+7+3=11; fourth 7+3+5=15.
2. Ask: what stayed the same between adjacent ranges? Shared elements.
3. Visual:
   
   ```text
   [2  4  1] 7  3  5    old sum 7
    2 [4  1  7] 3  5    remove 2, add 7 → sum 12
    2  4 [1  7  3] 5    remove 4, add 3 → sum 11
    2  4  1 [7  3  5]   remove 1, add 5 → sum 15
   ```

4. Learner predicts the new sum before stepping; editor allows valid input changes in exploration.
5. Name the technique: fixed-size sliding window.
6. Invariant: current sum equals the sum of exactly k values under the window. Updating outgoing/incoming values preserves the invariant. Visit every valid window once; best records largest encountered.
7. Brute force O((n-k+1)k), typically described O(nk); incremental O(n) time and O(1) auxiliary space.
8. Explain initialization: best starts at the first valid sum, not zero, because all possible sums may be negative.

Pseudocode:

```text
require 1 <= k <= length(a)
sum = sum of a[0..k-1]
best = sum
for i from k to length(a)-1:
    sum = sum - a[i-k] + a[i]
    best = max(best, sum)
return best
```

| Case | Expected | What it teaches |
|---|---:|---|
| [2,4,1,7,3,5], k=3 | 15 | Normal overlap |
| [-5,-2,-4], k=2 | -6 | All negative; cannot initialize best=0 |
| [4], k=1 | 4 | Single value |
| [3,1,2], k=3 | 6 | Only one valid window |
| [1,2], k=0 or 3 | Invalid request | Contract boundary |

**Contrast:** shortest range with sum at least target using nonnegative values admits a standard expanding/shrinking approach. Negatives can invalidate that particular assumption. Example [1,-1,5], target 5: the whole range reaches 5; removing the first 1 leaves 4 and a naive shrink stops, missing [5]. Do not claim negatives break fixed-size sums; they do not. Advanced alternate monotonic deque/prefix strategy can be linked, not required initially.

**Transfer:** maximize total rain collected in exactly four adjacent days; then contrast arbitrary range sum queries (prefix sums) and variable-length constraints. New story alone is insufficient; include structurally changed constraints.

# 15. Teaching unit B — search / hash / two pointers comparison

**Objective:** choose a correct pair-sum approach from the problem properties.

Problem: find whether two distinct positions contain values summing to 9. Example [8,1,4,5], answer true (8+1 or 4+5). 
- Direct baseline: check pairs i<j; complete, O(n²).
- Hash set: for each value x, check whether 9-x was seen, then insert x. Expected O(n) time, O(n) additional memory under ordinary hashing assumptions; checking before insertion prevents reuse of the same position.
- If sorted, two pointers can move based on sum comparison; O(n) scan and O(1) extra space. Sorting unsorted input costs typically O(n log n) and may affect original indices/mutation constraints.
- If original indices must be returned, preserve them or use map strategy; if all pairs are required, output size may dominate.

**Interactive decisions:** choose a complement; identify what information must be remembered; for sorted array predict which pointer can move and why; select a counterexample to blindly running two pointers on unsorted data.

Edge cases: duplicate [4,4], target 8 true; [4], target 8 false; no pair; negative values; overflow bounds; return semantics when multiple pairs. Do not grade only one approach if alternatives meet constraints.

**Transfer:** membership vs count of pairs (frequency required); streaming vs sorted fixed input; exact pair indices vs boolean.

# 16. Teaching unit C — recursion and DP

**Objective:** understand the difference between a smaller problem, repeated subproblem and stored answer.

Problem: count ways to climb n steps using jumps of one or two. Define dp[i] as number of ordered sequences reaching exactly i steps. dp[0]=1 (one empty way), dp[1]=1. For i>=2, every valid final jump is either from i-1 or i-2; the sets are disjoint, dp[i]=dp[i-1]+dp[i-2]. For n=4, answer 5.

Interactive progression:
- List sequences for n=3 (1+1+1, 1+2, 2+1).
- Draw recursive tree; highlight repeated states.
- Predict dp[4] from previously calculated values.
- Change step sizes to {1,3}; redefine recurrence and handle unreachable states.
- Contrast a task that asks for a minimum number of steps rather than count; change state and aggregation.
- Explain time and space: naive recursion exponential as n grows, memoized/tabulated O(n), rolling O(1) for the original recurrence (subject to numeric range).

Error patterns: forgetting empty way, returning a path instead of count, wrong final jump, reusing wrong state, ignoring overflow/modulus as applicable. Use small inputs for visual tree; never generate exponential-sized UI or run arbitrary recursion.

# 17. Teaching unit D — graphs and BFS

**Objective:** represent a relationship problem as a graph and justify when BFS yields shortest path length.

Problem: undirected edges A-B, A-C, B-D, C-E, E-D. All edges cost one. Find minimum number of moves from A to D. Answer 2 via A-B-D.

Learner identifies nodes and edges from a story, then builds queue, predicts visited order under an explicit neighbor ordering and sees levels 0,1,2. Explain that BFS explores in nondecreasing edge distance, marking nodes visited on enqueue avoids repeated processing. Different neighbor orders may produce different valid visitation orders; grade only canonical trace if order is specified or allow all valid orders. Complexity O(V+E) with adjacency lists.

Contrast: weighted edges, disconnected graph, directed constraints; DFS finds reachability but does not generally guarantee shortest path. For shortest paths with nonnegative weights consider Dijkstra; negative weights need separate reasoning. For one target and no path, return a clearly specified sentinel or message. Handle source=target, cycles, duplicate edges and graph size bounds.

**Transfer:** shortest route in a grid, reachability vs distance, unweighted network vs differing travel costs. Use bounds and accessible adjacency table.

---

# 18. Practice architecture

## 18.1 Modes

| Mode | Goal | Timing | Assistance | Feedback |
|---|---|---|---|---|
| Learn | Understand a principle | None | Worked examples, optional hints | Immediate |
| Guided practice | Apply with scaffold | Optional | Progressive hints, partial states | Immediate after commit |
| Independent pattern practice | Apply a known family | Optional | No answer shown; switch to guided if requested | After commit |
| Mixed practice | Select from multiple strategies | Optional | Hide tags, categories, solution snippets | After submission |
| Transfer challenge | Generalize to unseen variants | Optional | Independent by default | After submission |
| Interview practice | Explain and solve within realistic constraints | Configurable, not universal | According to stated mode | Debrief after completion |
| Review | Retrieve previously learned principles | Short | Recall first, explain afterward | Targeted feedback |

Do not force quizzes before reading the solution if learner explicitly wants review; mark observed evidence accordingly. No artificial timer on a beginner or accessibility accommodation.

## 18.2 Reusable task types

| Primitive | Example | Evidence |
|---|---|---|
| Single/multiple select | Which property is relevant? | Strategy discrimination, partial credit where defined |
| State prediction | Next window sum, stack content | Trace/verifiable state |
| Click/select values | Mark range or problematic element | Representation |
| Ordered steps | Arrange algorithm operations | Decomposition, Parsons-style |
| Move boundary/pointer | Choose next move | Invariant/decision reasoning |
| Fill numeric or short structured field | Recurrence base, operation count | Exact kind-specific checks |
| Input construction | Build counterexample | Evaluate with authored reference/checker |
| Compare approaches | Method, time/space, justification | Structured reasoning |
| Modify constraints | Select new valid algorithm | Transfer |
| Short explanation | Why is elimination safe? | Authored rubric + self/peer assessment unless objectively structured |
| Code completion | Fill missing logic in small fixed snippet | Only auto-verified when supported checker safely verifies |
| Linked coding problem | Solve genuine practice question | Self-reported or verified integration, clearly labeled |

Avoid drag-only interactions; keyboard and touch alternatives. Avoid exact-string grading for semantically valid free text. No open-ended LLM grader by default. Constructed responses need valid bounds, clear contract, deterministic checker and interpretable feedback.

## 18.3 Hint strategy

Offer light first hint (where to look), then focused observation, then partial worked example, then full solution. Number is flexible. A hint must not automatically reveal the exact answer unless labeled. Reserve independent tier for genuinely unassisted evidence; hints are not a negative human trait. 
Example: “Which parts of these two ranges overlap?” → “What is removed and added?” → trace one transition → reveal solution.

## 18.4 Mixed practice

- Start with 2–4 known strategies, mix gradually as proficiency increases.
- Include near-neighbor pairs with similar surface wording but different properties, and distant stories with same underlying strategy.
- Ensure UI does not leak answer via category, route label, filename, related topic preview, hint text or immediately previous problem order. Do not claim browser assets are secure exam content.
- Randomize or thoughtfully balance selection with seeded reproducibility; avoid frequent repeats, ensure difficulty and diversity.
- Distinguish solved label from reasoning explanation; accept multiple viable approaches. If constraints genuinely make multiple correct, do not ask for a unique pattern.

# 19. Genuine interview question policy

DSA Thinking uses questions to teach skills and connects to DSA Sheets for full coding practice. It should not merely reproduce another bank.

| Category | Source | Display label |
|---|---|---|
| Official employer examples | Public official recruiting guidance/material | Official source (not necessarily a past interview) |
| Candidate-reported | Public interview experience with company, role if reported and date | Candidate-reported, unverified |
| Established interview preparation problem | LeetCode, NeetCode, HackerRank, GFG, takeUforward, CodeSignal, other reputable source | Established practice problem, no unsupported company claim |
| Original teaching exercise | PrepStack author | Original educational exercise |
| Original variation | Inspired by a public strategy/problem family, independently authored | Original variation; no claimed exact company wording |
| Internal experimental | Pilot-only | Not published until reviewed |

**Source registry:** canonical URL, title/identifier, publisher/author, date observed, source type, role/company only when supported, evidence note, license/usage decision, related concept/pattern, linked DSA sheet ID, use permission, date last checked, validity status.

Use URLs/identifiers and original summaries/explanations. Do not scrape protected question banks, copy premium content, reproduce leaked interview materials, or attach unsupported company tags. Candidate reports may contain inaccurate memories and bias; do not promote a report to official fact.

## 19.1 Initial interview practice research anchors

Use these as starting references (curated public problems, **not claims that a specific company asked them**). The LeetCode study plans in Section 10 provide public curation evidence; Phase 1/3 check URLs, licensing, existing sheet mappings and independent authored teaching objectives before publication.

| Problem family | Public reference | Thinking focus |
|---|---|---|
| Pair sum | [Two Sum](https://leetcode.com/problems/two-sum/) | Complement, distinct indices |
| Sorted pair sum | [Two Sum II](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | Safe pointer elimination |
| Longest substring | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Validity and variable window |
| Fixed window | [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | Reuse overlap |
| Prefix sums | [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | Prefix differences, negatives, frequency |
| Binary search | [Search Insert Position](https://leetcode.com/problems/search-insert-position/) | Bounds, insertion contract |
| Stack | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | Pending unmatched state |
| Monotonic stack | [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | Unresolved items and safe popping |
| Linked list | [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | Pointer preservation |
| Tree | [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | Frontier, grouping by level |
| Graph | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | Representation, connected components |
| Graph dependencies | [Course Schedule](https://leetcode.com/problems/course-schedule/) | Directed cycle / ordering |
| DP | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | State, base, recurrence |
| DP choice | [House Robber](https://leetcode.com/problems/house-robber/) | Mutually exclusive states |
| Intervals | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | Overlap after sorting |
| Heap | [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | Keep only useful extremes |

This is a seed mapping rather than a completed candidate-reported question corpus. A separate research pass in Phase 3/7 expands and verifies sources by topic and role; use existing PrepStack external question registry rather than duplicate.

# 20. Content authoring and verification pipeline

1. Confirm interview relevance or foundational objective.
2. Define problem contract, constraints and expected output; choose small representative data.
3. Identify prerequisites, primary skills, common mistakes and candidate strategies.
4. Author connected explanation, active interaction and source-record link.
5. Create reference solver/trace (developer-controlled, deterministic) and at least one independent validation method.
6. Verify intended solutions and valid alternatives; reject plausible wrong answers.
7. Validate edge cases: empty input when allowed, invalid k, singleton, duplicates, negatives, large values/overflow, boundary equality, impossible target, disconnected/cyclic graphs, recursion depth and ties as relevant.
8. Author feedback for each meaningful option, progressive hints, solution and transfer task.
9. Check clarity with beginner reading test and accessibility.
10. Validate IDs, cross-links, schema, reference results and licenses in CI.
11. Review in actual UI, test keyboard/touch, publish version only after gates.
12. Withdraw defective items, issue new version, preserve historical evidence and explain changes.

**Never publish AI-generated technical content without verification.** AI can assist authoring but cannot silently generate unreviewed authoritative solutions. Generated variable inputs must be constrained, deterministic from seed and tested by reference/oracle against edge cases. Avoid generators for complex open problems until validated.

## 20.1 Illustrative content contract

```yaml
id: thinking-array-fixed-range-001
schemaVersion: 1
contentVersion: 1
status: draft
kind: lesson
title: Reuse the previous range total
summary: Find the greatest total of k consecutive values.
concepts: [arrays, contiguous-ranges]
strategies: [fixed-sliding-window]
skills: [T02, T05, T07, T08, T11]
prerequisites: [array-index, running-total]
estimatedMinutes: 8
source: {type: original}
contract:
  k: "1 <= k <= n"
  result: maximum sum of exactly k adjacent values
interactions:
  - type: predict-state
    fixture: [2, 4, 1, 7, 3, 5]
    expected: 12
    explanation: "Remove 2 and add 7 to the previous sum of 7."
  - type: counterexample
    misconception: initialize-best-to-zero
followUps: [thinking-range-negative, thinking-range-mixed-01]
grading: deterministic
```

Illustrative logical shape only; adopt existing schemas and IDs after audit. Separate public challenge definition from answer and grading metadata where possible. For local stateless interaction, answers may be present client-side; never treat it as secure certification.

# 21. Difficulty, variation and misconceptions

Difficulty is not merely LeetCode easy/medium/hard. Record independent axes: prerequisite depth, number of interacting constraints, representation ambiguity, trace complexity, required derivation, number of valid approaches and transfer distance. External difficulty remains separate.

Variation types:
- Change data values (near practice).
- Change surface story while preserving property.
- Change key assumption (negative values vs nonnegative, sorted vs unsorted).
- Change output (boolean vs indices/count/path).
- Change resource constraint (memory, online stream, time).
- Combine ideas (e.g. prefix sum with hash frequency).
- Ask for a counterexample or justification.
- Change task to compare or defend approaches.

Each skill must have at least one unseen follow-up before robust evidence can be claimed. Do not mark mastery solely from identical repeat. A misconception should be a named content tag (e.g. `window-all-subarrays`, `dp-state-missing-info`, `binary-search-no-monotonicity`), not a permanent user label.

# 22. Assessment, evidence and feedback

## 22.1 Separate dimensions

- Correctness of a structured response.
- Quality of approach selection or rationale.
- Independence / hint usage.
- Difficulty and novelty.
- Time (context only; no simplistic speed score).
- Verified implementation or external self-report.
- Transfer and retention.
- Mode and checking source.

Possible evidence labels: not assessed, insufficient evidence, guided demonstration, independent demonstration, robust evidence (repeated independent and transfer demonstrations), needs practice (supported by sufficient recent observations), stale (needs reassessment). Do not claim mastery or readiness from one question.

## 22.2 Scoring boundaries

| Evidence source | Meaning |
|---|---|
| Deterministic trace / structured checker | Verified within task contract |
| User-provided reasoning self-review | Self-reported, not equivalent to graded correctness |
| External problem status / accepted result | Verified only if an authorized reliable integration actually verifies; otherwise self-report |
| Peer/manual review | Reviewer evidence with rubric |
| Optional AI feedback | Formative, uncertain, not authoritative |

Accept multiple valid answers if defined; partial credit only for meaningful subskills. An independent completion must not be erased by later guided review. Show why an answer is wrong, how to revise, and what to try next. Store only helpful evidence, not private thought transcripts by default.

# 23. Learning and interview reports

After a short lesson, show simple feedback and next action, not a long report. For a larger challenge, show: what you understood, one specific strength, one actionable improvement, solution reasoning and alternatives, optional related problem, review scheduling if available.

A sample report:
- Found the correct direct approach independently.
- Missed a chance to reuse repeated calculations.
- Suggested activity: range overlap discovery.
- Next transfer: different window size and negative values.
- Coding result not assessed.

Never label a student as incapable, guarantee hiring outcomes or imply an invented percentile. Distinguish guided vs independent practice without shaming hint use.

---
# 24. Learner experience and screen architecture

## 24.1 Top-level navigation

- Keep DSA Thinking beside DSA Sheets in desktop/mobile navigation, subject to existing information architecture.
- Search recognizes “DSA Thinking”, “how to solve problems”, “patterns”, topic names and aliases.
- DSA Sheets exposes an unobtrusive contextual link: “Need help finding an approach? Learn how to think through this type of problem.”
- Preview and production release navigation/routes change together. No dead routes or discoverability dependent on manually typing URLs.
- Public learning access should follow existing PrepStack policy. If login required for persistence, explain benefit and preserve unsaved session when feasible; don't unnecessarily block initial exploration.

## 24.2 Proposed module screens

| Screen | Primary purpose | Main components |
|---|---|---|
| Home | Understand value and start | Plain-language hero, resume/entry CTA, recommended activity, topic/pattern access |
| Start / diagnostic | Choose route, optional gap check | Three entry choices, 5–10 short items, skip, explanation of recommendation |
| Topic explorer | Learn a data structure and applicable approaches | Prerequisite mini-bridge, visual map, outcome-based approach cards, related topics |
| Pattern explorer | Compare approaches across topics | Property filters, conditions, miniature examples, contrast links |
| Lesson | Discover and understand one idea | Connected explanation, interactive scene, predict/observe controls, optional code/why/details |
| Practice | Apply specific or mixed reasoning | Problem statement, task player, hints when allowed, submission |
| Challenge | Independent and transfer | Unlabeled problem, scratchpad, progress state, debrief |
| Progress / review | Know what to do next | Observed evidence, guided/independent distinction, due review, next action |
| Reference | Quickly refresh | Searchable concise explanations, links to original units |

Use existing routing conventions. Modes can share the same screen/player; do not create nine separate UI implementations. The learner sees simple navigation (Learn, Patterns, Practice, Progress; independent challenge inside Practice). Labels are proposed and must be tested. Preserve direct paths and browser back behavior.

## 24.3 Home design

First viewport: “Learn how to approach DSA problems” as the clear promise, brief sentence, primary CTA **Start learning** or **Continue learning** for returning user; secondary **Explore patterns**. Use one instructive visualization (e.g. array overlap), not a decorative hero illustration competing with content. Entry path cards should say what students can do, not require selecting skill jargon. Show curated beginner starting point, existing topic areas and practice entry. Progress only if meaningful data exists; no fake numbers.

## 24.4 Topic and pattern explorer

Example Arrays: show what an array is with labeled indexes if beginner; list problem properties: “Find a pair”, “Work with neighboring values”, “Answer repeated range queries”, “Find a value quickly”. Under each, show actual pattern names and small diagrams. Show prerequisites, short expected time and one outcome, not redundant badges. Provide view by data structure or by approach, simple search and filters; empty state removes restrictive filters. No huge prerequisite graph as default navigation; an optional graph can illustrate relationships with list equivalent.

## 24.5 Teaching screen

Desktop: consistent lesson title and purpose, compact progress/navigation, central explanation and visual, contextual task and feedback. Mobile: single-column flow, diagrams above questions, sticky bottom action only if it does not obscure content/keyboard. Optional code, correctness details and alternative approaches expand in place or via clearly labeled relevant tabs. Keep readable explanation visible, not hidden by docking panels. Allow next, previous, skip where reasonable, restart/replay, change valid input and return to exact step.

## 24.6 Practice screen

Show problem contract, example, question and interactive object. Learner can inspect or select, submit and revise in guided mode. Display current input and state, never show an answer as a default selection. Next/hint/solution buttons reflect mode. Unlabeled mixed mode must not leak the required strategy. Independent submissions are finalized before revealing feedback; user may launch a separate guided attempt after submission. Scratchpad optional, not required or automatically evaluated. Avoid mandatory long text typing on phones.

# 25. Visual reference set: current vs planned

These eight images were created or captured in the prior design discussion. Links identify private saved Library items; current images are actual live screenshots dated 28 December 2026; planned images are **static illustrative concepts, not implemented UI**. Use them for design alignment, not pixel-perfect instructions or proof of functionality.

| View | Current actual screenshot | Planned concept | Design change |
|---|---|---|---|
| Home | [DSA_Thinking_Current_01_Home.jpg](https://chatgpt.com/library?file_id=libfile_2886457ea8d481919f58d8d247be0ebb&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | [PrepStack DSA thinking home.png](https://chatgpt.com/library?file_id=libfile_e7b02e6d10288191ab0224b23e4c8cb8&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | Beginner-friendly promise, clear entry, learning journey |
| Arrays topic | [DSA_Thinking_Current_02_Arrays.jpg](https://chatgpt.com/library?file_id=libfile_85461f3672e481918dedae2ce04a3f92&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | [Arrays problem-solving approach explorer.png](https://chatgpt.com/library?file_id=libfile_c9a81ad2add48191adfdb885d1e1f9b1&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | Problem-oriented choices with small diagrams, compact topic navigation |
| Sliding-window lesson | [DSA_Thinking_Current_03_Lesson.jpg](https://chatgpt.com/library?file_id=libfile_71b1272a5d0881918d0610eacbd16786&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | [Discover the sliding window shortcut.png](https://chatgpt.com/library?file_id=libfile_bee7dbd2ccb08191adccd8020504c39c&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | Visual discovery, visible state transition, concise reasoning |
| Practice | [DSA_Thinking_Current_04_Practice.jpg](https://chatgpt.com/library?file_id=libfile_1d54554583108191a7aff9b34cd770e7&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | [Guided practice: neighboring sum challenge.png](https://chatgpt.com/library?file_id=libfile_70f6db5035748191913e5b274ca925e6&account_id=a6c658c2-c289-451f-9751-941ec22d3c38) | Clear task, meaningful visual, contextual hint and reasoning |

Known mockup issue: practice concept has potentially mismatched selected radio option and highlighted pair. Actual UI must derive both from the same state, display no selected answer before user selection, and show the correct greatest sum (-6 for [-5,-2,-4], k=2). Verify all displayed computation, labels, timing, skill state and contrast; never implement mockup artifacts literally.

## 25.1 Design language

Premium and distinctive means restraint, coherence, clear typography and high quality interactions. Reuse PrepStack's actual amber tokens, theme support and components; choose exact colors/type after audit and contrast testing. Avoid generic AI-generated SaaS visuals, unnecessary gradients, glass overlays, excessive split panels, giant decorative numbering, marketing copy within lessons, and dense card mosaics. Motion demonstrates a state change; it is not decoration.

## 25.2 Visualization component plan

| Scene | Reusable data model | Meaningful learner actions |
|---|---|---|
| Array / string | sequence, indices, markers, selected range | Move boundary, predict state, choose pair |
| Hash / frequency | key-value entries, insertion order as relevant | Update count, find complement |
| Stack / queue / deque | ordered items, top/front/rear | Push/pop, enqueue/dequeue, predict next |
| Linked list | node IDs, next edge, pointer aliases | Rewire, preserve next, identify cycle |
| Tree / BST | nodes, edges, traversal stack/queue | Select branch, predict visitation, aggregate |
| Graph | vertices, edges, weights, frontier, visited | Choose transitions, build queue, compare path |
| Recursion | call/return frames, depth, arguments | Predict next call/return, base case |
| DP | state table, dependency arrows, current cell | Fill recurrence, order, change state |
| Intervals | timeline, endpoint types, active ranges | Sort, merge, detect overlap |
| Complexity / operations | operation counters, input size, reference curves | Compare measured tiny traces vs theoretical growth |

Build original deterministic state transitions and visual components. Start with array, sequence, hash state, and step player; then expand only when content demands. No arbitrary JS evaluation for visual configuration. Use inline DOM/SVG for meaningful algorithm diagrams (these are diagrams, not decorative imagery), text alternatives, bounded node counts and responsive overflow. Prefer manual stepping, optional playback, pause, speed and reduced motion rather than long uncontrolled animation.

# 26. Full learner journeys

## 26.1 Complete beginner

Home → “I'm completely new” → optional 5-minute diagnostic or start with small visual logic → simple array/index bridge → discover range overlap → guided prediction with feedback → different input → optional programming bridge / relevant language notes → linked easy sheet problem when ready → review later.

A complete beginner may fail the first trace repeatedly. Recommend prerequisites in plain terms, show a worked example, allow skip and manual browse. Do not declare broad weakness from one wrong answer.

## 26.2 Learner who knows topics but freezes

Home → “I know concepts but get stuck” → diagnostic tests requirement understanding, brute force, property detection and selection → learns targeted insight → contrasts hash/sort/two pointers → mixed case with no label → obtains feedback and recommended unseen follow-up → records coding attempt separately → My Plan previews next activities.

## 26.3 Interview candidate

Home/DSA Sheet → independent mixed challenge → choose strategy, explain reasoning, test counterexample, implement externally or within supported safe task → follow-up changes memory or input constraints → debrief → choose relevant full coding questions → review before interview. Timers optional or simulation-specific; no exact employer time claim.

## 26.4 Returning/guest/mobile learner

- Return to exact content version and step when possible.
- If guest, retain local bounded session if browser permits; sign in only when necessary to sync under existing policy.
- If offline, distinguish local saved from synced; retry with backoff when connected.
- If content retired, explain and offer equivalent new version. Do not silently apply new grading to old attempts.
- If mobile, allow tap buttons and structured text alternatives; never require hover or drag-only.
- If saved plan unavailable, offer activity locally rather than blocking learning.

# 27. Accessibility, usability and performance standard

- Keyboard focus order, visible focus, accessible names, status announcements for meaningful updates, logical headings and non-color-only state.
- Text alternatives for diagrams: current array range, values and sum; graph adjacency list and traversal queue; DP table and dependency description.
- Avoid autoplay by default; respect reduced-motion preference and provide manual playback.
- High contrast in light/dark; responsive at narrow widths and zoom; no content hidden behind fixed bars; preserve readable text.
- Touch targets follow existing accessibility design system, ideally around 44px for actionable controls with reasonable spacing.
- Avoid excessive timed tasks and provide untimed alternatives; don't use speed as sole ability indicator.
- Large input limits prevent UI freeze; explain invalid input, do not silently coerce.
- Lazy-load advanced visual components; no giant all-topic bundle; no external images required for core learning.
- Test keyboard-only, touch device, reduced motion, screen reader sampling, slow network, 200% browser zoom, light/dark and at least Chromium/Firefox/Safari representative devices.
- Define performance budget in Phase 1 from measured baseline. Proposed gates: no major regression to other modules, first-view assets only, smooth manual trace at supported max size, no blocking expensive computation. Use real budget measurements rather than unsupported speed claims.

# 28. Adaptive system: evidence and recommendations

## 28.1 Evidence dimensions

Store skill + concept + task/version + result + mode + assistance + difficulty + evidence source + novelty/follow-up + timestamp. Keep data minimal. A solution reveal is exposure, not a correct attempt. Repeated attempts on the same item should not inflate independent confidence. External self-reports remain distinct.

## 28.2 Explainable deterministic algorithm

1. Read learner goals, available minutes and selected entry route.
2. Retrieve recent distinct evidence and relevant prerequisites.
3. Identify skills with enough evidence of difficulty; otherwise recommend diagnostic or allow browsing.
4. Select the smallest relevant learning activity or review.
5. Match difficulty, available time and language.
6. Prefer an unfamiliar follow-up over repeating identical items.
7. Exclude retired content, inaccessible modalities, unsupported runtime and excessive repetition.
8. Generate concise human-written reason from rules.
9. Preview any proposed My Plan change, use existing scheduling and review contracts.
10. Reassess; record why recommendation was accepted, dismissed or completed when appropriate.

Suggested initial rule for pilot (not a validated threshold): require at least two distinct relevant attempts before a persistent weakness label; if both are guided, recommend an independent follow-up, not a mastery label. Calibrate after observation. Recent contradictory evidence should weaken certainty. Do not treat timeouts, accessibility issues or abandoned attempts as proof of weakness.

| Pattern of observed evidence | Recommendation |
|---|---|
| Misreads output/constraint | Problem contract exercise |
| Cannot track variable state | Trace bridge |
| Cannot derive baseline | Manual enumeration / decomposition |
| Baseline correct but cannot improve | Bottleneck identification |
| Picks a plausible but invalid approach | Contrast/counterexample activity |
| Correct approach but flawed invariant | State reasoning exercise |
| Correct reasoning but weak code | Linked language/DSA Sheet practice |
| Correct example, failed boundary | Edge case challenge |
| Guided success, no independent evidence | Unfamiliar independent problem |
| Previously independent but stale | Recall then novel variant |
| Good across relevant skills | More complex mixed challenge |

## 28.3 Integration behavior

Do not create a competing plan or separate recommendation engine. If a shared skill graph exists, map concepts and skills to it with context; if planned but absent, store a compatible logical evidence event and keep feature-gated adapter. Shared dashboard displays concise activities, and review system schedules due items. Avoid double counting a task completion seen by multiple modules. If integration is deferred, degrade to local recommendations and explicitly mark cross-module status pending.

# 29. Diagnostics and review design

Short diagnostic covers problem comprehension, trace, selection, optimization and verification with 5–10 items, optional and skippable. Do not infer complete proficiency from a short diagnostic. Include novice alternate version that uses no CS jargon. Use equivalent-but-not-identical A/B sets with comparable demands, avoid exposing test answers before assessment. Avoid repeating exact diagnostic items as improvement evidence.

Review: learner attempts retrieval first, then receives explanation. Proposed starting schedule 1, 3, 7, 14 days, adjusted by actual evidence and existing review policies; this is a heuristic, not an optimal universal interval. Allow snooze, skip, manual practice and reset preferences. Avoid notification overload. Time-zone handling follows existing PrepStack settings. A reopened lesson is not a recall test.

---

# 30. Technical architecture

## 30.1 Extend existing system, not a parallel product

```mermaid
flowchart TD
 UI[PrepStack navigation and shared components] --> DT[DSA Thinking]
 DT --> P[Question and lesson player]
 DT --> V[Deterministic visualization and state engine]
 DT --> CAT[Versioned content registry]
 P --> EV[Attempt and skill evidence adapter]
 V --> P
 EV --> BACK[Existing authenticated backend / data services]
 BACK --> AD[Shared planning, review and skill integration]
 CAT --> LINKS[Existing DSA sheet / notes links]
 AD --> DT
```

The diagram is logical, not a claim of current physical architecture. Phase 1 establishes actual frontend/backend stack, routes, existing DSA content, auth, DB, migration status, hosting and design system. Reuse existing server/client validation, API conventions, caches and authentication. Do not introduce a new paid database, serverless service, background job or judge to fulfill initial scope.

## 30.2 Suggested logical project boundaries

Names illustrative; adapt to actual directory layout. Only create those needed, avoid sweeping reorganization.

```text
client/src/features/dsa-thinking/
  pages/             home, explorer, lesson, practice, progress
  components/        shared UI for task, hints, feedback, visuals
  player/            task registry, session state, navigation
  visualizations/    pure bounded scene adapters and accessible views
  evidence/          attempt events, API integration
  hooks/             resume and preferences
  tests/

server/src/modules/dsa-thinking/
  catalog/           versioned manifest and public fields
  attempts/          validation, ownership, idempotent completion
  evidence/          skill mapping, deduplication
  integrations/      planner, review, sheet links
  tests/

content/dsa-thinking/
  taxonomy/
  bridges/
  lessons/
  practice/
  transfer/
  diagnostics/
  sources/
  fixtures/

scripts/dsa-thinking/
  validate-content
  verify-fixtures
  check-links
  build-manifest
```

If current repo stores static content in TypeScript or another established registry, preserve it initially; migrate to versioned schema with adapters only if justified. No blanket conversion to YAML/JSON just because example uses YAML.

# 31. Content, attempt and evidence contracts

Illustrative TypeScript (logical fields; after Phase 1 adapt to existing schemas and use validated runtime inputs).

```typescript
type Mode = "guided" | "independent" | "mixed" | "transfer" | "review" | "simulation";
type AttemptStatus = "started" | "completed" | "abandoned";
type EvidenceSource = "deterministic" | "self-report" | "manual-review" | "verified-external";

interface ThinkingAttempt {
  attemptId: string;
  userId: string;         // derived from authenticated session, not trusted from request
  itemId: string;
  contentVersion: number;
  schemaVersion: number;
  mode: Mode;
  status: AttemptStatus;
  startedAt: string;
  completedAt?: string;
  revision: number;       // optimistic concurrency
  hintsUsed: number;
  solutionRevealed: boolean;
  result?: {
    outcome: "correct" | "partial" | "incorrect" | "not-assessed";
    independence: "guided" | "independent" | "not-assessed";
    source: EvidenceSource;
  };
}

interface ThinkingEvidence {
  evidenceId: string;
  attemptId: string;
  skillId: string;
  conceptId: string;
  itemId: string;
  contentVersion: number;
  observedAt: string;
  difficultyBand: string;
  novelty: "first-seen" | "repeat" | "transfer";
  mode: Mode;
  source: EvidenceSource;
  result: "demonstrated" | "partial" | "not-demonstrated";
}
```

No need one database collection per logical type. Reuse existing attempt/event model where suitable. Add indexes and bounded data based on real query patterns, not speculative scale.

Required constraints:
- Stable unique content IDs; immutable published versions; separate draft/withdrawn.
- Unique idempotency key for completion; evidence deduplicated by meaningful unique key.
- User ownership checked server-side on all private operations.
- Server verifies objective response from known challenge/version where possible; never trust client-sent score.
- Browser visual practice can produce local feedback; client-only results labeled unverified until checked.
- Free-text answers default local/self-review; never present exact-string or LLM grade as robust correctness.
- Limit inputs, hint logs, free text and event volume; do not store raw step telemetry indefinitely.
- Repeated answers after feedback cannot be treated as first independent attempt.

# 32. Proposed APIs and persistence behavior

If existing endpoints support these use them, rather than creating duplicate routes.

| Logical operation | Proposed endpoint if needed | Notes |
|---|---|---|
| List published content | GET /api/dsa-thinking/catalog | Pagination, filters, version, cache |
| Read item | GET /api/dsa-thinking/items/:id | Content version; separate solutions where feasible |
| Start attempt | POST /api/dsa-thinking/attempts | Auth or local-only guest; idempotency |
| Save progress | PATCH /api/dsa-thinking/attempts/:id | Ownership, bounded allowed fields, revision |
| Complete attempt | POST /api/dsa-thinking/attempts/:id/complete | Atomic or recoverable idempotent write |
| Read progress | GET /api/dsa-thinking/progress | Aggregate from deduplicated evidence |
| Read recommendations | GET /api/dsa-thinking/recommendations | Existing shared adapter preferred |
| Review | Existing review API | No parallel review system |
| Plan | Existing plan API | Preview/confirm changes |

Client session: bounded local storage/IndexedDB if compatible, secure data minimization, no sensitive source in storage. Server: authenticated progress and evidence using existing data store where possible. Derive aggregates from evidence or recompute reliably; use transactional/outbox/retry pattern only if current architecture supports and needs it. Handle partial failure so an attempt cannot be “saved” without authoritative confirmation; reconciliation repairs duplicate or missing evidence. For two tabs, reject stale revision or merge benign fields while protecting finalized answers. Offline resume clearly labels unsynced data; no silent conflict overwrite.

# 33. Runtime, security, privacy and cost

- Visualization runs deterministic, reviewed algorithms on bounded data. No arbitrary user code eval, untrusted template execution or remote judge endpoint in MVP.
- For code completion, use structured responses or verified fixed snippets; link external full coding runner. If future executable workspace desired, separate cost and security spike, not part of these mandatory phases.
- Validate schemas on ingestion and API boundaries; reject invalid sizes/types, hostile HTML, scripts and unsafe links. Render code/answers as escaped text; sanitize markdown and URL schemes.
- Strong ownership/auth checks, CSRF as relevant, rate limiting through current mechanisms, bounded request sizes, idempotency, retry and conflict handling.
- Do not store learner private scratchpad or free-form thinking text in analytics without explicit consent; prefer local. Account deletion removes user records using existing deletion contract.
- Collect minimal pilot data with opt-in; clarify purpose, retention and removal. Anonymize reports and avoid identifiable exports.
- No mandatory cloud LLM, premium visual editor, external paid service or unlimited free quota promise. Review current hosting/storage quotas at Phase 1 and before release. Degrade nonessential analytics, optional AI and large media before ever introducing paid spend.
- Optional AI future use: only if approved, grounded in verified content, clearly labeled, no authoritative grading, no revealing answers in independent mode, deterministic fallback and explicit cap. No AI API calls required for core product.
- Developer-owned fixture solvers run in CI with limited resources; learner-provided code never runs on API server.

# 34. Migration and compatibility

## 34.1 Inventory-first migration table

For every existing topic, guide, variation, reasoning item, practice set and DSA sheet link, generate a manifest with old stable ID, route, title, content version, quality status, mapped concept/strategy/skill, new ID if required, migration decision (retain, revise, split, merge, retire), reason, redirects, progress mapping and validation.

| Existing asset | Migration action |
|---|---|
| Sound topic/pattern content | Rewrite wording only where needed; retain ID or version |
| Incorrect/incomplete guide | Withdraw, correct, publish new version, preserve historical reference |
| Redundant variations | Map to canonical family, preserve prior IDs/links, avoid double counting |
| Self-reported tasks | Keep practice history as self-reported; add new graded task version |
| Existing sheet links | Preserve canonical IDs and check links |
| User progress | Preserve facts of prior completion, never fabricate independent evidence |
| Existing routes | Alias/redirect safely; preserve nested route and browser navigation |
| Existing feature flags | Roll out gradually, retain old read path until migration verified |

If a user has old completion but no new evidence, display “Previously reviewed” and recommend optional quick check. Do not reset completion or retroactively claim new skills. If a content split creates multiple child lessons, prior completion can indicate exposure but not independent mastery across all children. If merge, deduplicate progress while preserving historical record.

## 34.2 Rollout

Feature flag new player and scoped navigation; test internal users; compare current and proposed UI; versioned data migration dry run and backup through existing process. Verify rollback doesn't lose new attempt records; keep dual-read adapter where needed. No irreversible deletion during rollout. Report defects and known limits. Rollback trigger: broken links, content corruption, data loss, auth leaks, wrong grading or serious accessibility regression.

# 35. Testing strategy

| Layer | Examples |
|---|---|
| Content schema | IDs unique, references valid, versions immutable, sources/rights recorded |
| Reference solver | Known results, alternative approaches, brute oracle for small seeded inputs |
| Trace engine | Deterministic transitions, pause/reset/back, invalid input, animation and visual state consistent |
| Task checker | Wrong plausible options rejected, valid alternatives, partial credit, counterexample validation |
| Evidence | Hints and reveals change independence, never inflate on repeats, deduped |
| API/security | Cross-user access denied, bad payload, retry/idempotency, stale revisions, deletion |
| Integration | DSA sheets link intact, plan preview, review due list, dashboard aggregates |
| UX | Empty/loading/error/offline states, direct link, back/forward, resume, mobile, keyboard, dark |
| Regression | Existing DSA sheets, My Plan, auth, navigation, other PrepStack modules remain functional |
| Performance | Large-but-bounded scenes, lazy loading, network failures, no global bundle regression |
| User session | Observed beginner, intermediate and interview candidate complete relevant flow |

Specific interaction bugs: wrong array highlighting, off-by-one indices, stale state across input changes, racing playback after reset, timer expiry while task open, invalid graph references, ambiguous traversal order, answer leak in mixed mode, accidental double submission, tabs fighting over revisions and hint count inconsistent with evidence. Test all before publication.

---

# 36. Exactly eight implementation phases

**Planning basis:** one developer at five focused development days per week, with authoring and research time included. Indicative 15–18 focused weeks plus pilot observation depending on scope, existing code quality and content quality; revise after Phase 1. Do not treat this as a guaranteed deadline. Phase gates matter more than calendar. The full vision can continue to expand after Phase 8 through normal content maintenance; there is no ninth implementation phase in this plan.

| Phase | Focus | Proposed effort | Principal outcome |
|---|---|---:|---|
| 1 | Audit, evidence, contracts, pilot design | 1 week | Verified baseline and migration decisions |
| 2 | UI/UX and reusable learning foundation | 2 weeks | Navigable, accessible vertical player |
| 3 | Beginner foundations and flagship Arrays | 2 weeks | First high-quality discovery journey |
| 4 | Interactive practice, pattern comparison and mixed assessment | 2 weeks | Meaningful independent reasoning evidence |
| 5 | Adaptive progress and PrepStack ecosystem integration | 2 weeks | Personalized next actions, shared progress |
| 6 | Core curriculum expansion and visual engines | 3–4 weeks | Verified broader pattern coverage |
| 7 | Interview relevance, transfer and advanced content | 2–3 weeks | Interview-linked independent challenges |
| 8 | Pilot, hardening, migration, release | 1–2 development weeks plus observation | Safe, credible public release |

Total listed development effort: 15–18 focused weeks (1+2+2+2+2+3–4+2–3+1–2). Some content research/verification may overlap engineering, but no parallel staffing is assumed. Use **15–18 focused weeks** as the indicative baseline, not a commitment. Pilot observation may add 2–4 calendar weeks. Re-estimate after audit and vertical slice.

## Phase 1 — Repository audit, research validation and contracts

**Why:** avoid blind rewrite, preserve previous work and ensure no competing systems.

Tasks:
- [ ] Check latest main/deployment and record commit, build commands, dependency versions, routes/feature flags, actual DSA Thinking source paths, content counts, tests and screenshots.
- [ ] Audit all existing topic/pattern/variation/reasoning/practice objects; create migration manifest in Section 34.
- [ ] Inspect DSA Sheets, My Plan, Dashboard, review, skill graph (actual vs planned), auth, account deletion and API/storage conventions; identify shared integration points.
- [ ] Review existing DSA Thinking fix and broader teaching standard if present in repository; reconcile contradictions, retain compatible requirements.
- [ ] Verify named research sources, competitor features and visual references against primary pages; document evidence labels; interview 3–5 learners if feasible, not a statistically representative study.
- [ ] Baseline UI usability: can learner find module, start correct activity, understand next step, use mobile?
- [ ] Approve taxonomy, thinking skills, content schema and migration strategy; choose language support based on existing catalog.
- [ ] Establish free-tier cost and performance baseline; declare no runtime judge.
- [ ] Select flagship Arrays scope, task primitives, pilot assessment design and acceptance tests.

**Outputs:** dated audit, old→new mapping, architecture decisions, research registry, approved screen map, content standard and initial fixtures.

**Gate:** no invented source path/API, no unresolved ownership/data migration issue, no content deletion, owner reviews interpretation and scope. If actual implementation changed, amend this document with explicit diffs before coding.

## Phase 2 — UX, information architecture and learning foundation

**Why:** clarity and reusable player must exist before scaling content.

Tasks:
- [ ] Fix desktop/mobile/global search discoverability and sheet entry link.
- [ ] Build home, entry choice, topic/pattern explorer and shared lesson/practice shell using existing design system.
- [ ] Implement responsive light/dark UI, novice copy, one primary action, clear progress and breadcrumb/back controls.
- [ ] Build reusable content registry, schema validation, route/version resolver, loading/errors/empty states.
- [ ] Build bounded array state model, simple step controls, selection and prediction interactions, text alternative.
- [ ] Implement deterministic task feedback, hint reveal and clear mode boundaries at client level.
- [ ] Add bounded session save/resume with clear sync status; no account changes yet unless required.
- [ ] Preserve existing routes behind adapter; test no regressions.

**Outputs:** navigable UI prototype using real verified sample content, accessibility tests, design approval against visual references.

**Gate:** a novice finds module and starts appropriate task without URL; keyboard/touch works; sample trace correct; no dark/mobile breakage or existing navigation regression. Static mockups do not count as completion.

## Phase 3 — Beginner bridges and flagship Arrays learning

**Why:** demonstrate complete teaching methodology on manageable scope before broad expansion.

Tasks:
- [ ] Author/verify foundation bridge units (index, conditions, loop, running state, problem contract, complexity).
- [ ] Migrate valid existing Arrays guides; improve wording and introduce discovery, condition, failure and transfer.
- [ ] Implement core array patterns: scan/running max, hashing, two pointers, fixed/variable window, prefix sums, plus relevant basic sorting relation.
- [ ] Build array/sequence state, frequency table and pointer/range reusable scenes.
- [ ] Create guided and independent variants, including negative values, duplicates, invalid assumptions and counterexamples.
- [ ] Verify reference trace, alternative solutions, seeded boundary cases; connect to genuine existing DSA sheet questions with provenance.
- [ ] Observe 3–5 learners using flagship journey and refine explanations (small formative usability check).

**Proposed initial output:** 6–10 foundation micro-bridges, 6–8 reviewed pattern units, 24–36 short reasoning activities, 8–12 different follow-ups, subject to audit and quality. Count reused existing material once.

**Gate:** complete beginner can follow the worked example; independent learner sees new case without answer leak; no known instructional errors; solutions and diagrams validated. Do not expand if flagship experience remains confusing.

## Phase 4 — Practice engine, strategy discrimination and assessment

**Why:** pattern understanding is insufficient without correct independent selection and feedback.

Tasks:
- [ ] Add reusable ordered-step, multi-select, input/counterexample and structured justification tasks where needed.
- [ ] Create mixed practice without visible strategy labels, balanced candidates and explicit alternative acceptance.
- [ ] Implement independent/transfer mode, hint switching, session attempts, solution reveal handling and feedback.
- [ ] Author diagnostic A/B and representative unseen tasks; distinguish near vs transfer.
- [ ] Implement server-verified structured grading where feasible under existing backend, ownership, idempotency and bounded payload.
- [ ] Record mode/assistance/novelty and evidence provenance; build challenge debrief.
- [ ] Test wrong fixes, ambiguous questions, multiple valid approaches, repeated attempts, external self-report boundaries.
- [ ] Do not add cloud judge or live AI grader; code practice links remain valid.

**Gate:** one learner can complete guided → independent mixed → transfer attempts, with objective grading and accurate provenance on supported tasks; unsupported reasoning explicitly unassessed/self-review. Hidden strategy not exposed before submit.

## Phase 5 — Adaptive personalization and existing PrepStack integration

**Why:** the product must identify and address specific weaknesses, not merely offer a larger catalog.

Tasks:
- [ ] Map T01–T13 to actual shared skill and concept taxonomy; avoid duplicate context-free skill IDs.
- [ ] Persist authenticated attempts/evidence with content version, dedupe, ownership and account deletion.
- [ ] Build explainable deterministic recommendation rules, threshold calibration and insufficient-evidence fallback.
- [ ] Integrate existing planner and review system, preview changes, user override and due recall.
- [ ] Connect DSA Sheets via canonical IDs, link CS Notes / Roadmaps appropriately.
- [ ] Provide dashboard/Thinking progress and optional diagnostic entry; avoid inflated readiness metrics.
- [ ] Ensure guest/local and logged-in modes, sync retry, two-tab conflict, withdrawn content and historical migration.
- [ ] Add integration, regression, idempotency and privacy tests.

**Gate:** two learners with different observed gaps receive different justified next activities; user can reject recommendation; no duplicate plan/review/evidence; historical completion preserved; existing modules unchanged or safely extended.

## Phase 6 — Core curriculum expansion and new visual primitives

**Why:** after the learning loop works, grow coverage to mainstream interview patterns.

Tasks:
- [ ] Migrate and improve other existing topics from manifest, preserving original stable IDs and valid links.
- [ ] Expand strings, hashing, binary search, linked lists, stacks/queues, intervals, sorting, heaps, recursion and foundational trees.
- [ ] Build minimal reusable visualization engines needed: stack/queue, node pointers, recursion frame, tree traversal and intervals; no bespoke animation per problem.
- [ ] Add property contrasts, complexity/edge-case checks, alternative approaches and original transfer.
- [ ] Keep optional deeper details, consistent wording and accessibility fallback.
- [ ] Author/update reference guides and CI; test all new fixtures and scene states.
- [ ] Review source registry and actual student feedback; prioritize by interview usefulness, not sheer breadth.

**Gate:** agreed core catalog migrated to new teaching standard or explicitly marked legacy; each published unit verified and linked to practice; no content count inflation; scene accessible and performant. Existing advanced legacy content can remain clearly labeled until Phase 7/maintenance.

## Phase 7 — Advanced reasoning, interview questions and transfer

**Why:** generalize beyond familiar array patterns and connect to genuine interview expectations.

Tasks:
- [ ] Improve remaining priority topics: trees/BST, graphs, DP, greedy, backtracking, matrices, trie, bit/math where justified.
- [ ] Teach state definitions, recursion/DP transition, graph modeling, BFS/DFS selection, correctness and greedy counterexamples.
- [ ] Build graph and DP scene adapters with bounded inputs and text equivalents.
- [ ] Expand source-backed interview research corpus per Section 19: official employer examples, candidate-reported where evidence exists, classic curated coding problems and original educational variations.
- [ ] Map to existing DSA sheets and interview simulation where available; add no unsupported company labels.
- [ ] Create independent mixed sets, follow-up constraints, interview-style explanation/defense and optional timeboxes.
- [ ] Verify provenance/licenses and alternative solutions; no premium scraping or private task duplication.
- [ ] Keep advanced topics modular; do not force lengthy proofs on beginner experience; allow deeper optional exploration.

**Gate:** representative independently solvable unseen tasks span major priority families; problem relevance and provenance checked; reasoning and full coding evidence distinguished; advanced content accurate and understandable. Long-tail specialist patterns may be maintained later, with transparent coverage list.

## Phase 8 — Pilot, migration, hardening and public release

**Why:** research and beautiful UI are not proof of actual learning. Validate before flagship claims.

Tasks:
- [ ] Recruit proposed 8–15 opt-in learners across beginner, intermediate, interview and mobile cohorts; pilot usability/transfer, not statistical efficacy proof.
- [ ] Observe first-run sessions, record friction and voluntary feedback, run comparable A/B plus delayed transfer after 7–14 days where feasible.
- [ ] Review task error patterns, false positives, hints, timing/accessibility and recommendation outcomes.
- [ ] Fix high-severity usability, correctness, sync, privacy and accessibility issues; document low-risk known limits.
- [ ] Run content gates, browser/device tests, API security, idempotency, account deletion, migration dry run and regression across PrepStack.
- [ ] Verify quotas, no new mandatory paid infrastructure, rate/size limits, graceful degradation.
- [ ] Ship behind flag, validate data migration, preserve legacy read paths, monitor errors, enable navigation/routes together, define rollback.
- [ ] Publish concise coverage and limitations; owner approves release. Maintain research register and update content versions.

**Gate:** all release criteria below pass or owner explicitly accepts documented noncritical limitation; no known high-severity correctness/security/data-loss issues. Pilot outcome informs claims; if transfer improvement is weak or usability poor, iterate within Phase 8 before public flagship rollout.

---

# 37. Release scope and content targets

These are proposed quality-gated targets, **not counts of new content or confirmed deliverables**. Phase 1 establishes what can be reused. Do not multiply tasks just to satisfy numbers; each variation needs meaningful differences and verified answers.

| Capability | Vertical slice (Phases 2–3) | Public release (Phase 8) | Ongoing maintenance goal |
|---|---|---|---|
| Foundations | 6–10 short bridges | Complete core bridges | More only if evidence shows need |
| Pattern units | 6–8 Arrays-focused | 25–40 high-quality units, including migrated guides where valid | Extend high-priority topics |
| Reasoning activities | 24–36 | 120–180 verified distinct activities | Expand through observed gaps |
| Unfamiliar follow-ups | 8–12 | 40–60 representative | More structural variations |
| Mixed sets | Prototype only | 8–12 balanced sets | Topic/role/difficulty variants |
| Diagnostic | Draft | A/B with novice alternative | Calibrate |
| Sources | Initial verified mapping | All public question links and claimed provenance audited | Refresh periodically |
| Visual components | Array, sequence, hash | Core scenes justified by content | Add only where helpful |
| Adaptive | Initial client context | Shared evidence and plan/review integration | Refine thresholds |
| Full coding judge | No | No mandatory judge | Separate approved research |

Counts are flexible, may overlap existing material, and require time/capacity review. A smaller complete high-quality catalog is preferable to a large inconsistent one.

# 38. Learning outcomes and validation

## 38.1 Pilot method

- Obtain consent, explain data, use anonymized learner IDs.
- Interview briefly: background, experience, typical problem-solving obstacles, device, desired role.
- Initial A/B diagnostic according to appropriate cohort, note actual assistance and time.
- Observe task completion without telling learner where to click; capture confusion with consent.
- Practice selected activities, then comparable unfamiliar problem with no labels, no hints if independent.
- Delayed follow-up roughly 7–14 days; note dropout and missing data rather than assume improvement.
- Ask what the learner could explain, where wording unclear, what visual helped/hurt, whether next activity made sense.
- Compare same skill/difficulty and attempt mode before/after; avoid counting memorized repeat as transfer.
- With small pilot, report descriptive data, individual journeys, usability defects and uncertainty. Do not infer broad causal effect or invent interview pass-rate.

## 38.2 Metrics and proposed thresholds

| Metric | Definition | Initial decision use |
|---|---|---|
| Discoverability | Users find module unaided | Observe all; repeated failure blocks launch |
| First meaningful action | User can begin correct learn/practice path | Track friction, unclear copy |
| Comprehension | Correct contract/state on novel examples | Separate independent vs guided |
| Strategy selection | Correct viable strategy and supporting reason | Must accept alternatives |
| Transfer | Correct unfamiliar comparable tasks | Primary educational outcome; report descriptive change |
| Retention | Delayed independent performance | Check without exact repeat |
| Hint dependence | Assistance needed per comparable task | Not penalty, evidence of support needs |
| Content correctness | Verified fixture and sampled manual reviews | 100% required validation gates pass |
| Grading trust | False acceptance/rejection of test cases | No known critical grading defect |
| Recommendation relevance | Observed acceptance and learner rationale | Review and recalibrate |
| Accessibility | Core tasks usable by keyboard and text alternative | Required before launch |
| Tech reliability | Save confirmation, idempotency, ownership, migration | No critical failures |
| Cost | Mandatory incremental spending | ₹0/month |

Target quantitative usability rates only after baseline and cohort sizes are known. Proposed decision rule: recurring severe confusion or inability to complete first workflow triggers revision; no evidence of transfer means refine pedagogy before claiming impact. Do not cherry-pick successful users.

# 39. Mandatory release checklist

- [ ] Latest architecture audited and old content/routes mapped.
- [ ] All published lessons pass content schema/reference/alternative/counterexample checks.
- [ ] Every linked question has verified source and accurate label.
- [ ] No unsupported company claims, copied protected content or misleading readiness metric.
- [ ] All meaningful interactive states are correct and accessible; no dead controls.
- [ ] Beginner path and independent mixed path each complete end to end.
- [ ] Guided, independent, self-reported and verified evidence distinguished.
- [ ] Recommendations explainable and never silently modify saved plans.
- [ ] Existing DSA Sheet progress and links preserved.
- [ ] Ownership, input validation, idempotency, deletion, offline/conflict and rollback tested.
- [ ] Light/dark, desktop/mobile, reduced motion and keyboard flows checked.
- [ ] Performance and free-tier constraints verified; no mandatory paid service.
- [ ] Pilot and delayed follow-up results reviewed, limitations disclosed.
- [ ] Navigation and routes ship together; old user history remains available.
- [ ] Owner reviews final release and actual visual quality.

# 40. Risk register

| Risk | Impact | Prevention / response |
|---|---|---|
| Expanding into full textbook | High | Short flexible units; teach specific transferable ability, optional deeper detail |
| Pattern memorization replacing problem solving | High | Property-first derivation, contrast, unlabeled independent tasks |
| Passive animation | High | Prediction and decision actions; static equivalent; no animation for its own sake |
| Wrong instructional content | Critical | Verified fixtures, alternate solution, counterexamples, withdraw/re-version |
| Large content workload for solo owner | High | Reuse valid existing assets, slice first, prioritize patterns, quality gates |
| Beginner overwhelm | High | Micro-bridges, plain language, skip pathways, user testing |
| Incorrect or exclusive grading | High | Objective structured checks, allow alternatives, disclose self-reports |
| Weak interview provenance | High | Official/candidate/practice/original labels, no false company claims |
| Copyright/license violation | High | Link external sources, original content and visuals, review permissions |
| Data loss / old links broken | Critical | Versioned migration, dry run, aliases, rollback, preserve evidence |
| Duplicate adaptive engine | High | Audit shared contracts, adapter, dedupe |
| Free tier exhausted | High | Bounded storage/requests, local deterministic visuals, graceful degradation |
| Bad accessibility | High | Keyboard/touch/static equivalent, reduced motion, testing |
| AI dependency and unreliable feedback | High | No mandatory LLM, deterministic fallback, no authoritative AI grades |
| Unsupported success claims | High | Evidence labels, small pilot limitations, independent delayed transfer |
| Scope creep into DebugLab | Medium | Shared skills, distinct module boundaries |
| Client-side answer exposure | Medium | Separate answer payload where feasible, no certification claims; transparent threat model |

# 41. Current versus planned — explicit comparison

| Current prior audit / stakeholder observation | Planned fix | Why | Phase |
|---|---|---|---|
| 15 areas + foundation, 35 guides | Preserve meaningful catalog; reorganize by concept/property/skill | Build on useful existing work | 1, 3, 6–7 |
| Owner finds current UI confusing (2/10) | Clear start/continue, novice wording, clean amber visuals | Users know what to do | 2 |
| Technical labels dominate entry | Problem-oriented plain-language examples; terminology after insight | Beginners understand before naming | 2–3 |
| Existing guide/variation structure | Flexible short discovery units with contrast and independent follow-up | Shift from reading to reasoning | 3, 6–7 |
| 125 variations, 105 reasoning tasks observed | Audit validity, meaningful variation, objective checks and provenance | Improve quality, not inflate quantity | 1, 3–4, 6–7 |
| Mostly self-reported tasks in prior audit | Guided/independent and deterministic evidence on supported tasks | Honest progress | 4–5 |
| 17 practice sets seen | Reuse strong sets; add unlabeled mixed and structurally novel cases | Develop strategy selection | 4, 7 |
| 5 linked sheets | Preserve and improve canonical mapping | Apply learning to real coding practice | 3, 5, 7 |
| No persistent independent attempt grading established | Versioned attempt/evidence integration | Adapt based on actual performance | 4–5 |
| Current interaction quality owner dissatisfied with | Reusable deterministic scenes, meaningful actions, accessible state | Active learning, not decorative animation | 2–3, 6–7 |
| No systematic transfer measurement established | Diagnostic A/B, unseen follow-up and delayed review | Evidence of actual improvement | 4–5, 8 |
| Research and mockups in conversation | Source register, explicit visual references, pilot | Turn inspiration into validated spec | 1, 8 |
| Prior plans may exist | Consolidate after actual source audit; retain old documents as history | One authoritative corrective direction | 1 |

This plan is a new standalone versioned master specification. It does not publish, replace, or delete repository documents, and it cannot certify the latest code state without Phase 1.

# 42. Research and reference register

## 42.1 Education research (primary publications / official abstracts)

1. Lister et al., *A Multi-National Study of Reading and Tracing Skills in Novice Programmers* (2004): https://cseweb.ucsd.edu/~bsimon/pubs/abstracts/iticse2004wg.html
2. Sentance, Waite & Kallia, *Teaching Computer Programming with PRIMM: A Sociocultural Perspective* (2019): https://eric.ed.gov/?id=EJ1217966 ; practical overview https://teachinglondoncomputing.org/primm/
3. Hundhausen, Douglas & Stasko, *A Meta-Study of Algorithm Visualization Effectiveness* (2002): https://doi.org/10.1006/jvlc.2002.0237
4. Renkl, Atkinson & Grosse, *How Fading Worked Solution Steps Works—A Cognitive Load Perspective* (2004): https://eric.ed.gov/?id=EJ732331
5. Margulieux, Morrison & Decker, *Design and Pilot Testing of Subgoal Labeled Worked Examples for Five Core Concepts in CS1* (2019): https://doi.org/10.1145/3304221.3319756 ; https://laurenmarg.com/wp-content/uploads/2019/04/fp097-margulieux.pdf
6. Rohrer, Dedrick, Hartwig & Cheung, *A Randomized Controlled Trial of Interleaved Mathematics Practice* (2020): https://eric.ed.gov/?id=EJ1237752 ; https://nces.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice
7. Dunlosky et al., *Improving Students' Learning With Effective Learning Techniques* (2013): https://doi.org/10.1177/1529100612453266
8. Sinha & Kapur, *When Problem Solving Followed by Instruction Works: Evidence for Productive Failure* (2021): https://doi.org/10.3102/00346543211019105
9. Shute, *Focus on Formative Feedback* (2008): https://doi.org/10.3102/0034654307313795
10. Chi, Feltovich & Glaser, *Categorization and Representation of Physics Problems by Experts and Novices* (1981): https://www.cmu.edu/teaching/resources/Research/cognitive/Chi1981.pdf
11. Ericson et al., *Parsons Problems and Beyond: Systematic Literature Review and Empirical Study Designs* (2022): https://doi.org/10.1145/3571785.3574127
12. CAST, Universal Design for Learning Guidelines, Representation (2024): https://udlguidelines.cast.org/representation/

Research synthesis was based on the previous web research in this conversation, including article abstracts and accessible sources; not a new systematic literature review or exhaustive reading of every full paper. Quantitative study outcomes are attributed to their actual populations; no extrapolated effect size for PrepStack.

## 42.2 Interview and competitor references

Microsoft Careers: https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing  
LeetCode study plans: https://leetcode.com/studyplan/  
NeetCode: https://neetcode.io/  
takeUforward A2Z: https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet  
AlgoMonster flowchart: https://algo.monster/flowchart  
Interview Cake: https://www.interviewcake.com/programming-interview-questions  
Brilliant CS: https://brilliant.org/cs/  
VisuAlgo: https://visualgo.net/en/  
Hello Interview: https://www.hellointerview.com/dashboard  
Additional research candidates: https://www.hackerrank.com/domains/algorithms ; https://codesignal.com/

Individual learner reports: Section 9. Existing and planned visual assets: Section 25. Question seed mapping: Section 19.1. Verify links and product changes during Phase 1, refresh quarterly or when substantial features change, and before publishing current hiring claims.

---

## Final implementation directive

1. Read this full plan and complete Phase 1 before modifying code.
2. Preserve original valid DSA Thinking work and PrepStack-wide behavior.
3. Follow exactly eight phases; each phase needs evidence of its exit gate.
4. Prioritize correctness, beginner clarity, meaningful interactivity, genuine interview relevance and independent transfer.
5. Do not turn it into a textbook, a clone of competitors, a duplicate DSA Sheets module or a paid-AI-dependent product.
6. Establish a useful vertical slice before catalog expansion; use pilot findings to refine learning.
7. Document implementation decisions and unresolved limitations honestly.

**The flagship promise:** when a learner meets a problem they have never seen before, PrepStack DSA Thinking helps them know where to start, reason toward a valid approach, and prove to themselves that they can solve and adapt it independently.


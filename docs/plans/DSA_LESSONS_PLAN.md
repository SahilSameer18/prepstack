# DSA thinking and practice — Phase 4

**Presentation correction complete locally, 26 December 2026:** one topic directory, fifteen study areas plus Start here, grouped approaches, local search and shared guide/variation links replace the two mode controls and sheet picker. Optional sheet practice/legacy references remain. The [existing corrective plan](../refinement-plans/dsa%2520thinking%2520fix.md#7-topic-first-organization-and-presentation) and [verification](../../TESTING.md#dsa-thinking-topic-first-presentation--26-december-2026) account for 35 preserved guides / 125 variations / 105 tasks. C1–C6 do not renumber 4.0–4.5. The owner-requested visual correction, byte-preserved content/code, neutral practice and release gates are checked; final UI acceptance, learner validation and publication remain separate.

24 December 2026. **Phases 4.0–4.5 implemented and verified locally; independent review and live publication remain held.** Java first, simple English, placement learners and 0–4 YOE, free operation. MAANG-level preparation is the minimum quality ambition, not a readiness certificate or hiring guarantee.

[Phase 4.0 audit and mapping](../content/dsa/README.md): all five sheets / 87 topic sections; 211 candidate associations / 35 proposed shared guide destinations. Source-data hashes and permanent checks preserve progress identities. Guide briefs stay planning-only; full technical examples and publication checks follow in their authoring slices. Use simple wording and explain technical terms at first use.

[Phase 4.1 implementation and research](../content/source-notes/dsa-phase41.md): shared development-only browsing/guide/trace/practice flow, one source-checked original Java fixture and a changed-condition task. Validate help history, neutral tasks, mobile/keyboard states and production exclusion. That dated slice validated one fixture; it did not publish a curriculum. No saved progress/evidence writes or automatic mastery claims.

[Phase 4.2 research, coverage and implementation](../content/source-notes/dsa-phase42.md): 15 development families, 59 checked variations/decision units and 45 neutral tasks. All planned linear/search/ordering families are authored; 20 other families remain for later slices. [Verification](../../TESTING.md#phase-42-linear-search-and-ordering-reasoning) records exact Java/reference, browser, regression and preservation checks. Independent review/publication remain held. [Phases 4.3/4.4](../content/source-notes/dsa-phase4344.md) are now authored locally: 20 new families / 66 units / 60 tasks, mixed sets and explicit reference boundaries. All 35 families have draft guides. [Phase 4.5 local integration](../content/source-notes/dsa-phase45.md) is complete: sheets, roadmap/task-dialog links and opt-in Knowledge preview, with unchanged progress and final verification. Independent review, approved publication and real embeddings remain held.

This plan supersedes the fixed 34-lesson/70,000-word proposal. Keep the existing filename for link compatibility. The older proposal is retained below as history; its subject, schema, timings, diagram and wave assumptions are not implementation instructions.

## 1. Purpose and boundaries

Help a learner understand an unfamiliar problem, form an approach, explain why it works, implement it, test it and adapt it. Pattern recognition is one part of that process. Provide concise thinking guides and active practice rather than another lecture/video library or a complete editorial for every sheet problem.

Preserve all five sheets, existing sheet/topic/problem identities, normalized-link semantics, saved progress and the 13 current DSA roadmap step IDs. Do not add a sixth sheet or merge cross-site problems by title. Refresh current counts before any mapping decision; November inventories are historical. Fix confirmed sheet defects with provenance and compatibility checks, without deleting deliberate practice repetitions.

Reuse existing components, content conventions, typed references and evidence contracts where they fit. Do not force this experience into the old CS Notes shape or create a parallel learning platform. Route/schema choices are implementation decisions in 4.1 after the audit, with the smallest required extension and clear module ownership.

Research: [learner feedback and competitive findings](../research/DSA_THINKING_USER_RESEARCH.md), [primary learning evidence](../research/DSA_LEARNING_EVIDENCE.md). Pattern thinking is already offered elsewhere. Differentiate through verified explanations, useful practice and integration; do not claim an unoccupied market or measured learning gains.

## 2. Learner experience

Corrective work is unnumbered; exactly 4.0–4.5 remain. Give local DSA Thinking a discoverable Preview entry; production navigation follows publication approval. Teaching checklists are author aids, not compulsory sections. Preserve topic-to-pattern mapping, recognition/derivation/why/failure/practice and all existing IDs. Approve learner-facing samples before a bulk change; do not require a full course rewrite.

A learner opens a guide independently or from a relevant sheet/roadmap. A short prerequisite check or self-selection helps them choose supported learning versus independent practice; experienced users can skip elementary help.

The guide compares plausible approaches, explains their assumptions, works through a small example, then asks the learner to supply a missing decision. It leads to existing practice problems and a fresh variation. Labels and hints can be revealed during learning; independent checks hide the intended pattern. Learners may consult necessary prerequisites rather than being forced through every guide.

When stuck, offer an optional small selection: understanding / first approach / improvement / reasoning / implementation / testing / explanation. Use that report to offer appropriate authored help. Do not infer a psychological diagnosis or mastery from clicks, elapsed time or an AI judgment.

Hints progress from clarification to observation, representation, approach, trace and code when necessary. Do not prohibit explanations or demand a universal waiting time. After substantial help, offer reconstruction and a different task; do not relabel the supported attempt as independent.

### Topic-to-pattern mapping

**Owner-approved requirement:** support “I am studying this topic; which approaches should I consider?” through the main directory and “Where else does this approach apply?” through related-topic links. These do not require two browsing modes or a sheet-topic selector. The relationship is many-to-many. A topic or keyword suggests candidates, never guarantees one answer. Build concise reasoning guides and practice, **no full DSA lectures**.

Initial coverage map, to reconcile with existing sheet/roadmap IDs in 4.0:

| Topic/context | Candidate pattern families |
|---|---|
| Arrays and strings | Opposite-end/read-write pointers, fixed/variable windows, hashing, prefix sums, sorting/selection, binary search; greedy or DP where justified |
| Linked lists | Fast/slow pointers, reversal, merging and pointer bookkeeping |
| Trees and BSTs | DFS/BFS, subtree summaries, path/backtracking reasoning and ordered BST navigation |
| Graphs and grids | BFS/DFS, multi-source/state-space traversal, topological ordering, union-find, suitable shortest-path/MST methods; DP for appropriate dependencies |
| Intervals and events | Sorting/merging, greedy selection, sweep-line reasoning and heaps |
| Streams and ranked candidates | Bounded heaps, two heaps, frequency maps and selection alternatives |
| Dictionaries and prefix queries | Tries, hashing or simpler scans according to the actual operations |
| Counting, choices and optimization | Backtracking, memoization/DP or a justified greedy rule; compare alternatives |
| Range queries and updates | Prefix/difference approaches; appropriately scoped Fenwick/segment-tree references |
| Bit/state representations | Masks, parity/XOR reasoning and enumeration where their assumptions fit |

These are planned coverage associations, not executable routing rules or assertions that every listed approach fits every problem. Final technical examples need their own sources, assumptions and verification.

Every pattern guide and relevant topic association must explain:

1. **When to use it:** the useful structure, required conditions, constraints and plausible alternatives.
2. **How to think:** a manual example, baseline where useful, the information to retain, and the decisions/updates to derive.
3. **Why it works:** the state meaning or invariant, safe elimination/transition reasoning, termination and complexity.
4. **When it fails:** a concrete counterexample, broken assumption, implementation trap and what to reconsider.
5. **Where to practise:** existing sheet/topic references, an independent task and a changed/unlabeled variation.

For example, an array guide should distinguish inward pair-search pointers, read/write pointers and windows rather than treating them as one template. A tree guide can lead to DFS or BFS without insisting that every level-related problem has only one valid implementation. Each association points to shared pattern content; do not duplicate a guide, completion record or scheduled task merely because it appears under several topics.

Topic browsing may expose pattern labels during learning. Independent checks must hide those labels, breadcrumb clues and mapping-derived answer hints until reveal, and record any assistance honestly. Readers can open prerequisite references without being forced through lectures.

## 3. Guide and practice contract

Every covered family needs the following, spread across short sections rather than one mandatory long worksheet:

- A plain-language goal, prerequisites and useful structural clues.
- At least one fully reasoned worked example using original wording and verified Java where code is shown.
- A direct baseline, an optimization decision and its time/space costs where applicable. Do not invent a redundant brute-force ritual for every task.
- The needed state or invariant, why updates are valid and how the method terminates.
- Preconditions and a concrete wrong approach/counterexample. Distinguish disproving a proposal from proving it correct.
- A partial-completion exercise and an independent task, with valid alternatives accepted in the rubric.
- A fresh unlabeled variation and a changed condition that tests applicability. Difficulty and topic labels must not leak the answer.
- Original graduated hints, a trace, common implementation traps and boundary tests.
- Links into existing sheets/roadmaps and a small prerequisite resource where needed.

A pattern MCQ records recognition only. A self-reported external solve remains self-reported. A locally verified authored example is not verification of a learner's code. No percentage of MAANG readiness is generated.

## 4. Subphases and exit checks

| Slice | Work | Exit evidence |
|---|---|---|
| **4.0 Baseline, sheet audit and mapping** | Audit the five sheets, identities, sync/progress, source/link issues and learning order. Create the bidirectional topic/pattern coverage map using existing resource IDs; distinguish confirmed defects from proposals. | Current inventory and coverage table; no guessed cross-site merges, silent exclusions or progress migration. Every association has a planned guide/practice destination and prerequisite. |
| **4.1 Shared guide and practice experience** | Build the minimal format, topic/pattern navigation, reasoning fields, worked traces, progressive hints, prerequisite links and learning/independent modes. Reuse existing components and module boundaries. | A complete development fixture verifies the reusable path; continue full-scope authoring without a separate pilot pause. Mobile/keyboard/loading/error checks; labels do not leak into independent checks. No full lectures, required AI or hosted runner. |
| **4.2 Linear, search and ordering reasoning** | Author arrays/strings, hashing, prefix/difference, inward/read-write pointers, fixed/longest/shortest windows, stacks/deques, sorting/selection, binary search boundaries/predicates, intervals/sweep and greedy justification. | For each covered family: when to use, how to derive, why it works, where it fails, verified Java/traces, valid alternatives, independent tasks and changed assumptions. |
| **4.3 Linked, recursive and graph reasoning** | Author linked-list manipulation, recursion before dependent tree/backtracking tasks, trees/BST, heaps/streams, trie decisions, graph modeling/traversal, multi-source/state-space search, topological ordering, union-find and shortest-path/MST choices. | Pointer/state/undo/termination and tie/boundary cases checked. Connect the same pattern across topics without duplicating content or progress. Prerequisite gaps have short bridges or references. |
| **4.4 DP, remaining coverage and independent practice** | Teach DP state meaning, choices, transitions, base cases, dependency order and reconstruction; necessary bit/math reasoning. Reconcile advanced coverage. Assemble authored unlabeled mixed sets, partial tasks, invalidating variations, delayed revisits and optional interview rehearsal across all completed families. | Java/reference-result checks and explicit advanced-scope decisions. Distinguish recognition, assistance, independent implementation and transfer; valid alternative approaches accepted. No fixed quota, mandatory timer or automatic mastery diagnosis. |
| **4.5 Product integration, final verification and release preparation** | Link supported guides/tasks into existing sheets, roadmap resources, search/Knowledge and eligible My Plan flows. Reuse evidence/identity contracts and minimal scheduling support. Reconcile all content/source/rubric/link coverage, responsive behavior and progress compatibility; update docs and release instructions. | Preserve URLs, task keys, saved completions/reviews and Today rules. Verify estimates, Java examples, reference comparisons, relevant mutation checks, full server/client/build/lint/SEO and browser journeys. Rebuild local Knowledge/SEO, verify disposable ingestion/retrieval/replay and record backup/rollback. Live publication/real embeddings remain a separate approved release. |

All subphases are planned as a continuous build. A reusable development example is not a substitute for finishing the full agreed scope. Each later slice can use the earlier working experience; do not write a large disconnected content collection before validating its format.

## 5. Coverage depth and learning order

The family list is a coverage contract, not an arbitrary number of pages or a promise that a fixed taxonomy solves every problem. A family may need multiple compact guides; related families may share an introduction. Refresh the final inventory in 4.0.

Keep foundational mechanisms available without duplicating external courses. Provide a short bridge or reference for language syntax, collections, complexity and recursion. Learners still implement algorithms and practise real problems; external videos are supplementary, not a required paid dependency.

For advanced topics already mentioned in the master scope—such as string matching, Fenwick/segment trees, SCC, 0–1 BFS/Floyd and advanced DP variants—4.0 must record the required prerequisite, target use and proposed depth. Include appropriate recognition/applicability guidance and resource links; a full independent practice treatment requires explicit scope. They are not all labelled “low priority,” omitted without a reason or forced onto a beginner's default path. No employer-frequency claim is added without evidence.

## 6. Assessment and progress limits

Reuse existing evidence dimensions and assistance/provenance meanings. Keep recognition, reasoning, implementation, testing, retention, transfer and communication observations distinct. A learner may select a valid alternative algorithm; grade the stated constraints and correctness, not agreement with a preferred label.

Use explicit answer choices, trace outputs, authored rubrics and self-comparison where they are adequate. Do not automatically grade arbitrary written reasoning as verified, or build an open-ended AI examiner in this phase. Execution remains on established practice platforms or the learner's local Java environment; do not add an untrusted-code runner. Full adaptive assessment/skill-graph and scheduling intelligence retain their later-phase contracts.

No new mandatory dashboard or additional Start button on My Plan Today. Finished history remains readable and unchanged. Existing external solves are not upgraded to verified evidence without a trustworthy integration.

## 7. Engineering, content quality and cost

Keep routes, validators, controllers, services, models and presentation separate. Prefer existing packages/components; add a dependency only for a demonstrated need. Keep Java examples in a supported, pinned version and verify code with compiler/runtime tests. Validate source claims, applicability and complexity; use small brute-force/reference comparisons and counterexamples where meaningful. Use original examples rather than copying supplied PDFs, code or proprietary problem statements.

Use free static/authored content, existing backend/Atlas and local verification. No required paid AI call, new hosting tier, paid editorial or live code runner. Provider rate limits and unavailable links are explicit constraints, not successful checks. Compile affected examples and run focused checks per batch. Run full server/client/build/lint checks at integration and after shared-runtime changes or failures justify them—not after every wording edit.

Do not promise a fixed completion time before 4.0/4.1 establish the real guide/exercise count and authoring throughput. Track completed slices and remaining work in the existing build checklist and project status; record actual verification in TESTING.md. Publication and matching real embeddings require the existing explicit release process.

## 8. Dependencies and plan authority

This is the current Phase 4 teaching proposal. [Master module scope](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#dsa-phase-4) and [master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md) should link here. [Problem catalog plan](DSA_PROBLEMS_PLAN.md) remains a separately evaluated compatibility workstream; do not perform its proposed migration simply because this guide module is starting. [Depth-level plan](MY_PLAN_DEPTH_LEVELS_PLAN.md) must no longer assume a new DSA Notes subject, 34 lessons or fixed reading time. A “From the basics” option is offered only for actually published/supported scope and cannot claim complete lecture coverage.

The [assessment companion](../../direction/module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md) supplies evidence/privacy principles; it does not authorize implementing all future assessment features inside Phase 4.

## Historical proposal — superseded

<details>
<summary>November 2026 lesson-library proposal, retained for traceability</summary>

# DSA pattern lessons

Written 15 Nov 2026. Status: **planned, awaiting approval to start Phase 4** in the [master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md). The 34 lessons are the full coverage target. Publish them in verified waves. The planner offers "From the basics" only for the published scope. Content plan. The code side of "From the basics" is in `docs/plans/MY_PLAN_DEPTH_LEVELS_PLAN.md`.

## 1. Why

DSA is the largest part of a big-tech interview loop, and it is the first thing a MAANG-prep student looks for. PrepStack has the problem sheets, progress tracking, a roadmap with resource links and a planner, but no lessons: a student who does not know the two-pointer pattern or dynamic programming must leave the site to learn it. The lessons close that gap and make the planner's "From the basics" level possible.

## 2. What a lesson is

A lesson is a notes section in the existing format, so everything that already works for the CS notes works for it: the Markdown loader and its validator, the seed, the quiz and its scoring, saving a quiz score to a plan task, the review ladder, the notes pages, the recap view planned for every subject, the claim rows in `docs/content/SOURCES.md`, and the numbers-from-a-script rule.

- **Subject:** a new notes subject, `dsa` ("DSA lessons"), with one Markdown file per lesson in `server/src/modules/notes/content/dsa/`.
- **Size:** about 2,000 words and a 10-minute read, like every other section; about 35 planned minutes with its quiz.
- **Shape of a lesson** (the same blocks as every section, used for a pattern):
  - **Overview:** when to reach for the pattern, and the signals in a problem statement that point to it (sorted input, "longest substring", "all combinations", a graph in disguise).
  - **Topics** (3 to 6): each topic is one form of the pattern. *Definition:* what it is, in plain words, with the technical term kept and explained. *Why:* what it buys, with the time and space cost. *Example:* a worked trace on small numbers, step by step, with the Java code that was run. *Failure:* the usual bug or edge case (off by one, empty input, duplicates, overflow).
  - **Interview questions** (5 to 8): "What is the complexity and why?", "What changes if the input has duplicates?", "How would you do it in O(1) space?".
  - **Common mistakes** (3), a **5-question quiz**, and **diagrams** that show the state at each step.
  - **Practise:** links to the sheet topics for that pattern through the `sheetTopics` header field (all five sheets), and to the roadmap step through `roadmapSteps: dsa:<step id>`; both fields exist today.
- **Language:** the examples are in Java, like the OOP notes, and every example is compiled and run by a script in `docs/content/checks/dsa/` with its output saved beside it. The definition of each pattern is written so it does not depend on the language.
- **New diagram kind, `trace`:** a row (or grid) of cells with markers for pointers, a highlighted range and a caption, one picture per step. The four existing kinds (flow, layers, graph, sequence) cannot draw an array with two pointers moving. This needs a small change in the client diagram code and in the notes validator.

## 3. The lessons (34, in 13 steps)

The steps are the 13 steps of the DSA roadmap, which are also the `step` of every sheet topic in the plan catalog, so every sheet topic already belongs to a step.

| # | Lesson | Step | What it teaches | Wave |
|---|---|---|---|---|
| 1 | Big-O and how to count work | big-o-arrays-hashing | Counting steps, best/average/worst, space, amortized cost, the common growth rates and how to read a limit like 10^5 | 1 |
| 2 | Arrays and strings | big-o-arrays-hashing | Traversal, in-place changes, prefix sums, two-dimensional arrays, string basics | 1 |
| 3 | Hash maps and sets | big-o-arrays-hashing | Counting, grouping, the two-sum pattern, how a hash map works and when it is slow | 1 |
| 4 | Two pointers | two-pointers-sliding-window | Opposite ends, same direction, fast and slow, and why sorting often comes first | 1 |
| 5 | Sliding window | two-pointers-sliding-window | Fixed and variable windows, what to keep in the window, when it fails | 1 |
| 6 | Sorting and what it unlocks | sorting-binary-search | Comparison sorts and their costs, stability, custom comparators, sorting as a first step | 1 |
| 7 | Binary search | sorting-binary-search | On an index, on a rotated array, on the answer; the off-by-one traps | 1 |
| 8 | Linked lists | linked-lists-stacks-queues | Reverse, merge, cycle detection, dummy nodes, fast and slow pointers | 1 |
| 9 | Stacks and the monotonic stack | linked-lists-stacks-queues | Matching, next greater element, evaluating expressions | 1 |
| 10 | Queues, deques and the monotonic queue | linked-lists-stacks-queues | FIFO, circular queues, sliding window maximum | 1 |
| 11 | Binary trees and traversals | trees-bst | Pre, in, post order, level order, recursion on trees, iterative versions | 1 |
| 12 | Binary search trees | trees-bst | The ordering rule, search, insert, delete, validating, balance and why it matters | 1 |
| 13 | Tree patterns | trees-bst | Depth and height, paths and sums, lowest common ancestor, serialize and rebuild | 2 |
| 14 | Heaps and priority queues | heaps-tries | Top-k, merge k lists, the two-heap median, how a heap is stored in an array | 2 |
| 15 | Tries | heaps-tries | Prefix search, autocomplete, word search, memory cost | 2 |
| 16 | Recursion | recursion-backtracking | Base case and the recursive step, the call stack, turning recursion into a loop | 1 |
| 17 | Backtracking | recursion-backtracking | Subsets, permutations, combinations, pruning, avoiding duplicates | 1 |
| 18 | Graph representations | graphs-traversal | Adjacency list and matrix, directed and weighted, grids as graphs | 1 |
| 19 | BFS and DFS | graphs-traversal | Traversal, connected components, shortest path by edges, flood fill | 1 |
| 20 | Topological sort and cycles | graphs-traversal | Ordering with dependencies, detecting cycles in directed and undirected graphs | 2 |
| 21 | Union-Find | graphs-traversal | Union by rank, path compression, components and cycles | 2 |
| 22 | Shortest paths | graphs-shortest-paths-mst | Dijkstra, Bellman-Ford, when each applies, negative edges | 2 |
| 23 | Minimum spanning trees | graphs-shortest-paths-mst | Kruskal, Prim, the cut and cycle rules | 2 |
| 24 | Greedy reasoning | greedy-intervals | When greedy works, exchange arguments, classic choices | 2 |
| 25 | Intervals | greedy-intervals | Merge, insert, overlap counting, meeting rooms, sweep line | 2 |
| 26 | Dynamic programming basics | dynamic-programming | From recursion to memoization to a table, the state, the transition, the order | 1 |
| 27 | One-dimensional DP | dynamic-programming | Climbing stairs, house robber, coin change, longest increasing subsequence | 2 |
| 28 | Two-dimensional DP | dynamic-programming | Grids, longest common subsequence, edit distance | 2 |
| 29 | Knapsack and partition DP | dynamic-programming | Zero-one and unbounded knapsack, subset sum, space optimization | 2 |
| 30 | Bit manipulation | bit-manipulation-math | Masks, shifts, XOR tricks, counting bits, subsets by bits | 3 |
| 31 | Math for interviews | bit-manipulation-math | gcd, primes and the sieve, modular arithmetic, overflow | 3 |
| 32 | How to approach an interview problem | interview-practice | Clarify, examples, brute force, improve, code, test; talking while you solve | 3 |
| 33 | Choosing the pattern | interview-practice | A signals-to-pattern guide that points to every other lesson, and choosing the data structure | 3 |
| 34 | Complexity, testing and debugging | interview-practice | Stating and proving complexity, edge-case lists, dry runs, the usual bugs | 3 |

- **Wave 1 (17 lessons), in teaching order:** 1–10, 16–17, 11–12, 18–19, 26. Teach sorting before sorted search examples, queues before BFS, and recursion and backtracking before recursive tree work and DP. Lesson numbers are stable IDs. Measure the timeline after the sample lesson.
- **Wave 2 (12 lessons):** 13–15, 20–25, 27–29. Build on the foundations from Wave 1.
- **Wave 3 (5 lessons):** 30 to 34, including the "choosing the pattern" guide. About 1 week.

## 4. Sources

Facts come from primary sources that were actually read, restated in our own words; interview sites only help choose topics and question styles (rule 4 in `CLAUDE.md`). Candidates to read and log in `docs/content/source-notes/dsa-*.md` before each wave, with the terms of use of each recorded first:

- *Algorithms*, 4th edition, Sedgewick and Wayne, and its book site (algs4.cs.princeton.edu) for the standard data structures and algorithms and their costs.
- MIT OpenCourseWare 6.006 (Introduction to Algorithms) lecture notes.
- cp-algorithms.com for graph, number theory and string algorithms.
- *The Competitive Programmer's Handbook* (Laaksonen) for DP, graphs and bit techniques.
- The Java SE documentation for the costs and behaviour of the collection classes used in the examples.
- The owner's own PDFs, where the owner provides them (the same way the OS and OOP notes were done).

Every claim about a cost, a rule or a behaviour gets a row in `docs/content/SOURCES.md`; every number in an example comes from a script.

## 5. Quality rules and checks (the existing ones)

- Easy words a non-technical reader can follow; each technical term is kept and explained at first use. No "master/slave".
- Each example is compiled and run by `docs/content/checks/dsa/<lesson>.java` and its output is saved; the lesson shows only numbers and traces that script produced.
- Verify claims against primary sources and run the applicable examples, then obtain qualified independent human review and pass the strict draft check. Record the review and fixes. Publish only on the owner's approval.
- Reuse the [content governance process](../../direction/whole/CONTENT_GOVERNANCE_STANDARD.md) for each batch.

## 6. What has to change in the code (phase 1)

| Where | Change |
|---|---|
| `server/src/modules/notes/content/dsa.js` and `dsa/` | The new subject, loaded like `hld.js` |
| `server/src/modules/notes/notesSeed.js` | Seed the `dsa` subject (`npm run seed:notes`, run by the owner) |
| `server/src/modules/notes/notes.validators.js` | Accept the `trace` diagram kind and its limits; the diagram count rule for `dsa` |
| `server/src/modules/plan/planData.js`, `planGenerator.js` | `dsa` is loaded as notes data and labelled "DSA lessons", but is not one of the default or chosen CS subjects: it is planned only through the DSA level |
| `server/src/modules/analyzer/skills.service.js`, `skillCatalog.json` | Label for the subject; map catalog skills with `dsaTopics` to lessons |
| `server/scripts/analyzer-eval.js` | Include the new subject in the references |
| `server/scripts/dsa-lesson-links.js` (new) | Writes the `sheetTopics` header of each lesson from the plan catalog, so every sheet topic of a step links to that step's lessons |
| `client/src/pages/csNotes/Notes.jsx`, `NotesDetail.jsx` | A "DSA lessons" card; the page for a lesson shows the Practise links |
| `client/src/components/notes/Diagram.jsx`, `diagramLayout.js` | The `trace` diagram |
| `client/src/pages/DsaSheets/*` | A "Learn this pattern" link on each topic that has lessons |
| `client/src/seo/pages.js`, `utils/reportLinks.js`, `utils/planBuilder.js` | Page entry, labels, links |
| Tests | Loader and validator tests, a test that every lesson id is in the plan catalog's step list, link tests, a client test of the `trace` diagram layout |

## 7. How it ties into the rest of PrepStack

- **My plan, "From the basics":** a step's lessons are planned before its problems (see the depth-levels plan). About 20 hours for all 34 lessons.
- **Standard and Quick revision for DSA:** unchanged by the lessons; the recap view works on lessons too.
- **DSA sheets pages:** each topic shows "Learn this pattern" and each lesson shows the sheet topics to practise.
- **Role Analyzer:** skills that map to DSA topics can point to a lesson.
- **Roadmaps:** the DSA roadmap steps keep their resource lists as "go deeper".

## 8. Phases, order and size

| # | Phase | Done when | Size |
|---|---|---|---|
| 0 | Decisions (section 10); read and log the sources of wave 1; record the terms of use | Answers in this file; `docs/content/source-notes/dsa-wave1.md` | 1 day |
| 1 | Plumbing (section 6) and the `trace` diagram, with one sample lesson end to end (lesson 4, two pointers) | The sample lesson is seeded locally, readable, quiz works, links work | 3 days |
| 2 | Wave 1 (17 lessons), each with its check script and run output | Required reviews pass and the owner approves the wave | estimate after the sample |
| 3 | Wave 2 (12 lessons) | Required reviews pass and the owner approves the wave | estimate after Wave 1 |
| 4 | Wave 3 (5 lessons) | The owner approves the wave | about 1 week |
| 5 | Close-out: README, TESTING, PROJECT_STATUS, SOURCES, SEO, seed commands for the owner | The owner seeds and commits | 0.5 day |

Estimate the full delivery from measured authoring, execution, and review time after the first verified batch. The planner's "From the basics" level becomes available when wave 1 is published, so its code can be finished in parallel (depth-levels plan, phase 2).

## 9. Risks

- **Writing speed.** 34 lessons is about 70,000 words. Waves publish on their own, so the first wave is useful on its own.
- **Code correctness.** Every example is compiled and run by a script; a lesson with no script output is not published.
- **Sameness.** The pattern template repeats on purpose (students learn where to look), but each lesson needs its own failure cases and its own worked trace, not a copy of the structure.
- **Sources and wording.** Only restated facts and our own examples; nothing is copied from the sources or from interview sites.

## 10. Decisions for the owner (recommended answers first)

1. The 34-lesson list and its three waves as written? **Recommended: yes; the owner can add or drop lessons before wave 1 starts.**
2. Java for the code, like the OOP notes? **Owner approved Java first on 22 December 2026. C++ and Python tabs remain later scope with their own verification.** See the [governance decisions](../../direction/whole/CONTENT_GOVERNANCE_STANDARD.md#phase-1-decisions-and-operating-record).
3. A new `dsa` subject on the notes pages ("DSA lessons")? **Recommended: yes.**
4. The `trace` diagram kind (array cells with pointers) as part of phase 1? **Recommended: yes; without it the pointer patterns cannot be drawn.**
5. Start with the sample lesson (two pointers) to approve the format before wave 1? **Recommended: yes.**
6. Wave order: wave 1 first, then wave 2, then wave 3? **Recommended: yes.**

## 11. What we are not doing

- No videos, no live coding environment, no AI-written lessons shipped without the script run and the reviews.
- No copying of text, code or problem statements from any book, course or interview site.
- No change to the problem sheets themselves.
- No C++ or Python examples in version 1.
- No per-problem solutions or editorials in this plan (the lessons teach patterns; the sheets hold the problems).

</details>

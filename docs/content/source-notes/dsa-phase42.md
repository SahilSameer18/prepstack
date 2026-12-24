# Phase 4.2 — linear, search and ordering reasoning

24 December 2026. **Complete locally as development content.** Java first, simple English, placement learners and 0–4 YOE. This is a thinking/practice slice, not a lecture library or an interview-readiness certificate. [Plan](../../plans/DSA_LESSONS_PLAN.md), [mapping](../dsa/README.md), [verification](../../../TESTING.md#phase-42-linear-search-and-ordering-reasoning).

## Research first: what changed because of it

Read the existing [learner research](../../research/DSA_THINKING_USER_RESEARCH.md), [learning evidence](../../research/DSA_LEARNING_EVIDENCE.md), 4.0 map and 4.1 format before authoring. Rechecked the sources below. Interview-prep pages and learner posts guide scope; technical claims need technical reasoning and source checks. No interview-frequency statistics or measured learner improvement were inferred.

| Read source and scope | Decision in this batch |
|---|---|
| [Amazon: software-development interview topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics), application of fundamentals | Ask learners to explain an approach, assumptions, costs and alternatives. Topic coverage alone is not a hiring or competence guarantee. |
| [USACO: two pointers](https://usaco.guide/silver/two-pointers), safe moves and windows | Explain why a move discards only impossible or no-better candidates. Distinguish sorted pair search, limiting walls and range-validity rules. Negatives do not invalidate every window. |
| [USACO: prefix sums](https://usaco.guide/silver/prefix-sums) and [more prefix sums](https://usaco.guide/silver/more-prefix-sums), ranges/differences/2D sums | Show half-open boundaries, initial empty prefix, repeated-prefix counts and offline versus online updates. Clarify that illustrative query methods build their prefix once per call; repeated-query users should build once and reuse. |
| [CP Algorithms: binary search](https://cp-algorithms.com/num_methods/binary_search.html), sorted boundaries and arbitrary predicates | Include missing sentinels, duplicate bounds, a genuinely failing nonmonotone counterexample, distinct-value rotated search and answer-space feasibility. |
| [CP Algorithms: selection](https://cp-algorithms.com/sequences/k-th.html), pivot assumptions | The original deterministic last-pivot example explicitly has quadratic worst-case time. Do not assign it randomized expected bounds. |
| [USACO: greedy sorting](https://usaco.guide/silver/greedy-sorting), exchanges and counterexamples | Separate equal-value earliest-finish scheduling from weighted objectives; distinguish merging, occupancy, covered length and selection. Define endpoint conventions. |
| [USACO: stacks](https://usaco.guide/gold/stacks) and [CP Algorithms: stack/queue modifications](https://cp-algorithms.com/data_structures/stack_queue_modification.html), dominance and amortized work | Explain strict/non-strict ties, candidate expiry, histogram widths and why each index is removed at most once. A deque is a queue supporting both ends. |
| [CP Algorithms: maximum segment](https://cp-algorithms.com/others/maximum_average_segment.html), ending-here recurrence | Separate current-ending state from best-overall and require a non-empty answer for all-negative cases. |
| [Boyer and Moore: majority vote](https://www.cs.utexas.edu/~moore/best-ideas/mjrty/), majority-existence assumption | Candidate selection is followed by verification when existence is not guaranteed. The two-candidate variation also verifies counts. |
| Oracle Java 21: [numeric promotion](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6), [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html), [ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html), [Arrays](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html), [BigInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigInteger.html) | Cast before arithmetic, qualify expected hashing costs, preserve order where required and use exact products. BigInteger arithmetic and storage depend on bit length; do not call them constant-time machine arithmetic. |

Walkccc's own public implementations were read as secondary cross-checks for [container area](https://walkccc.me/LeetCode/problems/11/), [trapped water](https://walkccc.me/LeetCode/problems/42/), [no-repeat ranges](https://walkccc.me/LeetCode/problems/3/), [prefix/suffix products](https://walkccc.me/LeetCode/problems/238/), [one transaction](https://walkccc.me/LeetCode/problems/121/), [minimum cover](https://walkccc.me/LeetCode/problems/76/), [maximum product](https://walkccc.me/LeetCode/problems/152/), [histograms](https://walkccc.me/LeetCode/problems/84/), [signed shortest range](https://walkccc.me/LeetCode/problems/862/), [jump layers](https://walkccc.me/LeetCode/problems/45/), [zero markers](https://walkccc.me/LeetCode/problems/73/) and matrix searches [74](https://walkccc.me/LeetCode/problems/74/)/[240](https://walkccc.me/LeetCode/problems/240/). These do not substitute for the invariant/proof and numeric checks. In particular, the fetched page 74 incorrectly labels the displayed binary search O(mn log mn); our guide derives **O(log(rows × columns))** for non-empty globally ordered input. Sources can contain errors.

Learner search snippets for [this window-selection discussion](https://www.reddit.com/r/leetcode/comments/zv0i26) and [this window/prefix discussion](https://www.reddit.com/r/leetcode/comments/1h1no0y) describe confusion from following the practiced label rather than checking assumptions. Direct thread fetches were blocked. Treat these as snippet-only anecdotes, not a representative survey. Some comments overgeneralize negative values: our changed-condition task explicitly distinguishes sum monotonicity from fixed-size or distinct-count windows.

Princeton sorting pages, the attempted Cornell greedy PDF and Tech Interview Handbook's array page were unavailable in this tool. They are not claimed as freshly read evidence. All examples, explanations and practice inputs here are authored for PrepStack; no external statement/editorial was copied.

## Authored scope

**15 shared families, 59 subpatterns/decision units, 45 neutral tasks.** Each family has when/how/why/failure reasoning, explained terms, a primary trace/Java example, a missing-decision check, three practice variations, existing practice links and sources. Additional subpatterns have their own conditions, costs, counterexamples and executable Java examples. This is not 59 separate full lessons or 45 automatically graded coding problems.

| Family | Covered subpatterns / decisions |
|---|---|
| Two pointers moving towards each other | Eliminate impossible partners in sorted order; Compare symmetric positions; Fix one value, then solve the remaining pair; Move the wall that limits the area; Settle water from the smaller known boundary |
| Reading a problem and tracing code | Restate the output before choosing a method; Trace what the state means; Check boundaries, numeric range and cost |
| Hash maps and frequency counts | Look up the missing partner; Count multiplicity, not just membership; Group by a complete key; Recognize the start of a value-run |
| Prefix sums and difference arrays | Subtract two prefixes for a static range; Count target sums using earlier prefix frequencies; Record range additions at their boundaries; Cancel overlapping two-dimensional prefixes; Combine everything before and after a position |
| Read and write pointers | Keep a stable output prefix; Remove adjacent duplicates from sorted input; Track classified and unknown regions |
| Fixed-size sliding window | Update a fixed-size aggregate; Maintain distinct-value counts in a fixed block; Match complete window frequencies |
| Variable-size sliding window | Keep the longest valid window; Shrink a valid window for the shortest length; Cover required multiplicities; Count exactly k through two at-most counts; Jump beyond a repeat without moving left backwards |
| Sorting, merging and selection | Make related values adjacent; Merge two already-sorted sequences; Select a rank without fully sorting; Count crossing inversions during merging |
| Binary search: positions and answers | Find boundaries, not an arbitrary match; Find the first true decision; Identify the ordered half; Search an answer with a feasibility check; Search a matrix only when flattened order is sorted |
| Stacks, queues and simulation | Resolve the most recent unfinished opening; Keep operands in the correct order; Process waiting work in queue order |
| Monotonic stacks and deques | Discard dominated candidates for next greater; Close a bar when its right boundary is known; Expire old indices and remove weaker values; Compare prefix boundaries when values can be negative |
| Intervals and sweep-line events | Merge overlapping closed intervals; Process endpoint events in the right order; Measure covered length without double counting |
| Greedy choices and their justification | Exchange the first choice for an earlier finish; Keep the reachable frontier; Finish a whole reachability layer before committing a jump |
| Running state: best segments and majority candidates | Separate best-ending-here from best-overall; Keep both product extremes; A candidate still needs verification; Generalize cancellation to the n/3 threshold; Keep the minimum from earlier positions |
| Matrix traversal and coordinate changes | Shrink the unvisited rectangle; Compose coordinate changes; Separate recording a change from applying it; Eliminate a row or column from a sorted corner |

Every family has one independent-input task, a changed-condition task and a further application. The original two inward-pair task identities and versions remain unchanged. The manifest assigns all 45 explicit IDs; it does not derive them from array position across families. Family content is split into one file per family; a small helper supplies common structure rather than generic explanations.

Important distinctions: fixed versus changing window size; longest/shortest/at-most/exactly/coverage goals; sorted versus unsorted input; ASCII versus Unicode; closed versus half-open intervals; strict greater versus greater-or-equal; original versus mutated markers; global matrix ordering versus row-and-column ordering; contiguous range versus subsequence; original positions versus sorted positions; candidate versus verified majority; scalar operation counts versus arbitrary-precision bit costs.

All displayed worked results are checked by [the exact-Java checker](../checks/dsa-linear-check.cjs) and [independent references](../checks/dsa-linear-reference.java). The saved [output](../checks/dsa-linear-check-output.json) records source files/hashes and each guide version/hash. Assumptions are labelled; examples accept non-null inputs under their stated domains. They are reasoning snippets, not production input-validation libraries. Explicit arithmetic/result assertions also cover all 45 task answers. Source support, trace wording, partial-decision explanations and task/rubric reasoning are self-reviewed separately; executing the authored results does not check a learner’s approach.

## Experience and progress boundaries

Reuse `/dsa/thinking`, `/dsa/thinking/:patternId` and neutral `/dsa/practice/:taskId` in development only. The index now reports 15 available guides; the other 20 families remain prepared references for later slices. Expand a variation only when needed. Main and variation traces are independently controllable; code scrolls inside its own panel on narrow screens. Next-task navigation reaches all three tasks and then cycles back.

Task lookup loads only its owning guide. Before comparison, the rendered task hides family labels, worked examples, source links and answers. Hints, guide views and solution views retain the existing memory-only assistance rules; retries cannot erase known help. Written approaches/rubric choices are unsaved, self-reported and never code-checked learner evidence.

No dependency, endpoint, database model, new registered activity kind or evidence producer. No scheduler, Today, saved progress, sheet seeds, normalization, topic IDs, roadmap step IDs or release-reviewed Notes content changed. The exact 4.0 five-sheet audit still matches. Existing account-deletion tests pass; there is no new stored account data to erase.

No draft was inserted into Knowledge, SEO lesson copies, Atlas or embeddings. Knowledge refresh/re-seeding belongs to the approved reviewed-content integration in 4.5; indexing these local drafts now would bypass the existing release boundary. Production build checks reject markers from **any** development guide/task, including a deliberately injected synthetic marker checked and removed during verification.

## Review and next slice

The register preserves the separate 4.1 fixture record and adds this version-bound development batch. Source edits invalidate its recorded checks. Independent review and publication remain held; Java success is not learner mastery or evidence that every possible input has been checked. Physical phones, Safari/Firefox, live deployments and external platform availability were not certified.

Next: **4.3 linked, recursive and graph reasoning**, in the approved prerequisite order. Full evidence, My Plan/search/Knowledge integration and final release preparation remain in 4.5. Keep the six-slice 4.0–4.5 plan.

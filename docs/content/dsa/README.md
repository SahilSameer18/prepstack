# Phase 4.0 — sheet audit and pattern map

23 December 2026. Local audit complete. This is the preparation for the guide experience in **4.1**, not a new published curriculum. Java first. Use simple English, keep technical terms and explain them when first used. No full DSA lectures.

## What was checked

The audit reads every problem in all five local seed files. It checks required fields, problem/article/video URL syntax, difficulty labels, topic IDs, empty topics, repeated problem identities and difficulty disagreements. It uses the application's existing URL rules. It makes no database or network calls.

| Sheet | Entries | Unique problem URLs within the sheet | Topic sections | Repeated-link groups |
|---|---:|---:|---:|---:|
| Blind 75 | 75 | 75 | 17 | 0 |
| NeetCode 150 | 150 | 150 | 18 | 0 |
| Striver SDE | 179 | 179 | 17 | 0 |
| Striver A2Z | 453 | 453 | 20 | 0 |
| Love Babbar | 445 | 419 | 15 | 24 |

Total: **1,302 entries / 87 topic sections / 1,015 distinct provider-normalized URLs** across the sheets. These are URL identities, not 1,015 independently different algorithmic problems. Similar questions on different providers remain separate. Counts describe the repository, not the currently deployed database.

There are **zero structural issues** under these checks. There are **58 URL identities with different difficulty labels**. Difficulty is a review item, not a reason to overwrite an author's judgment automatically. TUF ratings are PrepStack-authored; the seed builder defaults missing ratings to Medium. Do not present those labels as TUF's own ratings. The [machine-readable audit](../checks/dsa-phase40-audit.json) contains all repeated occurrences, disagreements, resource counts and source-data hashes.

## How the map works

**Presentation correction complete locally, 26 December:** this sheet-derived map remains practice/compatibility data. DSA Thinking now uses fifteen learner-facing study areas plus Start here and shared guides, without a Sheet topics browsing mode. Existing associations and saved sheet progress are unchanged; all 87 legacy section links are explicitly handled. See [implementation and verification](../../TESTING.md#dsa-thinking-topic-first-presentation--26-december-2026). The source map and catalogue JSON remain byte-unchanged; publication is separate.

The [single mapping file](topic-pattern-map.json) covers all **87 sections with 211 candidate associations to 35 shared guide destinations**. These are planning families; one family may need more than one short guide during authoring. The count is not a fixed lesson quota.

- Start with a topic to see approaches worth considering.
- Start with a pattern to find related sheet topics and roadmap steps. The audit command derives this reverse view from the same file.
- Each family records **when to use it, how to think, why it works, when it fails, prerequisites and its authoring phase**.
- Every association points to an existing sheet/topic practice destination. It does not claim that all questions in that topic use that pattern. Choose and verify individual practice questions during authoring.
- Proposed `dsa-guide-*` destinations are not live activity IDs. Do not create completion records, skill evidence, schedules or Knowledge chunks from this planning file.

For example, **arrays and strings** may lead to hashing, two pointers, sliding windows, prefix sums, sorting or binary search. The learner must still check the problem's conditions. Two pointers moving towards each other, read/write pointers and sliding windows are separate families.

| Topic group | Approaches to compare |
|---|---|
| Arrays and strings | Hashing, prefix sums, two pointers, windows, sorting/searching, running state and string matching where relevant |
| Matrix problems | Row/column boundaries, coordinate changes, search and suitable range/stack methods |
| Linked lists | Link changes, fast/slow pointers, reversal and merging |
| Trees and BSTs | DFS, BFS, subtree summaries, paths and ordered BST navigation |
| Stacks and queues | Processing order, simulation, monotonic stacks and deques |
| Heaps and streams | Top-K, merging and two-heap choices |
| Tries | Prefix operations versus maps or sorting |
| Graphs and grids | Modeling, traversal, dependencies, DSU, shortest paths, MST and structural questions |
| Intervals and greedy | Event order, overlap and a proof that each greedy choice is safe |
| Dynamic programming | State meaning, transitions, base cases, dependency order and reconstruction |
| Bits and mathematics | Explicit bit meanings, counting assumptions and boundary/overflow checks |

The exact per-sheet associations are in the JSON. This short table is an overview, not a second routing table. Recursion comes before recursive tree/backtracking work; the existing **13 roadmap step IDs** and their order remain unchanged. Prerequisites form a checked graph with no cycles. Beginners can use a short Java/complexity bridge; experienced learners can follow relevant references without a forced lecture sequence.

A2Z's **Pattern 1–22** are printing exercises. They belong to the foundations bridge; they are not 22 algorithm families. Individual tags and sheet ordering are not proof of interview frequency or prerequisites.

Advanced coverage is recorded in the JSON's `advanced` section: KMP/Z/rolling hash, Fenwick/segment trees, SCC/bridges/articulation points/Euler paths, 0–1 BFS/Bellman-Ford/Floyd-Warshall and advanced DP. These need their stated prerequisite families and the named extra conditions before use. Fenwick/segment trees and digit DP are reference branches, not required beginner practice. Specialized Love Babbar questions remain visible even where full authored treatment needs a later scope decision. No entry was silently removed to make the map look complete.

## Progress and compatibility

No seed, original problem URL, topic ID, roadmap step, normalizer, progress schema, controller or saved record changed. The audit snapshot hashes all seed data, including order and resources. Repeated entries in Love Babbar remain in their original topics and share the existing within-sheet URL identity.

Sheet progress reads are scoped to **user + sheet**. A plan read can include a solve of the same normalized URL from any of the user's sheets. Completing a plan problem writes to its linked sheet. This does **not** mean all sheet pages automatically share their checkboxes. Cross-provider matches are not inferred from titles. A broader progress/catalog migration remains a separate proposal in the [problem catalog plan](../../plans/DSA_PROBLEMS_PLAN.md).

Tests protect known URL aliases, repeated occurrences, earliest solve dates and study-day metadata, including unknown dates. Existing API regressions exercise persistence and ownership. No historical progress is converted into stronger evidence.

## Sources and access checks

Public web reads on 23 December 2026 were a **bounded sample**, not a live scan of every resource. Tool access and cached pages do not prove submission access or permanent availability.

| Source | What was observed |
|---|---|
| [Blind 75 source linked in the UI](https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions) | Readable community repost; links to questions and marks several as Premium. It is not the original author's canonical inventory. |
| [NeetCode](https://neetcode.io/practice) | Page reachable through the web tool, but extracted content was only a shell. Current 150-question parity was not established. |
| [TUF SDE/180](https://takeuforward.org/prep-hub/strivers-180-master-dsa-patterns) | Page reports 179 problems in 17 modules, consistent with local counts. Changed the UI source link to the same page the existing builder uses. No fresh item-by-item upstream parity claim. |
| [TUF A2Z](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) | Page reports 495 total items; local seeds contain 453 practice problems. The earlier builder excludes theory. A fresh full-row comparison could not run because direct fetches failed. Do not call the difference missing problems. |
| [Love Babbar on GFG](https://www.geeksforgeeks.org/dsa/dsa-sheet-by-love-babbar/) | Article calls the sheet 450 questions. Local inventory is 445 occurrences. Fresh full list parity is not established; no questions were invented to reach the headline. Updated the UI source link to this article. |

Problem samples: [Two Sum](https://leetcode.com/problems/two-sum/) and [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) had readable statements. The existing [GFG reverse-array URL](https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/) redirected to its tutorial. TUF's local `majority-element-i` and `pattern-1` practice URLs were inaccessible to the web tool; their status is **inconclusive**, not confirmed dead. Existing URLs remain unchanged.

[Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) and [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) explicitly required Premium for their full statements. This is a confirmed access constraint. During 4.2–4.4 authoring, select free existing practice destinations or original authored tasks for every required guide; do not require a paid problem to finish the beginner path. The existing planner substitute workflow is not a guarantee that every external problem already has an equivalent free replacement. Account-specific access, all video/article links and the rest of the problem URLs remain unverified online.

Technical source reads used to check the mapping direction: [two pointers/windows](https://usaco.guide/silver/two-pointers), [prefix sums](https://usaco.guide/silver/prefix-sums), [graph traversal](https://usaco.guide/silver/graph-traversal), [binary-search conditions](https://cp-algorithms.com/num_methods/binary_search.html), [BFS](https://cp-algorithms.com/graph/breadth-first-search.html), [DP](https://cp-algorithms.com/dynamic_programming/intro-to-dp.html), [minimum stacks/queues](https://cp-algorithms.com/data_structures/stack_queue_modification.html), [KMP](https://cp-algorithms.com/string/prefix-function.html), [DSU](https://cp-algorithms.com/data_structures/disjoint_set_union.html), [Dijkstra](https://cp-algorithms.com/graph/dijkstra.html), [Kruskal](https://cp-algorithms.com/graph/mst_kruskal.html) and [topological order](https://cp-algorithms.com/graph/topological-sort.html). These are the authors' own explanations, used for applicability and prerequisite checks, not copied lesson text. Other family briefs remain authoring proposals needing their own primary-source and example checks in 4.2–4.4. Princeton pages and Grind 75 were inaccessible through this tool and are not claimed as read technical evidence.

## Reproduce and continue

From the repository root:

```powershell
node server/scripts/sheet-audit.js
node server/scripts/sheet-audit.js --json
node server/scripts/sheet-audit.js --mapping
node --test server/test/sheet-audit.test.js
```

The JSON audit is the saved preservation baseline. After an intentional reviewed seed change, regenerate it with `node server/scripts/sheet-audit.js --json > docs/content/checks/dsa-phase40-audit.json` and inspect the diff. Never regenerate it merely to silence a failure.

4.0 handoff: **4.1 shared guide/practice format and navigation** is now complete locally; see the [4.1 source/implementation record](../source-notes/dsa-phase41.md). Phase **4.2 authoring is also complete locally**: [15 families / 59 decision units / 45 tasks](../source-notes/dsa-phase42.md), remaining development-only. [4.3/4.4](../source-notes/dsa-phase4344.md) are also authored locally: all 35 families now have development guides. [4.5 integration/release preparation](../source-notes/dsa-phase45.md) is complete locally. All links are preview-gated; independent review and approved live publication remain held. Reuse the shared guide across topic links; hide pattern clues in independent checks. No new API or route was chosen in 4.0; 4.1 adds development-only preview routes. No Notes, Knowledge manifest, embeddings, production seeds or live data needed updating for this unpublished mapping. [Verification](../../../TESTING.md#phase-40-sheet-audit-and-topic-pattern-mapping) records executed checks and remaining limits.

# Repo Audit #2: `ashishps1/awesome-leetcode-resources`

- **Repository:** https://github.com/ashishps1/awesome-leetcode-resources
- **Audited:** 20 Dec 2026 (verified against full 103-line `README.md`)
- **Repo Type:** 100% outbound link directory (`README.md` only — zero original tutorials or hosted code inside the repo; mostly links to `algomaster.io`, 11 classic LeetCode Discuss threads, 4 YouTube playlists, 2 Coursera courses, 2 books, and VisuAlgo).

---

## 1. Exact Contents of `README.md` (103 Lines)

1. **Tips (3 links):** *How I Mastered DSA*, *How to Start LeetCode*, *20 DSA Patterns* (all `algomaster.io` blog posts).
2. **Fundamental Concepts (23 links):** Algorithmic Complexity, Arrays, Bit Manipulation, Sorting, Linked List, Stacks, Queues, Hash Tables, Binary Tree, BST, Heaps, Recursion, Backtracking, Tries, Binary Search, Greedy, DP, Graph Theory, DFS, BFS, Union-Find, Dijkstra, Minimum Spanning Tree. *(Note: `Strings` is NOT in Fundamental Concepts here — it only appears under Must-Read LeetCode Articles.)*
3. **Patterns (11 links):** 20 LeetCode Patterns, 20 DP Patterns, Two Pointers, Sliding Window, Prefix Sum, Fast & Slow Pointers, Top 'K' Elements, Kadane's Algorithm, Linked List In-place Reversal, Monotonic Stack, Overlapping Intervals.
4. **Must-Read LeetCode Articles (11 LeetCode Discuss threads):**
   - Sliding Window Template, Two Pointers Patterns, **Collections of Important String Questions**, **Substring Problem Template**, Binary Search Template, **General Approach to Backtracking**, Monotonic Stack Template, Heap Patterns, Bit Manipulation Patterns, DP Patterns, **Stock Series Patterns**.
5. **Curated Problem Lists (4 links):** AlgoMaster 300, Blind 75, LeetCode Top 100 Liked, LeetCode Top Interview 150.
6. **Playlists, Courses, Books, Visualizations:** Abdul Bari, William Fiset (DS & Graphs), Tushar Roy (DP), AlgoMaster playlists, Princeton Algorithms I & II, *CTCI*, *Narasimha Karumanchi*, VisuAlgo.

---

## 2. Honest Comparison vs. PrepStack

### Where `awesome-leetcode-resources` beats PrepStack
- **Named Pattern Templates:** Surfaces specific, high-yield coding templates (*Substring Problem Template*, *General Backtracking Approach*, *Prefix Sum*, *Kadane's Algorithm*, *Overlapping Intervals*, *Stock Series DP*, *Fast & Slow Pointers*, *Linked List In-place Reversal*) that learners need to recognize in interviews.
- **Starter "How to Start LeetCode" Guidance:** Gives beginners a clear mental model before diving into 150+ problems.

### Where PrepStack already beats `awesome-leetcode-resources`
- `awesome-leetcode-resources` has **zero** original explanations, **zero** progress tracking, and relies entirely on third-party links (mostly `algomaster.io` + old LeetCode Discuss posts).
- PrepStack already has **5 integrated sheets (`1,276` problems)** with tracking, roadmaps, and `DSA_LESSONS_PLAN.md` for verified internal Java lessons.

---

## 3. Concrete Upgrades to Take for PrepStack (and What to Skip)

### Adopt
1. **Ensure Track 1 DSA Pattern Cheatsheets explicitly include:**
   - **Prefix Sum** & **Kadane's Algorithm**
   - **Overlapping / Merge Intervals**
   - **Substring / Sliding Window universal template**
   - **General Backtracking template** (subsets / permutations / combinations)
   - **Stock Series DP** & **Bit Manipulation patterns**
2. **Add a 1-page "How to Practice DSA Effectively" starter guide** (pattern-first method, 20–30 min struggle rule, spaced re-solving).
3. **Add `Strings` step in `client/src/data/roadmaps.js`** (already flagged in `CONTENT_DEPTH_AUDIT.md`).

### Skip
- **Do NOT add more problem sheets** (Top 100 Liked / Top 150 / AlgoMaster 300) — PrepStack's `1,276` problems across 5 sheets are already sufficient.
- **Do NOT copy its outbound-link-only model** — keep explanations original and inside PrepStack.

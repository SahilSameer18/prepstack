# Repo Audit #7: `kdn251/interviews`

- **Repository:** https://github.com/kdn251/interviews
- **Audited:** 20 Dec 2026 (verified against full 523-line `README.md` + repository tree)
- **Repo Type:** Older (~2017–2020) DSA quick-reference README + ~124 Java LeetCode solutions + CTCI & company-tagged problem folders.

---

## 1. Exact Contents of `kdn251/interviews`

1. **`README.md` (523 lines):**
   - Brief definitions & Big-O tables for Data Structures (`Linked List`, `Stack`, `Queue`, `Tree`, `BST`, `Trie`, `Fenwick Tree`, `Segment Tree`, `Heap`, `Hashing`, `Graph`).
   - Sorting (`Quicksort`, `Mergesort`, `Bucket Sort`, `Radix Sort`) & Graph Algorithms (`DFS`, `BFS`, `Topological Sort`, `Dijkstra`, `Bellman-Ford`, `Floyd-Warshall`, `Prim`, `Kruskal`).
   - Greedy example (Coin Change), **12 Bitmask operations**, and Asymptotic notations (`O`, `o`, `Ω`, `ω`, `Θ`).
   - Links to older/defunct platforms (`Gainlo`, `Refdash`, `CodeFights`, `The Daily Byte` promo).
2. **Code Directories:**
   - `leetcode/` (18 topic folders, ~124 Java solutions)
   - `company/` (15 older company folders including `yahoo`, `twitter`, `palantir`, `snapchat`, etc.)
   - `cracking-the-coding-interview/` (7 chapter folders) & `uva/`

---

## 2. Honest Comparison vs. PrepStack

- **Where PrepStack already beats `kdn251/interviews`:**
  - PrepStack has **5 modern, structured DSA sheets (`1,276` problems)** — Blind 75, NeetCode 150, Striver SDE, Striver A2Z, and Love Babbar — which completely supersede a 2017-era 124-problem LeetCode folder.
  - PrepStack's core CS notes (`OS`, `DBMS`, `CN`, `OOP`, `HLD`), roadmaps, behavioral, and resume guides are completely absent in `kdn251/interviews`.
- **Does `kdn251/interviews` expose any new gap?**
  - **No.** Everything useful here (Big-O summary tables, Graph algorithms, Bitmasks) is already covered by `#1` (`tech-interview-handbook`), `#2` (`awesome-leetcode-resources`), and PrepStack's `DSA_LESSONS_PLAN.md`.

---

## 3. Concrete Takeaways for PrepStack (and What to Skip)

### Adopt (Tiny Cheatsheet Reference Only)
- Include the **Bitmask operations quick-reference** (test/set/clear/toggle bit, `x & -x`, power-of-2 tricks) inside Track 1's Bit Manipulation pattern cheatsheet.

### Skip
- **Skip** its 2017-era company folders, 124 LeetCode Java solutions, and dead/old platform links (`Gainlo`, `Refdash`, `CodeFights`).
- **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).

# Repo Audit #6: `jwasham/coding-interview-university`

- **Repository:** https://github.com/jwasham/coding-interview-university
- **Audited:** 20 Dec 2026 (verified against full 2,019-line `README.md`, 55 headings)
- **Repo Type:** A multi-month **self-taught CS + DSA study checklist** (checkboxes + external links to university lectures, Coursera MOOCs, books, and articles — **not** original written notes).
- **Important Context:**
  - The author explicitly states it is *"not frontend engineering or full-stack development"*.
  - For **Resume**, CIU literally links out to **Tech Interview Handbook** (`#1`).
  - For **System Design**, CIU literally links out to **System Design Primer** (`#5`) plus 2011–2016 `highscalability.com` articles.
  - Includes heavy low-level/academic topics (C pointers, Emacs/Vim, Parity & Hamming codes, Compilers, Information Theory, Entropy) that the author himself notes go beyond what interviews require.

---

## 1. Topic-by-Topic Comparison vs. PrepStack

| CIU Section | What CIU Has | PrepStack Coverage | Honest Verdict |
| :--- | :--- | :--- | :--- |
| **Algorithmic Complexity & Core DS/Algos** (`Big-O`, Arrays, Linked Lists, Stack, Queue, Hash Table, Binary Search, Trees/BST, Heaps, Sorting, Graphs, Recursion, DP, Tries) | Links to MIT/Berkeley/Coursera videos, Michael Sambol, Skiena/CLRS | `5` DSA sheets (`1,276` problems) + `DSA_LESSONS_PLAN.md` (not built yet) | Same gap as `#1` & `#2`: PrepStack needs its **internal DSA lessons/cheatsheets** built. |
| **Bitwise Operations & String Searching** | Dedicated checklist sections (masks, bit tricks, KMP/Rabin-Karp) | `DSA_LESSONS_PLAN.md` covers `Strings` & `Bitwise` only partially; `roadmaps.js` has **0** String steps | Reinforces adding **`Strings`** to `roadmaps.js` and **Bit Manipulation** to Track 1 patterns. |
| **CS Fundamentals (`Caches`, `Processes & Threads`, `Networking`, `Design Patterns`)** | External video/article links | PrepStack has full original, cited notes (`os/`, `cn/`, `oops/`, `hld/`) with quizzes & diagrams | **PrepStack is far stronger.** |
| **System Design & Scalability** | Links to `system-design-primer` (`#5`) + older 2011–2016 blog posts | `23` modern HLD notes (`hld/`) | **PrepStack is far stronger and more modern.** |
| **Resume & Behavioral (`Update Your Resume`, `Interview Process`, `Questions for Interviewer`)** | Links to TIH (`#1`) + 12 general Qs + 10 questions to ask interviewer | `behavioralQuestions.js` (50 fresher Qs), `resumeGuide.js` (1 fresher profile) | **TIH (`#1`) already covers all of this better and in more depth.** |
| **Study Strategy (`Don't Make My Mistakes`)** | 4 practical rules: use flashcards/review, solve coding Qs *while* learning theory (don't wait), stay focused | PrepStack has spaced review in My Plan, but no short *"how to study without burning out"* guide | **Small, helpful takeaway** for Track 1's starter guide. |
| **Optional Extras (`Compilers`, `Emacs/vi`, `Hamming Codes`, `Entropy`, `C pointers`)** | Academic/low-level CS | Not needed for standard SWE/MERN/Java interviews | **Skip** (out of scope for PrepStack). |

---

## 2. Honest Verdict

- **`coding-interview-university` does NOT reveal any major new gap beyond `#1` (`tech-interview-handbook`) and `#5` (`system-design-primer`)** — in fact, CIU itself points users to `#1` for Resume and `#5` for System Design.
- **PrepStack already beats CIU** on original CS notes (`OS`, `DBMS`, `CN`, `OOP`, `HLD`), role breadth (Frontend, Backend, MERN, Java/Spring, DevOps, ML, Android), and built-in progress tracking.

---

## 3. Concrete Takeaways for PrepStack (and What to Skip)

### Adopt (Small Reinforcements)
1. **In Track 1's "How to Practice DSA Effectively" starter note:** Include CIU's best practical rule — *solve coding problems **while** learning each topic, don't wait until you finish all theory first*, and rely on spaced re-solving instead of trying to memorize everything once.
2. **Ensure Track 1 covers `Bit Manipulation` and `Strings`**, matching the gaps already identified in `#1` and `#2`.

### Skip
- **Skip** its external-MOOC/textbook link-dump style, C-first study path, Emacs/Vim tutorials, Compilers, Information Theory, Entropy, and 2011–2016 `highscalability.com` links.
- **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).

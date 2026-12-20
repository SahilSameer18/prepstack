# Repo Audit #1: `yangshun/tech-interview-handbook`

- **Repository:** https://github.com/yangshun/tech-interview-handbook (Website: https://www.techinterviewhandbook.org/)
- **Audited:** 20 Dec 2026 (verified against actual `README.md` and all 49 markdown files in `apps/website/contents/`)
- **Repo Type:** Full original interview handbook written by Yangshun Tay (ex-Meta Staff Engineer, creator of Blind 75 / Grind 75) + contributors.

---

## 1. What the Repo Actually Contains (Verified File Inventory)

1. **Algorithms (`apps/website/contents/algorithms/` — 20 files):**
   - `study-cheatsheet.md`, `array.md`, `binary.md`, `dynamic-programming.md`, `geometry.md`, `graph.md`, `hash-table.md`, `heap.md`, `interval.md`, `linked-list.md`, `math.md`, `matrix.md`, `oop.md`, `queue.md`, `recursion.md`, `sorting-searching.md`, `stack.md`, `string.md`, `tree.md`, `trie.md`.
   - Format per topic: time/space complexity table, things to look out for (corner cases), common techniques/patterns, essential & recommended practice questions.
2. **Coding Interview Execution (`9` files):**
   - `coding-interview-cheatsheet.md`, `coding-interview-prep.md`, `coding-interview-rubrics.md`, `coding-interview-study-plan.md`, `coding-interview-techniques.md`, `programming-languages-for-coding-interviews.md`, `mock-interviews.md`, `best-practice-questions.md`, `interview-formats-top-companies.md`.
3. **Behavioral, Resume & Career (`14` files):**
   - `behavioral-interview.md`, `behavioral-interview-questions.md`, `behavioral-interview-rubrics.md`, `behavioral-interview-senior-candidates.md`, `self-introduction.md`, `final-questions.md`, `resume.md`, `engineering-levels.md`, `negotiation.md`, `negotiation-rules.md`, `understanding-compensation.md`, `choosing-between-companies.md`, `career-growth.md`.
4. **What TIH Explicitly Does NOT Cover:**
   - **Core CS Theory (`OS`, `DBMS`, `CN`, `OOP`):** Absent.
   - **System Design (`system-design.md`):** Placeholder linking out to paid courses (ByteByteGo / Design Gurus).
   - **Frontend:** Moved out to a separate site (`frontendinterviewhandbook.com`).
   - **LLD / Machine Coding & Repo Debugging:** Absent.

---

## 2. Honest Comparison vs. PrepStack

### Where TIH beats PrepStack
1. **Coding-Round Execution & Rubrics:** TIH has `coding-interview-rubrics.md` (how interviewers actually grade communication, problem-solving, coding, verification), `coding-interview-cheatsheet.md` (minute-by-minute Do's and Don'ts), `coding-interview-techniques.md`, and `programming-languages-for-coding-interviews.md`. PrepStack has 5 DSA problem sheets (`1,276` problems) with **0** execution guides or rubrics.
2. **DSA Topic Cheatsheets (20 files):** Concise corner-case + technique guides per topic (including `string.md` and `interval.md`). PrepStack has `DSA_LESSONS_PLAN.md` drafted, not yet built.
3. **Behavioral Depth (`behavioral-interview-rubrics.md`, `senior-candidates.md`, `self-introduction.md`, `final-questions.md`):** PrepStack's `behavioralQuestions.js` (`50` Qs) is strictly college-student level (`"notes app"`, `"senior student told me"`) with no grading rubrics, no senior/switcher expectations, and no closing questions to ask interviewers.
4. **Resume Guide (`resume.md`):** TIH targets FAANG/experienced engineering impact bullets; PrepStack's `resumeGuide.js` currently has only 1 student example (`Rahul Kumar`).
5. **Human Peer Review:** TIH has years of senior-engineer scrutiny; PrepStack's notes still carry the *"no outside reader"* caveat.

### Where PrepStack beats TIH
- **Core CS Theory & System Design:** PrepStack's `64` notes (`OS 11`, `DBMS 10`, `CN 10`, `OOP 10`, `HLD 23`) are original, cited, and far stronger than TIH (which skips OS/DBMS/CN/OOP and links out for System Design).
- **Structured Role Roadmaps:** PrepStack has 9 role-based roadmaps (`Frontend`, `Backend`, `Full-Stack`, `Java/Spring`, `DevOps`, `ML`, `Data Analytics`, `Android`, `DSA`), whereas TIH focuses mainly on general SWE coding loops.

---

## 3. Concrete Upgrades to Take for PrepStack (Already Mapped in `CONTENT_UPGRADE_TIH_PLAN.md`)

1. **Track 1:** Add a **45-min Coding Interview Playbook + Coding Rubrics** + Wave 1 DSA Pattern Cheatsheets (ensuring `string`, `interval`, `heap`, `trie`, `graph`, `dp` corner cases are covered).
2. **Track 2:** Upgrade `behavioralQuestions.js` with **grading rubrics**, **15 Switcher/Senior Qs** (`id: 51–65`), **self-intro guide**, and **questions to ask interviewers**.
3. **Track 3:** Add an **Experienced / Switcher Resume Track** (`1–4+ YOE`) to `resumeGuide.js` alongside `Rahul Kumar`.
4. **Optional later:** A short **Offer & Negotiation / Engineering Levels** guide (low priority vs. interview prep).
5. **Do NOT touch existing CS theory notes** (`OS`, `DBMS`, `CN`, `OOP`, `HLD`).

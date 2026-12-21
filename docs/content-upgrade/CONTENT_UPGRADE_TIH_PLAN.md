# Content Upgrade Plan (Benchmarked Against Tech Interview Handbook)

Created: 20 Dec 2026
Status: **Benchmark research and candidate improvements.** Use the [master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md) for build order.
Benchmark reference: [yangshun/tech-interview-handbook](https://github.com/yangshun/tech-interview-handbook) ([techinterviewhandbook.org](https://www.techinterviewhandbook.org/)) + internal [CONTENT_DEPTH_AUDIT.md](../research/CONTENT_DEPTH_AUDIT.md)

---

## 1. Core Principle & Scope

This plan upgrades PrepStack's **non-theory interview content** so it matches (and in practical engineering goes beyond) `techinterviewhandbook.org`.

### Explicitly Out of Scope (Do NOT Touch)
- **Existing CS Theory Notes (`OS`, `DBMS`, `CN`, `OOP`, `HLD`):** This benchmark track focuses on non-theory content. Phase 3 of the master roadmap governs corrections and upgrades to the existing notes. They are already well-sourced and deeper than TIH on core CS.
  - Arrange qualified outside review for revised material using [REVIEW_CHECKLIST.md](../content/REVIEW_CHECKLIST.md) so the *"no outside reader"* note can be removed.
- **No new DSA problem sheets:** 5 sheets (`1,276` problems) are already enough.
- **No aptitude / puzzle content:** Keep PrepStack focused on real software engineering interviews.
- **No copy-pasting from TIH:** Use TIH only as a **quality bar and checklist**; write every explanation in PrepStack's plain-English style and log public primary sources in [SOURCES.md](../content/SOURCES.md).

---

## 2. Where PrepStack Currently Falls Short of TIH

| Area | TIH Standard | PrepStack Today | Upgrade Needed |
| :--- | :--- | :--- | :--- |
| **Coding Interview Execution** | Pattern cheatsheets (when to use, templates, corner cases, Big-O) + live 45-min interview playbook | 5 problem-link sheets only; **0** pattern guides, **0** live round playbooks | **Track 1:** Live Coding Playbook + Wave 1 Pattern Cheatsheets |
| **Behavioral Depth** | STAR + interviewer grading rubrics + junior vs. senior bar + company principles + closing questions to ask | 50 fresher-level STAR Qs (`"my notes app"`, `"senior student told me"`) in `behavioralQuestions.js`; no rubrics or senior/switcher Qs | **Track 2:** Add rubrics, 15 switcher Qs (`id: 51–65`), and closing questions |
| **Resume Guide** | FAANG-style impact bullets (latency, throughput, scale, cost) for experienced/switcher roles | 1 student example (`Rahul Kumar`) in `resumeGuide.js`; no experienced/switcher track | **Track 3:** Add Experienced / Switcher Resume Track + metric bullet rewrites |
| **Practical & Beyond-TIH** | TIH lacks SQL coding drills, LLD/Machine Coding, and live repo debugging | `dbms-sql.md` has theory only; `36/83` roadmap steps lack `practice` links; `0` LLD case studies; DebugLab planned | **Track 4:** SQL drills + roadmap links + LLD + DebugLab v5 |

---

## 3. Track 1: Live Coding Playbook & DSA Pattern Cheatsheets

> **Builds on:** [DSA lessons plan](../plans/DSA_LESSONS_PLAN.md). Use its prerequisite order and publish reviewed batches.

### Phase 1A — The 45-Minute Coding Interview Playbook (1 concise guide)
Create a dedicated guide covering what TIH's *Coding Interview Best Practices* does best:
1. **Minute 0–5 (Clarify):** Input size constraints (`10^5` -> $O(n \log n)$ or $O(n)$), sorted vs. unsorted, duplicates, empty/null, integer overflow.
2. **Minute 5–15 (Approach):** Think out loud, state brute force + complexity first, then optimize using pattern signals.
3. **Minute 15–35 (Code cleanly):** Helper functions, meaningful names, avoid premature micro-tricks.
4. **Minute 35–45 (Dry run & Edge cases):** Trace on a small 3–4 element input, plus empty/single-element/duplicate/negative cases; state final time & space complexity.
5. **Communication cheat-sheet:** Exact phrases for when you get stuck, when you spot a bug, and when comparing two trade-offs.

### Phase 1B — Wave 1 High-ROI Pattern Cheatsheets (8–10 patterns)
Use these patterns as candidates from the benchmark. Teach the [reviewed DSA waves](../plans/DSA_LESSONS_PLAN.md#3-the-lessons-34-in-13-steps) in prerequisite order.
1. **Arrays, Prefix Sums & Hash Maps** (frequency counting, grouping, two-sum family)
2. **Two Pointers** (opposite ends, fast/slow, same-direction)
3. **Sliding Window** (fixed vs. variable window, shrink condition)
4. **Binary Search** (standard, rotated array, binary search on answer, off-by-one rules)
5. **Stacks & Monotonic Stack** (next greater element, intervals/parentheses)
6. **Linked Lists** (dummy node, reversal, cycle detection)
7. **Trees & BSTs** (DFS pre/in/post, BFS level-order, LCA, recursion return values)
8. **Graphs (BFS / DFS / Topological Sort / Union-Find)** (shortest unweighted path, cycle detection, connected components)
9. **Heaps / Priority Queues** (Top-K, merge K sorted, two-heap median)
10. **Dynamic Programming Basics** (1D vs. 2D state, transition, base case, memoization -> tabulation)

**Required format per pattern (TIH + PrepStack hybrid):**
- **Problem signals:** Exact keywords in a problem statement that point to this pattern.
- **Mental template:** Clean pseudocode / verified Java snippet (compiled & checked under `docs/content/checks/dsa/`).
- **Complexity & Corner cases:** Standard Big-O + top 3 bugs (empty input, duplicates, overflow).
- **Links:** `sheetTopics` pointing to matching problems across PrepStack's 5 DSA sheets.

---

## 4. Track 2: Behavioral Interview Upgrade

**Target files:**
- [client/src/data/behavioralQuestions.js](../../client/src/data/behavioralQuestions.js)
- `server/src/shared/content/behavioralQuestions.json` (must stay in exact ID/question sync — verified by test!)
- [client/src/data/behavioralQuestions.test.js](../../client/src/data/behavioralQuestions.test.js)

> **Critical constraint:** Existing IDs `1..50` are permanent because Role Analyzer references them by ID. **Do not renumber or delete IDs `1..50`.**

### Phase 2A — Add Interviewer Grading Rubrics & Seniority Lens
Upgrade the question schema (backward-compatible optional fields or additive section) so learners see *how interviewers score answers*:
- **`strongSignal`:** What a strong hire answer demonstrates (ownership, measurable outcome, clear trade-off, reflection).
- **`weakSignal`:** Red flags interviewers mark down (blaming teammates, vague `"we did X"`, no result/learning).
- **`seniorityNote`** (where relevant): How expectations shift from Fresher/SDE-1 (execution & learning) to SDE-2/Senior (ambiguity, cross-team alignment, system-wide impact).

### Phase 2B — Add 15 Experienced / Job-Switcher Questions (`id: 51..65`)
Add a `"track": "switcher"` (or `"level": "experienced"`) tag so freshers aren't overwhelmed and switchers get realistic scenarios:
1. Production outage / P0 incident you owned end-to-end.
2. Disagreeing with a senior engineer or PM on architecture/scope.
3. Shipping under tech debt vs. requesting time to refactor.
4. Handling an ambiguous project where requirements changed mid-way.
5. Reviewing a teammate's PR that had serious design/perf flaws.
6. A time a metric got worse after your deployment — how you detected and fixed it.
7. Mentoring/unblocking a junior engineer without taking over their task.
8. Choosing between two imperfect technical solutions under a deadline.
9. Influencing another team when you had no formal authority.
10. Cutting scope cleanly to hit a launch date.
11. Discovering a security/data-integrity risk right before release.
12. Post-mortem culture: turning a recurring bug into a systemic fix.
13. Migrating a live database/API with zero downtime.
14. Saying "no" to a stakeholder request with data.
15. Proudest technical simplification (removing complexity rather than adding it).

### Phase 2C — Company Principles & Questions to Ask Interviewers
Add two structured reference blocks alongside the question bank:
1. **Company Principles Cheat-Sheet:** How common themes (Ownership, Bias for Action, Dive Deep, Disagree & Commit, Customer Impact) map to your existing STAR stories.
2. **Smart Questions to Ask the Interviewer:** Categorized by round (**Coding/Tech peer**, **System Design / Architect**, **Hiring Manager**, **Recruiter**) with *why* each question works and which red-flag answers to watch for.

---

## 5. Track 3: Resume Guide Upgrade

**Target file:** [client/src/data/resumeGuide.js](../../client/src/data/resumeGuide.js) (plus corresponding UI tab/toggle if rendered in the Resume Guide page).

### Phase 3A — Keep Fresher Track, Add Experienced / Switcher Track
Keep `Rahul Kumar` intact for college students, and add a **Switcher / Experienced Track (1–4+ YOE)**:
- **2 full example profiles:**
  1. **Backend SDE-2 (2.5 YOE):** Focus on API latency (`p95`), throughput (`RPS`), database indexing/query optimization, caching, queues, and incident reduction.
  2. **Full-Stack / Frontend Engineer (2 YOE):** Focus on bundle size / Core Web Vitals (`LCP`, `INP`), state/render performance, design-system reuse, and test reliability.

### Phase 3B — TIH-Calibrated Impact Bullet Formula
Add an explicit **XYZ / Action-Tool-Metric** section with side-by-side weak -> strong rewrites:
- *Formula:* **Accomplished `[X]` as measured by `[Y]`, by doing `[Z]`** (or Action Verb + What you built/changed + Tech + Measurable Impact).
- *Before/After examples* for:
  - Slow API / DB query optimization
  - Caching / Queue / Async processing
  - Reliability / On-call / Testing
  - Frontend performance / Accessibility
- *Anti-patterns:* Fake precision (`"improved by 37.4%"` with no baseline), listing job-description duties (`"Responsible for..."`), and burying tech stack without context.

---

## 6. Track 4: Go Beyond TIH (Practical Engineering)

These items cover areas where **neither TIH nor PrepStack currently excels**, giving PrepStack a real moat:

1. **Phase 4A — Quick Wins in Existing Content:**
   - **SQL Interview Drills:** Add a *"Top 20–25 SQL Interview Queries"* practice section (Top-N per group with `DENSE_RANK()`, deduplication with `ROW_NUMBER()`, self-joins, `ROWS BETWEEN` window frames, anti-joins) next to `dbms-sql.md`.
   - **DSA Roadmap `Strings` Step:** Add `Strings and Text Processing` to `client/src/data/roadmaps.js` linking to existing string topics in Striver/Love Babbar sheets.
   - **Fill Missing Roadmap Practice Links:** Fill the `36 of 83` roadmap steps (Frontend, Android, Data Analytics, ML, DevOps) that currently lack `practice` links.
2. **Phase 4B — LLD & Machine Coding (`6–8` Case Studies):**
   - New plan/content for **Parking Lot, Splitwise, BookMyShow, LRU/LFU Cache, Rate Limiter, Elevator System, Logging Framework** — covering class design, SOLID, design patterns, concurrency/locking, and runnable Java code.
3. **Phase 4C — DebugLab ([v5](../debug-lab/DEBUGLAB_MASTER_PLAN_V5.md)):**
   - Execute the existing v4.4 build order (Item schema -> Round-Robin Java item -> Static items + diagnostics -> Express lab -> WebContainers spike -> Student usability check -> Spring Boot lab).

---

## 7. Execution Order & Verification Checklist

Execute in small, independently verifiable increments:

1. **Track 2 (Behavioral Upgrade)** — fastest high-impact content win; touches only JS/JSON data + UI/tests.
2. **Track 3 (Resume Guide Switcher Track)** — fast, self-contained upgrade to `resumeGuide.js` + UI toggle.
3. **Track 4A (SQL Drills + Roadmap `Strings` + Practice Links)** — closes immediate audit gaps.
4. **Track 1 (Coding Playbook + Wave 1 Pattern Cheatsheets)** — structured rollout of the highest-ROI DSA lessons.
5. **Track 4B & 4C (LLD + DebugLab)** — long-term practical engineering differentiators.

### Verification Gate (Before Marking Any Track Done)
- [ ] All claims/rubrics/examples are original, plain-English, and backed by sources in `docs/content/SOURCES.md` (no copied text from TIH).
- [ ] Java code snippets in Track 1 / Track 4B compile and run with saved output under `docs/content/checks/`.
- [ ] `behavioralQuestions.test.js` and `roadmaps.test.js` pass (IDs `1..50` preserved; JSON & JS in sync).
- [ ] Full client tests, server tests, lint, and production build pass.
- [ ] Update `PROJECT_STATUS.md`, `TESTING.md`, and this plan's status after each completed track.

See [REFERENCE_REPOS.md](./REFERENCE_REPOS.md) for the full list of benchmark repositories being audited.

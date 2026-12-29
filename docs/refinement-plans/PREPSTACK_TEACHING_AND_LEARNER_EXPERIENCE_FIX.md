# PrepStack — Teaching & Learner Experience Fix

**Phase 6 application of this standard, 28 December 2026:** the written [LLD/machine-coding plan](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6) uses one case journey with context-linked supporting guides, original local tasks and separate evidence/review states. The first UI proposal was found confusing and is superseded; the owner will provide reference pictures before replacement visual design or application implementation. Keep technical depth and the approved 12 guides / eight cases / ten assignments.

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Broader product implementation, teaching sample changes and rollout remain pending approval. The separately approved DSA presentation correction is complete locally; its exact scope/results are recorded in section 3. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Version 1.1 · 25 December 2026 · Consolidated educational proposal**
**Owner:** Sahil Sameer Siddique / PrepStack
**Purpose:** Turn the existing eleven active corrective plans into a genuinely understandable learning experience.
**Baseline:** repository snapshot `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`; verify the owner's newer local work before editing.
**Status:** Research-backed design proposal with tested algorithm examples, not an implemented or learner-validated release.

---

## 0. Read this first — the implementation decision

PrepStack's promise is **help people understand things they previously found difficult, then help them apply and defend what they learned**.

The previous plans are strong in architecture, functionality and protection. They also already contain many sensible teaching rules. The problem is not a lack of instructions about simplicity. The problem is that the instructions can be satisfied mechanically: an agent can produce fifteen headings, three depth levels, many cards and a large amount of technically correct content without demonstrating improved understanding.

This document is the missing **experience-quality and teaching acceptance contract**. It does not request more major modules, wholesale rewrites, a new design system, a mandatory course wizard, or another planning engine.

### Highest priorities

1. DSA Thinking: teach the transitions from understanding a prompt to constructing, improving, implementing and testing a solution.
2. CS Notes: build understandable mental models, preserve correct depth, and prove explanations with real examples.
3. Roadmaps: make the next useful step obvious without exposing internal curriculum hierarchy.
4. My Plan: make planning decisions and consequences understandable; preserve the deterministic engine and sacred Today screen.
5. Other modules: fix the specific usability and reliability shortcomings raised in the review when their own phases arrive.

**Do not execute everything in this document now.** Safely checkpoint current Phase 8.2/8.3 work. Follow the approved order and small corrective pilots described in section 12. No additional major phase. No premature 10D work.

### Rules which override earlier conflicting presentation proposals, after owner approval

- Treat teaching templates as author/reviewer checklists, not compulsory learner-visible sections.
- Use one coherent default explanation with optional depth, not three separate versions of the same lesson.
- Keep the first reasoned example visible in the default learning flow. A pattern name or definition is not the explanation.
- Distinguish a guide (which may teach a named technique) from an independent practice attempt (which must not disclose the intended answer via titles, breadcrumbs, hints or retrieval).
- Do not make a UI redesign a requirement for content that already works. Do not use easier language to weaken correct conditions or technical depth.
- Show actual examples, screenshots/prototypes and learner task evidence before broad rollout; passing schema tests is insufficient.
- Every change must solve an observed or reproducible problem. A research-backed hypothesis may justify a small pilot, not a large redesign by itself.

## 1. Evidence, research and limits

### 1.1 What was examined

The supplied version reported targeted inspection at its pinned snapshot: actual Notes Markdown, DSA guide and UI source, roadmap runtime data and unpublished 8.1 curriculum, existing research ledgers and relevant sections of the eleven active corrective companions plus the original superseded AI Projects plan. Existing audited architecture and tests remain useful. This is not a new line-by-line audit of the whole repository.

| Observation | Evidence at pinned snapshot | Interpretation / confidence |
|---|---|---|
| Fixed-window guide has good technical material, but starts with an abstract summary and tool terms. | `client/src/pages/dsaThinking/content/linear/fixed-window.js`: goal, overview, terms, subpatterns, neutral practice. | Concrete content observation. It may increase difficulty for a beginner who cannot yet picture a window. Needs testing. |
| Main worked example follows prerequisites, glossary and reasoning sections and is collapsed by default. | `client/src/pages/dsaThinking/ThinkingGuide.jsx`, `GuideBody`. | Concrete rendering observation. Put an example in core flow; verify current local implementation first. |
| Reasoning guide already distinguishes exposure from independence. | `ThinkingGuide.jsx` calls `rememberHelp`; preview practice tracks assistance. | Preserve this. Do not create a new progress system or call same-visit guided tasks independent. |
| Notes already contain simple definitions, follow-ups and worked cases. | `server/src/modules/notes/content/dbms/dbms-indexing-file-organization.md`, `os/os-deadlocks.md`; `docs/content/NOTES_TEMPLATE.md`. | Retain correct material. The issue is explanation order, linking and occasional misleading simplification, not a missing whole curriculum. |
| Indexing example can sound as if having an index determines actual access path or exact block count. | Indexing topic Why/Example, with later Failure and follow-up caveats. | Move qualification beside the claim. Distinguish a toy model from measured query execution. |
| Runtime Roadmaps has step-based lists with separate topic and practice lists; indexed practice links can open a broad section/sheet. | `client/src/data/roadmaps.js`, `RoadmapDetail.jsx`, `roadmapLinks.js`. | Learners may have to decide which resource applies to which topic. Exact group-to-resource mapping is already planned for 8.3. Do not duplicate it. |
| 8.1 overlay has 127 draft milestones, 272 groups, 16 directions including candidates; runtime had nine paths. | `docs/content/roadmap-curriculum.json`, `docs/content/source-notes/roadmap-phase81.md`. | Rich internal structure is useful, but not every level must become UI. Candidate existence is not a released path. |
| Product has serious existing technical QA and 2A foundations. | `TESTING.md`, `docs/ENGINEERING.md`, existing corrective plans. | Preserve; technical self-check does not prove beginner comprehension. |
| Local progress may be ahead of snapshot. | Owner reported approximate 8.2/8.3; last verified remote checklist said 8.1 done and 8.2 next. | Reconcile before changing files. Do not reopen a verified completed phase merely to satisfy this document. |

### 1.2 New research — evidence to decision

Access date: 25 December 2026. The sources below were consulted via retrieved article/guide text, abstracts or documented excerpts, not every cited paper's full text. No novel learner experiment was conducted. The consolidation does not independently reproduce the supplied historical audit counts. Strong general educational evidence does not prove that any particular PrepStack interface works.

| ID / source | What it supports | Concrete application and limit |
|---|---|---|
| R1: [US IES/What Works Clearinghouse, Organizing Instruction and Study to Improve Student Learning (2007)](https://ies.ed.gov/ncee/wwc/PracticeGuide/1), recommendations and [full guide](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf) | Worked problems alongside practice, spaced study, useful graphics with text, linking concrete and abstract ideas, re-exposure via quizzes. The panel distinguishes strength of evidence by recommendation. | Start with a manageable real example; abstract the rule; remove help gradually; test a new use. Not a mandatory lesson format or optimal interval for all DSA tasks. |
| R2: [Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266), review and relevant distributed/interleaved practice discussion | Retrieval and spacing have good general support; mixed practice has context-dependent evidence and can be harder during initial study. | Use existing planner revisions and delayed unlabeled variations; no requirement to randomize difficult problems for beginners or change scheduler intervals without testing. |
| R3: [Renkl & Atkinson (2012), Learning from Worked-Out Examples and Problem Solving](https://www.cambridge.org/core/books/abs/cognitive-load-theory/learning-from-workedout-examples-and-problem-solving/DBA85CE81E9A7B1B090547D12E2F2A04), chapter summary | Worked examples support acquisition of structured skills; example-based learning must lead to solving. | Show meaningful steps and ask learners to complete a missing one. Do not leave them watching endless traces. Summary-level access, not full chapter analysis. |
| R4: [Sentance, Waite & Kallia (2019), Teaching computer programming with PRIMM](https://eric.ed.gov/?id=EJ1217966) and [project research summary](https://computingeducationresearch.org/projects/primm/) | Predicting behavior, inspecting and modifying working code are useful programming teaching approaches. The 2019 study involved 493 learners aged 11–14 in 13 schools, with a comparison group. | Use optional predict/trace/modify tasks before from-scratch Java when needed. School context limits direct inference to adult interview prep. Abstract/project summary consulted; direct ERIC open was unavailable. |
| R5: [Lister et al. (2004), A Multi-National Study of Reading and Tracing Skills in Novice Programmers](https://doi.org/10.1145/1044550.1041673), [institutional publication record](https://research.aalto.fi/en/publications/a-multi-national-study-of-reading-and-tracing-skills-in-novice-pr/) | Reading/tracing is an explicit area of introductory programming study. | Test trace and code-construction separately rather than equating correct pattern selection with code proficiency. Additional detailed empirical findings remain in existing DSA evidence ledger; do not invent effect sizes from bibliographic record. |
| R6: [Nielsen Norman Group, Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Core controls should be easy to find; secondary detail should have clear labels. Excess hierarchy can disorient users. | One default reading path, optional depth, no nested accordion maze. Test labels and placement; this is UX guidance, not a learning-outcomes trial. |
| R7: [NN/g, Card Sorting vs. Tree Testing](https://www.nngroup.com/articles/card-sorting-tree-testing-differences/) and [Tree Testing](https://www.nngroup.com/articles/tree-testing/) | Elicit user grouping, then test navigation destinations using neutral scenarios. | Validate Learn/Practice/Career labels; distinguish hierarchy tests from complete screen tests. |
| R8: [GOV.UK, Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) | Realistic tasks, observation of actual interaction, suitable fixtures and inclusive testing. | Reuse `docs/research/STUDENT_CHECK.md`; capture problems before helping; repeat with equivalent tasks. Small studies identify issues, not population rates. |
| R9: [W3C WCAG 2.2, Understanding Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Text and interactive information should remain usable at the equivalent of 320 CSS px, with limited exceptions for intrinsically two-dimensional content. | Test text reflow, keyboard, focus, contrast and accessible trace equivalent. Passing one criterion is not WCAG certification. |
| R10: [PostgreSQL 17, Indexes introduction](https://www.postgresql.org/docs/17/indexes-intro.html), [PostgreSQL 18 planner](https://www.postgresql.org/docs/18/planner-optimizer.html), [indexes and ordering PG15](https://www.postgresql.org/docs/15/indexes-ordering.html) | Indexed access is an available strategy; the planner may prefer scanning. Index maintenance matters. | Conditional language in Notes example. Pin actual database version during implementation. No invented timings or block counts. |
| R11: [Java SE 23 JLS §4.2.2](https://docs.oracle.com/javase/specs/jls/se23/html/jls-4.html#jls-4.2.2) | Integral arithmetic promotion and non-signaled overflow for int/long. | Use long accumulation starting before arithmetic that can overflow int. Example verified on local Java 21; check project target. |
| R12: [Node.js prerequisites](https://nodejs.org/learn/getting-started/how-much-javascript-do-you-need-to-know-to-use-nodejs), [event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick), [setImmediate](https://nodejs.org/learn/asynchronous-work/understanding-setimmediate) | JS and async foundations, runtime event-loop details, context-sensitive ordering. | Preserve technical terms, avoid a universal timer order or saying Node has only one worker/thread. Validate pinned runtime separately. |
| R13: [PostgreSQL 17, Explicit Locking §13.3.4](https://www.postgresql.org/docs/17/explicit-locking.html#LOCKING-DEADLOCKS) | Cycle example and transaction abort; consistent lock ordering helps prevent deadlocks. | Ground an OS example in real DB behavior while distinguishing the abstract thread example from PostgreSQL recovery. |
| R14: [Greenhouse Support, Unsuccessful resume parse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse) | One ATS vendor documents parsing problems with complex layout and images. | Test simple text extraction, editable formats and visible content; do not advertise universal ATS compatibility or selection odds. |

### 1.3 Learner complaints: what we already know, and what we do not

The repository's `docs/research/DSA_THINKING_USER_RESEARCH.md` records 25 learner/practitioner sources and an associated review of ten empirical studies (42 total source records including seven provider/employer/instructional pages). The report explicitly limits direct access, self-report validity and independence. Reuse this valuable research rather than pretending to collect it again. These specific records inform the pilots:

| Existing source ID | Reported difficulty | Access and limits as recorded in repo | Test in PrepStack |
|---|---|---|---|
| F01, [LeetCode discussion community](https://www.reddit.com/r/leetcode/comments/1te3365/) | Names tools but struggles to produce baseline and optimization. | Indexed excerpt; direct open failed. | Ask for a small baseline before revealing an approach. |
| F04, [Backend community](https://www.reddit.com/r/Backend/comments/1t1ye6s/) | Recognizes approach but struggles to finish. | Indexed excerpt; direct open failed. | Distinguish approach choice from implementation or prerequisite gap. |
| F05, [LeetCode community](https://www.reddit.com/r/leetcode/comments/1q9n3y1/) | Small question variations disrupt selection. | Indexed self-report. | Delayed unlabeled variation and counterexample. |
| F20, [freeCodeCamp forum](https://forum.freecodecamp.org/t/understand-code-but-cant-come-up-with-it-on-my-own/252447) | Understands shown code, cannot construct solution. | Previously opened; anecdotal programming experience. | Observe manual enumeration, pseudocode, then implementation. |
| F23, [practitioner account](https://vzhukov.dev/posts/2025/what-i-have-learned-during-my-1275-day-streak-on-leetcode) | Importance of decomposition, state and APIs. | Previously read scope; one person's experience. | Provide just-in-time language support and trace-to-code bridge. |
| Owner feedback in this conversation | DSA Thinking feels confusing; Roadmaps has duplicate-feeling representations; site should not make learners feel lost. | Direct product-owner report; not a representative user sample. | Observe owner and other target learners using real builds. |

Also reuse Phase 8.1 learner evidence (tutorial dependence, inability to begin projects), My Plan pilot protocol and previous module-specific research. External complaints are **not** complaints from verified PrepStack users. Do not claim prevalence, a causal diagnosis, improved retention or market superiority from selected feedback. No new public-complaint corpus or live user observation was performed in this pass.

---

## 2. Shared teaching contract (author and reviewer, not a screen template)

### 2.1 Start with the learner's problem

For a concept, author a one-line job: what will the learner understand or be able to do? Start at the lowest required prerequisite. If a term is unfamiliar, define it in context, using an example or direct link only when useful. Do not assume all readers need the same prerequisite.

A small, accurate situation should create the question. Explain why the existing obvious approach works or falls short; introduce the mechanism; connect it to the formal term and actual code or system behavior. Use one cohesive example rather than a different analogy for every sentence.

Not every concept needs this sequence. A reference lookup, syntax rule or minor fact may be answered in two sentences. A challenging system-design mechanism may need several linked scenes.

### 2.2 Show depth, don't force depth

Use one canonical explanation. Core text includes all assumptions and exceptions necessary to avoid wrong conclusions. Optional detail can contain proofs, alternative approaches, version nuances, larger engineering cases, expanded code explanations and interview follow-ups.

- No three separate stores or duplicated articles for Understand/Deep/Interview.
- No compulsory mode switch, 15 visible headings, long taxonomy before the example, or required quiz on every micro-topic.
- Keep advanced and interview material easy to reach. Use specific labels like “Why PostgreSQL may still scan the table” instead of “Level 3.”
- Preserve existing correct depth, facts, diagrams, code and IDs. A shorter first view is not a license to delete knowledge.
- No fixed mandatory reading duration, character count or reading-grade target. Use proportional text density as a diagnostic only.
- One unmistakable primary next action when useful, not a forced workflow. Allow direct entry, back and skip.

### 2.3 Review traceability

For each edited topic record: source ID/section and technical claim; baseline problem or hypothesis; exact proposed explanation/interaction; prerequisite assumptions; example input and expected output; retained content/IDs; checks executed; reviewer and publication status. If no material problem is found, record KEEP. Avoid rewriting for stylistic novelty.

### 2.4 Authoring rubric

Score each item 0 = missing or wrong, 1 = present but weak, 2 = usable and supported. This is an editorial gate, not a learner score.

| Criterion | Evidence reviewer must see |
|---|---|
| Correctness | Precise assumptions, source, executable or logically checked example; no false generalizations |
| Orientation | Clear outcome and enough initial context |
| Reasoning continuity | Each important conclusion follows from an earlier observation |
| Language | Plain words with technical terms explained at first need |
| Concrete → general | Example and abstraction explicitly related |
| Cognitive load | Core path readable; optional detail not forced; no redundant UI |
| Practice | Appropriate recall or application check and useful explanation |
| Transfer | For substantial reasoning objectives, a meaningful changed condition or fresh task |
| Depth preservation | Correct trade-offs and interview follow-ups still reachable |
| Accessibility and navigation | Readable at mobile width; controls usable; exact destination and return |

Correctness, privacy, preserved identity and accessibility blockers cannot be averaged away. All applicable correctness/retention checks must pass; use other low scores to choose revisions, not to publish a fake precision rating. No publication on an AI reviewer score alone. Existing human-review and owner approval requirements remain.

## 3. Priority 0 — DSA Thinking corrective pilot

### 3.1 Current problem and smallest fix

Preserve topic → candidate patterns → recognition clues → reasoning → why it works → when it fails → practice through a topic-led entry and optional related-topic links. Owner clarification, 26 December: preserve the useful current content and prioritize organization/presentation. The [current DSA correction](dsa%2520thinking%2520fix.md#7-topic-first-organization-and-presentation) is now implemented and verified locally: one directory and shared guides replace the two modes. Existing content is preserved; no bulk rewrite was authorized. [Results](../../TESTING.md#dsa-thinking-topic-first-presentation--26-december-2026) separate technical completion from final UI/learner/publication approval. This remains a thinking-guide product, not a full DSA lecture course.

`fixed-window.js` already correctly recognizes that negative values do not break fixed-length sum updates, that initial best must come from a real window, and that removal from frequency maps must respect duplicate counts. Keep those strengths. The guide's opening still asks a beginner to maintain an aggregate over a block before the learner has seen why the operation helps; the renderer can hide the example after several explanation sections.

The completed local correction changes presentation using the existing examples and reasoning. The earlier lesson-rewrite examples below remain unapproved references. If an actual reasoning or wording gap is confirmed, record and scope that correction separately; do not rewrite good material merely to match a template. Use a focused default example followed by a short conclusion, with Java, deeper variants and reference details accessible in context. Author/reviewer may use all fifteen prior checklist items when pertinent; **they are not a mandatory flow**.

### 3.2 Learning and independent practice share the content collection

These are learning/practice contexts, not competing browsing modes or two homepage buttons. Topic selection is the primary directory. Mixed practice remains secondary and neutral.

- **Learn an approach:** title may name the approach, a worked example is expected and supported. One primary action leads to practice. A learner can read code directly or revisit a trace.
- **Solve a problem:** neutral prompt, input/output, constraints, optional scratch work and progressive hints. No topic name in visible headings, breadcrumbs, previews, next-action labels or unexpected search results. Do not pre-assess independence after displaying solution information.
- Mixed practice selection remains existing scope; no new dashboard, planner, AI tutor or hosted runner. Preserve preview publication/assistance rules and stable task references.

Use existing `TracePlayer`, `SubpatternList`, `Quiz`, content loader and practice renderer where useful. Verify keyboard controls, textual state and no hidden-answer leaks. Keep diagrams beside the text they explain. For a fixed window, highlight actual elements, distinguish removed and added values with text (not color alone), and show resulting sum and best.

### 3.3 Complete pilot A — sliding window, fixed length

**Source anchor:** `client/src/pages/dsaThinking/content/linear/fixed-window.js`, `patternId: fixed-window`, subpattern `fixed-sum`. This is a proposed new worked example using the same concept, not a new pattern identity.

**Before (source paraphrase):** Maintain a fixed-size block and update a chosen summary; initialize a complete block, remove departures and add arrivals. Correct, but immediately states the technique.

**After — actual learner-facing content**

#### Find the largest sum of three values next to each other

You have these numbers: `[2, 4, 1, 7, 3, 5]`.

Choose exactly three **consecutive** numbers: they must be next to each other. Find the largest possible sum. You cannot skip a number or choose fewer than three.

**Try the obvious way.** Add every possible group of three numbers.

| Three numbers | Sum |
|---|---:|
| 2, 4, 1 | 7 |
| 4, 1, 7 | 12 |
| 1, 7, 3 | 11 |
| 7, 3, 5 | 15 |

The answer is **15**. This approach is correct.

But look at the first two groups: both contain 4 and 1. Why add those numbers again?

```text
Old group:  [2  4  1]  7  3  5    sum = 7
New group:   2 [4  1  7] 3  5
             ↑       ↑
          leaves   enters
```

Keep the sum we already calculated. Subtract 2 because it left. Add 7 because it entered. New sum = 7 − 2 + 7 = 12.

We have discovered a way to move a group along the array without adding everything from scratch. We call this a **fixed-size sliding window**.

| Group (positions, zero-based) | Change | Sum | Best so far |
|---|---|---:|---:|
| 0–2 | first group | 7 | 7 |
| 1–3 | −2 +7 | 12 | 12 |
| 2–4 | −4 +3 | 11 | 12 |
| 3–5 | −1 +5 | 15 | 15 |

Pause: if our sum is 12 for positions 1–3 and we move right once, which value leaves? Which enters? Reveal: 4 leaves, 3 enters, result 11.

#### Turn your idea into Java

First calculate the sum of the first complete group. Store it as the best sum. For every new right endpoint, remove the item that is now outside the group, add the incoming item and compare the new sum with the best.

Contract: non-null int array, 1 ≤ k ≤ length. Invalid input throws IllegalArgumentException. Return the largest sum, not the indices.

> Code implementation is intentionally omitted from this documentation review at the owner’s request. Existing Java-first curriculum and its verification remain unchanged.

Why `right - k`? When right reaches index 3 and k = 3, item 0 leaves. When right reaches index 4, item 1 leaves. The formula always identifies the old group's first item.

**Why it works:** Before the shift, sum equals the sum of the previous k items. Only the first old item leaves and exactly one new item enters. After the update, sum equals the new group's sum. The loop visits every complete group once, so best includes every candidate. The rule that remains true at every step is an *invariant*.

A direct solution sums k values for each of n − k + 1 groups: O((n − k + 1)k), commonly bounded by O(nk). The improved solution scans the first k and then each remaining element once: O(n) time, O(1) extra space. Long arithmetic avoids int overflow of the accumulated sum; for a Java int array, its maximum possible length and int value range fit in long sum. Do not cast only after overflowing int arithmetic.

**Important:** Do not initialize best to 0. For `[-5,-2,-4]`, k = 2, the two sums are −7 and −6; 0 is not a valid group. Negative numbers do not invalidate the fixed-length method.

**Try next (hide the answer initially):** A sensor records `[3,-1,6,2,-4,5]`. Find the largest sum of exactly two adjacent readings. Explain what you update and why, then write Java if ready. Answer: sums 2,5,8,−2,1; best 8. This is guided near-transfer, not independent mastery if the learner just read this guide.

**Optional interview depth:** What changes if output requires the starting index? Track it whenever best improves and specify tie behavior. What if we need the maximum element *inside* each group, not its sum? Removing the previous maximum cannot be solved by subtracting it; compare recomputation and a monotonic deque after that prerequisite. What if the task asks for an arbitrary-length group meeting a sum threshold? The fixed-size assumption is gone. Variable-window rules depend on whether validity behaves monotonically as endpoints move.

**Counterexample to an overgeneralization:** For shortest nonempty contiguous block with sum ≥ 5 on `[1,-1,5]`, a naïve positive-only shrink rule can stop shrinking at sum 4 after removing 1 and miss the one-element [5] answer. This does not invalidate the fixed-length sum algorithm above.

### 3.4 Complete pilot B — dynamic programming: derive a state, don't memorize recurrence

**Source anchor:** `client/src/pages/dsaThinking/content/advanced/dp-state.js`, subpattern `minimum-unreachable-state`. Existing example correctly derives exact amounts, and includes unreachable state and greedy failure. Keep the identities and advanced cases.

**Before (paraphrase):** Define best[s] as minimum count for exact sum s, initialize unreachable states, and try a final coin. This is correct but the learner may not know why this state is useful.

**After — actual learner-facing core**

You have unlimited coins worth 1, 3 and 4. You must make exactly 6 using the fewest coins.

Taking the biggest coin first gives 4 + 1 + 1 (three coins). But 3 + 3 uses only two. So the biggest-first choice is not guaranteed to be best.

Suppose we knew the fewest coins for every smaller amount. To make 6, its last coin must be 1, 3 or 4. Before that last coin, we must make 5, 3 or 2. For each possible last coin, use the smallest known answer to the remaining amount plus one.

Let `best[s]` mean the fewest coins for **exactly s**. Start with `best[0] = 0`: no money needs no coins.

| Amount s | Best count | A way to make it |
|---:|---:|---|
| 0 | 0 | no coins |
| 1 | 1 | 1 |
| 2 | 2 | 1+1 |
| 3 | 1 | 3 |
| 4 | 1 | 4 |
| 5 | 2 | 4+1 |
| 6 | 2 | 3+3 |

For 6: last coin 1 gives 1 + best[5] = 3; last coin 3 gives 1 + best[3] = 2; last coin 4 gives 1 + best[2] = 3. Choose 2.

Now name the idea: **dynamic programming**, here solving smaller overlapping amount problems and reusing their answers. A *state* is simply the description of a smaller question whose answer we store. A *recurrence* says how one answer depends on other answers. Here:

`best[s] = min(1 + best[s-c])` over positive coins c ≤ s with reachable remainder.

Why does that cover all possibilities? Every solution to a positive amount has a last coin. Removing it produces a smaller valid exact sum. Trying all possible last coins includes at least one optimal solution; combining only reachable smaller sums cannot invent an invalid coin combination. Positive coins ensure dependencies are smaller amounts.

What if coins are [4,6] and the target is 5? No solution, not zero coins. Use a separate unreachable marker. Under the exercise contract (positive int coin values, amount between 0 and 10,000, non-null coins), amount+1 is a safe marker because any reachable amount uses at most that amount of coins.

> Code implementation is intentionally omitted from this documentation review at the owner’s request. Existing Java-first curriculum and its verification remain unchanged.

Time O(amount × number of coin types + amount) including initialization for an empty list; space O(amount + 1). Arrays.fill requires java.util.Arrays. This is pseudo-polynomial in numeric amount, not necessarily polynomial in bit length. Coins are reusable; a one-use restriction would change state/transition or update order.

**Missing decision exercise:** Why must smaller amounts be computed before larger ones here? Expected: each reachable transition uses a positive coin, so it reads a smaller amount. **Fresh transfer:** coins [2,5], target 6, minimum 3 (2+2+2); target 1 is unreachable. Ask learner to derive the table instead of recalling code.

**Interview follow-up:** If task changes to counting combinations, a minimum recurrence no longer answers it. Define whether order matters and whether coins are reusable before choosing loops/state. No one-line universal DP template.

### 3.5 Help ladder and evidence

When a learner is stuck, offer only the relevant next form of help:

| Learner says | Helpful response |
|---|---|
| I don't understand the question | Clarify output and tiny input. Ask them to restate it. |
| I cannot start | Enumerate one or two cases manually, then ask what remains. |
| I have an approach but it is slow | Point to repeated work or a failed assumption; don't immediately name the optimized pattern. |
| I know idea but not code | Provide a trace-to-variable bridge, partial code or Java prerequisite. |
| My code fails | Show a smallest failing case; let learner inspect their own state. |
| I understand shown solution but can't solve new question | Use a new unlabeled task after a delay and distinguish help already received. |

Hints should not force arbitrary minutes of struggling. Let learners explicitly reveal the solution when needed and label the attempt accordingly. Preserve existing self-report and local preview semantics. No AI grader or live evidence producer just to ship the UI pilot.

### 3.6 Verification boundary for these proposals

This consolidation adds no Java examples or harnesses. Earlier reported 6,006 Java comparisons belong to the supplied version’s historical claims; they were not independently reproduced here and do not verify the revised prose or screens. Existing curriculum code/tests remain unchanged. Arithmetic in the worked examples is checked separately; no UI, comprehension or publication pass follows from that check. Any code changes in later implementation require the repository’s normal executable checks.

### 3.7 DSA pilot gate

Complete two end-to-end lesson prototypes (fixed window and DP) plus a small foundation prerequisite bridge if observed necessary. Keep all existing 35 guide destinations and 125 decision units/practice architecture in scope; do not rewrite them all before comparing prototypes. Test a fresh novice baseline, prediction, explanation and code task, plus experienced direct access. Progressively expand only after reviewed acceptance. Do not audit/rewrite sheet content or Behavioral & HR as separate workstreams unless owner requests.

---

## 4. Priority 0 — CS Notes corrective pilot

### 4.1 Canonical teaching path

Existing section/topics have definition, why, example, failure, question, quiz and diagrams. That is a useful data structure, not a reason to display many repeated labels. Keep a single Notes renderer and canonical topic identity; use authored content order, useful inline diagrams and optional deeper portions. Before changing schema, see whether existing fields can present the improved lesson. Retain legacy renderer/accessibility and anchor compatibility.

For each selected topic, test whether a learner can explain mechanism and apply it, not whether they can repeat its definition. Use examples realistic enough to motivate a concept, but strip unnecessary business details.

### 4.2 Complete pilot A — indexing

**Source anchor:** `server/src/modules/notes/content/dbms/dbms-indexing-file-organization.md`, topic “What an index is and what it costs”. Preserve topic identity, historical aliases, important follow-ups and subsequent B+ tree, clustering, composite and other index material.

**Before (source paraphrase):** Index access structure organizes search keys and record references; clustered vs secondary structures are explained before the example. An index lookup of roll number 42 is described using a few index blocks and one table block, with caveats later.

**After — actual learner-facing content**

#### Why do databases use indexes?

Suppose your app stores student records. You need the student whose roll number is 42.

A small made-up table, in storage/display order:

| Roll number | Name |
|---:|---|
| 17 | Asha |
| 82 | Dev |
| 42 | Neha |
| 10 | Ishan |

```sql
SELECT * FROM student WHERE roll_no = 42;
```

If there is no suitable alternative access path, the database may scan the table and check rows. With many records, checking everything for a selective lookup can be expensive.

An **index** is an extra search structure in many database designs: it organizes keys so the database can find matching rows more efficiently. Think of a book index that points you to relevant pages instead of making you read every page.

Here is a deliberately simplified ordered index — the arrows refer to positions in the illustrative table, not actual PostgreSQL page addresses:

| Index key | Points to row |
|---:|---:|
| 10 | 4 |
| 17 | 1 |
| 42 | 3 |
| 82 | 2 |

When the database uses this index to locate 42, it finds the corresponding reference and follows it if the requested row data must be fetched. Some index arrangements store row data differently; the detailed B+ tree and storage lessons explain that.

```sql
CREATE INDEX idx_student_roll ON student (roll_no);
```

This creates an index on the lookup column, assuming a compatible table exists and the index name is available. It does not make roll numbers unique unless a uniqueness rule is separately declared.

**The trade-off:** the index needs storage and may need updates when rows change. A query that reads much of the table, or a very small table, may be cheaper to execute with a scan. An available index does not guarantee it will be used.

The database's **query planner** estimates the cost of possible ways to execute the query and selects a plan. In PostgreSQL we can inspect that with:

```sql
EXPLAIN SELECT * FROM student WHERE roll_no = 42;
```

Do not promise a particular plan or number of I/O operations from four toy rows. The planner, table size, statistics, indexes and query all matter.

**Check yourself:** You create an index and PostgreSQL still shows a sequential scan. Does that mean your index is broken? No. The planner may estimate the scan is cheaper, or the query may not be eligible for the desired index strategy. Inspect conditions and statistics.

**Optional interview depth:** How does a B+ tree route searches? Why can an ordered index support ranges? Why does a composite B-tree's column order matter? What happens on writes? Why can covering indexes still require table/visibility checks? Reuse existing reviewed technical paragraphs and version-specific caveats. Do not flatten them into “index makes every read fast and every write slow.”

**Fresh transfer:** An endpoint retrieves nearly every customer's record for a report. Explain why an index which helps a unique-email lookup might not help the report. Ask for explanation before revealing the answer.

**Verification:** The ordered table and mapping are symbolic and checked by inspection; SQL syntax/interpretation grounded in R10. No PostgreSQL engine execution, measured plans or timings claimed this turn. At implementation use a disposable database with actual version, schema, varied data, ANALYZE, and EXPLAIN (optionally ANALYZE on safe read queries). Record observed plans and avoid generalizing one machine.

### 4.3 Complete pilot B — deadlock

**Source anchor:** `server/src/modules/notes/content/os/os-deadlocks.md`. Existing overview already introduces threads and a standstill. KEEP that intuition; move a concrete scene before asking for four conditions or Banker's algorithm.

**Proposed learner-facing core:**

Two threads need to update two shared objects, A and B. A lock grants exclusive access (for this model). Thread 1 holds A and waits for B. Thread 2 holds B and waits for A.

```text
T1 holds A  ── wants B ──> T2
T2 holds B  ── wants A ──> T1
```

Neither can continue to the point where it releases its current lock. This is a **deadlock** — a circular wait that stops the involved work unless something changes.

Do not confuse deadlock with ordinary waiting. If T1 holds A, T2 waits, then T1 finishes and releases A, the system can still progress.

How did the problem arise in this model? Four conditions are relevant: exclusive use, holding one resource while waiting for another, no forced taking of those held resources, and a circular wait. These are the standard Coffman conditions for deadlock in the modeled resource setting. Having one condition is not enough; arbitrary wait-graph cycles with multiple resource instances require additional reasoning.

A simple prevention method in this two-lock example: require every thread that needs both locks to acquire A before B. Then one thread may wait for A, but it cannot hold B while waiting for A in the illustrated pattern. This avoids that circular dependency under consistent global ordering. Real code may need ordering across all locks and resources, not only these two.

**Interview depth, immediately reachable:** prevention vs avoidance vs detection and recovery; Banker's safe-state check under its assumptions; single-instance versus multiple-instance resource graphs; starvation versus deadlock. Use the existing reviewed tables and checks rather than rewriting from scratch.

**Check:** T2 waits for A while T1 holds A, but T1 is doing finite work and needs no resources held by T2. Is this automatically a deadlock? No; there is no demonstrated circular wait/no-progress condition in this example.

**Applied follow-up:** PostgreSQL can detect a transaction deadlock and abort one involved transaction; applications should handle that error appropriately rather than assume a specific victim. Consistent lock order is a common defense (R13). Explain that the generic OS example and PostgreSQL's concrete detection/rollback behavior are distinct.

### 4.4 Rollout and scope

Pilot two full lessons with their existing neighboring topics and existing quizzes. Validate every edited claim and preserve quiz option order where stored, IDs, deep links, historical sources and precise technical caveats. Check default reading flow on phone and laptop. If learners already understand a topic, preserve its wording.

Then apply selectively across OS, DBMS, CN, OOP and HLD. Prioritize concepts with repeated learner difficulty or dependency centrality. For instance, explain transactions with a state before/after, TCP with an observable message sequence and failure conditions, OOP with a small design decision, and system design by starting with one request path before adding components. These are candidate authoring patterns, not claimed completed pilots.

Do not create duplicate micro-courses or reauthor 467 topics just because a new template exists. Inventory all current topics and classify KEEP / CLARIFY / REORDER / ADD EXAMPLE / CORRECT FACT / NEED RESEARCH. Make technical corrections visible immediately; move deep detail only when meaning is preserved. Rebuild existing Knowledge manifest and SEO after verified approved batches; preserve stable chunk IDs; live re-seed and human review remain separate.

---

## 5. Priority 0/1 — Roadmaps: direction, not another curriculum viewer

### 5.1 Resolve the hierarchy

Keep one default roadmap destination per role/path. The existing and replacement development versions must be labelled separately during transition; approved replacement uses canonical routes, old anchors and progress. A graph/list switch is an alternative view of the same curriculum. DSA Thinking needs a discoverable local Preview entry; neither repair requires waiting for a broad navigation redesign.

Internal structure (path → milestone → group → topic/activity) can be retained for prerequisites, reuse and precise integration. Do not force a learner to learn four labels just to find where to start. A proposed default:

- Roadmap card: role/outcome, honest prerequisite, rough effort range (not a guarantee), Explore.
- Path view: one ordered sequence; each step says what learner will be able to do and which topics matter.
- Inside a selected step: grouped learning rows where each has a specific outcome, one appropriate resource and where applicable a concrete action/check.
- Optional visual map (8A) displays the same canonical data, not a second roadmap or separate progress. Use the same selection and exact links; accessible list remains available.
- Internal group and task IDs are not user obligations. Do not show draft candidates, unsupported modules or duplicated progress badges as available.

Use current Phase 8.2/8.3 work as baseline. Merge overlapping representations if still present; don't discard useful work or assign new estimations because a topic was split into UI rows.

### 5.2 Complete roadmap example — Backend / Database Design

**Before (actual source structure, paraphrased):** step `database-design` has a broad list covering SQL, MongoDB, indexing, aggregation, Mongoose and transactions, plus separate practice links, checkpoint and project. The draft overlay already proposes relational foundations, application persistence, MongoDB/Mongoose.

**After — proposed default screen content for one expanded topic group**

```text
Backend Development
Step: Database Design
Store related data, retrieve it correctly, and decide when indexes help.
Estimated effort: existing milestone range 30–40h (planning estimate).
Helpful before this: basic programming and query understanding.
[See exact prerequisites]

1. Relational foundations   [Open]
   Tables, keys, SQL, joins, constraints, transactions
2. Application persistence [Open]
   Schema design, migrations, indexes/query plans, connections, trade-offs
3. MongoDB and Mongoose     [Open]
   CRUD, relationships, aggregation, validation, document indexes

Expanded: Application persistence
  Indexes and query plans
  Understand how a database finds rows and why an index has a cost.
  [Read Indexing & File Organization — exact topic, if supported]
  Try: explain which query would benefit from an index and why.
  [Check your reasoning]
  Related: configuration/version-specific details, when helpful.

Checkpoint
  Given a small app, choose a data model and explain a query,
  constraint and index trade-off using actual examples.
[Return to roadmap]               [Create a plan — optional]
```

This is a representation proposal, not permission to publish group coverage before Phase 8.3 authoring. Keep all required topics, detailed checkpoints and authored mini-projects reachable. Do not present an unvalidated new effort estimate. Existing route `/roadmaps/backend#database-design`; existing Notes section route `/notes/dbms/dbms-indexing-file-organization`. Resolve the exact topic anchor from current canonical identity and renderer; if unavailable, label link honestly as section and let users navigate easily. No fabricated topic URL. A future SQL exercise may be linked only when Phase 5 is released. External official resources can substitute for missing internal material. No generator dependency.

**Adjacent technical wording fix:** audit the Node.js Fundamentals claims (single worker and callback order) against R12 and pinned runtime. Example of acceptable learner wording: “Node normally executes application JavaScript on one main thread per process/isolate; it can use other threads or OS facilities for work. A long synchronous callback can delay other callbacks on that event loop.” Do not teach “Node has only one thread”, or universal timer ordering irrespective of context/module/runtime. Preserve qualified, deeper explanation. This is a targeted source-verified correction candidate; run actual examples separately.

### 5.3 Roadmap acceptance

Participant can choose a fitting path, recognize the current step and explain the next task without needing to know the words “milestone” or “topic group.” Test returning from an exact lesson, compare list and graph where released, and show behavior when a resource is missing. Learners should not feel compelled to create My Plan. Preserve old paths, step identity, plan offsets, legacy positional activity mapping, prerequisites, estimate accounting, Knowledge/SEO parity, and release gates from Phase 8.4/8.5. Graph is not a Phase 8.2 prerequisite.

---

## 6. Priority 1 — My Plan: understand the decision before adapting it

Do not execute flagship work early. Use the existing `MY_PLAN_FLAGSHIP_FIX_PLAN.md`, `MY_PLAN_MODULE.md`, and learner pilot; divide work by concrete user problem.

### Three tasks first (10D)

1. **Choose a suitable plan:** ask goal, availability and what they already know, using existing controls. Prefer current preview. Show scope, expected effort, assumptions and what won't fit before enabling confirmation. Advanced pacing and preferences remain optional.
2. **Understand omissions:** user should be able to explain why some topics were omitted and how they could include them. Show alternative scope/time/deadline choices; no silent deadline change, dropping protected revisions or completed work.
3. **Start/recover:** user's next action should be obvious. Today remains sacred: only today's tasks, time, one Start action. Recovery/coverage/settings and weekly reflection stay in appropriate existing tabs.

### Illustrative preview (not current scheduler output)

A learner has stated 90 minutes per planned study day. Suppose a preview's actual calculated schedulable allowance for the selected interval is 300 minutes and the requested activities require 420. The deficit is 120 minutes. Show the actual engine's returned numbers, not estimates made up by UI.

```text
Your plan can fit 300 minutes of new work in this period.
The selected activities need 420 minutes.
120 minutes of work will not fit with the current settings.

Choose one:
  Keep the deadline: preview which activities would be postponed.
  Keep the topics: preview a later finish or revised availability.
  Keep this plan: do not make a change.
```

Use only alternatives that current scheduler can actually represent; distinguish new learning, review and buffer denominators exactly. If a choice is unsupported, explain rather than offer a nonfunctional button. No hidden automatic plan expansion. Reuse preview/checksum confirmation and stale rejection; preserve correct completed work/history and calendar semantics. Do not infer ability merely from omitted work.

### Separate from later adaptation

Evidence-driven reviews, time calibration and Autopilot remain valuable but are subsequent 10D slices after simple plan decisions work. Fix previously identified budget/progress/assistance correctness defects under approved maintenance or 10D gate; readability does not waive those tests. Use neutral tasks in existing `STUDENT_CHECK.md`, compare without coaching. Do not implement project milestones/imports from Project Ideas.

## 7. Priority 1/2 — Global Navigation and Dashboard

### 7.1 Navigation (Phase 9; search-specific work 10C)

“Learn”, “Practice”, “Career” are **hypotheses**. Do not hard-code a new navigation system until category labels and route ownership have been checked against the user's actual tasks. Run a small card sort: cards carry real destination names, not imaginary features or technical group names. Follow with a text tree test of alternatives. Example prompts, don't name menu labels:

- “You have never understood database deadlock. Find a place to learn it.”
- “You know arrays; find a problem to solve independently.”
- “You have an interview in a week. Check whether this job fits your resume.”
- “You stopped studying yesterday. Continue the thing you were doing.”
- “You want an idea for a backend project.”

Record first destination, wrong turns, success and help. Then test real UI; card sorting alone does not prove findability. Prefer existing labels if they perform better. Use shared destination registry, no duplicated content link resolver. Preserve existing routes, guests' read access, authentication for protected features, keyboard/back behavior, and current homepage deferral. Separate local nav search from 10C Knowledge retrieval.

### 7.2 Dashboard (Phase 10D)

Keep default Overview as candidate, not a guarantee of usability. No full second study workspace by default. Use one primary next action, or clear rest/complete state.

| User state | Initial candidate |
|---|---|
| New, no plan, no history | Explore a relevant learning path; optional plan link. Do not require resume. |
| Returning, no plan | Continue last eligible learning item; no invented activity history. |
| Active plan | Continue next authoritative plan action; open My Plan study route. |
| Planned rest/completed | Respect that state; optional explore, no urgent artificial task. |
| Paused | Show resume/review plan, not an implicitly restarted plan. |
| Partial failure | Show known data and a retry for failed section; no fabricated zero. |

Secondary compact summaries only when they help: actual scoped activity, due work from planner, saved project ideas, role reports. Do not add every available metric. Sheet counts differ from unique problem counts; saved project ideas do not prove completed projects. Keep detailed history accessible. No background AI and no independent next-task scheduler. Test whether learners can resume a session without interpreting charts. Retain old dashboard links/adapters and existing metrics with corrected labels.

---

## 8. Priority 2 — Career and discovery tools (each in original phase)

These are targeted quality fixes, not additional feature expansion. Use original technical, correctness, privacy and performance requirements unchanged.

### 8.1 Resume Guide v2 (Phase 7)

**Owner-confirmed 26 December scope:** 0–4 YOE; exactly four full examples and three template families. Provide 3–4 YOE guidance only, not a fifth resume. [Phase 7.0 research and screen proposals](RESUME_GUIDE_V2_FIX_PLAN.md#phase-70-checkpoint--research-and-ui-proposals-complete) are prepared; owner UI approval is required before 7.1 coding. Story Bank storage remains unapproved until 7.2. The staged workflow below establishes quality without removing the full approved library.

Keep the complete career-stage examples and editable template library, prioritized by quality. Start with a small complete fresher example and an experienced (e.g. 2–3 YOE backend) example; retain previous example. Label fictional examples; do not inflate YOE. Add remaining experience groups after pilot/approved scope. Each example should annotate **why** a bullet belongs at that career stage, which parts are genuine proof and what must be replaced.

Actual writing comparison (fictional):

- Weak: Worked on APIs and improved performance.
- Better if true: Implemented request validation and role-based access checks for employee REST APIs, and wrote integration tests for invalid requests and unauthorized access.
- If latency was genuinely measured: report baseline, method and after value exactly; if not measured, do not supply a metric.

Prototype one complete template workflow with DOCX edit/export, PDF example and plain text/Markdown reference; LaTeX option according to previous approved plan. Open exported files with appropriate tools, check text extraction/order, fonts, page breaks, selectable text, link targets and actual editing. Use synthetic contact data and avoid uploading real resumes to third-party test sites without permission. Greenhouse R14 is evidence about one system, not all ATS. Avoid “ATS guaranteed,” “100% ATS score” and invented shortlist percentages. Make instructions clear (“replace this with your own evidence”). Keep worksheet/checklist deterministic and standalone; no mandatory Analyzer or persistent private resume archive.

### 8.2 AI Project Ideas v2 (10B)

Purpose: help decide **what to build and how to understand the work**. Prefer Quick Idea first; Blueprint deepens the same idea. Avoid a 21-section wall of content for a simple app. Optional detail is appropriate for a more complex project. No new scheduling/tracking/workspace/GitHub integration.

Synthetic acceptance fixture:

> Learner knows Node/Express and a little SQL; 4–6 hours total available; zero spend; wants an interview-discussable backend project.

Good candidate: a small booking/availability API with in-memory or local database scope selected honestly. Core: create/list/cancel reservation; input validation; define conflict rule; tests for invalid input and conflicts; README describing limitations. Optional later extension: persistence, concurrency safeguards, authorization or deployment according to actual skill/time. Say if estimate assumes familiarity, avoid “production-grade” claims. A local project has zero required cloud services; verify package/license/providers before suggesting deployment. Scope alternatives must include trade-offs. This is an illustrative brief, not a checked build or a promise of completion within six hours.

Test output against learner intent, difficulty, prerequisite fit, feasible first concrete action, realistic scope, free requirements, truthful architecture and export. Compare with an authored baseline and ask learner to plan an implementation from the brief without needing the model to write all code. Use fixed synthetic fixtures across providers; no quota-burning repeated generated evaluations. If output is too large or needs paid dependencies, simplify the brief or offer a reviewed authored alternative. Preserve legacy project history, provider validation, schema and privacy.

### 8.3 Role Analyzer v2 (10A)

Main risk is misleading interpretation, not number of tabs. Use score policy/version and existing evidence benchmark. First screen should show key role requirements and what the provided resume supports, not an unsupported hiring probability.

| Synthetic requirement | Resume text | Correct interpretation/action |
|---|---|---|
| “Experience with Kubernetes in production” | “Completed Kubernetes tutorial” | Some exposure is documented; production scope unsupported. Ask for evidence/prepare fundamentals, not claim no Kubernetes ability or professional experience. |
| “Individually design database schema” | “Our team designed schema” | Team work mentioned; individual contribution not established. Ask what the user personally did. |
| “Java or Node.js” | “Built Node.js REST API” | Evaluate alternative clause as a unit; do not penalize missing Java when Node satisfies role scope. |
| “AWS preferred” | no mention | Not found in resume; distinguish preferred from required. |
| “Two years professional backend experience” | six-month internship only | Evidence does not establish two years. Do not inflate; do not infer entire career from provided document. |

Review exact quotation presence **and** entailment, alternatives/conjunctions, negation, qualifiers, role ownership and uncertainty. Missing evidence is not missing ability; a claim is not verified competence. Give one or two relevant actions, with exact published material references where useful; optional plan preview follows existing import. No silent resume transfer to Projects or public Knowledge. Use held-out labels and independent review as existing phase gates; these five examples are illustrative quality checks, not measured model accuracy.

### 8.4 Knowledge Engine / Ask (10C)

A correct citation does not guarantee a clear or useful answer. Test relevance, sufficiency, support at claim level, clarity and whether learner can apply the explanation. Preserve current conservative source-first fallback until synthesis passes evaluation.

Example query: “Why did PostgreSQL not use my index?” A useful grounded response first says that selecting a scan can be cheaper or an index may not match the predicate; asks for actual query/plan/version if necessary; explains selective vs broad access with a tiny example; gives the cited Indexing section and what to inspect. It does not invent an EXPLAIN result, assert the user's index is defective, or give unsupported guaranteed optimizer behavior. If the indexed content lacks required detail, state limitation and link to relevant reviewed material.

Evaluate ten or more initially selected query families covering definition, mechanism, misconception, applied question, missing corpus, conflicting version, broad/ambiguous query, exact lesson request, assessment help and unsafe/private input. Use authentic questions only with consent; start with synthetic and existing benchmark. Add authored acceptance notes and independent review. A retrieval hit alone is insufficient; quote presence is not entailment. Compare source excerpts vs synthesized explanation with equal corpus and bounded budget; abstain on unsupported specifics. Protect active assessment hidden answers and no private resume/code corpus. Search stays public within release gates; no extra paid RAG/provider infrastructure.

### 8.5 Ecosystem integration (throughout, main 10D)

Only build connections that remove concrete effort. For each proposed handoff: identify learner task, baseline steps, how the link/proposal helps, failure path, owner and minimal data. Start with Roadmap → exact Notes topic, Notes → optional grounded help, Analyzer → selected confirmed My Plan import, Dashboard → actual next plan activity. No mandatory dependency, all-to-all graph, direct schedule writes or duplicated progress system. Project milestone integration deferred per revised Plan. Reuse canonical activity IDs/evidence/AI budget and existing ownership. This document adds no graph DB, event broker or new assessment engine.

## 9. Conflict resolution across all eleven active corrective files

Preserve everything not explicitly narrowed by this proposal. Owner approves presentation/sequence changes before implementation; record a decision in existing plan/status, not silent edits. Original 16 phases and protection policy remain authoritative. Older project plan remains a supporting reference, not a twelfth active corrective scope.

| Companion | Keep | What this document changes / where to apply |
|---|---|---|
| CS_NOTES_FIX_PLAN.md | Depth, correctness, protected IDs, examples/review | Three layers are content organization only. One default coherent explanation, optional deeper/interview blocks. Selective pilot before 3.8 rollout. |
| dsa thinking fix.md (also encoded filename) | Existing content, clear topic-led presentation and shared guide references | Current sections 7/15 own the implemented directory and completed six corrective batches. Remove the sheet-topic browse mode; retain optional sheet practice links. No blanket content rewrite; prior examples remain proposals. |
| ROADMAP_UX_REFINEMENT.md | Single data, accessible paths, legacy compatibility | Step hierarchy is internal where unnecessary; do not duplicate 8.2/8.3 work. One actionable expanded step; graph 8A only. |
| MY_PLAN_FLAGSHIP_FIX_PLAN.md | Correctness, deterministic scheduling, Today, recovery, evidence | Split plan-choice/omission/next-action usability from adaptation. Main 10D. Defer project imports. |
| GLOBAL_NAVIGATION_ONBOARDING_DASHBOARD_FIX.md | Shared destinations, accessibility, clear route architecture | Category labels tested, not mandated; dashboard v2 governs personal overview. Homepage/broad onboarding remains deferred unless approved. |
| KNOWLEDGE_ENGINE_ASK_FIX_PLAN.md | Retrieval, groundedness, fallback, privacy | Add clarity and application rubric; no extra RAG architecture; 10C. |
| AI_PROJECT_IDEAS_V2_REVISED_PLAN.md | Quick Idea, Blueprint, exports, standalone | Fit/feasibility and actionable brief over output section count. Phase 10B. Older AI_PROJECT_IDEA_GENERATION_FIX_PLAN.md technical safeguards only where consistent. |
| ROLE_ANALYZER_V2_FIX_PLAN.md | Conservative evidence model, report compatibility, benchmark | Test overclaims and false gaps before expanding report sections. Phase 10A. |
| DASHBOARD_V2_FIX_PLAN.md | Next action, neutral state, history/saved work | Validate Overview and show only needed metrics; no second planner. 10D. |
| RESUME_GUIDE_V2_FIX_PLAN.md | YOE examples, editable formats, evidence and checklist | Quality-gated example/template batch, truthful verified export; Phase 7. |
| PREPSTACK_ECOSYSTEM_INTEGRATION_MASTER_PLAN.md | Boundaries, identity, evidence, free tier, migration | Keep narrow; require observed task benefit and acceptance, no indiscriminate interconnections. Throughout; major 10D, final 15. |

No new content store, mastery score, renderer, mandatory diagnostic, unrelated cross-module import or new infrastructure is implicitly authorized. Do not break mandatory existing scope just to make a first release smaller; document deferred batches/slices explicitly.

---

## 10. Usability and educational validation protocol

A beautiful screenshot and a passing build don't answer whether somebody learned. Treat design, engineering and learning evidence as separate release dimensions.

### 10.1 Pilot design

**Stage A — developer dry run:** use a disposable local fixture, record relevant SHA, current routes, screenshot at phone/laptop, publication gate and current failures. Owner does an uncoached attempt if willing; do not count authored or moderator demo as independent learner study.

**Stage B — small formative qualitative round:** proposed initial 6–8 volunteers (placement students and early-career job switchers including differing Java and CS familiarity). Use a small sample for issue discovery, not representativeness. Include phone/laptop, keyboard/zoom and assistive-tech users where possible. Separate people with direct experience of pilot answer; collect consent, no raw private data in repository. If unavailable, record pending; never fabricate results. Preserve existing independent technical review gates.

**Stage C — comparison:** baseline version and prototype use equivalent but different questions of similar prerequisites and difficulty. Counterbalance order across participants where practical; same task repeated immediately is biased by familiarity. Record prior knowledge, hints, time/pauses/device, technical failures and exposure. Keep test prompts/answer keys out of live learning pages, public search and model context.

**Stage D — delayed application:** ask a fresh equivalent or changed condition after proposed 2–7 days (pilot schedule, not optimal scientific interval). Report loss to follow-up and don't infer long-term outcomes. Reuse current planner's pilot for 10D, not create a competing research system.

### 10.2 Moderator tasks and rubrics

| Module and task | Observe | Passing task evidence |
|---|---|---|
| DSA: given neutral fixed-length task | Can restate, enumerate, explain repeated work, derive update? | Correct baseline; valid reasoning; appropriate invariant/constraints; implementation or clear missing Java prerequisite. Separate each. |
| DSA: DP / changed condition | Can state subproblem and why recurrence covers choices? | Exact state, base/unreachable, dependencies, applied reasoning; record help. |
| Notes: index scenario | Can explain mechanism and scan trade-off? | Explanation includes search benefit, maintenance cost and planner choice. |
| Notes: deadlock vs waiting | Can identify why no progress and plausible fix? | Correct distinction and prevention rationale under scenario assumptions. |
| Roadmap: find next step | Choose and reach exact lesson/practice, return | Correct destination and next action, no coaching. |
| My Plan: preview constrained goal | Explain omitted work and time consequence | Can choose feasible alternative, understands before confirmation. |
| Nav / Dashboard: return to studying | First navigation, wrong turn and time | Finds real action without unnecessary modules. |
| Resume: adapt template | Replace fictional claim with true evidence and export | Editable file opens, content preserved, no fabricated claims. |
| Projects: select brief | Explain first build step and constraints | Feasible scope and clearly bounded next action. |
| Analyzer: ambiguous requirement | Interpret unsupported claim and appropriate action | No false reassurance or assumed absence of skill. |
| Ask: explain an unfamiliar issue | Can explain answer/source and apply to new case | Relevant grounded explanation, clear limitation, follow-up. |

Score learning responses with rubric-specific categories (not attempted / incorrect / partial / correct; independently / assisted / solution seen / unknown). A technical failure is not incorrect learning. Do not grade one learner's ability from a single checkbox. Record prior exposure and assistance. For some tasks partial success is valuable and should trigger a revision rather than disqualification.

### 10.3 Record template

```text
participant code (no identity) | prior experience | device/access needs
build/lesson revision + fixture | task | baseline or prototype | order
expected response | actual response | first confusion/observable action
hint given + stage | completion/partial/blocked/declined | time (if useful)
comprehension rubric + assessor | follow-up date + result
finding ID | issue type | severity | suggested change | retest result
```

Use the existing research/status location for aggregate findings; keep participant consent and raw personal details private. Record both success and counterevidence.

### 10.4 Proposed decision gates, NOT measured achievements

- Zero known critical factual error, unauthorized data exposure, answer leak, damaged history, incorrect schedule, unbounded paid risk or inaccessible main task in pilot scope.
- All retained canonical IDs and relevant routes resolve; all relevant deterministic/executable example tests pass.
- For first small qualitative round, aim for at least 5 of 6 (or 7 of 8) eligible participants completing **key navigation task** without coaching. Report actual numerator/denominator, blocked/declined/not-tested exclusions and wrong turns; a target is an engineering triage rule, not a research conclusion.
- For learning tasks, require all essential correctness dimensions to be explicit in scoring, compare distributions of baseline/prototype help and correct explanation plus novel transfer; prioritize removing repeated confusion. Do not set universal 80% mastery or hiring-readiness claims. If evidence incomplete, narrow tested scope and report limitations.
- Retest ordinary issues after repeated observations; one reproduction suffices for a critical defect. If user study unavailable, technical prototype may be locally complete, but **learner effectiveness remains unvalidated**, not passed or substituted with agent simulation.
- No bulk rollout solely on owner preference, automated readability or passing generated tests. Owner makes scope/release decision after documented review. Follow independent content review/publication rules already in repo.

## 11. UI, engineering and QA implementation rules

### 11.1 Default interface checks

- At first view, user understands goal, meaningful starting material/action and location. Don't require navigating four tabs to see the first example.
- One readable content column on mobile; meaningful section labels, quiet spacing and typography. Reduce duplicate labels and cards before adding visual effects.
- Inline trace/diagram immediately beside corresponding reasoning, with text labels/alternative. Do not rely on color, animation or hover. Keyboard/focus, headings, reduced motion, touch targets and screen-reader names validated.
- Test 320, 375, 768 CSS px and representative desktop, light/dark, zoom/reflow and slow loading. Intrinsically wide code/diagram may scroll in its own labeled region; no unintended page horizontal scrolling. Ensure sticky navigation does not cover focused targets.
- User can deep-link to topic, return to roadmap/history or practice and find their place. Use existing supported route/state. Sensitive plans/private state remain owner-scoped. Guest reading continues without personal backend calls.
- No misleading completion checkboxes on topics where only reading/exposure is observed. No background calls for decorations; honor current free tier.

### 11.2 Technical plan references

Inspect at current local HEAD, then reuse:

- Notes: `server/src/modules/notes/content/`, `docs/content/NOTES_TEMPLATE.md`, `docs/content/REVIEW_CHECKLIST.md`, `client/src/pages/csNotes/NotesDetail.jsx`, `components/notes/Quiz.jsx`, `Diagram.jsx`.
- DSA: `client/src/pages/dsaThinking/ThinkingGuide.jsx`, `ThinkingPractice.jsx`, `ThinkingPracticeSets.jsx`, `TracePlayer.jsx`, `SubpatternList.jsx`, `content/linear/fixed-window.js`, `content/advanced/dp-state.js`, `guideValidation.js`, `practiceAttempt.js`, `previewSession.js`. Preserve guide/task IDs and gated development-only production exclusions until authorized release.
- Roadmaps: `client/src/data/roadmaps.js`, `pages/roadmaps/RoadmapDetail.jsx`, `roadmapLinks.js`, `docs/content/roadmap-curriculum.json`, `server/src/modules/plan/roadmapMilestones.js`. Recheck any newer 8.2/8.3 structure rather than building another.
- Planner: existing `MyPlan`, `MyPlanStudy`, `components/plan`, `server/src/modules/plan`, tests and student pilot; do not replace Today.
- Shared: `server/src/modules/learning`, Knowledge manifest/chunker, existing public SEO, user data and provider budget. Use existing integration plan rather than new systems.
- Career/dashboard: exact file maps and acceptance cases in their own earlier companions. No unnecessary shared abstractions solely for matching styles.

### 11.3 Test and release discipline

Use targeted tests for small content/UI revisions, full affected suites at integration and phase exit. Run server/client tests, build/lint and approved browser checks per repo agent instructions. Verify new numeric examples with reproducible scripts and correct versions; keep fixtures/outputs/source record. Run existing governance/manifest/SEO checks and separate live Knowledge seeding approval. Do not test against live user data or paid AI, and do not overwrite historical publication metadata. Update project status/testing/current checklist only for actually observed work. Provide exact commands and results, including blocked/untested aspects.

Add regressions: fixed-size sum negatives, k=1/k=n, invalid k, int overflow, DP unreachable/amount zero/positive values; trace/invariant consistency; historical IDs, quizzes and bookmarks; neutral practice titles/assistance (including deep link and refresh); page reflow; roadmap exact links and draft gating; no new schedule effects; account switching and deletion; budget failures; existing user progress. Follow specific earlier plan for each module. No untrusted arbitrary code runner. No stage, commit, push or deployment by agent; never touch server/.env.

## 12. Execution sequence — preserve original 16 phases

Only [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) owns execution status/order. The table below explains phase placement, not a competing task queue. Content/screen review is the immediate gate; no product implementation is authorised by documentation consolidation.

This is the suggested order for owner confirmation. It reconciles prior advice to complete corrective CS/DSA work with the user's actual Phase 8 progress. **Safely checkpoint or finish the current focused Phase 8 slice first, don't abandon uncommitted work.** No major phase numbers added or renumbered; follow owner-approved 8 → 7 → 6 → 5 for the main roadmap. Use unnumbered corrective work; keep DSA subphases exactly 4.0–4.5 and Roadmap subphases 8.0–8.5. No extra master phase is introduced.

| When | Work | Exit and stop boundary |
|---|---|---|
| Now / first | Reconcile local status and previous 11 active plans; verify source paths, owner decisions, screenshots and evidence of exact problems. Record this document as additive companion. | Approved corrective slice; no future phases implemented. |
| Now, after safe Phase 8 checkpoint | Small **DSA Thinking pilot first**, then **CS Notes pilot** (can be grouped as one teaching-quality corrective stream). Pilot ordering differs from older recommendation of CS Notes first: reason is owner difficulty and the known renderer observation. Ask approval rather than silently change main order. | Two DSA plus two Notes examples, reviewer/QA record, optional additional lesson based on findings, formative learner validation or explicit pending. Do not broadly rewrite on pilot day. |
| After pilot evidence | Targeted CS Notes 3.8 / DSA Thinking 4R refinements in reviewable batches; use proven shared rendering patterns. Keep previous phase deliverables. | All changed units have retain/correct/clarify record and technical checks. No standalone DSA Sheets/Behavioral audit. If broad work would stall current roadmap, agree staged rollout with owner. |
| Resume Phase 8 | Incorporate roadmap prototype into existing 8.2/8.3 code, exact resources 8.3, integrations 8.4, verification 8.5; 8A when core ready. | One accessible representation/data; no duplicated implementation. |
| 7 → 5 → 6 | Resume Guide targeted quality first, then original career/SQL/LLD scope with teaching contract. | Complete original approved requirements in their respective stages; skill/evidence integration only as approved. |
| 9 | Navigation tree/real-screen tests plus learning-view consistency. | No premature dashboard or homepage overhaul. |
| 10A | Analyzer evidence reliability, report comprehension, optional import. | Held-out correctness and scoped user value gates. |
| 10B | Standalone projects brief usefulness, free fit, saved/export. | No workspace/milestone scheduling. |
| 10C | Search and Ask grounded clarity. | Citation, actual explanatory utility, assessment boundaries. |
| 10D | My Plan choice/omissions/next action, recovery and dashboard, then evidence/adaptation/Autopilot slices. | Existing planner invariants, approved contracts, real learner pilot. |
| 11 | DebugLab scope, including its own local mocks. | Apply teaching/evidence rules; no hidden answer leaks; no standalone Phase 12/12A adapter. |
| 14 | Language-independent Backend Engineering: [eight pillars / 32 topics](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14); Phase 13 removed. | Concrete request/data/failure reasoning, independent transfer and implementation-specific source/version checks. |
| 15 | End-to-end integration and learning UX validation. | Check full original release gates, learner evidence and limitations; separate extensions. |

### Proposed timeboxes for corrective discovery, not deadlines

Initial local reconciliation: 0.5–1 focused day; DSA sample and trace prototype: 1–3 days; Notes sample and renderer prototype: 1–3 days; Roadmaps one-step comparison: 1–2 days (fold into current phase). User sessions and delayed follow-up depend on availability and can take a calendar week or more. These are planning ranges for narrow pilots, excluding the cost of existing planned phases. Reforecast after real work. Never compress technical review to meet the estimate.

## 13. Required agent handoff and final definition of done

Give the owner a concise decision sheet before coding: current HEAD/status; each baseline finding and reproduction; KEEP / targeted change / deferred / blocked with reason; exact paths and preserved IDs; concrete learner-facing sample; test approach; proposed order; effort and dependencies. Ask approval for substantive design, phase or schema conflicts. Give this document together with original master roadmap, applicable module research and prior corrective document. Do not ask an agent to execute all files as one massive task.

For every completed batch attach:

1. Actual before/after content or screen; not merely a list of classes or new headings.
2. Reason why changed explanation is more coherent, what assumptions remain, and review references.
3. Technical correctness checks and exact command outputs or explicit untested item.
4. Learner observation counts, tasks, failures, revisions and pending evidence; distinguish prototype expectations.
5. Protected content/identity/route/progress diff; compatibility and rollback.
6. Scope and cost status; documentation update; one-line suggested git commit command for owner in existing workflow.

The work is done when a learner can **find their starting point, understand the actual mechanism, apply it to a relevant new problem and decide what to do next**, without needing to navigate unnecessary steps or other modules. Engineering reliability and interview-level depth are preserved. No claims of guaranteed MAANG selection, market leadership or proven learning improvement without evidence.

### Final limitations

The additional research is scoped to teaching, programming education, navigation, and representative technical accuracy. Only specific repo samples, relevant source notes and corrective sections were inspected afresh; no exhaustive new fact-check of every lesson or every companion section. Existing study/user research was reused with its limitations. The supplied version reported 6,006 checks of earlier Java samples; this consolidation does not reproduce or reuse that result as current evidence; no full app tests, live deployment, SQL engine experiment, actual learner study, independent technical review or implementation was performed in this turn. Architecture and UX proposals are not measured results. Verify newer local changes and existing publication gates. This file neither replaces the eleven active plans nor claims a user-approved new scope until Sahil approves the implementation slice.

**PrepStack: powerful in depth; easy to understand; independent modules; clean optional integration.**


## Reviewable content and screen proposals

These are complete small learner-facing samples for approval, not shipped screens or evidence of learner comprehension. [Open the static screen proposal](learner-experience-preview.html). It makes no API calls, writes no progress, runs no AI and does not change production routes. Screen copy is a review snapshot; the curriculum remains the canonical content source.

### DSA Thinking — learning an approach

**Find the largest sum of three neighbouring numbers.** Assume basic arrays and addition. You have `[2, 4, 1, 7, 3, 5]`. Choose exactly three consecutive numbers: they must be next to each other. Find the largest sum.

Start by checking every group: `[2,4,1] = 7`, `[4,1,7] = 12`, `[1,7,3] = 11`, `[7,3,5] = 15`. The answer is 15. That straightforward approach is correct.

The first two groups share 4 and 1. Instead of adding them again, keep the old sum, subtract the number leaving, and add the number entering: `7 − 2 + 7 = 12`. Next: `12 − 4 + 3 = 11`. Finally: `11 − 1 + 5 = 15`. Keep the largest sum seen.

This is a **fixed-size sliding window**. It works because every move removes exactly one old value and includes exactly one new value, so the stored sum still describes the current group. We scan the array once and keep only a few numbers: O(n) time and O(1) extra space. This explanation assumes valid group size; negative values are allowed. Start the best sum with the first real group, not zero.

**When to consider it:** candidates are consecutive and have exactly the same length, and the needed information can be updated as items leave/enter. A maximum within each group needs different bookkeeping; an arbitrary-length problem needs new reasoning.

**Try:** for `[3,-1,6,2,-4,5]`, find the best group of exactly two. Explain each update before revealing the answer. Answer, hidden in the proposed screen: sums 2, 5, 8, −2, 1; best 8. This is supported practice after a worked example, not proof of an independent solve. Topic links can expose the pattern while learning; independent prompts must not.

Screen: breadcrumb → plain goal → visible worked example and trace → one Try action → optional why/cost/counterexamples and existing code reference. No compulsory wizard, fifteen headings or pattern-list wall. The existing DP example in section 3.4 is the second prose-only sample; its changed question and prerequisites stay available. Implementation remains outside this review.

### CS Notes — why use a database index?

Your app needs the student with roll number 42. If the database has no useful alternative access path, it may check table rows to find a match. With many records, that can be expensive.

An **index** is an extra search structure. Like a book index, it helps find where relevant information is stored. In a simplified example, an ordered key `42` points to the matching row. Actual database storage differs; later details explain that.

When the database uses a suitable index, it can locate the match without scanning the entire table. Creating an index does not guarantee its use: a small table or a query returning most rows may be cheaper to scan. The **query planner** compares estimated costs. Indexes also take storage and may need maintenance when data changes.

**Check:** a report reads almost every customer. Must the index that helps a single-email lookup help this report? No. Reading much of the table can make a scan cheaper; inspect the actual query and plan. A four-row drawing cannot establish real timing or I/O counts.

Screen: breadcrumb → question-led title → familiar lookup → inline key-to-row diagram → mechanism and nearby caveat → one Check action → optional B+ trees/composite indexes/interview depth. Preserve existing questions, quizzes, anchors and technical detail. Section 4.3 supplies the second sample, deadlock, without replacing its neighbouring topics.

### Roadmaps — Backend / Database Design

**Outcome:** store related data, retrieve it correctly and explain an index trade-off. This is guidance, not a second Notes course.

Show one ordered path. Selecting Database Design opens: Relational foundations; Application persistence; MongoDB and Mongoose. Each group exposes clear technical topics rather than another full roadmap.

For **Indexes and query plans**, show: “Understand how a database finds rows and why an index has a cost.” Offer the exact available Indexing Notes topic; label a section-only link honestly if topic precision is unavailable. Then: “Compare a single-customer lookup with an all-customers report. Explain where an index might help and why.”

Finish with the existing broader checkpoint and project brief. Return to the same roadmap position. My Plan is an optional secondary handoff through an existing supported preview; no automatic scheduling. Missing resources are labelled; future SQL exercises do not appear as live actions.

Screen: breadcrumb → role/outcome → one compact step navigation → selected step and topic rows → one useful learning action. Mobile shows the selected step with a clear path/back control. One canonical path; graph deferred to 8A. Existing milestone effort is not reassigned merely because UI rows change.

### Evidence and approval state

| Dimension | Current status | Required evidence |
|---|---|---|
| Technical verification | Documentation/prototype checks only; existing app checks retain their historical scope | Relevant checks and preserved IDs/routes before implementing/releasing each batch |
| Content review | Proposed samples; existing teacher review belongs to its recorded prior version | Review the edited claims and retain sources/technical caveats |
| Learner-experience validation | Pending; static screens are not real-user validation | Owner sample review, real-interface walkthroughs after implementation, honest pending status if learners unavailable |
| Publication | Not authorised by this task | Existing independent-review, release, backup/rollback and explicit owner-approval gates |

No broad implementation until the owner approves these examples/screens and the immediate corrective scope in BUILD_CHECKLIST.md. Readability changes preserve technical depth; serious correctness repairs are triaged separately and do not wait for a broad 10D redesign.

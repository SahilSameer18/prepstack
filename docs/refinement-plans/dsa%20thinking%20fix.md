# PrepStack — DSA Thinking Fix

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Detailed redesign and implementation plan | Proposed v1.0**

## 1. Executive summary

DSA Thinking should feel like a patient teacher explaining a problem on paper, not an algorithm reference manual. Its current strength is technically careful reasoning; its weakness is the amount of prior knowledge required to understand that reasoning. Fix the teaching sequence, language, examples, navigation and visual hierarchy together. Preserve the existing curriculum and its technical guarantees.

**Product promise:** Learn how to solve unfamiliar DSA problems, one understandable step at a time.

**Scope:** all 35 documented guide families, their variations, practice tasks, traces, catalog, sheet and roadmap links, and relevant search integrations. Java remains the primary language. No paid service, AI API, new execution infrastructure or backend rewrite is required for this fix.

**Evidence baseline:** prior inspection of ThinkingIndex.jsx, ThinkingGuide.jsx, SubpatternList.jsx, TracePlayer.jsx, ThinkingPractice.jsx, practiceAttempt.js, previewSession.js, practiceSets.js, foundations.js, variable-window.js, dp-state.js and authoring.js. The documented local curriculum maps 35 families to 87 sheet sections. These are source-based observations, not verified live deployment or measured usability results. Audit the current commit and actual rendered pages before editing.

## 2. Current versus target experience

| Area | Current observed or documented behavior | Target |
|---|---|---|
| Entry | Flat pattern-family list, topic browsing | Guided start, grouped learning path, searchable reference library |
| Language | Concise but abstract terms | Concrete examples first, technical names second |
| Lesson order | Goal, terms, reasoning, example and variations | Problem, natural attempt, improvement, trace, code, reasoning, practice |
| Examples | Authored traces sometimes skip intermediate actions | Every meaningful state transition visible |
| Java | Compact idioms such as Map.merge and method references | Readable first implementation; idiomatic alternative optional |
| Variations | Nested disclosures | Clearly ordered core and optional extensions |
| Practice | Mixed tasks, hints, self-review | Retain honesty; improve instructions and graduated assistance |
| Evidence | Preview session memory, no durable writes | Preserve semantics; persistent evidence is separate future work |
| Publication | Local preview and review gates | Explicit release checks, no false publication claims |

## 3. Non-negotiable rules

Preserve topic → candidate patterns → recognition clues → reasoning → why it works → failure cases → practice, in both browsing directions. A topic or keyword never guarantees the solution. Keep guide learning separate from neutral independent tasks. All 35 family destinations remain protected; review does not imply rewriting every family. A local navigation entry labelled “DSA Thinking · Preview” must make the draft discoverable without typing a URL; production navigation follows publication approval. Do not turn these guides into full DSA courses.

- Do not delete existing correct material merely to shorten a page. Move advanced detail into a clearly labelled deeper section and maintain a coverage ledger.
- Do not rename stable pattern, task, topic, roadmap or Knowledge IDs without a migration and compatibility tests.
- Do not mark reading, opening feedback or self-reported attempts as verified mastery.
- Do not invent optimization when a simple scan is already appropriate.
- Keep exact assumptions, complexity qualifications, overflow warnings and failure cases.
- Preserve accessibility, mobile support, light/dark themes and existing routing.
- Do not expose developer-only language to learners in a production release. Keep truthful preview notices where necessary.
- No automatic publication, deployment or changes to other PrepStack modules without the existing approval process.

## 4. Phase A — complete baseline audit

Pin the repository commit. Inventory every guide from the actual manifests, including subpatterns, examples, Java snippets, traces, tasks, hints, rubrics, source links and cross-module mappings. Do not assume the documented count still matches HEAD.

Create an audit ledger with columns: guide ID, title, prerequisite, current entry example, unfamiliar terms, missing intermediate steps, code complexity, correctness concerns, trace coverage, mobile issues, existing links, proposed change, reviewer, status. Record every old content unit and its new destination.

Read each guide as a first-time learner. Highlight unexplained terms, compressed reasoning, hidden assumptions, excessive sentence density, unnecessary Java syntax, abrupt difficulty jumps and examples that introduce multiple new ideas. Separate genuine technical errors from presentation problems.

Run existing tests and build using repository-defined commands; record exact commands and results. Capture actual mobile and desktop screenshots of landing, guide, trace and practice routes. Test keyboard navigation, focus and zoom. Do not claim a visual issue is confirmed until rendered.

## 5. Phase B — teaching research and design validation

Before rewriting, compare beginner lessons from USACO Guide, VisuAlgo, Runestone and relevant official Java documentation. Consult the IES practice guide on organizing instruction and study, particularly worked examples, retrieval practice and spaced review. These are proposed research sources, not a claim of a completed literature review.

- https://usaco.guide/
- https://visualgo.net/en
- https://runestone.academy/
- https://docs.oracle.com/en/java/javase/21/
- https://ies.ed.gov/ncee/wwc/PracticeGuide/1

Record the source, teaching technique, applicability, limitations and decision. Verify algorithm claims separately against authoritative references and executable examples. Do not copy competitor content or confuse attractive animation with demonstrated learning effectiveness.

## 6. Content writing constitution

Write in natural, simple English. Prefer active voice and one idea per sentence. Use short paragraphs and concrete numbers. Explain every new term at first use; retain the proper technical name so students can recognize it in interviews. Avoid unexplained words such as applicability, multiplicity, deficit, predicate, invariant, monotonicity and dependency. Explain the idea before naming it.

| Existing wording | Preferred beginner wording |
|---|---|
| Restate the output contract | Say exactly what answer the question wants |
| Trace what the state means | Track what each variable stores as the code runs |
| Cover required multiplicities | Include every required character, even repeated ones |
| Restore validity | Remove items until the group follows the rule again |
| Define recurrence dependencies | Find which smaller answers you need first |
| Maintain an invariant | Keep one important rule true at every step |

Do not replace precise terms with misleading analogies. For example, explain that a window is a consecutive part of an array, not an arbitrary group. Explain worst-case and expected complexity separately. Define index, subarray, substring, distinct, nonnegative and other prerequisites when first needed.

### Author checklist — not a compulsory lesson sequence

1. **What you will learn:** one concrete outcome.
2. **Understand the problem:** input, output, tiny example, constraints in plain English.
3. **Think naturally:** what would you try without knowing the pattern?
4. **Simple solution:** explain a correct baseline, with code if useful.
5. **Notice the repeated work:** show why improvement is desirable, if applicable.
6. **Discover the idea:** derive the technique and then name it.
7. **Walk through it:** show every meaningful change and why it happens.
8. **Java solution:** readable variables and ordinary control flow.
9. **Code breakdown:** explain important blocks and link them to the trace.
10. **Why it works:** plain-language correctness argument, then formal terminology if useful.
11. **Cost:** time and extra space, including relevant assumptions.
12. **Common mistakes:** smallest useful failing examples and corrections.
13. **Variations:** ordered from closely related to advanced.
14. **Try yourself:** independent task, hints only on request, feedback afterwards.
15. **Interview follow-ups:** progressively harder questions with answers hidden initially.

Not every lesson needs fifteen separate visual sections. Combine adjacent steps where it improves reading. Never manufacture a brute-force versus optimized comparison for a concept that does not need one.

### Three layers of depth

- **Understand:** small problem, simple approach, trace, basic code. Default entry.
- **Think:** alternatives, correctness, complexity, mistakes and transfer.
- **Go deeper:** advanced branches, proofs, specialized assumptions and implementation details.

These are reading layers, not mastery levels. Keep essential correctness caveats visible in the core lesson, even when advanced detail is collapsed.

## 7. Homepage redesign

Replace the ambiguous headline with “Learn how to solve DSA problems.” Supporting copy: “Understand the question, find an approach, and turn your thinking into code.”

Provide one clear primary action: Start learning. Offer Browse all patterns and Mixed practice as secondary actions. State the real prerequisite: basic Java arrays, loops and methods, with links to a short refresher. Do not imply no programming knowledge is needed.

Proposed groups (validate against actual manifest and prerequisite graph):

| Group | Topics |
|---|---|
| Start here | Problem understanding, variables, dry runs, complexity |
| Arrays and strings | Running state, hashing, two pointers, windows, prefix sums |
| Searching and sorting | Binary search, sorting, selection |
| Linear structures | Linked lists, stacks, queues, heaps |
| Recursion | Recursion and backtracking |
| Trees and graphs | DFS, BFS, BST, graph modeling and dependencies |
| Optimization | Greedy, intervals, dynamic programming |
| Advanced | Tries, string matching, shortest paths, DSU, MST, range structures, bits and math |

Each group shows a plain description, prerequisites and recommended first lesson. Keep all existing families accessible via the reference library and sheet-topic browse mode. Do not duplicate content across groups: link to canonical guide IDs. Avoid unverified progress percentages.

## 8. Lesson UI redesign

Use a readable single-column lesson with an optional desktop section navigator. On mobile use a compact section selector, not a permanent sidebar. Keep a clear back link, lesson title, prerequisite help and next recommended lesson. Show the main worked example by default. Place glossary terms inline or in optional help rather than a wall of definitions before the example.

Use headings, whitespace, short paragraphs, small diagrams, restrained emphasis and consistent code blocks. Avoid nested cards and accordions for the main learning flow. Keep optional variations collapsed with descriptive titles. Use one primary action per stage. Do not add mandatory wizard steps that prevent experienced learners from jumping directly to code or practice.

Trace design: display original input, indices, active elements, named variables, current action, reason and result. Distinguish entering and leaving elements with text or icons as well as color. Provide Previous, Next, Restart and step count. Keep controls keyboard accessible and touch targets at least 44 CSS pixels where practical. Support reduced motion. Announce state changes politely for assistive technology. Test 320px width, common phone sizes, desktop, 200% zoom, both themes and long Java lines. Code blocks may scroll horizontally; the page itself should not.

## 9. Pilot lesson 1 — Foundations

Problem: find the first position of 7 in [4, 7, 7, 1]. Explain that positions start at zero. Ask whether the answer is the value 7, the count 2 or the first position 1. Show why these are different questions. Walk through index 0 then index 1; stop when found. Show the missing-target case and empty array. Introduce linear search, O(n) worst-case time and O(1) extra space after the example.

```java
static int firstMatch(int[] values, int target) {
    for (int i = 0; i < values.length; i++) {
        if (values[i] == target) {
            return i;
        }
    }
    return -1;
}
```

Explain loop, comparison, early return and -1. Next exercise: count every occurrence instead of returning the first. Ask why early return would now be wrong. Preserve existing overflow and boundary material in a later section. Pilot passes if a beginner can distinguish value, index and count without help.

## 10. Pilot lesson 2 — Sliding Window

Begin with fixed-size windows before variable-size windows. This is a prerequisite bridge, not a replacement for the variable-window family.

Problem: find the largest sum of three consecutive numbers in [2, 1, 5, 1, 3, 2]. Baseline sums: 8, 7, 9, 6. Notice that neighboring groups share two positions. Remove the outgoing number and add the incoming number. Introduce the term sliding window only now.

| Step | Window | Calculation | Best |
|---|---|---|---|
| 1 | [2,1,5] | 2+1+5=8 | 8 |
| 2 | [1,5,1] | 8-2+1=7 | 8 |
| 3 | [5,1,3] | 7-1+3=9 | 9 |
| 4 | [1,3,2] | 9-5+2=6 | 9 |

```java
static long maxWindowSum(int[] values, int k) {
    if (k <= 0 || k > values.length) {
        throw new IllegalArgumentException("Invalid window size");
    }
    long sum = 0;
    for (int i = 0; i < k; i++) {
        sum += values[i];
    }
    long best = sum;
    for (int right = k; right < values.length; right++) {
        sum -= values[right - k];
        sum += values[right];
        best = Math.max(best, sum);
    }
    return best;
}
```

Assume non-null input. Explain why best starts at the first sum rather than zero (negative arrays). Baseline O((n-k+1)k), optimized O(n), O(1) extra space. Test k=1, k=n, all-negative values, invalid k and large sums.

Next introduce variable windows using at most two distinct values in [1,2,1,3]. Show initial empty state, every addition, the invalid window [1,2,1,3], removal of first 1, removal of 2, and restored window [1,3]. Explain the count map using getOrDefault before showing Map.merge as an optional idiom. Then cover shortest nonnegative sum, required character counts, exactly-K counting and the negative-sum counterexample. Preserve all existing conditions; do not imply every variable-window rule works with negative numbers.

## 11. Pilot lesson 3 — Dynamic Programming

Start with a tiny repeated-subproblem example such as climbing stairs with steps of one or two. Explain why reaching stair 4 depends on reaching stairs 3 and 2. Draw the repeated calls. Define dp[i] in words before writing the recurrence. Show dp[0]=1 (one way to do nothing), dp[1]=1, then 2,3,5. Explain that this counts ways, not minimum moves. Use a bounded example or an explicit numeric-range policy for code.

Next use the existing coin example [1,3,4], target 6: largest-first gives 4+1+1; optimal is 3+3. Define dp[x] as the minimum coins needed for exactly x, with unlimited positive coins. Show impossible amounts, safe sentinel handling and why the order of computation matters. Preserve BigInteger cost caveats and advanced DP variations separately. Ask the learner to define a state for a changed objective before seeing any code.

## 12. Trace and Java authoring standard

Every trace begins at a meaningful initial state and ends at the answer. Include every mutation necessary to understand the algorithm; long traces may offer a summary only after a complete small example. Each step records input focus, before/after variables, action and reason. Verify traces against code or a reference implementation. Never show an intermediate value that contradicts the code.

Prefer descriptive variable names, explicit braces, familiar loops and small methods. Explain imports and class context. Avoid streams, method references and compact expressions in first explanations unless already taught. Keep efficient idiomatic alternatives optional. Compile examples using the repository's supported Java target, test outputs and boundaries, and compare optimized solutions against simple reference implementations on small generated inputs. Preserve exact overflow, null and invalid-input policies.

Custom-input visualizers are optional later work. Do not introduce arbitrary code execution or a paid judge as a dependency of this fix.

## 13. Practice redesign

Keep the existing mixed practice and assistance semantics. Begin with a clear task statement, sample input/output and a small prompt: “What would you try first?” Let learners choose their obstacle without opening help automatically. Reveal hints gradually: understand the task, suggest a baseline, identify repeated work, suggest the key idea, then show feedback. Do not reveal pattern names in mixed practice through titles, navigation or metadata unnecessarily.

Offer a self-review checklist: correct output, assumptions, explanation, edge cases, complexity. Clearly label self-review as self-review. Preserve stronger assistance across retries within the existing preview session; after reload prior exposure remains unknown. Do not add persistence or mastery scoring in this redesign without a separately approved evidence model. Keep delayed revisit recommendations optional and truthful.

## 14. Technical implementation map

| Existing area | Proposed change |
|---|---|
| ThinkingIndex.jsx | Guided entry, grouped catalog, existing search and topic browse |
| ThinkingGuide.jsx | Example-first rendering, layered reading, section navigation |
| SubpatternList.jsx | Ordered variations, simpler labels, preserve deep links |
| TracePlayer.jsx | Explicit action/reason, restart, accessible state display |
| ThinkingPractice.jsx | Clearer instructions, graduated help and self-review |
| practiceAttempt.js / previewSession.js | Preserve assistance semantics; regression tests |
| practiceSets.js | Preserve neutral task IDs and hidden pattern labels |
| thinkingCatalog.js / catalog JSON | Add validated grouping/prerequisite metadata without ID changes |
| content/linear and content/advanced | Review every guide family; retain clear material and improve demonstrated gaps using the existing register |
| authoring helpers | Add optional structured beginner fields and validation |
| Search, Knowledge, My Plan, sheets, roadmaps | Verify compatibility; no unrelated redesign |

Inspect exact paths and schema before changes. Prefer additive schema evolution and compatibility adapters. Suggested optional fields: plainTitle, beginnerGoal, problem, baseline, discovery, codeExplanation, coreSections, deeperSections, prerequisiteIds. Avoid duplicate source-of-truth content. Migrate pilot guides first; support old and new content until the full migration passes. Remove temporary adapters only after all consumers migrate and tests pass.

## 15. Rollout schedule

Assumption: five focused working days per week; estimates are planning ranges, not commitments.

| Phase | Work | Focused days | Exit gate |
|---|---|---:|---|
| A | Inventory, source audit, rendered baseline | 3–4 | Every guide accounted for |
| B | Research and writing standard | 2–3 | Approved teaching template |
| C | Three pilot rewrites and technical checks | 4–6 | Correct examples and traces |
| D | Homepage, guide and trace UI | 4–6 | Responsive accessible pilot |
| E | Beginner usability sessions and revision | 3–5 | Pilot comprehension gate |
| F | Remaining guide migration in batches | 12–18 | Coverage ledger complete |
| G | Practice and integration regression | 3–5 | Existing behavior preserved |
| H | Independent review, final QA, release | 3–5 | Explicit publication approval |

Total: 34–52 focused days (approximately 7–11 weeks at five days per week). Time-box each batch; do not expand into new DSA features during the fix. If the pilot fails, revise it before rewriting the other guides.

Suggested migration batches: foundations and arrays; search and linear structures; recursion and trees; graphs; DP and greedy; advanced reference families. Derive the exact checklist from manifests rather than inventing missing guide IDs. For every batch, record old/new coverage, technical checks, usability observations and review status.

## 16. Testing and acceptance criteria

### Content and correctness

- All actual guide IDs, task IDs, variations and source references accounted for.
- All essential technical conditions retained; no unreviewed content loss.
- Every core guide begins with an understandable concrete problem.
- Every Java example compiles and produces its stated result under documented assumptions.
- Trace outputs and state transitions match the reference algorithm.
- Tests include empty inputs where legal, duplicates, boundaries, overflow and counterexamples.
- Complexity statements specify relevant worst-case, expected or amortized assumptions.

### Product and accessibility

- New learner can locate a recommended first lesson without understanding pattern taxonomy.
- Existing deep links, search, sheet links, roadmap links and practice routes still work.
- Main example is visible without opening nested disclosures.
- Keyboard navigation, focus, screen-reader announcements, contrast and reduced motion checked.
- No page-level horizontal overflow on target mobile widths.
- Existing tests and production build pass; new regression tests cover migrated schema and UI.
- No false completion, independent-work or mastery claims.

### Beginner usability gate

Recruit 5–8 consenting beginner learners if possible, including users with basic Java but little DSA. Test the old and pilot experiences using comparable tasks, counterbalance order where practical, and avoid coaching. Record anonymized task outcomes, time, confusion points and help requests. Ask learners to explain the idea in their own words and solve a small changed problem. Proposed pilot targets: at least 80% locate the starting lesson without help; at least 80% explain the main example correctly; at least 70% solve a small transfer task without revealing feedback. Report actual counts and limitations; small samples are directional, not statistical proof. If participants are unavailable, mark human validation pending rather than inventing results.

## 17. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Simplification introduces errors | Preserve assumptions, reference checks and independent review |
| Rewrite loses existing content | Unit-level coverage ledger and stable IDs |
| More text increases overload | Layered depth, small examples, short sections |
| New navigation breaks integrations | Route and mapping regression tests |
| Learners confuse self-review with mastery | Explicit evidence labels and unchanged assistance semantics |
| Scope expands indefinitely | Pilot gate, batch limits, deferred feature list |
| Free-tier cost increases | Static authored content and existing infrastructure only |
| Local preview mistaken for release | Explicit status and publication approval |

## 18. Deferred work — not part of this fix

Custom-input algorithm engines, persistent attempt evidence, adaptive spaced repetition, verified mastery, skill graph expansion, AI coaching, code execution sandbox, additional programming languages and new DSA sheets. These may be valuable later, but the current goal is understanding, not feature count. No new paid APIs or services.

## 19. Release and rollback

Use a dedicated branch. Keep baseline evidence, schema changes, pilot content and UI reviewable separately; the owner alone stages and commits. Keep existing routes and IDs. Run tests and inspect preview deployment before publication. Follow PrepStack's existing content governance and independent-review gates. If rollout causes regressions, revert the affected batch or use an existing supported preview mechanism; do not erase learner progress. Update project status, content register, source notes and release documentation only with verified results.

## 20. Definition of done

The redesign is done when all guide families are accounted for, beginners can follow the pilot lessons, technical checks pass, content is preserved, navigation is clear, practice remains honest, integrations are intact, and publication is explicitly approved. The primary success metric is understanding and transfer, not number of pages, animations or completed tasks.

**First implementation action:** audit the current repository and rendered experience, then use the approved corrective sample scope from BUILD_CHECKLIST.md. Do not start a bulk rewrite. Do not rewrite all 35 guides before validating the teaching approach.

**Planning limitations:** This document uses prior targeted source inspection and the agreed redesign direction. It does not claim a fresh exhaustive repository audit, live usability testing, external research completion, executed Java tests or any repository modification. Research and verification are explicit implementation gates. Proposed grouping, timing and usability targets require validation.

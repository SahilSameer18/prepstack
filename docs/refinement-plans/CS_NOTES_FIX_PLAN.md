# PrepStack — CS Notes Learning Experience Refinement

**Current implementation checkpoint — 31 December 2026:** the combined 9.2–9.3 presentation scope is implemented and technically verified locally. Preserve the existing curriculum/progress and the approved navbar/hero. Shared alignment/sidebar refinements follow the owner's screenshot feedback. [Evidence and limits](../content/checks/phase9293-reading-output.json), [Current execution](../../BUILD_CHECKLIST.md#current-execution). Owner visual acceptance is pending; the five new DSA visual walkthrough references remain proposals, not a completed redesign. Earlier approval/order statements below are historical.

**Current presentation plan — 31 December 2026:** CS Notes and DSA presentation are planned together under existing 9.2–9.3. Follow the [combined delivery plan](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#combined-92-and-93-delivery-plan) and [Current execution](../../BUILD_CHECKLIST.md#current-execution). Approved D2 styling supersedes older preview/order proposals for this work. Preserve content, canonical IDs, progress and the approved navbar/hero; no implementation is claimed by this planning update. Historical checkpoints below remain historical.

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Proposed corrective workstream: Phase 3.8**
**Product principle:** Simple to understand. Deep enough for interviews. Practical enough for real engineering.

## 1. Executive summary

Improve the teaching experience without sacrificing technical accuracy, depth or completed engineering work. A learner should always know where they are, what a concept means, why it matters and what to do next. Use one curriculum with progressively revealed depth, not separate copies for beginners and experienced developers.

The source audit identified early technical jargon, mixed beginner and advanced explanations, diagrams separated from their topics, insufficient code presentation and checks concentrated at the end of lessons. The audit was representative, not an individual review of all topics.

## 2. Baseline and execution order

The inspected revision was `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`. The owner subsequently reported reaching Phase 8.2 or 8.3. **Do not assume Phase 5 is still next or restart completed phases.** Before implementation, inspect HEAD, BUILD_CHECKLIST.md, TESTING.md, the master roadmap and actual runtime. Record completed, in-progress, blocked and pending work.

Preserve the original 16 master phases. Phase 3.8 is an optional label for corrective work, not an additional master phase; DSA corrective work is unnumbered; preserve exactly 4.0–4.5. Do not introduce Phase 4.6. Roadmaps corrections belong within existing 8.3/8.4/8.5; no 8.3R phase is added. Phase 9 owns shared content UX.

Recommended order from the actual current checkpoint:

1. Finish or safely checkpoint the current Phase 8.2/8.3 work; do not discard it.
2. Establish the shared teaching standard and baseline protection manifest.
3. Prepare and obtain approval for the DSA, Notes and Roadmap examples/screens linked in the educational standard; preserve the completed 8.2 checkpoint.
4. After approval, improve two DSA guide samples, two Notes samples and one Roadmap step in a narrow corrective batch; reuse existing components and keep all other content available.
5. Resolve critical learning blockers and pass compatibility checks before advancing dependent learning UX work.
6. Continue remaining Phase 9 work; complete noncritical content refinement in controlled batches. Preserve the original Phase 10–15 dependencies.

If the fresh audit instead finds earlier phases unfinished, apply the teaching standard to those phases and resume from the actual checkpoint. Do not mark unverified work complete. Technical completion, independent review, publication and learner validation are distinct statuses.

## 3. Protect existing work

Baseline inventory from Phase 3 records: 66 lessons, 467 topics, 330 quiz questions, 127 diagrams and 666 Knowledge IDs. Verify these counts against HEAD before treating them as current. Preserve stable identities, routes, deep links, progress, quiz behavior, source registers, executable examples, technical caveats, Roadmaps/My Plan integrations and Knowledge retrieval. Any justified correction or consolidation needs an explicit mapping and review. No new paid service or separate infrastructure is required.

| Subject | Lessons | Topics |
|---|---:|---:|
| DBMS | 10 | 76 |
| OS | 11 | 84 |
| Computer Networks | 10 | 70 |
| Java OOP | 12 | 76 |
| System Design foundations | 11 | 77 |
| System Design cases | 12 | 84 |

## 4. Phase 3.8.0 — Full content audit

Extend the existing content register with a per-topic review with stable ID, subject, lesson, prerequisites, accuracy, readability, depth, example quality, diagram association, interview readiness, follow-up quality, practical relevance, duplication, source status and disposition. Assign Keep, Simplify, Restructure, Deepen or Correct (multiple actions if needed). Record before/after evidence. Prioritize incorrect or misleading content and foundational blockers. Do not rewrite clear content merely for consistency.

Research before rewriting: inspect existing Phase 3 source notes, claim register, governance and relevant module research. Verify disputed technical claims against authoritative documentation (e.g. PostgreSQL, MySQL, Java language specification, HTTP RFCs and appropriate OS references). Research worked examples, active recall and progressive disclosure; record sources and limitations. No unsupported interview-frequency statistics.

## 5. Phase 3.8.1 — Shared teaching constitution

- Use simple natural English, short sentences where practical and one main idea per paragraph.
- Explain unfamiliar terms when introduced; preserve precise terminology after intuition.
- Start with a familiar problem, then explain the mechanism and practical implications.
- Introduce prerequisites before dependent concepts; link optional prerequisite refreshers.
- Keep technical caveats and trade-offs, but reveal them at the right point.
- Use readable code, expected output and walkthroughs where needed.
- Place diagrams beside the relevant explanation; provide accessible text equivalents.
- Avoid filler, forced word counts, decorative cards and unnecessary navigation choices.
- Every screen should communicate location, purpose and next action.

Example: explain a repeated payment click before defining idempotence as the same intended effect when an operation is repeated. Do not imply every payment endpoint is automatically idempotent.

## 6. Phase 3.8.2 — Lesson structure

Use one canonical topic identity and one coherent default explanation. The following are authoring concerns, not mandatory tabs, separate articles or visible layers:

1. **Understand (default):** simple definition, motivation, familiar example, basic mechanism and useful visual.
2. **Go deeper:** internal working, practical implementation, code, limitations, failure cases and trade-offs.
3. **Interview preparation:** natural spoken answer, progressively harder follow-ups, scenarios and revision.

Suggested sequence where appropriate: what it is; why needed; familiar example; how it works; inline diagram; practical example; code walkthrough; mistakes; quick check; advanced depth; interview answer; cross-questions. Minor concepts need fewer blocks. Do not force every topic into twelve sections. Prefer progressive inline disclosure over nested accordions or separate duplicated notes. Preserve deep-link access to advanced material.

## 7. Phase 3.8.3 — UI and navigation

Homepage: clear heading such as “Understand computer science”; short subject descriptions; search for concepts/questions; ordered subject entry points; clear first lesson and resume action only where reliable progress exists. Keep five subject groups, with System Design foundations and cases clearly distinguished.

Lesson page: retain chapter navigation and mobile drawer; make the within-lesson outline collapsible; use a focused central reading column. The two existing sidebars serve different purposes and need not be deleted indiscriminately. Provide breadcrumbs, lesson position, previous/next, clear headings and predictable back behavior. Avoid competing primary actions. Keep search, Ask PrepStack and related links available without interrupting reading.

Use comfortable typography, responsive diagrams and code, keyboard navigation, visible focus, reduced motion, contrast, screen-reader labels and zoom/reflow checks at 320px. Test mobile and desktop, light and dark themes. Preserve existing routes and hash anchors.

## 8. Phase 3.8.4 — Visuals and code

Associate each existing diagram with its relevant topic using stable references. Keep a fallback for legacy unassociated diagrams. Audit correctness, captions, readability and accessibility. Prefer static diagrams; animation only when it improves understanding.

Prioritize concurrency timelines, memory management, networking flows, database indexes, object relationships and architecture. Example: show two processes each holding one resource and waiting for the other before explaining deadlock conditions.

Replace plain paragraph rendering of code with safe structured code presentation where appropriate. Provide language, readable formatting, copy action, expected output, assumptions and explanation. Compile Java examples with the repository-pinned version and flags; run SQL examples against the documented engine/version. Distinguish runnable examples from pseudocode. Do not execute untrusted content in the browser.

## 9. Phase 3.8.5 — Interview depth

Write standalone natural spoken answers followed by foundation, intermediate, advanced and practical follow-ups. Example: database indexes improve suitable reads but consume storage and add write maintenance; follow with why they help, why not index everything, optimizer decisions and diagnosing slow queries using execution plans. Preserve existing verified questions and their module-local follow-ups; do not create a duplicate question bank or an adapter to removed Phases 12/12A.

## 10. Phase 3.8.6 — Understanding checks

Add optional quick checks at natural points: predict output, find the mistake, explain in your own words, or apply a concept to a small scenario. Preserve the final quiz and existing score semantics. Give useful explanations for incorrect answers. A self-report or reading completion is not verified mastery. Keep lightweight checks deterministic and free of AI calls; defer full adaptive assessment to Phase 10 and the shared evidence contract.

## 11. Phase 3.8.7 — Pilots and subject rollout

| Order | Subject | Pilot | Focus |
|---|---|---|---|
| 1 | DBMS | Concurrency Control | Lost updates before locking and isolation |
| 2 | OS | Process Synchronization | Counter race before formal interleavings |
| 3 | CN | HTTP, HTTPS and TLS | Request/response before sessions and transport versions |
| 4 | Java OOP | Generics | Type-safe list before invariance and bounds |
| 5 | System Design foundations | Caching | Motivation before eviction and consistency |
| 6 | System Design cases | Ticket Booking | Last-seat problem before hold identity and payment recovery |

Implement six pilots, test with beginners, revise the renderer and teaching standard, then upgrade remaining lessons in batches. For each batch, review technical claims, compare content coverage and run integration tests. Do not remove the advanced explanations from the existing pilots.

## 12. Phase 3.8.8 — Verification and release

Proposed directional learner pilot: 5–8 consenting beginners, with tasks to find the starting point, explain a concept and solve a related scenario. Targets: 90% identify where to start, 80% explain the basic concept, 75% solve a simple transfer scenario. Report actual counts and limitations; small samples are not population-wide evidence. Rework repeated comprehension failures before broad rollout; record unavailable human validation as pending.

Engineering gates: 100% existing identities preserved or explicitly migrated; zero broken existing integrations; zero unresolved critical technical errors in release scope; verify quiz behavior, guest/auth paths, Knowledge indexing, Roadmaps/My Plan links, code examples, diagrams, responsive layouts and accessibility. Record actual tests in TESTING.md. Independent human review and owner publication approval remain separate gates. Preserve backup and rollback procedures.

## 13. Repository placement

Proposed directory (reuse existing equivalent if present):

```text
direction/refinement/
  README.md
  LEARNING_EXPERIENCE_STANDARD.md
  CS_NOTES_FIX_PLAN.md
  DSA_THINKING_FIX_PLAN.md
  ROADMAP_UX_REFINEMENT.md
  LEARNING_EXPERIENCE_AUDIT.md
```

Update references and execution gates in `direction/whole/PREPSTACK_MASTER_ROADMAP.md`, `MODULE_IMPLEMENTATION_PLANS.md`, `CONTENT_UPGRADE_MASTER_PLAN_V2.md`, `CONTENT_GOVERNANCE_STANDARD.md`, `CONTENT_COVERAGE_MATRIX.md`, `UPGRADE_PROTECTION_POLICY.md`, `BUILD_CHECKLIST.md` and `TESTING.md`. Update `docs/content/NOTES_TEMPLATE.md`, `REVIEW_CHECKLIST.md`, `CONTENT_REGISTER.json` and `SOURCES.md` as applicable. Preserve historical completion records; do not rewrite them as pending.

Frontend: inspect `client/src/pages/csNotes/Notes.jsx`, `NotesDetail.jsx` and `client/src/components/notes/` (Quiz, Diagram, AskPrepStack). Reuse shared components before introducing proposed TopicExplanation, LearningDepth, InlineDiagram, CodeExample, ConceptCheck and InterviewQuestions components.

Backend: inspect existing notes parser/loaders and `server/src/modules/notes/content/{dbms,os,cn,oops,hld}/`. Prefer additive optional fields and compatibility adapters for beginner/deeper content, diagram associations, code and checks. Preserve existing API and legacy renderer compatibility. No wholesale parser/database rewrite without evidence. Verify Knowledge indexing and evidence consumers.

## 14. Integration with all 16 master phases

| Phase | Refinement relationship |
|---|---|
| 0 Baseline | Capture current state and learner baseline; respect deferred live checks |
| 1 Governance | Add teaching/readability review alongside accuracy |
| 2 Shared foundation | Protect stable IDs, typed references and evidence |
| 3 CS Notes | Corrective content and learning experience workstream 3.8 |
| 4 DSA | Apply existing DSA Thinking fix; preserve six-subphase contract if required |
| 5 SQL | Simple examples before complex queries; do not redo completed work |
| 6 LLD | Problem before pattern; reuse OOP prerequisites |
| 7 Career | Natural answers and progressive follow-ups |
| 8 Roadmaps | Correct duplication and learning direction within existing scope |
| 9 Content UX | Shared renderer, accessibility, navigation and remaining refinements |
| 10 Adaptive | Verified evidence and personalized revision |
| 11 DebugLab | Clear problem statements and feedback |
| 14 Backend Engineering | [Eight pillars / 32 backend topics](../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14); reuse verified concepts without duplicating Notes |
| 15 Integrated validation | End-to-end learning journey, review and release gates |

## 15. Time-boxed execution

| Work | Focused days |
|---|---:|
| Full curriculum audit | 4–6 |
| Teaching standard and research | 2–3 |
| Shared UI and renderer | 4–6 |
| Six pilot lessons | 4–6 |
| Learner testing and corrections | 2–4 |
| Remaining curriculum | 12–20 |
| Integration and verification | 3–5 |
| Total | 31–50 |

Approximately 6–10 weeks at five focused days per week, excluding DSA work, Roadmaps work and reviewer waiting time. This is an initial planning estimate, not a deadline or measured velocity. Reforecast after audit and pilots. Prioritize P0 accuracy, teaching standard and critical understanding blockers; P1 progressive depth, diagrams, code and remaining batches; P2 shared UX and adaptive enhancements in their respective phases. Do not block all subsequent work on minor editorial polish.

## 16. Execution checklist

- [ ] Verify HEAD and actual Phase 8 checkpoint; record baseline and protection manifest.
- [ ] Create refinement documentation and update master-plan references.
- [ ] Audit all topics and verify source research.
- [ ] Establish shared teaching constitution.
- [ ] Implement and validate six pilot lessons and shared renderer.
- [ ] Coordinate existing Roadmaps and DSA fix plans without duplicate work.
- [ ] Resolve critical learning blockers and verify compatibility.
- [ ] Roll out remaining subject batches with review evidence.
- [ ] Complete Phase 9 shared UX work without duplicating corrective work.
- [ ] Record tests, independent review status, release approval and rollback plan.
- [ ] Continue remaining original phases from the verified checkpoint.

## 17. Limitations and decisions requiring confirmation

The proposed numbering, directory, timeline and acceptance targets are recommendations. The last inspected commit is not a fresh verification of current HEAD. The owner reported Phase 8.2/8.3 progress, so this plan intentionally corrects the earlier suggestion to restart before Phase 5. No repository changes, exhaustive topic audit, independent technical reruns or live learner testing have been performed in creating this file. The implementation agent must verify current state and relevant module research before making changes. No publication without explicit approval.

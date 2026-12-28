# Source notes: LLD and machine coding, Phase 6.0

Research checked **28 December 2026**. Planning evidence only; recommendations below are **not owner decisions**, implemented lessons, learner validation or release approval. Audience: CSE/BCA learners, career switchers and developers with 0–4 years of experience. LLD means low-level design: the responsibilities, contracts and interactions inside a bounded program.

## Scope and inspection

Read the Phase 6 section of [Module implementation plans](../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6), the learning/evidence sections of [Practice and skill assessment research](../../../direction/module/PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md), and [OS/OOP source notes](os-oops-phase1.md), plus current handoff/status/rules and the My Plan status paragraphs. The approved coverage is **12 guides, eight cases and ten machine-coding assignments**. The eight-case list supersedes the older seven-case proposal; this note does not add an optional case to that baseline. Existing Java/OOP material is a prerequisite reference, not evidence that a learner can design independently.

Opened the ten primary resources listed below through public page/PDF retrieval. Relevant passages were inspected; this is not an exhaustive literature review. The Amazon URL redirected to its current first-party hiring site. The old JUnit 5 “current” URL redirected to JUnit **6.1.3**; do not silently describe it as JUnit 5. The previously cited Pan/Rickard PubMed page returned a browser-check page, so no new finding relies on that attempted access. No premium product, private employer question bank, learner session, execution environment or deployed PrepStack flow was audited. No application code, runtime installation, remote execution or paid service was used.

## Evidence and its limits

| Source actually opened | Supported finding | Planning implication and limit |
|---|---|---|
| [E1 Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing) | Describes clarification/planning, design, real code and testing as interview activities. | Teach the whole bounded delivery loop. One employer's guidance does not establish universal rounds, question frequency or a hiring threshold. |
| [E2 Amazon software-development topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics) | Lists object-oriented design; emphasizes application rather than memorization and asking the recruiting contact about expected subjects. | Practice decisions and changes rather than memorized class diagrams. No evidence here that any named case is a current employer question. |
| [L1 IES practice-guide recommendations](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Rates spacing and alternating worked examples/problem solving moderate evidence; retrieval quizzes to revisit content strong evidence. | Offer spaced revisits through My Plan; these are learning recommendations, not a validated interview-readiness score. |
| [L2 IES full guide](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf), printed pp. 9–11 and recommendation 7 | Discusses alternating examples with attempts, reducing supplied steps as expertise grows, and explanatory questioning. Amount of guidance depends on learner and situation. | Use example → completion task → independent task. This is an adaptation to LLD, not proof that a particular lesson length or fading schedule works. |
| [L3 Karpicke & Blunt (2011), author-hosted paper](https://learninglab.psych.purdue.edu/downloads/2011/2011_Karpicke_Blunt_Science.pdf) | Two experiments with science texts found retrieval benefits, including inference questions and a concept-map final test. | Ask learners to reconstruct a contract/state trace before reopening notes. The experiments did not evaluate Java programming or technical interviews. |
| [L4 Chi et al. (1994), author-hosted paper](https://education.asu.edu/sites/g/files/litvpz656/files/lcl/chideleeuwchiulavancher_2.pdf) | Prompted self-explanation improved understanding in a small study of eighth-grade students learning circulation. | Ask why a decision preserves a rule, with feedback; mere narration is not sufficient. Small, different-domain evidence does not establish PrepStack effectiveness. |
| [J1 Oracle Java support roadmap](https://www.oracle.com/java/technologies/java-se-support-roadmap.html) | Lists Java 21 and 25 as LTS, and 27 as non-LTS; support/licensing conditions vary. | Recommend evaluating a Java 25 baseline, then pin distribution, exact version and build configuration after author validation. This is a proposal, not the owner's version decision or a perpetual-free-support promise. |
| [J2 JUnit 6.1.3 overview](https://docs.junit.org/6.1.3/overview.html) | Requires Java 17+ at runtime; Jupiter writes tests, Platform launches them; CLI/build-tool support is documented. | A pinned local JUnit/JDK pair is viable. Run compatibility checks before choosing it; a floating “current” link is not a reproducible toolchain. |
| [J3 Java 25 Clock API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/time/Clock.html) | Supports pluggable time and fixed/offset clocks for testing. | Teach time injection for specified expiry semantics; do not depend on actual waiting for ordinary boundary tests. Wall-clock and elapsed-time policies still need explicit task contracts. |
| [J4 Java 25 ConcurrentHashMap API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) | Individual operations are thread-safe; aggregate observations may be transient and operations on the whole map are not one atomic transaction. | Explain why check-then-update across operations/objects still needs coordination. A concurrent collection alone cannot establish a booking/reservation invariant. |

## Recommended prerequisite and guide sequence

Offer a small entry check, not a degree/experience gate: read a method, use classes/interfaces and collections, explain equality, throw/handle an error, and run one test. Link a precise existing Java/OOP lesson for each gap. Add thread/lock basics before concurrency. No framework, database, cloud account or previous LLD course should be required for the first useful case. This sequence is an authoring recommendation informed by E1–E2 and L1–L4, not an empirically ranked syllabus.

All twelve guide identities remain. Their suggested teaching order moves testability earlier so learners can verify later designs.

| Order / approved guide | Prerequisite | Learner produces; misconception to address |
|---|---|---|
| 1 Requirements | Entry bridge | Normal example, edge example, mandatory scope and explicit exclusions; nouns alone are not requirements. |
| 2 Entities/value objects/invariants | 1 + equality | Identity versus value and a rule that must always hold; mutable map keys and publicly editable state can break rules. |
| 3 Responsibilities | 2 | Assign each rule/operation an owner; avoid one all-purpose service and classes with only getters. |
| 4 Contracts | 1–3 | Inputs, outputs, failures and state effects; a method name or interface does not specify behavior. |
| 5 Validation/errors | 4 | Boundary validation and unchanged state after rejection; avoid partial writes and silent failures. |
| 6 DI/testability | 3–5 + first test | Inject time/randomness/output through constructors and write a focused test; dependency injection needs no framework. |
| 7 State machines | 2, 4–6 | Transition table, guards and terminal states; several unrelated booleans can allow impossible combinations. |
| 8 SOLID | 3–7 | Explain one concrete change and its effect on contracts; principles are reasoning tools, not a quota of interfaces. |
| 9 Patterns/trade-offs | 8 | Compare a simple design with a pattern for one real variation; naming Strategy/Factory is not justification. |
| 10 Concurrency | 2, 4–7 + thread bridge | State invariant, conflicting interleaving, coordination boundary and test; thread-safe parts do not imply an atomic workflow [J4]. |
| 11 Refactoring | 6–10 | Change structure while preserving observable contract; use tests before and after, not a rewrite justified by a pattern. |
| 12 Interview delivery | Earlier guides, revisited throughout | Clarify → design → working slice → tests → explain/change; do not spend all available time drawing [E1–E2]. |

## Eight cases: coverage and depth

Suggested order below uses the same approved cases. Each final case still needs its brief, bounded scope, domain model, class/sequence diagrams, runnable Java, tests, alternatives, follow-ups and rubric. Diagrams must explain a real interaction and match the code; no diagram-count target. “Core” means the first normal path, not removal of later technical depth.

| Case | Entry/core teaching | Focused 0–4 YOE follow-up and novice trap |
|---|---|---|
| Tic-Tac-Toe | Requirements, turns, board invariant, win/draw transitions; trace one complete game | Configurable board/win rule; reject occupied/out-of-turn moves without changing state. Avoid adding networking/UI first. |
| Parking Lot | Capacity, spot eligibility, ticket entry/exit, pricing contract | Allocation/pricing changes and conflicting allocation; avoid ticket/occupancy disagreement or charging an already-closed ticket. |
| Splitwise | Expense/split/settlement contract, money representation and conservation | Deterministic rounding and unequal splits; distinguish recording debt from optional debt simplification. Show arithmetic and never assume floating-point totals are exact. |
| LRU cache | Map/list relationship, capacity, recency on get/update, eviction | Thread-safety boundary and alternative implementation; capacity zero, updating existing keys and unlinking nodes reveal incomplete designs. |
| Logging | Event, level filter, formatter and output boundary | Multiple sinks, failure/backpressure policy and ordering; separate an authored learning logger from a production logging replacement. Avoid a mandatory global singleton. |
| Elevator | Car state, requests, movement/door transitions in a deterministic simulator | Dispatch policy, fairness and invalid transitions; a teaching simulator is not safety-critical elevator control. Avoid starting with multi-car optimization. |
| Rate Limiter | State/clock, explicit algorithm, key and boundary semantics | Burst/window trade-offs and concurrent acquisition; do not combine unrelated algorithms into an undefined “rate limit.” |
| BookMyShow | Show-specific seats and hold/confirm/cancel/expire transitions | Two attempts at the same seat, expiration versus confirmation, retry semantics; no payment gateway or distributed platform required. Never promise atomicity through a collection choice alone [J4]. |

## Ten machine assignments: independent work, not copied cases

Use original contracts and fixtures. A follow-up counts as a fresh implementation check only if it changes a meaningful rule and the answer has not already been supplied. Renaming Parking Lot entities is not an independent form. Suggested prerequisites refer to the guides/cases above; these assignments retain their approved names and count.

| Assignment | Starting prerequisite and bounded required behavior | Changed requirement / key verification |
|---|---|---|
| Snake and Ladder | Game/state guides; deterministic roll input and turn/end rules | Alternate overshoot rule; test exact finish, jump and invalid move. Specify chained-jump policy rather than assume it. |
| Expense Tracker | Value/validation/contracts; add/list/filter expenses | Edit/delete with totals; rejected edit leaves totals unchanged. Keep it distinct from multi-user Splitwise. |
| Parking Lot | Allocation/ticket case | Different vehicle eligibility or pricing rule; no compatible space and repeated exit. |
| Splitwise | Money/split case | Add percentage/unequal rule; conservation, rounding remainder and settlement limits. |
| KV/TTL | Map contracts + injected time | Expiry replacement and overwrite; absent key, boundary instant, stale expiration after newer write. Declare expiry semantics first [J3]. |
| Logging | Sink/filter case | Per-sink thresholds/failure handling; verify output isolation and ordering promised by the contract. |
| Inventory Reservation | State + concurrency guides | Reserve/release/confirm with expiry; competing reservations cannot exceed stock, duplicate release cannot increase it. |
| Rate Limiter | Algorithm/clock case | Per-key isolation/configuration; exact boundary and simultaneous allowed/denied acquisitions. |
| Job Scheduler | Queue/state/time/concurrency guides | Schedule/cancel/execute with declared ordering and shutdown; define cancellation race and failure policy. No cron parser or distributed scheduler required. |
| Pub/Sub | Contract/DI/concurrency guides | Subscribe/publish/unsubscribe and explicit delivery/failure policy; define unsubscribe-during-publish and slow subscriber behavior. No claim of durable/exactly-once delivery without implementing and checking it. |

## Teacher-authored support and evaluation boundary

For every guide/case, author a short purpose, prerequisite links, a glossary at first use, one small worked normal path, a state/interaction trace and one tempting wrong answer with a counterexample. Then offer a partially completed decision/code task, an independent variant and a brief explanation prompt. Example: show how a seat hold preserves availability; next leave expiry handling unfinished; then change the confirmation/expiry ordering rule. Ask which invariant changes and which stays. Retain alternatives with reasons, not a single sacred class diagram. L1–L4 motivate this teaching proposal; learner comprehension remains to be checked.

Beginners may use a provided interface, fixture and one test, then progressively supply those themselves. Experienced learners can start from the same bounded brief, diagnose an unfamiliar defect, implement a change and defend the concurrency/failure boundary. Do not infer ability from years of experience; preserve access to both routes. Start untimed; retain the approved adjustable 90-minute preset and rubric as **practice settings**, not employer facts. Define mandatory behaviors before an attempt and make any nonworking-behavior cap explicit; do not invent a numerical cap here.

Keep three meanings visible:

- **Practice/self-check:** reading, tracing, using hints and locally running checks help learning. Self-reported local success stays self-reported; completion, confidence and solution exposure do not become independent skill evidence.
- **Machine checking:** an authored local JUnit suite can check declared outputs, transitions, errors and selected interleavings. Report exact task/toolchain/test version and what ran. An uploaded report is not automatically trusted runner evidence. Missing execution or environment failure is unevaluated. Passing tests does not prove all concurrency schedules, design quality, extensibility or hiring readiness.
- **Human judgment:** requirements judgment, justified alternatives, trade-offs, readable boundaries and defense need anchored criteria and actual submitted evidence. Accept correct alternatives. If no reviewer is available, show pending/not reviewed; do not substitute an authoritative AI verdict. No AI is required.

Recommend local author/learner execution only, reproducible pinned commands after baseline validation, controlled time/randomness, fresh fixtures and representative failure feedback. Do not design a remote service for executing untrusted submissions. Concurrency checks should arrange specific conflicts rather than rely on random sleeps; explain their limits. Author QA should deliberately break each mandatory invariant and check that the relevant test fails before claiming that criterion is covered. This note does not execute or certify those future checks.

The module must remain useful on the free tier with its own teaching and manual/local practice. My Plan alone schedules; a later integration may suggest a specific repair activity with a clear benefit and consent flow, without changing Today. DebugLab may reuse compatible evidence/contracts when approved, not require a second runner. Knowledge links should teach the relevant concept without exposing held-out solutions. Optional human/AI assistance and cross-module handoffs must not block learning or silently share private work. These are recommendations within the existing module/evidence boundary, not approval for new infrastructure or another master plan.

## Owner resources and cheat-sheet reconciliation — 28 December 2026

Read the supplied resource list and full eight-pattern cheat sheet. They are research input, not authority to copy code, certify interview frequency or replace the agreed teaching path. No new Java example was authored, compiled or executed during this planning pass. The earlier [OS/OOP source audit](os-oops-phase1.md#11-the-owners-lld-resource-list-pasted-12-nov-checked-the-same-day) is historical evidence, not a fresh execution result.

| Resource / inspected evidence | Use in Phase 6 | Correction or limit |
|---|---|---|
| [Refactoring.Guru Java catalogue](https://refactoring.guru/design-patterns/java) and [factory comparison](https://refactoring.guru/design-patterns/factory-comparison) | Context, applicability, alternatives and vocabulary for the eight focused references inside guide 9. | The Java catalogue lists 22 entries (5 creational + 7 structural + 10 behavioral), not Java examples for all 23 GoF patterns. A static switch-based factory is not the GoF Factory Method pattern. Educational examples are not automatically production-ready. No evidence supports “#1” or “eight most frequently asked”. |
| [Refactoring.Guru usage policy](https://refactoring.guru/content-usage-policy) | Link exact pages and write original teaching/diagrams/code. | The policy has bounded quotation/illustration permissions; it is not unrestricted redistribution of the site. No third-party diagrams or code imported. |
| [awesome-low-level-design](https://github.com/ashishps1/awesome-low-level-design) | Coverage and resource discovery; inspect specific primary sources before adopting facts. | Public repository shows GPL-3.0 and includes problem/solution resources and outgoing course links. No all-solutions/runtime/production-quality audit was done; no code or diagrams copied into PrepStack. |
| [Coder Army's own instructor page](https://www.coderarmy.in/) | Optional resource lead, accurately attributed. | Lists Rohit Negi as founder and Aditya Tandon as co-founder/instructor including Java/LLD. The supplied [playlist](https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT) returned a title/footer only; videos and depth were not reviewed. |
| [Concept&&Coding playlist](https://www.youtube.com/playlist?list=PL6W8uqSU446G4sdLgmtPXkwh_iU_mGg2P), [Keerti Purswani playlist](https://www.youtube.com/playlist?list=PL4syUGpSRg4k1c5g9iZ_xNqO4m2dG_3G7) | Keep the owner's leads for optional further study. | Direct retrieval failed. Exact playlist contents, durations and claimed progression remain unverified; no claim that videos were watched. |
| Head First Design Patterns, Clean Code, Effective Java | Optional further reading, as supplied by the owner. | Full books were not available/read in this pass. Their popularity or inclusion does not establish a factual claim or a compulsory purchase. |
| PlantUML, Mermaid and diagrams.net | Consider text-first class/sequence diagrams using existing rendering before adding tools. | Tools are not sources for design correctness. No new editor/library/platform is approved by this list. |

### Corrections before using the supplied teaching

1. **A noun is a candidate, not automatically a class.** Start with observable behavior, state rules and responsibility; do not mechanically turn verbs into interfaces. Plain objects, functions and a small branch may be enough.
2. **Patterns follow a need.** Keep the eight reference sections: Strategy; Factory Method (contrast Simple Factory); Observer; Decorator; Builder; State; Adapter; Singleton. The matrix is a starting question, not proof a pattern is required. The supplied sheet lists eight but expands only four, so it is not a complete teaching bank.
3. **Testing belongs throughout.** Replace the rigid “clarify → UML → patterns → code” recipe with clarify behavior/rules → choose a small design → implement/test a working slice → change and explain. Diagrams help when they explain a real interaction; they are not an obligatory pre-code artifact for every tiny task.
4. **Composition is a considered option, not a universal ban on inheritance.** Explain the contract and acceptable substitution; do not force every domain object into an anemic data model or introduce an interface for every class.
5. **Thread-safe components do not make the workflow atomic.** J4 above explains the boundary. The lot/booking invariant and conflicting interleaving must be specified and checked across the whole operation.
6. **The Singleton comments overclaim.** A private constructor alone does not prevent permitted reflective access; [Java AccessibleObject](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/AccessibleObject.html) documents access-check suppression subject to its conditions. Teach `volatile` with the [JLS happens-before rule](https://docs.oracle.com/javase/specs/jls/se25/html/jls-17.html#jls-17.4.5), not a wall-clock “immediately visible” promise. Neither singleton construction nor `volatile` alone makes instance methods/state thread-safe. A toy connection singleton is not a production connection pool.
7. **Demo contracts need explicit failures.** The factory's null/unknown behavior is inconsistent; the payment demo does not define monetary units/validation; Observer needs a declared callback-failure and subscribe/unsubscribe-during-delivery policy. Do not label these snippets complete working interview answers or production implementations.

## UI/workflow research and subsequent owner feedback

Opened [Educative's public OOD course outline](https://www.educative.io/courses/grokking-the-low-level-design-interview-using-ood-principles), [Exercism Java](https://exercism.org/tracks/java), [working locally](https://exercism.org/docs/using/solving-exercises/working-locally/) and [practice-exercise authoring](https://exercism.org/docs/building/tracks/practice-exercises/). Public outlines show grouped concepts/cases; Exercism documents instructions, help, hints, test files and local work. These are provider-described workflows, not authenticated competitor/product-outcome tests. Borrow clear task contracts and setup/help separation, not paywalls, an entire IDE, locked learning paths or unvalidated mastery scores. DesignGurus and a Workat.tech deep link were inaccessible and do not count as reviewed lessons.

[NN/g progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) supports making common actions clear and secondary details discoverable; it does not justify hiding the next step or making many competing entry points. [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) guides narrow-screen usability; passing an overflow check alone is not accessibility certification. Taste is used only for appropriate catalogue/brand surfaces; the [Anthropic frontend-design guidance](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) informs intentional typography/composition, not teaching validity or backend/runtime decisions.

**Owner feedback changes the proposal:** the ten initial desktop/mobile boards felt confusing. They are superseded, not approved. The revised information architecture is one case journey with context-linked canonical guides and a direct practice route for experienced learners. The owner will supply visual reference pictures before replacement UI is designed. The [existing module specification](../../../direction/whole/MODULE_IMPLEMENTATION_PLANS.md#lld-and-machine-coding-phase-6) owns the eight subphases, all preserved scope and acceptance checks; this note is evidence, not another master plan. No new visual proposal or application implementation is authorised by finishing the written plan.

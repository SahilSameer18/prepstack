# PrepStack DebugLab v5.0

**Scope alignment — 29 December 2026:** standalone master Phases 12/12A and the Phase 13 JS/TS curriculum are removed. DebugLab’s own Simulate/mock modes, JavaScript-first exercises and internal numbered delivery phases remain part of this v5 plan; they do not reinstate a standalone simulator or depend on Phase 13. Phase 14 is language-independent backend engineering. See the [owner scope decision](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md#approved-scope-change--29-december-2026).


> **Unified master implementation plan** — Interview-first. Engineering-driven. Adaptive.

| Product decision | Direction |
|---|---|
| Specialization | Backend engineering |
| Languages | JavaScript → TypeScript → Java |
| Incremental infrastructure budget | ₹0/month |
| Architecture | Local-first, modular, adaptive |
| Status | Proposed; repository audit pending |

This plan consolidates DebugLab v4.4, the Engineering Lab proposal, industry research and agreed product decisions. It is intended to supersede competing plans while preserving them as historical references.

## Contents

| Part | Subject | Sections |
|---|---|---|
| I | Product strategy | 1–3 |
| II | Curriculum and interview coverage | 4–8 |
| III | Learner experience | 9–13 |
| IV | Challenge system | 14–18 |
| V | Content authoring and quality | 19–22 |
| VI | Adaptive intelligence | 23–28 |
| VII | Assessment and interview simulation | 29–33 |
| VIII | AI without paid APIs | 34–36 |
| IX | Technical architecture | 37–41 |
| X | Data model and API | 42–45 |
| XI | Project structure | 46–48 |
| XII | Security, privacy and cost | 49–51 |
| XIII | Content roadmap | 52–53 |
| XIV | Implementation phases | 54–63 |
| XV | MVP scope control | 64–65 |
| XVI | Validation and metrics | 66–68 |
| XVII | Research and maintenance | 69–70 |
| XVIII | Final execution strategy | 71–74 |

---

# PART I — PRODUCT STRATEGY

## 1. Vision and end goal

Transform PrepStack from a platform that helps candidates acquire interview knowledge into one that also helps them apply that knowledge in realistic engineering situations. Candidates should be better equipped to understand unfamiliar codebases, investigate failures systematically, identify and fix root causes, implement new requirements, write reliable maintainable code, prevent regressions through testing, review and improve software, use AI responsibly and verify its output, explain technical decisions confidently, and perform under realistic interview time constraints. The objective is demonstrable engineering competence and improved interview preparation, not guaranteed employment or interview success.

## 2. Product principles

| Principle | Implementation implication |
|---|---|
| Interview-first | Research actual interview requirements before authoring content |
| Engineering-driven | Teach real engineering practices, not shortcuts |
| Adaptive-first | Personalize preparation from the first release |
| Practice-oriented | Prioritize applying knowledge |
| Evidence-based | Evaluate observable skills and outcomes |
| Quality over quantity | Verify every exercise before publication |
| Zero-cost | No mandatory paid services |
| Progressive complexity | Move from small exercises to realistic repositories |
| Honest assessment | No unsupported interview-readiness percentages |
| Maintainability | Build incrementally without unnecessary infrastructure |

## 3. Product positioning

```mermaid
flowchart TD
 P[PrepStack: Adaptive interview preparation] --> T[Theoretical knowledge: CS fundamentals]
 P --> A[Problem solving: algorithms and reasoning]
 P --> B[Behavioral preparation: communication]
 P --> D[DebugLab: practical engineering competence]
 T --> E[Shared adaptive preparation engine]
 A --> E
 B --> E
 D --> E
 E --> F[Skill evidence · Personalized plans · Revision · Reassessment]
```

DebugLab extends the existing application rather than becoming a separate competing application. Exact existing modules and integration contracts require a repository audit.

# PART II — CURRICULUM AND INTERVIEW COVERAGE

## 4. Complete interview coverage

| Format | Target duration | Priority |
|---|---:|---|
| Code tracing | 3–10 min | P0 |
| Bug diagnosis | 5–15 min | P0 |
| Code comprehension | 15–30 min | P0 |
| Multi-file debugging | 30–60 min | P0 |
| AI-patch verification | 15–30 min | P0 |
| Regression testing | 15–30 min | P0 |
| Technical cross-questioning | 5–15 min | P0 |
| AI-assisted coding | 45–60 min | P0 |
| Feature implementation | 30–60 min | P1 |
| Code review | 15–30 min | P1 |
| Performance optimization | 30–60 min | P1 |
| API integration | 45–60 min | P1 |
| Progressive implementation | 60–90 min | P1 |
| Refactoring | 20–45 min | P1 |
| Machine coding and practical LLD | 90–120 min | P2 |
| Take-home assignments | 2–4 hours | P2 |

P0 represents essential product capabilities, not a requirement to ship all formats in the first public release. Durations are proposed practice configurations informed by earlier research, not universal employer time limits.

## 5. Twelve curriculum pillars

| ID | Category | Outcome |
|---|---|---|
| C01 | Code comprehension | Understand existing software |
| C02 | Bug diagnosis | Identify underlying defects |
| C03 | Repository debugging | Repair interconnected modules |
| C04 | Feature implementation | Extend existing behavior |
| C05 | Testing and reliability | Verify correctness and prevent regressions |
| C06 | Code review | Identify defects and engineering risks |
| C07 | Refactoring | Improve maintainability |
| C08 | Optimization | Improve measurable performance |
| C09 | AI-assisted engineering | Use AI effectively |
| C10 | AI verification | Detect unreliable AI output |
| C11 | Practical software design | Make sound design decisions |
| C12 | Technical defense | Explain and justify engineering decisions |

All twelve belong to the long-term curriculum.

## 6. Question taxonomy

Approximately 60 formats, implemented through reusable interaction primitives rather than 60 unrelated interfaces.

| Category | Formats |
|---|---|
| Comprehension | Output prediction, execution tracing, entry-point identification, dependency mapping, architecture explanation |
| Diagnosis | Faulty line, root cause, stack trace, broken invariant, correct fix selection |
| Debugging | Reproduce bug, fix failing test, isolate module, investigate logs, debug asynchronous behavior |
| Implementation | Missing function, API extension, business rule, changed requirement, backward compatibility |
| Testing | Unit test, integration test, regression test, edge case, misleading test identification |
| Review | PR review, defect identification, security review, design review, maintainability review |
| Refactoring | Duplication removal, complexity reduction, responsibility separation, interface improvement, behavioral preservation |
| Optimization | Algorithm improvement, query reduction, I/O reduction, profiling interpretation, memory optimization |
| AI assistance | Prompt formulation, context selection, task decomposition, AI-plan evaluation, iterative correction |
| AI verification | Accept correct patch, reject incorrect patch, repair partial patch, detect fabricated API, verify generated tests |
| Design | Service interface, entity modeling, design patterns, trade-offs, evolving requirements |
| Defense | Root cause explanation, fix justification, alternatives, testing rationale, scalability discussion |

## 7. Language and framework roadmap

1. **JavaScript:** fundamentals, debugging, Node.js, Express, testing.
2. **TypeScript:** type safety, runtime validation, service architecture, typed APIs.
3. **Java:** fundamentals, collections, concurrency, Spring Boot, JUnit.
4. **Future:** frontend, full-stack and additional languages based on demand.

JavaScript and TypeScript are supported in the first release; JavaScript exercises are built first internally. Python, C++, Django and frontend frameworks remain outside initial scope.

## 8. Initial backend syllabus

| Module | Coverage |
|---|---|
| Language fundamentals | Scope, closures, equality, coercion, mutation |
| Asynchronous programming | Promises, async/await, event loop, rejection handling |
| TypeScript | Narrowing, generics, unsafe assertions, type contracts |
| Node.js | Modules, streams, event handling, resource lifecycle |
| Express | Routing, middleware, validation, error handling |
| API engineering | REST, pagination, status codes, compatibility |
| Security | Input validation, authentication, authorization |
| Databases | Query correctness, indexing, transactions, consistency |
| Reliability | Retries, timeouts, idempotency, recovery |
| Concurrency | Race conditions, lost updates, shared state |
| Caching | TTL, invalidation, stale data |
| Event-driven systems | Ordering, duplicate events, failure handling |
| Testing | Unit, integration, regression, edge cases |
| Performance | Complexity, I/O, profiling, resource usage |
| Architecture | Layered services, interfaces, dependency injection |

Advanced infrastructure concepts may use controlled simulations initially; distinguish simulated behavior from real production-system verification.

# PART III — LEARNER EXPERIENCE

## 9. Three primary product sections

| Learn | Practice | Simulate |
|---|---|---|
| Concepts, guided exercises, playbook | Adaptive challenges and repository labs | Realistic timed interviews |
| Debugging methods, code reading, testing, AI verification and technical concepts | Personalized exercises, real repositories, code review and progressive scenarios | Combine skills with configurable time limits, AI policies and technical follow-ups |

All share the challenge registry, progress data and adaptive logic.

## 10. Five learning levels

1. **Understand:** read code, trace execution, understand dependencies.
2. **Diagnose:** reproduce failures, form hypotheses, isolate causes.
3. **Repair:** implement fixes and verify existing behavior.
4. **Engineer:** extend, review, refactor, optimize and test software.
5. **Defend:** complete realistic interviews and justify decisions.

Entry depends on skills and diagnostic evidence; these are learning objectives, not mandatory linear progression.

## 11. Product tracks

| Track | Name | Purpose | Execution |
|---|---|---|---|
| A | Diagnose | Short reasoning exercises | None |
| B | Repo Labs | Real-world repository tasks | Local |
| C | Review | PR and AI-patch evaluation | None initially |
| D | Optimize | Performance and refactoring | Static or local |
| E | Browser Labs | Integrated executable challenges | Browser, conditional |
| F | Mock Rounds | Combined timed interviews | Mixed |

A supplies targeted practice; B engineering realism; E eventually reduces execution friction; F combines tracks rather than creating a separate assessment engine.

## 12. Practice modes

| Capability | Guided | Independent | Simulation |
|---|---|---|---|
| Timer | Optional | Optional | Enabled |
| Hints | Available | On request | Configurable restrictions |
| Theory references | Available | Available | Configurable |
| AI | Optional | Optional | Defined by round |
| Solutions | After attempt | After submission | After completion |
| Feedback | Immediate | After stages | After assessment |
| Evaluation | Learning evidence | Independent evidence | Simulation evidence |

Guided performance is a different evidence category, not inferior personal ability.

## 13. Complete learner journey

```mermaid
flowchart TD
 A[Enter DebugLab] --> B[Select language and target role] --> C[Short diagnostic] --> D[Personalized recommendations] --> E[Learn or attempt challenge] --> F[Evidence-based feedback] --> G[Address skill gaps] --> H[Unfamiliar follow-up] --> I[Realistic interview simulation] --> D
```

Learners may browse independently rather than follow recommendations.

# PART IV — CHALLENGE SYSTEM

## 14. Three categories of engineering challenges

| Attribute | Micro challenges | Focused labs | Progressive repositories |
|---|---|---|---|
| Duration | 3–15 min | 15–40 min | 45–120 min |
| Files | 1–3 | 3–10 | 10–40 |
| Objective | Individual concept | Specific engineering problem | Complete scenario |
| Execution | Mostly static | Static or executable | Real code execution |
| Example | Missing await | Broken authentication flow | Order management system |

Hybrid structure matches weaknesses and available preparation time.

## 15. Question player interaction types

| Component | Purpose |
|---|---|
| Single-select | Identify root cause or correct fix |
| Multi-select | Identify multiple defects or risks |
| Line selection | Mark faulty or suspicious lines |
| Execution tracing | Predict variable and application state |
| Output prediction | Determine expected output |
| Ordering | Arrange debugging steps or execution flow |
| Multi-file viewer | Understand interconnected files |
| Diff review | Identify problems in proposed change |
| Patch evaluation | Accept, reject or modify AI patch |
| Structured explanation | Explain technical decisions |
| Editable workspace | Implement and test changes |
| Repository checkpoint | Record evidence from local execution |

Prioritize simpler interactions and component reuse in first release.

## 16. Standard challenge structure

```yaml
id: ts-order-service-001
contentVersion: 1
schemaVersion: 1
title: Broken Order Processing Service
language: typescript
framework: express
track: repo-lab
difficulty: intermediate
estimatedMinutes: 45
supportedModes: [guided, independent, simulation]
engineeringSkills: [comprehension, diagnosis, implementation, verification]
technicalConcepts: [async-await, error-handling, idempotency, regression-testing]
prerequisites: [javascript-promises, express-request-lifecycle]
provenance: original
stages: [understand, reproduce, fix, test, explain]
followUpIds: [ts-notification-service-002]
```

Also include behavior contracts, starter code, test fixtures, staged hints, reference solutions, grading rules, technical questions and relevant PrepStack notes. Schema supports static and executable repositories.

## 17. Progressive repository design

Example original TypeScript order management service:

1. Understand: trace request from controller to database.
2. Reproduce: run tests and reproduce duplicate orders.
3. Diagnose: identify underlying state-management issue.
4. Repair: implement correct fix.
5. Verify: write regression and edge-case tests.
6. Extend: implement order cancellation.
7. Review: evaluate an AI-generated patch.
8. Optimize: remove unnecessary repository operations.
9. Defend: explain correctness and architectural trade-offs.

Each stage has explicit requirements and acceptance criteria. Independent stages need appropriate repository snapshots rather than assuming earlier stages were completed correctly.

## 18. Difficulty calibration

| Attribute | Foundation | Intermediate | Advanced |
|---|---|---|---|
| Codebase | Small | Layered | Interconnected |
| Bugs | Localized | Cross-module | Interacting |
| Requirements | Explicit | Partially ambiguous | Evolving |
| Testing | Basic | Regression and integration | Complex scenarios |
| Design | Functions and modules | Service boundaries | Architectural trade-offs |
| Independence | Guided | Partially independent | Independent |
| Duration | 3–25 min | 25–60 min | 60–120 min |

Calibrate using actual completion patterns, hint usage and feedback, not simply file counts.

# PART V — CONTENT AUTHORING AND QUALITY

## 19. Content verification pipeline

1. Define precise behavior contract.
2. Create original buggy implementation with reproducible defects.
3. Verify initial failure using tests.
4. Validate reference solution against all required tests.
5. Validate structurally different correct alternative.
6. Reject hardcoded, incomplete and symptom-only fixes.
7. Create hints, explanations, debugging method and regression risks.
8. Create unfamiliar follow-up testing transfer in a new context.
9. Review accessibility, schema and version; publish only after relevant gates pass.

Preserve this strong element of v4.4.

## 20. Required teaching material

Explain what went wrong and why; how to independently discover it; why the fix works; why plausible alternatives fail; relevant edge cases; regression prevention; theoretical concepts; and what to practice next. Corrected code alone is insufficient.

## 21. Progressive hints

Example: Express endpoint reports success before order creation completes.

| Level | Hint |
|---|---|
| 1 | Start by reading the failing test and locating the request handler. |
| 2 | Trace how the request moves from the controller to the service. |
| 3 | Inspect whether the asynchronous repository operation completes before the response is returned. |
| 4 | The service returns before the repository promise has resolved. Investigate where awaiting the operation is necessary. |

Reveal one hint at a time, track count (0–4), allow resetting the example. Mentor selects hints by stage, selected module, failing test or structured answer. Do not represent authored responses as live generative AI.

## 22. Content versioning

Published versions are immutable. Material changes to defects, answers, requirements or grading rules require a new content version. Historical attempts retain original identifiers. Withdraw defective items until corrected.

# PART VI — ADAPTIVE INTELLIGENCE

## 23. Shared engineering competency model

| ID | Skill | Observable evidence |
|---|---|---|
| S01 | Comprehension | Explains code and execution flow |
| S02 | Reproduction | Reproduces failures before fixes |
| S03 | Investigation | Forms and tests hypotheses |
| S04 | Debugging | Identifies and repairs root causes |
| S05 | Implementation | Delivers correct new functionality |
| S06 | Testing | Verifies behavior and edge cases |
| S07 | Regression prevention | Preserves existing behavior |
| S08 | Code review | Identifies defects and maintainability risks |
| S09 | Refactoring | Improves structure without breaking behavior |
| S10 | Optimization | Improves measurable performance |
| S11 | AI engineering | Uses and verifies AI assistance appropriately |
| S12 | Design judgment | Makes and explains reasonable trade-offs |
| S13 | Communication | Explains technical decisions clearly |

Proposed taxonomy: map to v4.4 S1–S9 and existing PrepStack skills during audit, avoiding duplicate concepts.

## 24. Two-dimensional learner profile

| Engineering skills | Technical concepts |
|---|---|
| Comprehension, debugging, testing, implementation, code review, AI verification | JavaScript, promises, TypeScript, HTTP, databases, concurrency |

Distinguish a learner who understands JavaScript but struggles with debugging from one who knows debugging methods but lacks JavaScript knowledge. Preparation paths should differ.

## 25. Evidence model

| Field | Purpose |
|---|---|
| Skill ID | Engineering competency |
| Concept ID | Technical topic |
| Challenge version | Reproducibility |
| Result | Independent, guided, needed solution, incorrect |
| Difficulty | Performance context |
| Evidence source | Automated, structured answer, self-report, peer review |
| Practice mode | Guided, independent, simulation |
| Timestamp | Recency and retention |
| Follow-up status | Transfer to unfamiliar code |

Reuse existing result categories where appropriate.

## 26. Adaptive recommendation algorithm

```text
1. Retrieve learner goals and available time.
2. Retrieve recent skill and concept evidence.
3. Identify gaps with sufficient evidence.
4. Check prerequisite knowledge.
5. Select most relevant learning activity.
6. Match difficulty and estimated duration.
7. Exclude recently repeated exercises.
8. Prefer unfamiliar follow-up challenges.
9. Explain the recommendation.
10. Preview changes before modifying a saved plan.
```

| Evidence pattern | Recommendation |
|---|---|
| Insufficient evidence | Diagnostic |
| Weak prerequisite knowledge | Concept revision |
| Incorrect code tracing | Comprehension exercise |
| Repeated hint dependence | Guided exercise then unfamiliar practice |
| Correct fix but failed regression | Testing challenge |
| Repeated invalid AI acceptance | AI-patch review |
| Correct independent performance | More challenging unfamiliar exercise |
| Strong untimed but weak timed performance | Timed simulation |
| Unclear technical explanation | Technical defense |
| Previously mastered skill becoming stale | Retention exercise |

## 27. Example personalized journey

```mermaid
flowchart TD
 A[Candidate fails Express async task] --> B[Evidence suggests promises gap] --> C[Revise async/await and rejection] --> D[Short missing-await exercise] --> E[Fix unfamiliar notification service] --> F[Timed backend debugging task] --> G[Update recommendations]
```

This central loop distinguishes PrepStack from ordinary exercise catalogs.

## 28. Recommendation safeguards

Do not classify weakness after one isolated mistake. Account for insufficient evidence, language unfamiliarity, difficulty, recency and guided versus independent assessment. Configurable thresholds must be tested and calibrated through learner observations. No unsupported readiness percentage or automatic claim of interview success.

# PART VII — ASSESSMENT AND INTERVIEW SIMULATION

## 29. Evaluation architecture

| Dimension | Mechanism |
|---|---|
| Correctness | Automated test results |
| Comprehension | Structured questions and execution tracing |
| Investigation | Recorded hypotheses and evidence |
| Testing ability | Regression and faulty-implementation tests |
| Code quality | Linting, AST analysis and scenario rubrics |
| Performance | Controlled benchmarks and operation counts |
| AI verification | Curated patch evaluation |
| Design judgment | Structured scenario questions |
| Communication | Self-assessment or peer review |
| Time management | Session timestamps |

Clearly identify how each result was obtained.

## 30. Assessment rubric

| Level | Interpretation |
|---|---|
| Not assessed | Challenge does not evaluate skill |
| Insufficient evidence | Information does not support conclusion |
| Guided | Demonstrated with assistance |
| Independent | Demonstrated without substantial assistance |
| Robust | Correct reasoning and relevant edge cases |

Practice feedback categories, not hiring grades.

## 31. Flagship code comprehension round

Directly addresses the format described in the takeUforward announcement: multi-file repository, failing tests, configurable AI assistance and explanation under time constraints.

| Stage | Minutes |
|---|---:|
| Understand codebase | 8 |
| Investigate and debug | 17 |
| Implement or extend | 15 |
| Verify and review | 10 |
| Explain and defend | 10 |
| **Total** | **60** |

Final evaluation: correctness, engineering process, testing, AI judgment and technical explanation. Stage timings are suggested; overall time limit governs simulation.

## 32. Supported mock round templates

| Template | Duration | Focus |
|---|---:|---|
| Bug bash | 45 min | Reproduction, diagnosis and repair |
| Code comprehension | 60 min | Understanding and modifying unfamiliar code |
| AI-assisted coding | 60 min | Implementation and AI verification |
| Code review | 30 min | Defects, risks and design |
| Integration round | 60 min | APIs and service integration |
| Progressive coding | 90 min | Multiple evolving requirements |
| Backend machine coding | 120 min | Designing and implementing subsystem |

Launch smaller subset; expand as challenge bank matures.

## 33. Technical defense engine

Select follow-ups using completed stages, engineering skills, selected answers, known failing tests, modified files when available, design alternatives and conceptual weaknesses.

Example: candidate fixes duplicate payment issue. Ask why duplicate payment was possible. Strong reasoning leads to: would your solution work across multiple server instances? Incomplete reasoning leads to: what happens when the client retries a successful request?

Implement authored branching question graphs without an LLM. Free-text explanations receive reference answers and self-assessment rubrics unless suitable optional evaluation is available.

# PART VIII — AI SYSTEM WITHOUT PAID APIS

## 34. AI practice environments

| Environment | Implementation | Release |
|---|---|---|
| No AI | Independent engineering practice | Initial |
| Smart Mentor | Deterministic contextual hints | Initial |
| AI Patch Review | Authored correct and defective patches | Initial |
| Simulated AI | Curated responses selected by context | Later |
| Bring Your Own AI | External AI tools | Initial |
| Local AI | Optional locally running model | Conditional |
| Cloud LLM | Optional only if truly cost-controlled | Not required |

## 35. Simulated AI assistant

Eventually provide chat-style interface with scenario-specific response banks: correct suggestions, incomplete fixes, incorrect assumptions, nonexistent APIs, unnecessary refactoring and missing edge cases. Learners inspect, verify and explain acceptance decisions. Trains AI judgment without inference costs; explicitly label as simulation, not genuinely interactive generative AI.

## 36. AI architecture

```text
MentorProvider
├── RuleBasedMentor
├── SimulatedAssistant
├── ExternalAIReflection
└── OptionalLocalAIProvider
```

Provider interface permits expansion without making AI services essential. No paid API keys or automatic billing.

# PART IX — TECHNICAL ARCHITECTURE

## 37. Architecture overview

```mermaid
flowchart TD
 A[Existing PrepStack frontend] --> B[DebugLab: Learn · Practice · Simulate · Progress]
 B --> C[Question player · Repository labs · Interview engine]
 B --> D[Mentor engine · Challenge registry · Session manager]
 C --> E[Local execution: GitHub templates and learner IDE]
 D --> F[Isolated browser runtime: conditional]
 B --> G[Existing PrepStack backend: Auth · Attempts · Evidence · Recommendations]
 G --> H[Existing MongoDB / Mongoose database]
```

Remain a module within existing application. No dedicated execution microservice required.

## 38. Recommended technology stack

| Component | Proposed technology |
|---|---|
| Frontend | Reuse existing stack |
| Backend | Reuse existing stack |
| Database | Existing MongoDB |
| Validation | Existing Zod conventions |
| Static code highlighting | Lightweight code viewer |
| Advanced editor | Monaco, lazy-loaded |
| Local persistence | IndexedDB |
| Challenge content | Version-controlled JSON/YAML and source files |
| JavaScript testing | Node test runner / existing tooling |
| TypeScript testing | Vitest or equivalent |
| API integration tests | Supertest |
| Static analysis | TypeScript AST / ESLint |
| Browser execution | QuickJS WASM, conditional |
| Full Node.js browser runtime | WebContainers, conditional |
| Repository hosting | GitHub |
| Content CI | Eligible GitHub Actions |
| Java testing later | JUnit |

Confirm compatibility and current licensing before installation.

## 39. Execution strategy

1. **Static reasoning (first release):** no learner code execution; fast, mobile-compatible, low-cost.
2. **In-browser JS/TS sandbox (default for JS/TS if Phase 0/1 spike passes):** QuickJS WASM inside a locked `iframe` (`sandbox="allow-scripts"`, no `allow-same-origin`, or separate origin) for multi-file JS/TS and simulated Express `req`/`res` tests at ₹0 with zero cloning friction. WebContainers evaluated separately if full `npm test` in-browser is needed and license/isolation pass.
3. **Repository labs (optional "Open in VS Code" / Codespaces + guaranteed fallback):** GitHub templates executed in learner's local environment or Codespaces, and primary path later for Java/Spring Boot.

## 40. Browser execution workspace

Conceptual desktop workspace, not implemented:

```text
┌──────────────── DebugLab / Workspace ─────────────── 42:18 ┐
│ EXPLORER          │ service.ts           │ REQUIREMENTS   │
│ src/              │ import repo from     │ Order Service  │
│  controller.ts    │ './repository';      │ Stage 2 / 4    │
│  service.ts       │                      │ Fix duplicate  │
│  repository.ts    │ export async function│ order issue.   │
│  validator.ts     │ createOrder(input) { │ Preserve       │
│ tests/            │   // Validate order  │ behavior.      │
│  order.test.ts    │   return repo.save   │ SMART MENTOR   │
│ README.md         │     (input);         │ What happens   │
│ package.json      │ }                    │ on a retry?    │
│                   ├──────────────────────┤                │
│                   │ TESTS / CONSOLE / DIFF                │
│                   │ PASS creates valid order              │
│                   │ FAIL rejects duplicate order          │
│                   │ FAIL validates inventory              │
│                   │ 12 passed · 2 failed                  │
├───────────────────┴───────────────────────────────────────┤
│       Run tests          Review diff          Submit      │
└───────────────────────────────────────────────────────────┘
```

Required: file navigation, editing, testing, console output, instructions, hints, diff, session recovery, optional timing. Full terminal, arbitrary package installation, Git integration and advanced debugging tools are outside first browser-runtime scope.

## 41. Repository lab workflow

Open challenge → read scenario and requirements → create repository from template → clone and install pinned dependencies → reproduce failing tests → investigate, fix and write tests → submit structured checkpoint evidence → complete technical questions → review reference solution → receive adaptive recommendations.

Codespaces is optional, subject to learner allowances, never mandatory.

# PART X — DATA MODEL AND API DESIGN

## 42. Proposed backend models

| Model | Responsibility |
|---|---|
| `DebugLabProgress` | Per-user, per-item progress |
| `DebugLabAttempt` | Learning or simulation session |
| `DebugLabSkillEvidence` | Skill and concept observations |
| `DebugLabRecommendation` | Recommended activity, if persistence necessary |
| `DebugLabMockSession` | Composed interview session, if not covered by attempts |

Reuse existing models; not every logical model needs a separate collection. Choose physical schema after audit.

## 43. Core attempt structure

```typescript
interface DebugLabAttempt {
  attemptId: string;
  user: string;
  itemId: string;
  contentVersion: number;
  mode: "guided" | "independent" | "simulation";
  status: "started" | "completed" | "abandoned";
  startedAt: Date;
  completedAt?: Date;
  hintsUsed: number;
  evidenceSource: "automated" | "structured" | "self-reported" | "peer-reviewed";
  result?: string;
  skillEvidence: SkillEvidence[];
}
```

Illustrative contract, not finalized Mongoose schema. Enforce ownership, validate payloads, prevent duplicate submissions and derive progress from deduplicated evidence.

## 44. Proposed API endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | `/api/debuglab/catalog` | Challenge catalog |
| GET | `/api/debuglab/items/:id` | Public challenge definition |
| POST | `/api/debuglab/attempts` | Start attempt |
| PATCH | `/api/debuglab/attempts/:id` | Save permitted progress |
| POST | `/api/debuglab/attempts/:id/complete` | Complete attempt |
| GET | `/api/debuglab/progress` | Learning progress |
| GET | `/api/debuglab/skills` | Skill evidence |
| GET | `/api/debuglab/recommendations` | Personalized next activities |
| POST | `/api/debuglab/mock-sessions` | Start simulation |
| GET | `/api/debuglab/mock-sessions/:id` | Retrieve simulation state |

Follow existing route and response conventions. Avoid remote execution endpoint.

## 45. Persistence policy

| Data | Storage |
|---|---|
| Challenge definitions | Version-controlled content |
| Unsaved source code | IndexedDB |
| Browser repository snapshots | IndexedDB |
| Temporary console output | Local |
| Completed assessment results | Existing database |
| Skill evidence | Existing database |
| Private think-aloud notes | Bounded, disclosed storage |
| Reference solutions | Version-controlled repository or assets |

Retain v4.4 bounded history proposal as starting point. Finalize retention and limits before collecting data.

# PART XI — PROPOSED PROJECT STRUCTURE

## 46. Frontend

```text
client/src/features/debuglab/
├── pages/
│   ├── Dashboard
│   ├── Learn
│   ├── Practice
│   ├── Simulate
│   ├── Challenge
│   ├── Workspace
│   └── Report
├── components/
│   ├── question-player/
│   ├── code-viewer/
│   ├── diff-viewer/
│   ├── workspace/
│   ├── file-explorer/
│   ├── test-panel/
│   ├── mentor/
│   ├── interviewer/
│   ├── think-aloud/
│   └── skill-profile/
├── engines/
│   ├── evaluation/
│   ├── mentor/
│   ├── interview/
│   └── session/
├── runtime/
│   ├── adapters/
│   ├── virtual-fs/
│   ├── workers/
│   └── isolation/
├── hooks/
├── stores/
├── services/
├── persistence/
├── schemas/
├── types/
├── utils/
└── tests/
```

## 47. Backend

```text
server/src/modules/debuglab/
├── catalog/
├── attempts/
├── progress/
├── skills/
├── recommendations/
├── simulations/
├── models/
├── repositories/
├── services/
├── validators/
├── controllers/
├── routes/
├── types/
└── tests/
```

## 48. Content and authoring

```text
content/debuglab/
├── registry.json
├── schemas/
├── taxonomy/
├── javascript/
│   ├── comprehension/
│   ├── debugging/
│   ├── testing/
│   └── reviews/
├── typescript/
│   ├── comprehension/
│   ├── debugging/
│   ├── testing/
│   └── reviews/
├── repo-labs/
├── ai-patches/
├── optimization/
├── diagnostics/
├── follow-ups/
└── mock-rounds/

scripts/debuglab/
├── validate-content
├── verify-exercise
├── verify-reference
├── verify-alternatives
├── verify-wrong-fixes
└── build-manifest
```

Proposed logical structures: do not create all directories in advance or force unnecessary reorganization.

# PART XII — SECURITY, PRIVACY AND ZERO-COST POLICY

## 49. Security requirements

| Risk | Mandatory control |
|---|---|
| Arbitrary server-side execution | Never execute learner code on API server |
| Authenticated-origin access | Separate execution security boundary |
| Infinite loops | External watchdog and execution limits |
| Excessive memory | Runtime memory restrictions |
| Unauthorized network access | Network restrictions and isolation tests |
| Storage or cookie access | No shared authentication state |
| Forged runtime messages | Strict origin and message validation |
| Invalid output | Output limits and plain-text rendering |
| Duplicate submissions | Idempotency |
| Cross-user data access | Ownership checks |
| Client-side score manipulation | Label unverified results |

Web Worker alone is insufficient. Browser runtime must pass deployed v4.4 isolation spike across Chrome, Firefox and Safari.

## 50. Privacy requirements

- Owned records support existing account-deletion mechanisms.
- Private notes never used for analytics without appropriate new policy and consent.
- Idempotent attempt submissions.
- Validated byte limits for free text.
- Preserve parser-order and authentication rules.
- Work without Redis.
- Disclose stored information.
- Failed synchronization must never display successful save state.

## 51. Strict zero-cost operating policy

**Incremental budget: ₹0/month.** No dedicated execution servers, mandatory LLM APIs, paid editor licensing, mandatory Codespaces, additional database subscription or premium hosting upgrades. Existing equipment, internet and eligible free services assumed. No automatic paid upgrades.

Verify hosting allowances, database limits, CI quotas and commercial runtime terms before deployment. If free quota exhausted, gracefully degrade nonessential features instead of incurring unexpected bills. Unlimited usage at zero cost cannot be guaranteed.

# PART XIII — INITIAL CONTENT ROADMAP

## 52. JavaScript and TypeScript repository collection

| Repository | Core learning objective | Release target |
|---|---|---|
| Shopping cart | Business logic and state | First |
| Notification service | Promises and async errors | First |
| Order management API | Multi-file debugging and regression tests | First |
| Authentication service | Identity and authorization | Expansion |
| Product catalog | Pagination and queries | Expansion |
| Payment simulator | Idempotency | Expansion |
| Inventory reservation | Concurrency | Expansion |
| Webhook service | Retries and reliability | Expansion |
| Cache service | TTL and invalidation | Expansion |
| External API aggregator | Integration | Expansion |
| Event processor | Ordering and duplication | Advanced |
| Background job service | Recovery | Advanced |
| Analytics service | Performance | Advanced |
| Booking service | Consistency | Advanced |
| Rate limiter | Algorithmic engineering | Advanced |

Original or appropriately licensed and credited repositories only.

## 53. Release content targets

| Content | Internal alpha | Public MVP | Mature JS/TS release |
|---|---:|---:|---:|
| Static exercises | 10 | 24 | 100 |
| Repository labs | 1 | 3 | 15 |
| Code review items | 2 | 4 | 24 |
| AI-patch items | 2 | 4 | 24 |
| Optimization items | 2 | 4 | 20 |
| Mock rounds | 1 | 2 | 8 |

Diagnostic sets and unfamiliar follow-ups are separate where required, so authoring workload exceeds headline counts. Targets, not release promises; quality gates take precedence.

# PART XIV — IMPLEMENTATION PHASES

## 54. Complete development roadmap

Indicative 12-week schedule, five focused development days per week:

| Workstream | Weeks |
|---|---|
| Audit and contracts | 1 |
| Core question player | 2–3 |
| Adaptive foundation | 3–4 |
| JS repository labs | 4–5 |
| TS content and labs | 5–6 |
| Review and AI verification | 6–7 |
| Simulation engine | 8–9 |
| Pilot and hardening | 9–11 |
| Public MVP release | 12 |
| Early browser runner spike (QuickJS + WebContainers check) | 1–2 |

Overlaps represent sequencing possibilities, not parallel staffing commitments. If the early browser spike fails security/licensing, local GitHub repos remain the guaranteed fallback so MVP is never blocked. Solo development and content verification require revising estimates after first phase.

## 55. Phase 0 — Architecture audit, contracts & browser spike

**3–5 working days (plus max 3–5 days for browser spike).** Inspect modules, routes, database models, review system, adaptive logic, authentication, account deletion, hosting and dependencies. Finalize challenge schema, evidence model, skill mapping, integration contracts, privacy policy and initial content specifications. Run the **QuickJS WASM isolation spike** (`iframe` without `allow-same-origin` / separate origin, memory & timeout limits, multi-file JS/TS + mock Express tests) and separately check **WebContainers** licensing & `COOP/COEP` rules.

**Exit:** Reviewed architecture decisions and validated schema; no parallel adaptive system or incompatible model.

## 56. Phase 1 — Static learning foundation

**7–10 working days.** Catalog, question player, code viewer, answer formats, hints, solutions, progress, initial diagnostics and first verified JS/TS exercises.

**Exit:** Learner completes verified challenge and receives meaningful feedback.

## 57. Phase 2 — Adaptive foundation

**5–7 working days.** Skill evidence, concept mappings, diagnostic interpretation, recommendation rules, note integration, unfamiliar follow-ups and plan preview support.

**Exit:** Different weaknesses produce different explainable recommendations. Required in internal alpha, not postponed.

## 58. Phase 3 — Real repository labs

**7–10 working days.** JS/TS Express templates, failing tests, regression tasks, authoring verification scripts, setup instructions, checkpoints and post-mortems.

**Exit:** First lab reproducible in supported local environments with verified alternative solutions. Release internal alpha after phases 1–3 and essential security gates pass.

## 59. Phase 4 — Code review, optimization and AI verification

**5–7 working days.** Reusable diff review, patch evaluation, optimization questions, contextual mentor rules and adaptive recommendations.

**Exit:** Correct, partial and incorrect patches distinguishable through verified grading rules.

## 60. Phase 5 — Interview simulation

**5–8 working days.** Configurable timers, templates, stages, think-aloud logs, technical defense graphs and reports.

**Exit:** Full comprehension or bug-bash simulation without paid services.

## 61. Phase 6 — Usability validation and release

**5–8 development days plus 2–4 week observation window.** Recruit small group, observe sessions, review diagnostics, investigate setup friction and fix defects.

**Exit:** Public MVP passes checklist; usability problems addressed or documented.

## 62. Phase 7 — Full Node.js / Monaco Workspace Expansion (Conditional)

**Only if Phase 0/1 spike or learner feedback justifies it.** If QuickJS WASM already handles JS/TS labs smoothly, keep it lightweight; only add lazy-loaded Monaco or WebContainers if security, licensing (`₹0`), and `COOP/COEP` isolation are verified. Local GitHub repos remain the fallback.

## 63. Phase 8 — Java and Spring Boot

Begin after JS/TS content, architecture and UX stabilize. Java comprehension, debugging, collections, concurrency, Spring Boot repos, JUnit and framework-specific interviews. Reuse adaptive engine and contracts.

# PART XV — MVP SCOPE CONTROL

## 64. Mandatory public MVP capabilities

- [ ] JavaScript and TypeScript challenges
- [ ] Verified question schemas
- [ ] Reusable question player
- [ ] Progressive hints and post-mortems
- [ ] Diagnostic A/B sets
- [ ] Unfamiliar follow-up exercises
- [ ] Three original repository labs
- [ ] Regression testing tasks
- [ ] Code review exercises
- [ ] AI-patch verification
- [ ] Engineering skill evidence
- [ ] Adaptive recommendations
- [ ] Two mock interview scenarios
- [ ] Technical defense questions
- [ ] PrepStack plan and review integration
- [ ] Privacy and account deletion
- [ ] Idempotency and ownership tests
- [ ] Zero-cost deployment validation

Planning checklist only; no completion verified.

## 65. Explicitly outside initial MVP

| Feature | Reason |
|---|---|
| Full cloud IDE | High complexity |
| Dedicated execution servers | Cost and security |
| Arbitrary GitHub imports | Security and runtime compatibility |
| Mandatory live generative AI | Cost |
| Java and Spring Boot | Second language release |
| Python and C++ | Deferred |
| Voice interviews | Additional complexity |
| Multiplayer coding | Not essential |
| Verified certifications | Requires trustworthy assessment |
| Competitive leaderboards | Client-side results unverified |
| Custom ML models | Insufficient training evidence |
| Advanced Git workflows | Not necessary initially |
| Full frontend engineering curriculum | Backend-first scope |

# PART XVI — VALIDATION AND SUCCESS METRICS

## 66. Learning effectiveness

| Metric | Purpose |
|---|---|
| First challenge completion | Onboarding quality |
| Completion rate by track | Challenge usability |
| Unfamiliar follow-up success | Transfer of learning |
| Diagnostic A/B improvement | Observed skill changes |
| Hint usage over time | Learning independence |
| Regression-test success | Verification capability |
| Recommendation acceptance | Relevance |
| Return sessions | Engagement |
| Content defect reports | Exercise quality |
| Setup failure rate | Repository lab friction |
| Infrastructure expenditure | Zero-cost compliance |

## 67. Pilot design

Recruit 8–15 learners, mixture of freshers and developers familiar with initial stack. Observe at least three complete sessions where possible. Collect diagnostics, practice results, unfamiliar follow-up performance, mock experiences and voluntary feedback. Usability and learning-friction check, not statistical proof or guarantee.

## 68. Release gates

- [ ] All shipped exercises verified against behavior contracts.
- [ ] Relevant reference and alternative implementations tested.
- [ ] Incorrect fixes rejected by appropriate tests.
- [ ] Ownership, deletion and idempotency tests pass.
- [ ] Adaptive recommendation rules tested.
- [ ] Keyboard accessibility and mobile reading verified.
- [ ] Privacy and retention disclosed.
- [ ] No mandatory paid infrastructure.
- [ ] Browser isolation verified if execution released.
- [ ] Known content and technical limitations documented.

# PART XVII — RESEARCH AND MAINTENANCE

## 69. Research sources to maintain

Initially the solo author maintains dated research notes.

| Source | Purpose |
|---|---|
| [HackerRank Interview Documentation](https://support.hackerrank.com/) | Assessment workflows |
| [CoderPad](https://coderpad.io/) | Multi-file and AI-enabled interviews |
| [CodeSignal](https://support.codesignal.com/) | Progressive project assessments |
| [Interview Cake](https://www.interviewcake.com/ai-coding-interview-practice) | Practical challenge structures |
| [InterviewBench](https://github.com/Samiur-UTI/interviewbench) | Open-source assessment architecture |
| [Google Engineering Practices](https://google.github.io/eng-practices/) | Code review and engineering standards |
| [Node.js Documentation](https://nodejs.org/docs/latest/api/) | Runtime behavior |
| [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | Language correctness |
| [Express Documentation](https://expressjs.com/) | Framework behavior |
| [QuickJS Emscripten](https://github.com/justjake/quickjs-emscripten) | Browser execution research |
| [WebContainers Documentation](https://webcontainers.io/) | Full Node.js browser runtime |

Company-specific reports remain evidence-labeled official, press or candidate-reported. Refresh research periodically and before public hiring claims.

## 70. Ongoing maintenance

Each content release includes schema validation, automated content tests, dependency review, original-content checks, difficulty calibration and learner feedback review. Withdraw and re-version defective challenges without losing historical evidence.

# PART XVIII — FINAL EXECUTION STRATEGY

## 71. Confirmed decisions

| Decision | Direction |
|---|---|
| Product name | PrepStack DebugLab |
| Vision | Interview-first, engineering-driven |
| Specialization | Backend first |
| Initial languages | JavaScript and TypeScript |
| Next language | Java |
| Curriculum | Twelve engineering pillars |
| Challenge structure | Hybrid |
| Learning experience | Learn, Practice, Simulate |
| Adaptiveness | Evidence-based and deterministic |
| Repository execution | In-browser JS/TS (QuickJS spike-gated) + optional Local/Codespaces |
| Browser execution | Phase 0/1 spike-gated, isolated origin/sandbox |
| AI assistance | No mandatory paid APIs |
| Evaluation | Observable skill evidence |
| Architecture | Existing PrepStack integration |
| Infrastructure budget | ₹0 |
| Content policy | Verified original exercises |
| Development approach | Incremental, release-gated |

## 72. Immediate first ten implementation tasks

1. Audit existing PrepStack repository.
2. Run 3–5 day QuickJS WASM isolation spike (+ WebContainers license/COOP-COEP check).
3. Review and map existing skill and review models.
4. Finalize versioned challenge schema, attempt and evidence contracts.
5. Build content registry and validation scripts.
6. Author and verify first JavaScript debugging exercise.
7. Build reusable question player (plus lightweight in-browser Run Tests if spike passes).
8. Add progress persistence and adaptive recommendations.
9. Author first real Express repository lab (with browser harness if spike passed, plus GitHub/Codespaces).
10. Complete first end-to-end learner journey.

Do not start with Monaco or an AI chatbot. First milestone: complete working adaptive journey with one thoroughly verified exercise (and passing isolation spike if in-browser execution is enabled).

## 73. Definition of ultimate product

```mermaid
flowchart TD
 A[Understand unfamiliar software] --> B[Diagnose real engineering problems] --> C[Implement correct solutions] --> D[Verify and prevent regressions] --> E[Review and improve code] --> F[Use AI critically] --> G[Defend technical decisions] --> H[Perform under interview conditions] --> I[Better-prepared software engineers]
```

Demonstrated competence through unfamiliar practical assessments.

## 74. Remaining verification before implementation

| Item | Status |
|---|---|
| Actual PrepStack source architecture | Requires audit |
| Existing adaptive algorithm and models | Requires audit |
| Current dependency compatibility | Requires verification |
| Hosting and database quotas | Requires verification |
| Browser runtime security and licensing | Requires technical spike |
| Difficulty and recommendation thresholds | Requires calibration |
| Development estimates | Preliminary |
| Content counts | Proposed targets |
| Competitor superiority | Not established through comparative user testing |

No repository modifications or implementation files have been made. Adopt this proposed master plan, audit actual codebase, resolve remaining decisions, then finalize repository-specific specification. Preserve earlier plans as historical references.

**Priority:** build one of the most useful, realistic and personalized practical engineering preparation experiences possible, free for learners and sustainable for the developer — not simply the largest debugging platform.

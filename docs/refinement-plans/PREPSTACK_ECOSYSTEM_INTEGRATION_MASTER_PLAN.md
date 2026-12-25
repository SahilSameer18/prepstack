# PrepStack — Ecosystem Integration Master Plan

## Consolidated authority and approval boundary

**Projects scope reconciliation:** the standalone Quick Idea/Blueprint slice does not require workspace tracking, GitHub monitoring, milestone imports or evidence synchronisation. Prior workspace/import designs remain deferred research, not deleted scope or working functionality. Existing saved ideas, contextual links and role-roadmap project tasks remain supported. Any later workspace/import slice needs an explicit phase-entry decision and its own acceptance checks; it cannot become a dependency of the standalone generator.

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Version:** 1.0 | **Date:** 25 December 2026
**Status:** Owner-approved documentation consolidation; detailed educational standard, screens and implementation remain proposed.
**Placement:** Cross-phase coordination companion; main delivery Phase 10D, final validation Phase 15.
**Repository baseline:** `ff3468552bb18aa31af689c638e8be3ad1c1fdd5` (previous ecosystem audit). Local work may be newer.

## 1. Executive decision

Build one cohesive product, not one tightly coupled system. Each module must remain useful independently within its existing access policy. Connect modules only where a genuine learner need warrants it. Share infrastructure and verified identities, not every module's internal state. Sophisticated engineering underneath; effortless simplicity on the surface.

This is a coordination document for the original 16 phases (0–15), not a seventeenth phase, a new product roadmap or authorization to rewrite the application. The owner has endorsed clean integration and separation, deferred major My Plan work to 10D, narrowed Project Ideas to a standalone idea/blueprint experience, and skipped separate DSA Sheets and Behavioral & HR audits. Skipping audits does not remove those modules or their existing roadmap commitments.

## 2. Research and evidence

### External research consulted on 25 December 2026

| Source | Relevant principle | PrepStack application |
|---|---|---|
| [Fowler site: Linking Modular Architecture to Development Teams](https://martinfowler.com/articles/linking-modular-arch.html) | Boundaries need continuing enforcement as products evolve. | Explicit module interfaces and dependency tests. |
| [Microsoft: Architectural principles](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles) | Bounded contexts own their models and communicate through interfaces. | Keep domain ownership even in one deployment. |
| [Fowler: Microservice Trade-Offs](https://martinfowler.com/articles/microservice-trade-offs.html) | Distribution introduces consistency and operational costs; monoliths can have strong boundaries. | Retain React/Express/MongoDB/Redis; no new services by default. |
| [Fowler: How to break a Monolith into Microservices](https://martinfowler.com/articles/break-monolith-into-microservices.html) | Overly granular decomposition creates coordination overhead. | Organize around capabilities, not CRUD entities. |
| [Microsoft: Domain events](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-events-design-implementation) | Committed changes and their downstream notifications require explicit consistency handling. | Prefer existing transactions; durable delivery only when justified. |
| [1EdTech Caliper Analytics](https://www.1edtech.org/standards/caliper) and [metric profiles](https://www.1edtech.org/specs/caliper/caliper-metric-profiles-common-explanations) | A common vocabulary can describe different learning interactions. | Distinguish reading, assessment and practice; reuse existing evidence contracts. |

These sources support architectural choices, not claims that PrepStack conforms to a standard or that the proposed design improves learning outcomes. No Caliper implementation, external learning record store, microservice migration or new framework is required. Competitor and learner research in existing direction documents remains relevant; no new competitor hands-on comparison was performed for this file.

### Repository and prior audit evidence

Inspect the pinned [repository](https://github.com/SahilSameer18/prepstack/tree/ff3468552bb18aa31af689c638e8be3ad1c1fdd5), `direction/whole/PREPSTACK_MASTER_ROADMAP.md`, `MODULE_IMPLEMENTATION_PLANS.md`, `PREPSTACK_PRODUCT_CHARTER.md`, `UPGRADE_PROTECTION_POLICY.md`, `CONTENT_UPGRADE_MASTER_PLAN_V2.md`, `direction/module/`, `BUILD_CHECKLIST.md`, `PROJECT_STATUS.md`, `TESTING.md`, `docs/ENGINEERING.md`, `docs/HANDOFF.md` and repository agent instructions before implementation. Earlier audit findings below are baseline observations, not fresh test results.

| ID | Baseline finding | Required action |
|---|---|---|
| E01 | Phase 2A pilot had 3 canonical skills; Analyzer catalog had 120 and no exact ID matches. | Verify counts; map semantics, not strings. |
| E02 | 467 CS Notes topics; only 3 directly mapped to shared skills. | Expand reviewed mappings in released batches. |
| E03 | Evidence service existed without live module producers in inspected revision. | Add one producer pilot and verify before rollout. |
| E04 | Historical correction may validate against current activity version. | Reproduce and preserve historical version semantics. |
| E05 | Five sheet seeds: 1,276 per-sheet normalized counts vs 1,015 unique normalized links; earlier raw entry count 1,302. | Reproduce definitions; separate sheet progress from unique problems. URLs are not proven universal problem identities. |
| E06 | Dashboard embeds My Plan; multiple link resolvers. | One canonical workspace and shared destination contract. |
| E07 | Earlier audit identified potential budget bypass on fallback when providers exhausted. | Reproduce with mocked budgets; fail closed for generation. |
| E08 | Prior planner tests found capacity and multipart assistance issues. | Reproduce and fix as maintenance or 10D gate. |
| E09 | Remote checklist had 8.1 complete and 8.2 next. | Inspect local state; never roll back newer 8.2/8.3 work. |

## 3. Ecosystem constitution — mandatory

1. Independence before integration: no forced plan, resume upload or AI use for ordinary learning.
2. Simplicity before feature quantity: one obvious next action, optional deeper detail.
3. Shared contracts before direct dependencies: use narrow interfaces and stable IDs.
4. One authoritative owner per responsibility: one scheduler, one evidence authority, one provider budget authority.
5. Optional handoffs instead of forced workflows: preview and confirm consequential changes.
6. Genuine evidence instead of artificial progress: no mastery inferred from opening content or generating a project idea.
7. Graceful degradation: optional module failures must not disable unrelated core learning.
8. No unnecessary costs: no paid fallback, background AI or infrastructure without explicit approval.
9. Preserve data and functionality: additive migration, compatibility, ownership and rollback.
10. Integrate only for measurable value: require a user problem, acceptance criteria and a reason not to use a simpler link.

Independence means independent product use, not bypassing existing authentication or shared infrastructure. A shared database outage can still affect multiple modules; do not promise physical failure isolation that the deployment cannot provide.

## 4. Ownership and module boundaries

| Owner | Owns | Does not own |
|---|---|---|
| Roadmaps | Ordered curriculum, prerequisites, resources and milestones | Daily scheduling, mastery inference |
| CS Notes | Reviewed explanations, examples and checks | Global skill scores, planning |
| DSA Thinking | Pattern reasoning, traces and reasoning practice | Sheet progress or scheduling |
| DSA Sheets | Sheet membership and problem practice status | Universal mastery, second planner |
| SQL / LLD / Machine Coding | Their authored practice and assessment criteria | Global progress semantics |
| JS/TS and Backend curricula | Reviewed concepts and implementation exercises | Separate schedules or skill identities for equivalent concepts |
| Role Analyzer | Job requirements, resume evidence and suggested next actions | Hiring probability, verified competence, schedule writes |
| Project Ideas | Ideas, blueprints, saved history, export | Project management, GitHub tracking, milestone scheduling |
| Resume Guide | General resume education, YOE examples, templates and exercises | Job-specific scoring, private resume archive |
| Behavioral & HR | Authored questions, examples and approved story practice | Fabricated stories, universal readiness score |
| DebugLab | Debugging exercises and scoped evaluation | Planner or generic skill mastery |
| Interview Simulations | Interview sessions, rubrics and feedback | Employer-confirmed questions, global readiness score |
| My Plan | Goals, schedule, time capacity, revision, recovery, confirmed adaptations | Curriculum authoring, report scoring |
| Dashboard | Read-only overview, recent activity, next-action projection, saved work links | Scheduler, independent recommendation engine |
| Knowledge Engine | Published-content retrieval, grounded help and discovery | Curriculum ownership, assessment answers, private resume corpus |
| Shared catalog | Stable content/activity/skill identities, aliases and reviewed mappings | User progress or schedule decisions |
| Evidence service | Validated observations, corrections, provenance and replay | Producer-specific assessment logic or autonomous scheduling |
| Auth/account | Identity, sessions, authorization and deletion coordination | Learning decisions |
| AI gateway/budget | Provider policy, reservation, retry, timeout, quota and fallback | Domain-specific prompts and product decisions |

## 5. Three integration levels and approval gate

- L1 shared foundation: identity, authentication, evidence and AI policy where relevant. Do not require every module to emit evidence.
- L2 contextual navigation: exact links and optional context presets. No cross-module writes. Prefer this when sufficient.
- L3 functional handoff: explicit proposal and owner-controlled mutation. Use only for a demonstrated need, e.g. importing selected Analyzer gaps into My Plan.

Every new connection needs an integration record: user problem; source and target owners; minimum data; level; authorization and consent; failure behavior; version compatibility; estimated effort and cost; test; measurable benefit; rollback. All five checks must pass: genuine problem, simpler journey, independent use, preserved ownership, no unnecessary costs. Otherwise reject or defer. Owner approval is needed for new persistent personal data, major scope expansion, paid infrastructure or automated consequential actions.

## 6. Approved connection matrix

| Source → destination | Level / disposition | Boundary |
|---|---|---|
| Roadmaps → Notes / Thinking / reviewed practice | L2 essential where relevant | Exact published destination; no fabricated links |
| Roadmaps → My Plan | L3 optional | Scope and effort preview; planner owns schedule |
| Notes → Ask | L2 optional | Published section context only |
| Thinking → Sheets | L2 essential where mapped | Practice links; no automatic solved credit |
| Analyzer → Resume Guide | L2 optional | General guidance; no raw resume transfer |
| Analyzer → Project Ideas | L2 optional | Selected skill/stack preset only |
| Analyzer → My Plan | L3 optional | User-selected gaps, preview, confirm |
| Resume Guide → Analyzer | L2 optional | Separate consent for resume processing |
| Project Ideas → My Plan / GitHub / evidence | Deferred | No workspace, tracking or automatic credit |
| DebugLab / Simulations → Evidence | L1 gated | Actual scoped assessment, provenance and assistance |
| DebugLab / Simulations → My Plan | L3 optional | Released activities only |
| Dashboard → My Plan | L2 essential | Canonical next action; no second workspace |
| Dashboard → saved work / learning | L2 | Owner-scoped summaries and deep links |
| Knowledge → study | L2 optional | Contextual help, assessment policy enforced |
| Knowledge → schedule mutation | Excluded | No direct writes; future explicit proposal only if approved |
| All meaningful curricula → catalog | L1 progressive | Reviewed mappings; no forced one-to-one mapping |

Unlisted connections are not automatically authorized. The graph of module dependencies must remain acyclic; a contextual navigation link in both directions does not imply a runtime dependency cycle.

## 7. Technical architecture

Keep the existing modular monolith. React views use feature APIs and common UI primitives; Express modules expose narrow application interfaces; MongoDB collections retain logical owners; Redis supports existing cache, locks and budget mechanisms. No direct writes into another module's private collections. Avoid deep imports of private internals. Do not turn `shared` into a dumping ground for domain logic.

Extend the existing allowlisted dependency map in server/test/architecture.test.js using current conventions. Start with a lightweight static import check and contract tests rather than a new framework. Existing exceptions are documented and reduced incrementally. A read projection may aggregate bounded owner-scoped results, but cannot become a second source of truth. Do not require a separate graph database, Kafka, microservices, second RAG stack, orchestration framework or paid observability platform.

Prefer synchronous in-process owner interfaces for simple reads and atomic operations. For durable cross-module side effects, reuse existing transactions where supported; if asynchronous delivery is justified, persist an outbox alongside the committed write, process idempotently, bound retries, surface failed delivery and reconcile. Never emit a successful completion before the authoritative write commits. Do not claim exactly-once delivery; ensure duplicate-safe effects. No new queue/broker until a measured need and owner approval.

## 8. Canonical identity and skill graph

Reuse Phase 2A contracts. Distinguish concept, skill, content, activity, version, provider-specific identifier and learner observation. Keep permanent IDs and legacy aliases. Titles and URLs are display/destination data, not durable identities. Map Analyzer aliases to canonical skills through reviewed relations: exact, broader, narrower, related, unresolved. Only exact reviewed equivalence can support deduplication; a related skill does not imply completion. Preserve original Analyzer report snapshots.

Pilot database indexing, transactions and sliding window (subject to existing catalog review). A concept may link to a Notes explanation, roadmap milestone, SQL exercise and debugging task. Each has distinct objectives and activity IDs. Express and Spring Boot implementations remain distinct even when they teach REST. Expand by released curriculum batch, not by inventing hundreds of unreviewed skills. Track mapped/unmapped/ambiguous references and review provenance. Never infer mastery from graph connectivity.

For DSA, retain sheet-specific membership and legacy progress. Verify normalized URL equivalence with provider/problem IDs where possible. Report sheet completions and unique problems separately. Do not merge uncertain identities or silently alter historical streaks.

## 9. Evidence and progress contract

Extend existing schema only after inspecting it. Illustrative logical fields (not a replacement schema): owner ID, producer, stable activity ID, activity version, skill references, observation type, assistance level, rubric/version, outcome, provenance, occurred/recorded timestamps, idempotency key, correction reference. Server derives owner and validates producer authorization; clients cannot self-assert verified assessment results.

| Observation | Permitted interpretation |
|---|---|
| Opened/read | Exposure, not competence |
| Marked complete | Self-reported completion |
| Correct recall check | Scoped recall |
| Hint-assisted solution | Assisted practice |
| Independently evaluated solution | Evidence for evaluated criteria only |
| Independent new variation | Scoped transfer evidence |
| Technical explanation | Scoped defense evidence |
| Resume claim / generated idea | Not verified learning evidence |
| Legacy unknown | Unknown, not independent success or failure |

Keep producer rubrics separate and versioned. No universal mastery percentage. Validate replay and corrections against the historical activity version, not only current publication. Preserve original records and append correction/retraction semantics according to existing contract. Duplicate delivery must not duplicate credit; conflicting payload under same idempotency key must be rejected. Handle late events deterministically. Account deletion must include evidence, projections and pending delivery; prevent replay from recreating deleted records.

Pilot one released activity producer first; compare module status and evidence after success, retry, correction, version change and deletion. Add producers incrementally. Do not backfill independent competence from old completion flags.

## 10. Navigation, study and user experience

Keep global discovery separate from personal Dashboard. Proposed navigation My Plan / Learn / Practice / Career with search and profile; expose released destinations only. Preserve old routes, deep links and browser behavior. Use common terminology, readable explanations, one primary action where appropriate, progressive disclosure, keyboard and mobile access, reduced motion, consistent loading/error/empty states. No forced tour. Every screen answers where am I, what can I do, what next?

Create a shared destination resolver using existing content references: published, unavailable, retired, unauthorized or unresolved. Never route to a generic homepage while claiming an exact lesson. Provide honest fallback and return context; validate internal destinations, reject unsafe redirects. Knowledge search must ignore stale responses and enforce publication/access policy. Contextual help cannot expose hidden assessment answers; assistance must be reflected in evidence where applicable.

Today remains sacred: tasks, time and one Start action. Dashboard shows next action, recent learning, meaningful scoped progress and saved work; no duplicate embedded study workspace by default. Missing/unavailable data is not zero. New users get guidance even if unrelated reports fail. No background AI for greetings or charts. Preserve old tab links through compatible redirects or views.

## 11. My Plan handoff and capacity

My Plan is the only scheduler. Other modules submit selected, minimal activity references and rationale. Planner validates availability, prerequisites, duplicates, scope, capacity and protected history. Preview includes added/removed/moved work, time, deadline implications, revision impact and deferred items. Confirmation must bind to the preview and current plan version; stale preview requires regeneration. Idempotent confirmation and ownership checks are mandatory. No silent plan mutations from AI, dashboard or evidence producers.

Preserve deterministic scheduling, revision and recovery. Reproduce earlier issues: completed minutes omitted from recovery capacity, move onto overfull day, assisted multipart work treated as independent. Fix critical correctness early if authorized; major redesign remains 10D. No schedule imports from Project Ideas in initial 10B. Role Analyzer imports only selected confirmed gaps. Evidence informs bounded proposals; no autonomous mastery or workload changes. If plan absent, allow standalone activity; if paused, offer resume/review rather than silently activating.

## 12. AI, privacy and free-tier safeguards

One budget authority across generation providers; preserve separate embedding budget if already required but reconcile under common policy. Reserve atomically before provider call; retries and fallbacks consume permitted budget. On exhaustion or uncertain Redis coordination, fail closed for paid-risk generation; provide authored or extractive alternatives. Cache hits should not require generation allowance where policy permits. Use bounded deadlines, concurrency, request sizes, circuit breakers and safe logs. No background generation on page entry. No paid fallback or billing changes. Free quotas can change; validate current limits before release, never promise unlimited free usage.

Public knowledge corpus contains reviewed public material only. Raw resumes, job descriptions, private stories, project notes and private assessment artifacts must not enter it. Minimize context, honor consent and retention, redact sensitive data, enforce owner scope on every read/write/cache key. Clear user-scoped client state on logout/account switch. Do not access unrelated accounts, repositories or secrets. Use isolated fixtures, not production personal records, for tests. Preserve deletion and recovery policies.

## 13. Reconciliation of corrective documents

The following documents remain companions. This coordination plan resolves integration conflicts only; it does not silently replace their curriculum or feature requirements.

| Companion | Preserve | Integration resolution |
|---|---|---|
| `CS_NOTES_FIX_PLAN.md` | Teaching quality, IDs, checks | Exact destinations; no forced planner or mastery |
| `dsa thinking fix.md` | Reasoning-first lessons and Java practice | Sheet links and scoped evidence; no duplicate progress |
| `ROADMAP_UX_REFINEMENT.md` | Ordered learning path, resources | One list/graph data model; optional planner |
| `MY_PLAN_FLAGSHIP_FIX_PLAN.md` | Capacity, recovery, evidence, Today | Major work 10D; defer project milestone imports |
| `GLOBAL_NAVIGATION_ONBOARDING_DASHBOARD_FIX.md` | Discovery, onboarding, shared UI | Dashboard v2 owns personal overview; 9/10C/10D boundaries |
| `KNOWLEDGE_ENGINE_ASK_FIX_PLAN.md` | Grounded search, excerpts, safeguards | No schedule writes or private corpus; assessment policy |
| `AI_PROJECT_IDEA_GENERATION_FIX_PLAN.md` | Validity, privacy, free fallback | Revised plan takes precedence on conflicting scope |
| `AI_PROJECT_IDEAS_V2_REVISED_PLAN.md` | Quick Idea, Blueprint, saved/export | No workspace, tracking, GitHub verification or milestone scheduling initially |
| `ROLE_ANALYZER_V2_FIX_PLAN.md` | Evidence clarity, truthful advice | Optional selected gaps; no verified competence inference |
| `DASHBOARD_V2_FIX_PLAN.md` | Overview, saved work, continue action | No second planner or project milestone tracking |
| `RESUME_GUIDE_V2_FIX_PLAN.md` | YOE examples, templates, evidence toolkit | Standalone free education; optional Analyzer link |

Authority: explicit owner decisions and protection/security rules govern; original master roadmap remains phase authority; this plan coordinates interfaces; module companions govern their approved feature details. Where instructions conflict beyond these recorded decisions, stop the affected work and request clarification. Do not overwrite original files or claim all proposals approved. Earlier Project Workspace research is retained for a possible separately approved later decision.

## 14. Phase placement and execution gates

Preserve owner-approved execution order 8 → 7 → 5 → 6 and existing later dependencies. The earlier CS Notes, DSA Thinking and Roadmap corrective sequence is retained; reconcile with local progress before scheduling. Do not restart completed work. The following are integration work packages, not new numbered master phases.

| Phase | Integration deliverable / exit |
|---|---|
| 0–2A | Preserve baseline, registry, aliases, evidence and auth contracts; verify historical corrections and budget controls |
| 3 | Notes teaching refinement and exact published destinations |
| 4 | Thinking refinement and verified practice references |
| 8 / 8A | One roadmap data model; exact activities, planner compatibility, list/graph parity |
| 7 | Resume Guide examples/templates and existing career content; no mandatory Analyzer |
| 5–6 | SQL/LLD activities with stable IDs and scoped assessment contracts |
| 9 | Shared learning UI and navigation; no broad unapproved homepage rewrite |
| 10A | Analyzer mapping, evidence semantics, selected-gap import and independent evaluation |
| 10B | Standalone Project Ideas/Blueprint; preserve history and exports |
| 10C | Grounded discovery, context policy, search and retrieval evaluation |
| 10D | Main integration: evidence producers, My Plan, Dashboard, capacity, recovery and optional handoffs |
| 11/11A | DebugLab uses released activity/evidence contracts |
| 12/12A | Simulations use scoped rubrics and same contracts |
| 13 | JS/TS curriculum uses shared learning structure |
| 14 | Backend curriculum uses shared learning structure |
| 15 | End-to-end ecosystem validation, learner pilot and release decision |

### Work packages

- EI-R0 baseline (1–3 focused days): inspect local HEAD, dirty state, agent rules, existing tests and all companions; record dependency map, source paths, baseline metrics and known failures.
- EI-R1 correctness (3–7 days estimate): reproduce E04/E07/E08, fix approved critical defects with tests; no broad redesign.
- EI-R2 contracts (4–8 days estimate): identity mappings, destination resolver, ownership interfaces, compatibility tests and one evidence pilot. Deliver incrementally within relevant phases.
- EI-R3 released module adapters: per-phase estimates after inventory; only verified destinations and approved connections.
- EI-R4 Phase 10D: follow My Plan and Dashboard work packages, reconcile evidence and capacity, pilot before broad rollout. Estimate after R0–R3; do not add duplicate estimates to existing plans.
- EI-R5 Phase 15: full regression, cost/failure checks, learner validation and release decision.

Timeboxes are planning proposals, not commitments or evidence of completed work. Stop expansion at gates; unresolved critical issues block affected release, not unrelated standalone content.

## 15. Migration, failure and rollback

Use additive fields and versioned adapters. Snapshot protected counts and IDs before migration; dry run against isolated data; compare old/new projections. Maintain legacy reads during transition. Feature-flag new consumers and producers separately. No destructive deduplication, rewriting historical evidence or silently changing schedules. Roll back consumers first, preserve committed observations and compatible data; reconcile pending delivery. If target module fails, retain source activity and offer retry or alternative. If evidence write cannot be atomic, show pending rather than verified completion and reconcile. If AI unavailable, core learning remains accessible. If auth fails, protect private data; public content remains accessible where existing policy allows.

## 16. Acceptance and measurement

Required automated and manual scenarios:

| Test | Expected result |
|---|---|
| Signed-out public learning | No private data calls or forced plan |
| Independent use of each released module | No unrelated module required |
| Same exact activity suggested twice | No accidental duplicate schedule |
| Related but distinct activity | No false completion propagation |
| Retry / duplicate evidence / concurrent confirmation | One authoritative effect |
| Historical correction after content update | Correct historical version retained |
| Content withdrawn / renamed | Safe destination and preserved history |
| Plan move / recovery exceeds capacity | Explicit feasible preview or rejection |
| Multipart hint-assisted activity | Assistance preserved across parts |
| Analyzer resume claim | No verified skill credit |
| Assessment help request | No hidden answer leakage |
| Provider exhausted / Redis uncertain | No unauthorized provider attempt |
| Reports API fails | Dashboard guidance and other modules still usable |
| Missing progress data | Unknown/unavailable, not zero |
| Sign-out, account switch, deletion and replay | No cross-account leakage or recreated private records |
| Mobile 320/375/390 widths and keyboard | Clear navigation, return context, no clipped primary action |
| Old links and saved plans | Compatibility maintained |
| Feature flag rollback | No data loss or duplicated credit |

Use existing unit/integration/e2e suites; add contract and dependency checks. Baseline and compare request counts, latency, payload sizes, AI calls, duplicate effects, unresolved mappings, task completion and navigation errors. No arbitrary performance promise before measurement. Proposed pilot: 6–10 learners across fresher and experienced scenarios, including independent learners; at least 80% complete find/continue/handoff tasks without help, no known critical privacy, data-loss, budget or schedule-invariant defects. Small pilot is formative, not statistical proof. Record failures and revise. Phase 15 follows original broader validation and approved sample design.

## 17. Agent execution checklist

1. Read repository instructions, current branch/status, original direction and applicable corrective files. Never discard uncommitted work.
2. Record exact revision, relevant code paths, baseline tests and differences from prior audit. Verify E01–E09 rather than treating historical findings as current facts.
3. Identify authoritative owner, integration level, data contract, compatibility and failure behavior for each change.
4. Implement only the authorized phase/slice; use existing conventions and dependencies. No new paid service or unrelated refactor.
5. Run targeted tests, then affected regression suites; inspect mobile and keyboard behavior where UI changes. Record commands, results and untested areas.
6. Update implementation checklist and decision log only within authorized scope. Report migrations, flags, rollback and remaining risks. Do not stage, commit, push, deploy or modify secrets without explicit permission.
7. Stop for unresolved scope conflicts, unsafe migrations, unclear identity mappings or cost policy changes. Do not claim a phase complete merely because pages render.

## 18. Definition of success and limitations

A learner can enter any released module, understand its purpose, complete meaningful work and optionally continue elsewhere without confusion. My Plan alone coordinates daily preparation. Dashboard summarizes. Knowledge discovers and explains. Shared identity and evidence support consistent interpretation without erasing domain differences. Core learning survives optional AI failures. New modules join existing contracts rather than adding competing systems.

This file incorporates the prior ecosystem audit, the owner-confirmed independent-module direction, a fresh external architecture/learning interoperability research pass, and a local inventory of the existing corrective documents. It is not a fresh exhaustive repository audit, full reread of every companion, live performance test, independent learner study or implementation. Baseline findings must be revalidated at current local HEAD. No repository changes, new infrastructure, template generation or deployments were performed. DSA Sheets and Behavioral & HR standalone audits remain intentionally skipped; their existing contracts and regression obligations remain in scope for integration.

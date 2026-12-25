# PrepStack — AI Project Ideas v2

## Consolidated authority and approval boundary

**Projects scope reconciliation:** the standalone Quick Idea/Blueprint slice does not require workspace tracking, GitHub monitoring, milestone imports or evidence synchronisation. Prior workspace/import designs remain deferred research, not deleted scope or working functionality. Existing saved ideas, contextual links and role-roadmap project tasks remain supported. Any later workspace/import slice needs an explicit phase-entry decision and its own acceptance checks; it cannot become a dependency of the standalone generator.

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Revised standalone product and implementation plan | 25 December 2026**

**Phase:** 10B. **Baseline:** `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`.
**Status:** proposed scope for implementation approval; not permission to modify or push repository code.

## 1. Purpose and relationship to existing plans

Help a learner move from “I don't know what to build” to “I know what to build, why it matters and how to approach it.” Make the generator independently useful, free-first, premium and easy to understand. Do not turn it into project management software.

This revision supersedes the generator scope recommendations in `AI_PROJECT_IDEA_GENERATION_FIX_PLAN.md` where they conflict, while retaining its correctness, security, compatibility and evaluation requirements. It proposes narrowing Phase 10B, not adding a seventeenth phase or silently editing the original roadmap. Preserve the existing research and deferred workspace designs.

Before implementation, read `AGENTS.md`, `direction/whole/PREPSTACK_MASTER_ROADMAP.md`, `direction/whole/MODULE_IMPLEMENTATION_PLANS.md` (F04), `direction/module/PREPSTACK_PROJECTS_WORKSPACE_MASTER_PLAN.md`, `BUILD_CHECKLIST.md`, `PROJECT_STATUS.md` and the earlier corrective plan. Reconcile current HEAD, local work and approved phase scope. Report conflicts and obtain approval before changing master sequencing or quota policy. Do not stage, commit, push, access secrets or modify unrelated modules without permission.

## 2. Current state

| Capability | Audited baseline |
|---|---|
| Technology | 13 predefined stacks plus custom technology |
| Difficulty | Beginner, Intermediate, Advanced |
| Domain | 10 predefined domains, optional |
| Requirements | Optional notes |
| Generation | One idea per request |
| Output | Title, tagline, description, features, stack, difficulty, estimated time, resume value |
| Persistence | Automatically saved owner-scoped MongoDB ideas; history, cursor pagination, deletion |
| Copy | Partial output, optimistic clipboard success |
| AI | Four configurable Gemini/Groq model slots, bounded fallback and circuit breaker |
| Protection | Validation, shared budgets, rate limits and concurrency lock |
| Quality | Structural validation; many semantic requirements prompt-based |
| Personalization | Limited; existing Role Analyzer stack preselection |
| Blueprint | No structured engineering blueprint |
| Free path | Prompt preference, not structured feasibility |

Earlier qualitative rating: 6.8/10, not a measured live benchmark. Source inspection only; no new tests, live generation, provider quota verification or learner pilot performed.

## 3. Target product and learner journey

Two primary experiences:

1. **Quick Idea:** discover a meaningful, achievable project with a clear problem, scope and learning value.
2. **Engineering Blueprint:** optionally expand the selected idea into detailed implementation guidance.

The original Skill Gap and Interview/Portfolio modes become optional goal/context presets within the same generator, not separate services. Preserve quick generation. Flow: choose preferences → generate idea → understand and evaluate → optionally expand blueprint → save/export → build independently. No mandatory workspace, onboarding, assessment, resume upload or planner.

## 4. Inputs and complexity

Required: technology stack and public difficulty. Optional, progressively disclosed: domain, target role, objective, skills to learn, existing experience, hours/week, preferred duration, individual/team scope and custom requirements. Default goals include portfolio, learning a technology, interviews, real-world problem and engineering depth. Do not require all optional fields or invent missing values. Explain assumptions and conflicting time/scope constraints.

| Public level | Internal guidance |
|---|---|
| Beginner | L1 Foundation: core programming; L2 Application: practical business logic |
| Intermediate | L3 Professional: APIs, persistence, authentication and tests where relevant; L4 Advanced: richer rules, jobs or caching where justified |
| Advanced | L5 Systems: concurrency/reliability where relevant; L6 Engineering trade-offs: consistency, performance, scalability and recovery |

This mapping is a proposed grouping of the six levels in F04. Do not force a database, queue, microservice, AI or distributed system into unrelated projects. Use experience and constraints to choose an internal level; keep three public choices. Explain difficulty in plain language.

## 5. Quick Idea output contract

- Project name and tagline; problem, target users and proposed solution.
- Essential features and optional extensions; clear exclusions when useful.
- Recommended stack and one meaningful engineering challenge appropriate to level.
- Prerequisites and learning outcomes.
- Estimated active effort range in hours; approximate weeks derived from available weekly hours when supplied; assumptions otherwise.
- Potential portfolio value, never a claim of achieved results or recruiter endorsement.
- Free/local development path and optional external dependencies.
- Concrete first step and one observable acceptance check.

Keep this concise. Use progressive disclosure rather than showing a long technical document by default. Preserve original saved idea and immutable request metadata.

## 6. Engineering Blueprint output contract

Generate only on explicit request for a selected idea; preserve its problem and confirmed scope. Adapt sections to the project, omit inapplicable sections with clear rationale. Do not produce full project source code by default.

1. Project overview
2. Problem and audience
3. Functional requirements
4. Non-functional requirements
5. MVP scope and exclusions
6. Optional advanced features
7. Stack rationale and alternatives
8. System architecture
9. Architecture and data-flow diagrams
10. Database design and constraints, if applicable
11. API design and contracts, if applicable
12. Recommended folder structure
13. Ordered development milestones with deliverables and acceptance checks
14. Engineering challenges and trade-offs
15. Security considerations
16. Error handling and reliability
17. Testing strategy and acceptance criteria
18. Free/local deployment guidance and limitations
19. Documentation and truthful portfolio guidance
20. Project-specific interview questions, including decision defense
21. Future expansion possibilities

Use structured, bounded fields and safe diagram rendering; no arbitrary HTML, scripts or generated code execution. A beginner frontend project need not contain all 21 sections. Milestones are static build guidance, not scheduled tasks or tracked progress.

## 7. Example quality fixture

**StockRelay — inventory reservation and order reliability system.** Intermediate Node.js/PostgreSQL project. Problem: simultaneous orders can oversell limited inventory. Essential features: inventory management, time-limited reservations, safe confirmation, expiry recovery. Engineering challenge: atomic reservation, concurrent transactions and idempotent retries. Redis optional only with justification; PostgreSQL is the source of truth. Prerequisites: REST, SQL and transactions. Illustrative estimate 40–60 hours, or 4–6 weeks at 10 hours/week. First milestone: local schema and reservation transaction. Acceptance: two concurrent requests for one item yield exactly one reservation; expiry releases stock once; unauthorized access is rejected. No paid APIs or payments required. Interview questions focus on correctness and trade-offs, not invented traffic metrics.

Compare against a generic inventory CRUD idea: the distinguishing value is a meaningful engineering problem and observable correctness, not a fancy name. Common project categories are acceptable if the learning challenge is worthwhile. Add reviewed beginner frontend and advanced Java fixtures and reuse appropriate original Phase 10B blueprint families.

## 8. Additional features

Refine existing idea, simplify scope, increase challenge, change technology, generate alternative, reduce duplicate suggestions, reviewed no-AI project library, saved blueprints, Markdown export, PDF export, complete copy and generation history. Refinements preserve original versions and show what changed; no silent overwrite. Alternatives and blueprint expansion are explicit requests, not automatic extra calls. Reviewed library starts small with genuinely reviewed briefs, not bulk AI output labeled reviewed. Export must include all applicable sections and clearly mark estimates/provenance. No mandatory paid service.

## 9. AI architecture and data contracts

Pipeline: normalize input → validate constraints → select generation instructions and internal complexity → existing provider cascade → structural validation → deterministic semantic checks → similarity checks → validated result or clearly labeled reviewed fallback.

Use additive versioned records: schemaVersion, provenance (generated/reviewed/manual), immutable request snapshot, existing legacy fields, problem, audience, prerequisites, outcomes, core/optional features, exclusions, engineering challenge, effort range and assumptions, local/free path, dependencies, first step, acceptance checks and optional versioned blueprint. Store owner-scoped references and parent/version IDs for refinements. Keep legacy records readable and deletable; unknown historical values remain unknown. Do not introduce a separate skill graph or planner. Avoid collecting private notes unnecessarily.

Enforce matching requested difficulty, bounded strings and arrays, valid effort ranges, coherent feature counts and dependency classification. Existing prompt guidance: beginner up to 3 essential features, intermediate typically 4–5, advanced 4–6 with a hard challenge; permit smaller scope, do not pad. Check stack compatibility where deterministic rules exist; flag uncertain dependencies. No required paid-only dependency for free path. Do not claim external free tiers are guaranteed. Compare problem, audience, workflow and challenge against recent owner-scoped ideas or reviewed families; warn on similarity, never promise global uniqueness. Semantic checks are safeguards, not proof of correctness. No mandatory second model judge or new vector database.

Reuse Gemini/Groq configurable cascade, shared budgets, bounded retries and breaker. Verify current models, terms and quotas before release; no paid fallback. Bound combined stack check, generation, persistence and lock lifetime. Idempotency scoped to owner/request prevents duplicate saves and charges after lost response. Explicitly approve any move to deletion-independent rolling usage ledger; separate successful generation allowance from provider attempts. Preserve account deletion and avoid double-counting legacy usage. Treat user notes and model output as untrusted data. Never log private prompts, credentials or outputs. Track aggregate latency, rejection reasons, fallback and budget metrics. Reviewed fallback is labeled and does not consume AI generation allowance.

## 10. Correctness fixes and source references

- `client/src/pages/project/AIProjectIdeas.jsx`: use saved result domain and immutable result tags, not current form; await clipboard write and handle failure; copy full brief; enforce 500-character notes limit/counter; preserve form on failure; inspect route and generation races.
- `server/src/modules/project/project.controller.js`: verify owner scope, pagination, lock and deletion-dependent daily count. Existing hourly limit remains. Reproduce invalid-stack limiter behavior for known stacks; permit valid recovery without abuse.
- `server/src/modules/project/project.validators.js`: retain stack 2–40 characters, notes 500, domain 100 and normalized difficulty; add bounded optional inputs and versioned blueprint/refinement validation.
- `server/src/modules/project/project.model.js`: additive fields, legacy compatibility, ownership and deletion lifecycle.
- `server/src/modules/ai/ai.service.js`: inspect parseIdea and cascade; add semantic checks and deadline handling without breaking shared consumers. Consolidate duplicated stack registry with offline-compatible options; preserve custom tools.
- `client/src/context/ProjectContext.jsx`, `client/src/api/services/projectService.js`, `client/src/pages/Dashboard/ProjectDash.jsx`: inspect compatibility, stale results and saved-idea navigation.
- `server/test/projects.test.js` and shared AI/usage tests: preserve existing behavior and extend coverage.

Reproduce each finding against latest code before fixing; some may already be resolved. Earlier audit did not execute tests.

## 11. UI and integration boundaries

Screens: project discovery, generated idea, engineering blueprint, saved ideas and reviewed library. Blueprint sections: Overview, Requirements, Architecture, Development, Testing, Interview Preparation. Premium typography, spacing, readable diagrams and restrained motion. Mobile single column, keyboard navigation, visible focus, accessible loading/error/status, reduced motion, light/dark and slow-network support. No excessive cards or dashboard duplication. Show clear next action, optional advanced details and retry/fallback without losing form.

Standalone functionality is mandatory. Preserve existing Role Analyzer stack link; confirmed skill-gap context may be a later lightweight preset without raw resume transfer. Roadmap links may prefill a topic. No new dependency on My Plan, Knowledge Engine, Resume or DSA. No automatic scheduling, private brief indexing, progress synchronization or assessment. Any later integration must be independently justified and approved; it must not be necessary to generate, save, export or read a blueprint. Saved ideas are not completed projects.

## 12. Deferred and excluded scope

Defer full Project Workspace, milestone progress tracking, GitHub monitoring/verification, automated evidence collection and skill assessment. Exclude Kanban boards, project management dashboards, mandatory planner integration, cloud IDE, automatic full-project code generation and mandatory paid AI. Retain original workspace research for possible later reconsideration based on actual user need. Do not delete existing features or alter other module plans.

## 13. Implementation slices within Phase 10B

| Slice | Deliverable and gate |
|---|---|
| 10B.1 | Baseline, reproduce bugs, preserve current behavior, agree quota policy |
| 10B.2 | Optional inputs, internal complexity and additive contract |
| 10B.3 | Quick Idea v2, deterministic validation and reviewed fallback |
| 10B.4 | On-demand versioned Engineering Blueprint, safe diagrams |
| 10B.5 | Semantic quality, diversity, effort and provider benchmark |
| 10B.6 | Refinements and alternatives with versioning and budget checks |
| 10B.7 | Saved blueprints, reviewed library, Markdown/PDF export and copy |
| 10B.8 | Premium responsive UI, accessibility and learner flow |
| 10B.9 | Regression, security, quality, pilot and rollback verification |

These are proposed slices, not new master phases. Apply basic validation and accessibility from the first slice, not only at the final gate. No workspace implementation in this release. Estimate effort after baseline and provider evaluation; no unverified delivery promise.

## 14. Tests and release acceptance

Run existing project and cascade suites. Add tests for mismatched difficulty, excessive/empty/oversized fields, incompatible stack, contradictory effort, paid-only dependency, injection, legacy reads, immutable tags, clipboard failure, notes limit, ownership, duplicate requests, lost response, deletion/quota policy, provider timeout, all providers unavailable, Redis failure, no-AI fallback, blueprint scope consistency, version preservation and complete exports. Test 320/375/768px and desktop, light/dark, keyboard, reduced motion and slow network. Verify standalone use with no other module opened.

Use at least 36 fixed evaluation briefs spanning three public levels, six stack families and varied constraints; include held-out and adversarial cases. Evaluate problem clarity, suitability, feasibility, engineering depth, learning outcomes, testability, cost and blueprint consistency. Proposed gate: at least 90% pass all mandatory criteria and zero known critical security, ownership or required-paid-dependency violations in the evaluated set. Report denominators, provider/configuration, failures and uncertainty. Pilot 5–8 learners; proposed target at least 80% can choose an idea, explain the problem and identify first step and effort without help. These are targets, not results. Preserve old read path, feature flag rollout and rollback without deleting saved ideas.

## 15. Research, handoff and limitations

Reuse the original Phase 10B companion research: roadmap.sh projects for role/difficulty and requirements, CodeCrafters for staged observable engineering challenges, Frontend Mentor for briefs and deliverables, Hyperskill for prerequisite learning. These are design references, not proof of comparative effectiveness. No fresh competitor account testing or live generation benchmark was performed for this revision.

Agent deliverables: baseline report, conflict/decision register, implementation checklist, additive contracts, tested changes, quality benchmark, learner pilot findings and rollback instructions. Report exact files changed, tests run, failures and limitations. Stop for approval on master-plan conflicts, privacy or quota policy changes. The aspirational quality target is 9.5/10, not a guaranteed or measured score.

**Final principle:** a user should know what to build, why it matters and how to approach it without needing any other PrepStack module. Powerful internally, extremely simple externally.

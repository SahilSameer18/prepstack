# PrepStack — Product Strategy, Competitive Research & Engineering Master Plan 2027

**Owner:** Sahil Sameer Siddique  
**Research baseline:** 9 December 2026  
**Status:** Consolidated working plan; future capabilities are proposals, not claims of implementation.  
**Product:** [Live PrepStack](https://prepstack-ss.vercel.app) · [GitHub](https://github.com/SahilSameer18/prepstack)

> **Mission:** Help software engineering candidates prepare consistently, demonstrate real skills, and prepare for the jobs they actually want — even when life disrupts their plans.
>
> **Ambition:** Become a leading preparation ecosystem, not merely an alternative to Striver's TUF.
>
> **Product promise:** Know what to study. Know where you stand. Never start over unnecessarily.

## How to use this document

This is the single master plan consolidating the two research documents supplied by the owner: (1) the five engineering pillars, product strategy and growth roadmap; (2) the competitor research, automation strategy and product differentiation. It preserves their substantive recommendations, removes duplicate sections and reconciles conflicting priorities. It expands the competitive lens to the entire interview-preparation ecosystem, without pretending that every website has been individually researched.

Use **Section 12** as the canonical build order. The other sections explain the requirements and reasoning behind it. Do not implement every feature at once. Mark items complete only when verified and deployed where relevant. Update this document when user evidence changes a decision.

- **Current:** documented in the existing PrepStack README; not independently audited or necessarily deployed at the latest commit.
- **Planned:** proposed product capability, not yet established as implemented.
- **Conditional:** pursue only after evidence of demand, permission, budget or infrastructure readiness.
- **P0:** next foundational work; **P1:** subsequent feature work; **P2:** expansion; **P3:** defer.

## Contents

1. [Vision and strategic positioning](#1-vision-and-strategic-positioning)
2. [Current baseline](#2-current-baseline)
3. [Industry-wide competitive landscape](#3-industry-wide-competitive-landscape)
4. [Product experience and flagship differentiators](#4-product-experience-and-flagship-differentiators)
5. [All five engineering pillars](#5-all-five-engineering-pillars)
6. [PrepStack Autopilot: complete automation strategy](#6-prepstack-autopilot-complete-automation-strategy)
7. [DebugLab, Interview Mode and Browser Companion](#7-debuglab-interview-mode-and-browser-companion)
8. [Architecture and implementation standards](#8-architecture-and-implementation-standards)
9. [Acquisition and retention](#9-acquisition-and-retention)
10. [Product metrics and evaluation](#10-product-metrics-and-evaluation)
11. [Security, privacy and sustainable operations](#11-security-privacy-and-sustainable-operations)
12. [Unified execution roadmap](#12-unified-execution-roadmap)
13. [Engineering learning and professional identity](#13-engineering-learning-and-professional-identity)
14. [Research references and limitations](#14-research-references-and-limitations)

---

## 1. Vision and strategic positioning

### 1.1 Long-term ambition

PrepStack should aspire to become the default preparation workspace for software engineers: a product that connects learning, coding practice, practical engineering exercises, revision, skill evidence, interview preparation and career workflows. The long-term competitive set is the whole ecosystem, not only TUF.

This ambition is a direction, not proof of market leadership. Earn leadership through demonstrable student outcomes, reliability, affordable access, trust, and sustained usage. Do not mistake feature count for market dominance.

### 1.2 Initial market wedge

Start with Indian B.Tech CSE/IT students and recent graduates preparing for their first software developer role. This is a specific audience whose constraints the founder understands: limited time, inconsistent study, college work, multiple resources, placement deadlines and confusion about job requirements.

Expand later to experienced engineers switching roles, career changers, mentors and institutions after the initial experience works. The initial audience is a distribution strategy, not a permanent limit on the product vision.

### 1.3 Positioning

**PrepStack — Your Interview Preparation OS.** An intelligent preparation workspace that organizes, automates and adapts learning to real goals and available time.

The three core product verbs are **Plan → Practice → Adapt**. A student should be able to answer:

1. What should I study today, within the time I actually have?
2. What can I demonstrate independently, and what needs review?
3. What should change when my progress, deadline or target job changes?

Initial differentiation hypothesis: PrepStack can coordinate the resources students already use instead of requiring them to abandon TUF, LeetCode, NeetCode or other platforms. Over time, build excellent first-party experiences where students demonstrably need them.

**Do not assume adaptive scheduling, AI tutoring, or automated tracking are unique.** Competitors already offer versions of these features. The opportunity is to make the connected workflow more useful, transparent, trustworthy and accessible for a defined audience.

### 1.4 Landing-page proposition

Suggested headline: **Your preparation shouldn't fall apart when life gets busy.**

Suggested description: Create a realistic interview preparation plan that fits your time, remembers your progress and helps you recover when you fall behind.

Primary call to action: Create a free plan preview, without registration. Advertise only features that are actually available. The future proposition can expand to practical engineering, connected learning evidence and automation after they are delivered.

## 2. Current baseline

Preserve the existing React / Node.js / Express / MongoDB / Redis architecture and the strengths documented in the README.

| Capability | README baseline |
|---|---|
| My Plan | Deterministic, constraint-aware planning, free preview, adjustments, recovery, interview sprint, time and pace preferences, preserved history |
| Learning | Five DSA sheets, sourced CS notes and quizzes, nine roadmaps, behavioral material, project ideas |
| Review | Outcome-dependent spaced reviews, review catch-up, sheet/plan synchronization |
| Role Analyzer | Resume-to-JD evidence matching, programmatically computed score, quote validation, 120-skill catalog, learning links, provider fallback |
| AI infrastructure | Gemini/Groq provider chain, structured output validation, rate limits, budgets and circuit breaker |
| Account security | JWT rotation, replay detection, Google OAuth, password recovery, session management, account deletion |
| Architecture | Feature modules, cache expiry, locking and architecture-boundary tests |
| Testing | README reports 1,142 backend tests, 141 frontend unit tests, 34 browser flows; verify against the release commit |
| Planner evaluation | README reports 5,000 generated requests with zero rule violations; simulations, not actual learning outcomes |
| Performance | Local benchmark reports 24 → 122 req/s and median latency 3.5 → 0.7 s; laptop/in-memory database, not production capacity |
| Deployment | Vercel, Render, MongoDB Atlas, optional Aiven Valkey; currently designed around free-tier constraints |
| Known gaps | Student validation, completed labelled Role Analyzer benchmark, topic readiness, DebugLab, durable AI jobs, RAG and richer integrations |

The README distinguishes local workspace verification from deployed functionality. Keep release commit identifiers and reproducible test reports. Do not claim that a future feature is live just because it appears here.

The immediate job-search deadline remains important: December work should focus on validation, reliability and small improvements rather than a large rewrite.

## 3. Industry-wide competitive landscape

### 3.1 Competitive scope

A competitor is any product a student uses to solve a job PrepStack intends to solve. This includes direct preparation platforms, coding judges, learning content, AI tutors, planning tools, coding profile aggregators, mock interviews, practical software engineering assessments, resume/job tools and institutional placement products. Some are potential integration partners as well as competitors.

The following is the consolidated public-feature research from the two previous analyses. It is a representative map, not an exhaustive census. Feature claims are time-sensitive and may be marketing descriptions; paid workflows were not independently tested. No competitor's lack of an advertised feature proves it is absent.

### 3.2 Direct preparation ecosystems

| Product | Advertised strengths | Implication for PrepStack |
|---|---|---|
| [takeUforward / TUF+](https://takeuforward.org/) | DSA, CS fundamentals, system design, aptitude, Planly, TUFY, revision, company preparation | Strong content and distribution; cannot rely on adaptive plans or an AI coach alone |
| [InterviewSam](https://interviewsam.com/) | Free placement planner, adaptive schedule, missed-day adjustments, quizzes, technical tracks, AI mocks | Free access and recovery alone do not differentiate |
| [PrepVisor](https://prepvisor.in/) | Adaptive schedules, diagnostics, coding, system design and mock interviews | Build a coherent evidence-driven workflow, not another list of modules |
| [InterviewAhead](https://www.interviewahead.com/) | Schedule rebalancing, resume tools, AI interviews, system design and job discovery | Job-to-preparation automation needs measurable usefulness |
| [Datainteg Career OS](https://datainteg.in/) | Role roadmaps, weakness-based plans, guided projects, interviews, readiness | Role-specific learning and readiness are competitive areas |
| [DSABuddy](https://www.dsabuddy.com/) | Curated DSA resources, company questions, mock OAs, campus rankings | Resource aggregation and campus engagement already exist |
| [The Boring Education](https://www.theboringeducation.com/) | DSA Yatra, Prep Yatra, roadmaps, logs, resume and community tools | Learn how multiple tools form one student ecosystem |
| [Phiny](https://phiny.ai/) | Skill-gap assessments and daily plans | Diagnostics and planning are not unique |
| [PrepInsta](https://prepinsta.com/) | India-specific placement, aptitude, company courses and coding | Understand the needs of Indian campus hiring beyond DSA |

### 3.3 Coding, content and specialized preparation

| Product | Strength to study |
|---|---|
| [LeetCode](https://leetcode.com/) | Coding practice, study plans, contests and established habits |
| [NeetCode](https://neetcode.io/) | Structured roadmaps, DSA patterns, courses, focused learning and interview practice |
| [AlgoMonster](https://algo.monster/) | Pattern-based DSA and progress feedback |
| [Grind 75](https://www.techinterviewhandbook.org/grind75) | Simple, customizable study schedules |
| [roadmap.sh](https://roadmap.sh/) | Broad developer learning paths; useful adjacent resource |
| [CoderPad](https://coderpad.io/) | Practical assessment workflows, project-style coding and testing |
| [Interview Cake](https://www.interviewcake.com/) | Technical interview reasoning and practice |

### 3.4 Tracking, automation and institutional competitors

| Product | Strength to study |
|---|---|
| [Codolio](https://codolio.com/) | Coding profile aggregation, progress, revision, sheets, notes and portfolio |
| [LC Tracker](https://lc-tracker.app/) | Practice-history-based study planning and recall |
| [Memoize](https://chromewebstore.google.com/detail/memoize/dlfipbkplfgkidcmiafkadcilalalkag) | Browser activity capture and spaced repetition |
| [DsaKaro](https://chromewebstore.google.com/detail/dsakaro-leetcode-tracker/mifliocgkeleaehbakobolfjmnfkikce) | Sheet updates, review queues and study groups |
| [Cynchrony](https://www.cynchrony.in/) | AI interview assessments and college dashboards |
| [Practiz](https://practiz.ai/platform/) | Institutional placement readiness and learning plans |

### 3.5 Additional categories to research continuously

These are additional market categories and example products for future benchmarking, not verified feature audits in the original two reports.

| Category | Examples to investigate | Student need |
|---|---|---|
| Coding assessments | HackerRank, CodeSignal, HackerEarth | Practice and hiring assessment readiness |
| Broad technical education | GeeksforGeeks, Coding Ninjas, freeCodeCamp | Learning depth, practice and structured instruction |
| Interview practice | Interviewing.io, Pramp/Exponent | Mock interviews and feedback |
| General AI assistants | ChatGPT, Gemini, Claude | Immediate answers, tutoring and preparation advice |
| Planning and knowledge tools | Notion, Anki, Google Calendar | Personal schedules, recall and organization |
| Career tools | LinkedIn, Naukri, Wellfound, Teal, Huntr | Jobs, tracking and resume preparation |

Maintain a competitor register with product URL, date checked, target audience, price/access model, onboarding steps, first useful action, automation capability, plan recovery, learning evidence, privacy, strengths, weaknesses and evidence link. Benchmark the same tasks across products rather than counting features. Respect terms and paid access.

### 3.6 TUF as a detailed benchmark, not the entire market

TUF's advertised Planly feature overlaps with My Plan (goals, study time and missed-task rescheduling). TUFY overlaps with a future AI Coach (doubts, code, interview follow-ups and revision). TUF also has established content, coding infrastructure, brand trust and distribution. Previous research reported planned 2027 additions in AI assessments, system design and backend engineering; verify actual release status before acting.

| Dimension | TUF advertised | PrepStack baseline / proposed response |
|---|---|---|
| DSA sheets, videos, judge | Broad first-party content and judge | Five curated sheets; permitted links, external practice; no general-purpose judge initially |
| CS/system design | Available | Existing sourced notes and quizzes |
| Personalized planner | Planly | My Plan; improve recovery transparency and actual outcomes |
| AI assistant | TUFY | Existing limited AI features; future action-oriented Coach |
| Revision | Available | Existing spaced reviews; connect to skill evidence |
| Company/aptitude prep | Available | Limited/not established; prioritize based on demand |
| Resume-to-JD analysis | Not established in previous public review | Existing Role Analyzer |
| Practical debugging | Not established in previous public review | Planned DebugLab |
| Cross-platform coordination | Not established in previous public review | Planned Autopilot and permitted integrations |

### 3.7 Strategic response across the industry

- **Content:** compete on usefulness, accuracy and connected learning, not raw volume. Link to permitted external material and build original content where gaps matter.
- **Planning:** transparent schedules, honest scope estimates, recovery, history preservation and controllable adjustments.
- **Coding:** remove duplicate tracking work; do not recreate every coding judge prematurely.
- **AI:** grounded explanations, meaningful actions, transparent citations and guarded tool execution.
- **Practical engineering:** original debugging, code reading, testing and API exercises that map to real roles.
- **Career:** turn job requirements into focused preparation, then feed interview feedback back into learning.
- **Institutions:** prove student value first; build a secure cohort product when demand exists.
- **Distribution:** earn student trust through useful free experiences, communities and organic discovery.

Highest-priority benchmarks: TUF for ecosystem breadth, InterviewSam for direct product overlap, Codolio for integrations, NeetCode/LeetCode for learning and practice habits, CoderPad for practical engineering. This priority is qualitative, not market share.

## 4. Product experience and flagship differentiators

### 4.1 Three flagship capabilities

1. **PrepStack Autopilot:** reduce manual preparation work through tracking, spaced revision, recovery, reminders and scheduling. Safe updates happen automatically; consequential changes are previewed.
2. **PrepStack DebugLab:** practice real engineering tasks, including diagnosis, code reading, test failures and debugging, not only algorithmic puzzles.
3. **PrepStack Skill Graph:** connect DSA, CS fundamentals, practical exercises, projects, resumes and job requirements via a shared skill catalog and evidence history.

The AI Coach, Knowledge Engine, Interview Mode, background workers and Campus features support these flagships. They are not separate products competing for the user's attention.

### 4.2 Daily student journey

```mermaid
flowchart TD
    A[Open Today] --> B[Study and practice]
    B --> C[Record learning evidence]
    C --> D[Update reviews and skill state]
    D --> E[Propose changes if needed]
    E --> F[Confirm meaningful changes]
    F --> A
    D --> G[Knowledge help and focused practice]
    G --> B
```

Example: A student targets a junior backend job, creates a realistic plan, studies SQL joins, struggles in DebugLab and receives a relevant sourced explanation. PrepStack schedules a delayed review and recommends a prerequisite. An interview date arrives; the Role Analyzer maps the JD to learning gaps and the Coach previews a five-day sprint. The student approves it. Their completed history stays intact, and their original plan resumes afterward. A mentor sees only explicitly permitted cohort progress.

### 4.3 Navigation

Keep Today as the primary screen, not a maze of dashboards.

| Group | Screens (as features become available) |
|---|---|
| Workspace | Today, My Plan, My Skills, Revision |
| Learning | DSA Practice, Knowledge/CS Notes, DebugLab, AI Coach |
| Career | Role Analyzer, Interview Mode, Job Tracker |
| Preferences | Automations, integrations, privacy, settings |
| Campus | Optional organization workspace for enrolled users |

Today shows current tasks, time budget, due reviews, one main Start action and a compact list of meaningful automation changes. Put complex analytics and settings elsewhere.

## 5. All five engineering pillars

**All five original engineering requirements are explicitly included here.** Their implementation is connected to student value and phased delivery.

| Engineering pillar | Product implementation | Main user outcome |
|---|---|---|
| 1. AI-powered business workflows | Coach + Interview Mode + Role Analyzer | AI proposes meaningful preparation actions with approval and audit history |
| 2. Business SaaS | Campus, cohorts, mentors and organization workspaces | Collaborative placement preparation and permissioned reporting |
| 3. Event-driven backend | Autopilot, durable events, BullMQ workers | Reliable background operations and automated progress |
| 4. Intelligent deterministic business logic | Adaptive Learning Engine + Skill Graph | Predictable planning, evidence-based recommendations and recovery |
| 5. RAG | Knowledge Engine / Ask PrepStack | Source-backed explanations connected to practice and plans |

### 5.1 Pillar 1 — PrepStack Coach: AI-powered workflows

**Principle borrowed from InForge: AI proposes; deterministic code validates; the student approves; authorized application code executes.**

The Coach should know the student's target role, available hours, current plan, upcoming interview dates, completed topics, DSA outcomes, quiz results, revision history and selected Role Analyzer reports. Context is retrieved using authenticated, least-privilege tools. Do not provide the entire database or raw resume by default.

| Student request | Proposed action |
|---|---|
| I missed four days | Preview plan recovery with preserved history |
| I only have 30 minutes | Preview a lighter day |
| I keep failing graphs | Suggest prerequisites and focused practice |
| Analyze this JD | Request Role Analyzer report |
| Interview in seven days | Preview targeted interview sprint |
| Interview me on my project | Generate questions and feedback based on provided project evidence |
| I am weak in DBMS | Retrieve reviewed learning material and select practice |

Initial tools:

```text
get_student_progress()
get_current_plan()
get_weak_topics()
get_due_reviews()
search_learning_content()
preview_plan_rebuild()
preview_interview_sprint()
preview_lighter_day()
generate_practice_session()
```

Tool inputs/outputs require Zod validation and authenticated ownership checks. Server derives user identity, validates allowed actions and returns a structured preview. No direct model database writes. A proposal contains an ID, action type, reason, plan version/checksum, bounded parameters, expiry and status. Explicit confirmation must verify the current version and commit once; stale proposals are rejected. Record who approved, what changed and the outcome without storing unnecessary sensitive content.

**MVP:** read-only context and one supported action (plan-rebuild preview), then interview sprint. Add a conversational surface only after the workflow works. Fallback when AI is down: manual deterministic planning remains available.

**Acceptance checks:** unauthorized access denied; prompt-injected tool calls cannot bypass policy; stale plan changes rejected; repeated confirmations do not double-apply; decline leaves state unchanged; model failures produce clear recovery paths.

### 5.2 Pillar 2 — PrepStack Campus: business SaaS

PrepStack already supports multiple individual accounts. The business SaaS extension introduces organizations, cohorts, memberships and controlled collaboration. It is a later-stage expansion, not an immediate requirement for student value.

| Role | Allowed responsibilities |
|---|---|
| Student | Learn, practice, maintain personal plan and choose permitted sharing |
| Mentor | Assign goals, view authorized evidence, offer feedback |
| Cohort administrator | Invitations, enrollment, assignments and group operations |
| Placement officer | Authorized cohort-level progress and drive preparation |
| Platform administrator | Operational management with audited, limited access |

MVP features: organization and cohort workspaces; expiring single-use invites; shared preparation assignments with individual adaptation; mentor feedback; aggregate activity and topic reports; CSV/PDF export where necessary. Later: placement-drive preparation, subscription management and additional institutional capabilities based on demand.

Collections: `organizations`, `memberships`, `cohorts`, `cohortAssignments`, `mentorFeedback`, `organizationAuditLogs`. Use compound organization-scoped indexes, explicit membership checks and tests for cross-tenant access. MongoDB is sufficient; no database migration is required merely to use the SaaS label. Relational modeling concepts still matter for memberships and permissions.

Do not expose private resumes, AI chats or detailed personal histories to institutions by default. Define student consent, aggregate visibility, retention, export and deletion. Avoid ranking or labeling students by unvalidated readiness scores.

**Release gate:** validate the individual product first. Pilot one group of 10–20 students and a mentor; build more institutional functionality only if actual usage and demand justify it.

**Acceptance checks:** cross-tenant isolation, expired invite rejection, role changes/revocation, consent enforcement, permitted report export and account-deletion behavior.

### 5.3 Pillar 3 — Event-driven backend

Use asynchronous work for operations that need durable retries, scheduling or longer execution. Do not move simple transactional updates into queues merely to add architectural complexity.

| Domain event | Example consumer |
|---|---|
| `student.registered` | Initialize onboarding |
| `plan.created` / `plan.confirmed` | Schedule eligible notifications or calendar export |
| `practice.completed` | Update evidence and review schedule |
| `quiz.completed` | Update topic evidence |
| `review.due` | Notify if opted in |
| `study.day.missed` | Generate recovery preview |
| `interview.scheduled` | Propose preparation sprint |
| `report.requested` | Generate analysis when privacy-compatible |
| `content.updated` | Reindex changed content |
| `week.completed` | Create progress summary |

Potential queues: `progress`, `notifications`, `ai-generation`, `ai-analysis`, `knowledge-indexing`. Start with one durable workflow. Reuse the existing planner's synchronous atomic behavior for core progress where appropriate; background jobs compute derived views, send notifications or perform expensive operations.

**Queue sequencing decision:** earlier research recommended starting with `ai-analysis`, but raw resumes are currently never stored. Start with a non-sensitive AI generation or progress-summary workflow unless a privacy-compatible resume-processing design is proven. Introduce `ai-analysis` after that gate. Do not silently store resumes in Redis, logs or failed jobs.

API returns `202 Accepted` with a job identifier for asynchronous operations. The client polls job state initially; consider SSE when justified. Track pending/running/succeeded/failed/cancelled states. Define retryability, exponential backoff with jitter, bounded attempts, dead-letter or failed-job inspection, cancellation semantics, reconciliation, graceful shutdown and quota limits. Workers should be idempotent because delivery and execution can repeat.

Persist critical business changes and outbox events together in a transaction where supported; dispatch reliably and tolerate duplicate delivery. Use unique event/action keys and atomic transitions. Never promise exactly-once external delivery; reconcile uncertain outcomes.

**Acceptance checks:** worker crash/restart, duplicate delivery, database/provider outage, retry exhaustion, Redis unavailable, cancellation races, expired/deleted user, and privacy of job payloads.

### 5.4 Pillar 4 — Adaptive Learning Engine and Skill Graph

Preserve My Plan as the core deterministic engine. The next step is measuring learning evidence instead of simply counting tasks.

| Current tracking question | Improved evidence question |
|---|---|
| How many problems solved? | Which topics can be solved independently? |
| Notes completed? | Can the student recall and apply the material? |
| Roadmap completed? | Can the student perform relevant practical tasks? |
| Study streak maintained? | Is understanding retained after a delay? |

Create a canonical skill/topic catalog linking prerequisites, DSA problems, CS notes, quizzes, DebugLab tasks, role requirements and interview questions. Extend the existing Role Analyzer skill catalog rather than making competing identifiers. A graph database is not required: begin with MongoDB references and adjacency lists.

Example record (illustrative schema, not existing API contract):

```json
{
  "topicId": "binary-search",
  "activityType": "dsa-problem",
  "outcome": "solved-with-hints",
  "difficulty": "medium",
  "durationMinutes": 24,
  "attemptedAt": "2026-12-09T10:00:00Z",
  "evidenceSource": "self-reported"
}
```

Differentiate self-reported completion, assisted solve, independent solve, quiz result, delayed recall and evaluated practical work. Imported completion does not prove independence. A user's confidence is not the same as mastery.

Start with explainable evidence labels: **Insufficient evidence**, **Practiced**, **Needs review**, **Demonstrated independently**. Show why a label exists, what the evidence is, and how to improve it. Numerical readiness scores must not be represented as scientifically validated mastery or hiring probability without validation.

Rules: respect available hours, prerequisites, protected commitments, plan windows, review budgets, previously completed work and explicit user preferences. Recommend changes when gaps matter; do not automatically rewrite major goals. Use a preview for plan rebuilds and retain version history.

**MVP:** one shared topic model, consistent evidence capture from existing DSA/quiz flows, topic summary and one actionable recommendation. Next: connect DebugLab and JD requirements.

**Acceptance checks:** duplicate completion across sheets, hints versus independent attempts, delayed reviews, stale previews, calendar/day boundaries, missed-week recovery, preservation of completed work and recomputation after corrections.

### 5.5 Pillar 5 — Knowledge Engine: RAG

Build **Ask PrepStack**, a source-backed learning assistant using the existing reviewed CS notes, roadmaps, behavioral material, DSA topic explanations and approved original practice content. Do not create a generic chat-with-PDF wrapper.

```mermaid
flowchart LR
    A[Reviewed content] --> B[Parse and chunk by section]
    B --> C[Embeddings and metadata]
    C --> D[(Search index)]
    Q[Student question] --> R[Hybrid retrieval and filtering]
    D --> R
    R --> G[Generation with retrieved evidence]
    G --> V[Validate citations and response]
    V --> O[Answer and related learning actions]
```

Recommended initial stack: Node.js/Express, MongoDB Atlas Vector Search (verify tier availability and cost), suitable embedding provider, hybrid keyword/semantic retrieval, existing AI provider abstraction and Zod. LangChain is optional. Implement a simple pipeline directly before adding orchestration libraries.

Example chunk:

```json
{
  "contentId": "dbms-indexing",
  "subject": "DBMS",
  "topic": "Indexing",
  "section": "B-Tree Indexes",
  "content": "Reviewed section text...",
  "embedding": [],
  "sourceUrl": "/notes/dbms/indexing",
  "contentVersion": 3,
  "visibility": "public",
  "lastReviewedAt": "2026-12-09"
}
```

Use section-aware chunks, stable IDs, source links, content/embedding model versions and incremental reindexing. Retrieve and rank relevant sources; refuse or qualify answers when evidence is insufficient. Validate that returned citations refer to actually retrieved content. A citation does not itself prove a claim is supported; evaluate grounding separately.

Personalization: choose explanation depth, examples, quizzes and prerequisites based on skill evidence. Provide a related learning action or plan suggestion, not an automatic major schedule change.

Example: student asks why indexes accelerate SELECT but slow INSERT. Retrieve reviewed DBMS sections, explain the trade-off with citations, offer an index quiz and optionally propose a relevant practice session.

**MVP:** one subject (DBMS), reviewed content, a small labelled question set, citation validation and source navigation. Expand only after results. Evaluate recall@k, citation validity, grounded correctness, abstention on unsupported questions, latency and cost. Include adversarial and cross-user tests. Start with public content; private documents require a separate permission and retention design.

## 6. PrepStack Autopilot: complete automation strategy

Autopilot is the cross-cutting capability that connects learning, career preparation and product operations. The aim is to remove avoidable administrative work, not to take control away from students. Use deterministic rules for predictable operations; use AI only when interpretation or generation adds genuine value.

### 6.1 Automation inventory and priorities

P0 refers to foundational improvements to existing functionality; it does not mean all integrations should ship immediately. P1 follows the foundation, P2 requires validated demand and P3 is deferred. Existing revision and sheet synchronization must be extended, not duplicated.

| Area | Trigger / automation | Result | Priority |
|---|---|---|---|
| Learning | Practice completed or explicitly logged | Normalize canonical problem ID; update matching sheet entries and plan state | P0 |
| Learning | Student reports independent/hinted/solution-assisted solve | Capture evidence and schedule an appropriate review | P0 |
| Learning | Quiz or delayed review completed | Update topic evidence and recommend next work | P0 |
| Learning | Study day missed or hours changed | Prepare constraint-checked recovery preview; retain completed work | P0 |
| Learning | Duplicate problems across sheets | Resolve stable IDs; do not count one completion multiple times | P0 |
| Learning | Repeated difficulty with a topic | Recommend prerequisites and focused practice | P1 |
| Learning | Weekly schedule | Summarize learning evidence, missed work and due reviews | P1 |
| Learning | Permitted external activity import | Reconcile with local records, prompt for outcome when unknown | P2 / permission gate |
| Learning | Targeted practice requested | Select reviewed questions appropriate to weak topics | P1 |
| Interview | Interview date + JD added | Preview role-specific sprint, revision and project questions | P1 |
| Interview | Interview approaching | Send opted-in reminders; surface relevant tasks | P1 |
| Interview | Interview completed | Record optional reflection; propose improvements; resume previous plan | P1 |
| Career | Job description added | Analyze requirements, map evidence and suggest study actions | P1 |
| Career | Application recorded | Store status, target role and optional follow-up date | P1 |
| Career | Follow-up due | In-app or opted-in reminder; user sends message | P1 |
| Career | Weekly schedule | Summarize job applications and preparation progress | P2 |
| Career | Relevant job alerts | Use authorized feeds or explicit user imports | P2 / permission gate |
| Productivity | Plan confirmed | Export `.ics` calendar events on request | P1 |
| Productivity | Daily/weekly reminder due | Send current plan or report, respecting preferences | P1 |
| Productivity | User authorizes calendar access | Propose preparation slots around availability | P2 |
| Productivity | Browser companion quick-log | Record user-selected problem and outcome; open next task | P2 |
| Productivity | GitHub link or authorized integration | Link relevant projects; retrieve permitted activity as context, not mastery proof | P2 |
| Productivity | Interview invitation forwarded/imported | Extract candidate date/role, ask for confirmation | P2 |
| Campus | Mentor assignment published | Notify members and offer personal-plan adjustments | P2 |
| Campus | Cohort report due | Generate authorized aggregate report | P2 |
| Operations | Code or dependency change | Automated tests, linting, audits, build and release checks | P0 |
| Operations | Content updated | Validate links and catalog; later reindex affected RAG chunks | P0/P1 |
| Operations | Scheduled maintenance | Backup, restore verification, expired data cleanup and job reconciliation | P0 |
| Operations | Health / quota / failure threshold | Alert owner; record errors, queue lag and provider availability | P0 |
| Operations | Weekly schedule | Privacy-conscious product usage and retention report | P0 |

Do not build auto-application bots or indiscriminate scraping. Do not promise automatic external sync without checking official terms and interfaces. User-initiated quick logging is the initial cross-platform approach. Notifications must be opt-in by channel, respect timezone and quiet hours, be deduplicated, and offer unsubscribe/disable controls. No guilt-based reminders.

### 6.2 Example workflows

**Practice completion:** student logs a Binary Search solve → normalize problem ID → update canonical completion and matching sheet projections → capture assisted/independent outcome → calculate next review → refresh derived Today view → propose a material plan adjustment only if needed. An imported acceptance result cannot establish whether hints were used.

**Interview:** student enters a Node.js interview in five days and a JD → Role Analyzer extracts requirements and verifies evidence → Skill Graph identifies gaps → Knowledge Engine recommends content → planner calculates a realistic sprint for the student's hours → student sees diff, excluded work and preservation of history → approves → reminders and review tasks scheduled → original plan resumes after sprint according to explicit rules.

**Missed day:** detect missed eligible work using student's study-day boundary, not midnight UTC → compute recovery preview without touching completed history → show time/scope trade-off → student accepts, changes or rejects. Repeated notifications must not become harassment. Paused plans and protected commitments are respected.

**Career:** student records a job application and follow-up date → reminders generated with explicit preferences → user records interview outcome or feedback → evidence-based practice suggestion. The platform does not send applications or contact recruiters autonomously.

### 6.3 Automation controls and approval model

| Level | Policy | Examples |
|---|---|---|
| Automatic | Safe, authorized, predictable internal derivations | Update skill snapshot, calculate review, deduplicate completion |
| Suggest and approve | Material changes require a preview and explicit confirmation | Rebuild schedule, change deadline, start sprint, change target role |
| Explicit user action | Sensitive sharing or external communications require clear user intent and permission | Share resume or progress, send recruiter messages, connect external accounts |

My Automations should expose switches for reminders, optional recovery suggestions, weekly reports, interview suggestions, calendar export and other relevant preferences. Show last run, reason, state, failures/retry where appropriate and next scheduled run. Do not expose mandatory integrity rules as switches that can disable security or corrupt state. Keep core Today and review calculations useful even when notifications or AI are disabled.

### 6.4 Trigger-condition-action implementation

Start with a small allowlisted registry of predefined rules, not a general n8n-style builder. Version events and rules. Enforce the user identity at the API/worker boundary; do not trust arbitrary event payloads or allow users to execute custom code.

```javascript
// Illustrative rule; not an existing API contract.
const rule = {
  id: 'schedule-dsa-review',
  version: 1,
  trigger: 'practice.completed',
  conditions: { activityType: 'dsa', revisionEnabled: true },
  actions: ['upsertSkillEvidence', 'scheduleRevision', 'refreshTodayView'],
  approvalRequired: false
};
```

```json
{
  "eventId": "unique-event-id",
  "type": "practice.completed",
  "version": 1,
  "userId": "student-id",
  "occurredAt": "2026-12-09T10:00:00Z",
  "payload": {
    "problemId": "binary-search-01",
    "topicId": "binary-search",
    "outcome": "solved-with-hints",
    "evidenceSource": "self-reported"
  }
}
```

```mermaid
flowchart TD
    A[Authenticated activity / scheduled event / authorized integration] --> B[Validate and persist domain event]
    B --> C[Match predefined rule and preferences]
    C --> D[Check ownership, conditions and policy]
    D --> E{Requires approval?}
    E -->|Yes| P[Versioned proposal and preview]
    P -->|Confirmed and still valid| J[Dispatch eligible action]
    E -->|No| J
    J --> W[Idempotent handler or BullMQ worker]
    W --> R[Persist results and execution history]
    W -->|Failure| F[Bounded retry or reconciliation]
    F --> R
```

Suggested collections (adapt to existing schemas): `domainEvents` / outbox, `automationRules`, `automationRuns`, `skillEvidence`, `skillSnapshots`, `actionProposals`, `notificationPreferences`, `integrationAccounts`, `auditLogs`. Do not automatically create all of them; introduce only the collections required by the next release. Apply compound unique indexes to deduplication keys (e.g. event ID + rule version + action). Separate event retention, job retention and sensitive audit retention. Recheck authorization and user preference at execution time, not just enqueue time.

Test duplicate/out-of-order events, timezone changes, daylight-saving transitions, stale plan versions, cancellation, deleted accounts, opt-outs, retry exhaustion, queue outage and recovery, provider quota, and unauthorized external access. Store only necessary identifiers and minimal data in queues; avoid tokens, raw resumes and sensitive conversations in payloads and logs.

## 7. DebugLab, Interview Mode and Browser Companion

### 7.1 DebugLab — practical engineering flagship

Purpose: teach real software development work (read code, diagnose, fix, test, explain). Use original exercises based on lessons from PrepStack, InForge and VaultDrive, without exposing confidential internship code or real user data.

| Track | Starter challenge |
|---|---|
| JavaScript | Diagnose asynchronous race / promise error |
| React | Fix stale closure, incorrect dependency or state update |
| Node.js | Diagnose a blocked event loop |
| Express | Fix middleware order and error handling |
| SQL | Fix a wrong JOIN or transaction assumption |
| Authentication | Reason about refresh rotation and concurrent requests |
| MongoDB | Identify unnecessary query work or poor index choice |
| Redis | Diagnose stale cache and invalidation problems |
| APIs | Fix duplicate request processing and explain idempotency |
| Testing | Find the root cause of a failing test rather than patching the assertion |

Challenge format: scenario, reproducible symptom, code snippet or small fixture, expected behavior, hints, patch choices or diagnosis, explanation, tests/expected results and linked skills. Capture attempts and assistance level; distinguish assessed results from self-reports. Start with 10–15 reviewed, narrow challenges in JavaScript/React/Node/SQL. Prioritize quality over volume. Use safe static exercises initially; arbitrary code execution requires isolated, resource-limited, network-restricted sandboxes with abuse controls and a separate security review.

### 7.2 Interview Mode and Career Workspace

Extend the existing Role Analyzer and interview sprint rather than building another disconnected planner. MVP: manually enter role, date, JD, study hours and optional project evidence. Show remaining time, evidence gaps, required topics, excluded topics, targeted revision, project explanations and mock session. Let the student approve a sprint and preserve the previous plan. Later introduce a lightweight job tracker with application status, follow-up date, interview notes and self-reported outcomes. Add permitted job alerts and richer AI interview rehearsal only after proving the core workflow.

Example five-day sprint with 10 available hours: 3h JS/Node, 2h database fundamentals, 2h project explanations, 2h DSA review, 1h mock interview. This is illustrative, not a default template for every candidate. Selection is based on actual job requirements and evidence.

### 7.3 Browser Companion and integration boundaries

Start with a user-initiated extension or bookmark workflow: open today's tasks, explicitly log selected problem URL and outcome, save a note, view due reviews and navigate to PrepStack. Use minimal permissions, scoped authentication and no collection of external passwords or session cookies. Never bypass access controls. Review the relevant platform and browser extension terms before collecting data or automating activity. External automatic synchronization is conditional; manual import must remain useful.

Calendar progression: downloadable `.ics` first, then optional Google Calendar integration with least-privilege OAuth. Email progression: manual interview entry or a user-provided invitation first; limited, consented integrations later if needed. Do not request full Gmail access for a feature that does not require it. Provide revocation and clear deletion behavior for all integrations.

## 8. Architecture and implementation standards

Retain the modular monolith and current database. Logical modules are not separate deployed services. Add separate background workers when needed, not a large microservices rewrite. Keep the deterministic planner independent of the LLM and preserve existing architectural boundary tests.

```mermaid
flowchart TD
    U[React student / mentor workspace] --> API[Express API: auth, RBAC, validation]
    API --> P[Planner and skill evidence]
    API --> C[Coach and Role Analyzer]
    API --> K[Knowledge and practice]
    API --> O[Campus and career modules]
    P --> DB[(MongoDB source of truth)]
    C --> DB
    K --> DB
    O --> DB
    DB --> E[Durable outbox dispatcher]
    E --> Q[(BullMQ-compatible Redis / Valkey)]
    Q --> W[Background workers]
    W --> DB
    W --> AI[AI providers / authorized integrations]
    K --> V[(Vector / text index)]
    C --> AI
    K --> AI
```

Conceptual module layout (map to actual repository before refactoring):

```text
server/src/
  modules/
    auth/ planner/ progress/ readiness/ practice/
    coach/ knowledge/ analyzer/ career/
    organizations/ cohorts/ notifications/ analytics/
  infrastructure/
    database/ redis/ queues/ ai/ observability/
  events/ workers/ shared/ app.js
```

Implementation conventions: use stable domain contracts and canonical IDs, validate boundaries with Zod, enforce ownership and tenant scope on every query, maintain API error semantics, use atomic updates or transactions for invariants, use explainable rule versioning, keep migrations/backfills reversible where possible, and measure before optimizing. Add TypeScript incrementally in new modules; avoid migrating the entire application merely for resume keywords. Use Docker Compose for reproducible local services, CI for tests and builds, and basic logs/metrics before adopting advanced tracing.

**Release checklist:** identify deployed commit; run relevant unit/integration/browser tests; verify migrations and rollback; run a smoke test on deployed services; inspect logs and queue/AI budgets; publish known limitations; verify user opt-outs and account deletion; confirm new UI is accessible on mobile. Keep benchmark methodology and results reproducible. Never present laptop load-test results as production capacity.

## 9. Acquisition and retention

### 9.1 First 10 → 50 → 200 → 1,000 users

These are milestone targets, not growth predictions. Focus on students who actually complete meaningful sessions, not vanity signup counts.

| Stage | Acquisition experiment | Evidence to collect before expanding |
|---|---|---|
| 10–20 | Personally onboard college juniors, friends and active job seekers; execute existing two-week student study | First task completion, actual return visits, confusing flows, missed-day recovery |
| 50 | Free 14/30-day placement-preparation challenge via permitted college groups, coding clubs, LinkedIn, Discord/Telegram | Returning learners, referrals, feedback, completion and recovery |
| 200 | Publish useful public preparation pages, free previews and original exercises | Search impressions, activation, retention by channel, content usefulness |
| 1,000 | Student ambassadors, community partnerships, creator collaborations, shareable plans and voluntary progress cards | Retention and cost to serve at growing volume; mentor/college demand |

For the first study: recruit a small cohort with varied schedules; obtain consent for usage analytics; ask about current tools and time constraints; observe sign-up, plan generation and first session without coaching every click. Check in after several days and again at two weeks. Capture reasons for non-return as well as positive feedback. Distinguish qualitative observations from measured outcomes; the small cohort cannot establish general learning efficacy.

### 9.2 Search and distribution

Public pages to prioritize: 30-day placement plan, 15-day Node.js interview plan, DSA with two hours per day, DBMS questions for freshers, MERN/React interview preparation and a resume-to-job skill-gap explanation. Build original, useful content that connects to real PrepStack actions. Use descriptive titles, canonical URLs, sitemap, internal links, accessible markup and Search Console. Consider pre-rendering public React pages before a framework migration. No bulk AI-generated SEO pages or unauthorized reproduction of paid competitor material.

Share actual engineering insights and student outcomes with consent. Obtain permission before posting to communities. Make shareable progress private by default, with explicit preview and revocation. Consider a custom domain and brand checks only when the expense is manageable.

### 9.3 Retention loop

Today → practice → evidence → review → useful recommendation → next study session. Every completed activity should reduce confusion about the next step. Keep the initial plan preview frictionless; require login only where account persistence is necessary. Make recovery compassionate and useful rather than punishing missed days. Ask users what they would otherwise do manually, and prioritize removing those repeated tasks.

## 10. Product metrics and evaluation

North-star candidate: **weekly active learners completing at least three meaningful preparation sessions**. Define a session (e.g. one completed eligible task, evaluated exercise or substantive review), deduplicate event retries, and track cohorts rather than page views.

| Metric | Definition / use |
|---|---|
| Activation | Share of new accounts that create a plan and complete a first learning task within a defined window |
| D1 / D7 retention | Share of a defined activation or signup cohort completing a meaningful session on the specified local day; keep denominator consistent |
| Weekly active learners | Unique learners completing at least one meaningful session in a week |
| Plan adherence | Completed eligible tasks / scheduled eligible tasks, accounting for approved pauses or plan changes |
| Recovery rate | Share of learners with missed work who return and complete a task within a defined recovery window |
| Review success | Independent delayed-review outcomes, reported with evidence source |
| DebugLab outcomes | Completion, hint usage, repeat attempts, error patterns |
| AI quality | Helpfulness, grounded correctness, citation accuracy, false or unsupported claims |
| AI economics | Provider usage, cost per active learner, quota errors and latency |
| System reliability | API errors/latency, job age, failure rate, duplicate effects, notification delivery |
| Career outcomes | Voluntary self-reported interviews and offers; no causal employment claims |

Illustrative funnel: 2,000 visitors × 20% signup × 60% activation × 35% D7 retention among activated learners = 84 D7 returning activated learners. These are hypothetical assumptions, not actual PrepStack metrics or industry benchmarks.

Use privacy-conscious analytics (minimal own events or a suitable service such as PostHog with configuration reviewed). Never send raw resumes, tokens, private messages or sensitive study data to analytics tools. Define measurement windows and consent, and maintain a small dashboard for decisions. Assess whether improvements increase real sessions and decrease unnecessary manual work.

Evaluation plan: preserve planner scenario tests and report release versions; complete the existing Role Analyzer labelled benchmark against its keyword baseline (including false reassurance and quote verification); evaluate RAG with reviewed questions, recall@k, correctness, abstention, source validity and cost; test Coach with adversarial and stale proposals; conduct qualitative student trials before introducing unvalidated readiness scores. Use results to decide what ships.

## 11. Security, privacy and sustainable operations

The current free-tier deployment is a useful starting point, not an uptime guarantee. Always-on workers, queue persistence, notifications, backups, vector indexes and AI calls may create new costs. Validate provider plans, limits, persistence, eviction behavior and compatibility before committing to an architecture. Separate cache assumptions from durable job requirements. Define a monthly budget and per-user/app AI quotas; prefer deterministic operations when possible. Preserve manual flows during provider failure. Consider paid infrastructure only when usage and reliability justify it.

| Concern | Required control |
|---|---|
| Auth/session safety | Preserve rotation, replay checks, ownership, CSRF protections and revocation tests |
| AI tool safety | Allowlist, schema validation, server policy, no unrestricted writes, approval gates |
| RAG safety | Reviewed content, permission-aware retrieval, validate citations, treat retrieved text as data, test injection and leakage |
| Resume privacy | Preserve no-raw-resume-storage promise; do not persist it in queues or logs; review third-party processing and consent |
| Multi-tenancy | Deny by default, organization-scoped queries, least privilege, cross-tenant tests and audit |
| Data retention | Document collection purpose, retention, export/deletion and backup lifecycle; revoke integration credentials |
| Reminders | Opt-in, timezones, quiet hours, dedupe, unsubscribe, no pressure or unsolicited contact |
| External data | Permitted links/APIs/imports only; no scraping or collecting credentials without authorization |
| Code execution | No arbitrary untrusted code on app server; isolated resource-limited sandbox if ever implemented |
| Backups | Schedule appropriate backups and periodically test restoration; document recovery objectives |
| Observability | Structured redacted logs, health checks, job metrics, quota alarms, trace IDs and error budgets |
| Release | CI, test environments, dependency audits, deployment smoke checks, rollback and incident notes |

Do not claim complete legal compliance, zero risk, guaranteed AI correctness or exactly-once external actions merely because controls exist. Investigate applicable privacy/legal duties and provider terms when real usage grows; this is an engineering plan, not a legal assessment.

## 12. Unified execution roadmap

**This is the only canonical build order.** Dates are illustrative part-time targets, not commitments. Move forward when exit criteria are met, not merely when a calendar month ends. The two source roadmaps are reconciled here: validation first, shared skill foundation next, then focused DebugLab and durable automation, RAG before Coach, institutional expansion last. Introduce background processing in a non-sensitive flow before moving the Role Analyzer. Do not rebuild functioning My Plan or existing revision logic.

### Phase 0 — December 2026: validate and stabilize (P0)

- [ ] Confirm current deployed release and essential login, plan, recovery and mobile flows.
- [ ] Rerun relevant tests; record results and known limitations.
- [ ] Instrument privacy-conscious activation and learning events.
- [ ] Recruit 10–20 student testers; run the two-week study from the existing README.
- [ ] Fix observed onboarding, Today, review and recovery friction.
- [ ] Keep job applications and interview preparation as the immediate personal priority.

**Exit:** stable first-session experience, meaningful user feedback, baseline usage measurements, no unresolved critical regression. Do not require a large user count to start learning from feedback.

### Phase 1 — January 2027: Skill Graph and core Autopilot (P0)

- [ ] Extend canonical skill/topic and problem IDs; map existing content and prerequisites.
- [ ] Capture DSA/quiz evidence, source and assistance level consistently.
- [ ] Derive explainable topic labels and actionable next steps.
- [ ] Extend existing sheet sync, review scheduling and recovery with duplicate-safe events.
- [ ] Add recovery previews, optional automation preferences and a simple activity history where missing.
- [ ] Run a small placement challenge with real students and review retention.

**Exit:** one learning activity updates all relevant internal views correctly; duplicate events do not duplicate evidence; completed history is preserved; users understand and can act on the evidence labels.

### Phase 2 — February 2027: DebugLab and reliable background work (P1)

- [ ] Release a small set of reviewed JS/React/Node/SQL debugging challenges.
- [ ] Connect outcomes and related resources to Skill Graph and Today.
- [ ] Implement durable events/outbox where required; introduce one non-sensitive BullMQ workflow.
- [ ] Add bounded retries, idempotent handlers, job status, failure inspection and recovery.
- [ ] Add opt-in review reminders and weekly reports if students want them.
- [ ] Verify worker infrastructure, privacy and operating cost; test duplicates, outages and restarts.

**Exit:** students can complete meaningful practical exercises; a background workflow works without duplicate side effects and failures are visible/recoverable. Existing synchronous core behavior remains reliable.

### Phase 3 — March 2027: Knowledge Engine (P1)

- [ ] Build versioned ingestion for one reviewed subject, initially DBMS.
- [ ] Verify vector-search/embedding availability and budget; implement hybrid retrieval and metadata filters.
- [ ] Build Ask PrepStack with real citations, related practice and unsupported-answer handling.
- [ ] Create labelled retrieval/answer evaluation dataset and test adversarial inputs.
- [ ] Measure quality, latency and cost before expanding to all subjects.
- [ ] Connect content recommendations to Skill Graph; publish public learning pages where useful.

**Exit:** cited sources are real retrieved sections, answers are evaluated against a reviewed baseline, and failures degrade safely; students demonstrate usefulness in actual study sessions.

### Phase 4 — April 2027: Coach, Interview Mode and career automation (P1)

- [ ] Implement restricted read-only context tools and proposal schemas.
- [ ] Connect Coach to existing plan/recovery/sprint previews; validate plan version and confirmation.
- [ ] Extend Role Analyzer into job-specific learning recommendations; complete labelled benchmark.
- [ ] Add manual interview date/JD entry, targeted practice and lightweight application/follow-up tracking.
- [ ] Introduce asynchronous resume analysis only after a privacy-compatible design is verified.
- [ ] Test permissions, injection attempts, stale proposals, provider failure and audit trails.

**Exit:** student can go from a JD or interview date to a realistic approved sprint, with no silent changes or raw-resume persistence. Manual path still works without AI.

### Phase 5 — May–June 2027 and beyond: integrations, community and Campus (P2)

- [ ] Add `.ics` export and user-initiated browser quick logging where demanded.
- [ ] Investigate external sync permissions and approved APIs; implement only permitted integrations.
- [ ] Pilot a small study group/mentor cohort with explicit sharing boundaries.
- [ ] Introduce organization memberships and tenant-scoped access only after demand.
- [ ] Expand cohort reports and placement-drive workflows based on partner feedback.
- [ ] Consider infrastructure upgrades, custom domain and institutional pricing only when justified.

**Exit:** sustained individual student usage; proven demand for collaboration; cross-tenant isolation tested; operational costs understood. Do not equate 1,000 signups with product-market fit.

### Backlog / explicit non-goals (P3)

Defer full LeetCode clone or large general-purpose judge, native apps, full social network, unlimited AI chat, autonomous agents with unrestricted writes, generic visual workflow builder, mass AI content generation, mass job applications, complex microservices/Kafka/Kubernetes, comprehensive college admin and payments before validated demand. These are not permanent prohibitions; revisit with evidence and a budget. Do not postpone user testing until the backlog is complete.

## 13. Engineering learning and professional identity

Learn technology through product needs rather than disposable tutorial projects.

| Technology / discipline | PrepStack application |
|---|---|
| TypeScript | Incremental typed domain contracts, Coach and Knowledge modules |
| BullMQ and Redis/Valkey | Background jobs, dedupe, rate limits, bounded cache and locks |
| SQL and database fundamentals | Understand transactions, indexes and query analysis; keep MongoDB where it serves the product |
| Vector search / embeddings | Knowledge Engine and retrieval evaluation |
| LLM tool calling / evaluation | Coach, guarded execution and evidence-based analysis |
| Docker Compose | Reproducible local development and test dependencies |
| GitHub Actions | CI, regression and deployment checks |
| OpenTelemetry | Trace API/worker operations when basic logs and metrics warrant it |
| AWS fundamentals | Future infrastructure and object storage only if justified |
| Product analytics | Activation, retention, recovery and cost-to-serve |
| System design | Reliable events, state transitions, tenant isolation and scaling |

Build publicly on GitHub and LinkedIn using actual results: why deterministic planning is preferable for schedule constraints; what the 5,000 generated scenarios test; how the local CPU profile led to 24→122 req/s; what real students found confusing; what failed during worker recovery; how citation evaluation improved Knowledge Engine; how approval gates protect plan changes. Report benchmark environments and distinguish local verification from deployment. Publish failures and limitations as well as successes; obtain permission before sharing student stories or data.

A future resume entry can position you as **PrepStack — Founder & Software Engineer** if that accurately describes your role. Mention completed systems, independently explainable engineering decisions, verified performance and actual user outcomes. Do not claim future features or imaginary usage. Build an identity through useful releases, not simply a long feature list.

## 14. Research references and limitations

### 14.1 Source documents

- Owner-supplied first research export: `Pasted text(1).txt` (five engineering pillars, strategy, growth and product roadmap).
- Owner-supplied second research export: `Pasted text (2)(1).txt` (competitive research, automation and differentiation).
- PrepStack README: [repository](https://github.com/SahilSameer18/prepstack), as supplied in the earlier conversation. Refer to its `PROJECT_STATUS.md`, `BUILD_CHECKLIST.md`, `TESTING.md`, `docs/plans/MY_PLAN_PLAN.md`, `docs/research/STUDENT_CHECK.md`, `docs/research/ANALYZER_BENCHMARK.md` and `docs/research/SCALING_REPORT.md` when implementing. Their current repository contents have not been independently audited in this consolidation.

### 14.2 Reference links for follow-up verification

Competitor public websites are linked in Section 3. The exports do not retain full article-level citations for every claim; the URLs below are useful official documentation entry points, not a claim that every original citation has been recovered or every policy rechecked during this merge.

| Topic | Reference |
|---|---|
| Job idempotency and retries | [BullMQ documentation](https://docs.bullmq.io/) |
| Vector / hybrid search | [MongoDB documentation](https://www.mongodb.com/docs/) |
| RAG and LLM security | [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) |
| Coding integration permissions | [LeetCode terms](https://leetcode.com/terms/) — review current terms and obtain permission as necessary |
| Organic search | [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Product validation | [Y Combinator Library](https://www.ycombinator.com/library) |
| Practical assessments | [CoderPad](https://coderpad.io/), [NeetCode](https://neetcode.io/), [Interview Cake](https://www.interviewcake.com/) |

### 14.3 Cross-check and decision record

- All five engineering pillars are represented in Section 5, with event-driven execution in Section 6 and release milestones in Section 12.
- All five automation categories (learning, interview, career, productivity and maintenance) are represented, including user preferences and approval boundaries.
- Every competitor named in the supplied research exports is carried into Section 3, with additional categories explicitly labeled as future research rather than verified audits.
- The conflicting roadmap sequences have been replaced by one dependency-based sequence. Background resume analysis was intentionally moved behind the privacy gate. External progress sync moved behind the permission gate; internal tracking is still foundational.
- Existing planner, review logic and Role Analyzer should be extended, not reimplemented. Numerical priority/threat scores from the earlier analyses are omitted because they were subjective, not market measurements; qualitative priorities are preserved. Synthetic dashboards and interactive previews are converted to concrete requirements and examples rather than presented as real data.
- Research baseline remains 9 December 2026; this document combines the prior research, not a new live verification of every competitor's latest features, pricing or market share. No guarantee of product-market fit or industry leadership is made. Future dates and targets are planning assumptions, not predictions.

**The next action is Phase 0, not another architecture rewrite. Make PrepStack indispensable to a small group of students, measure why, then expand its capabilities until it can serve a much larger preparation ecosystem.**

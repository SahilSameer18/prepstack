# PrepStack Roadmap Module — Phase 8 Research and Implementation Companion

**Gap-correction result:** all 59 existing sheet-practice entries now preserve their exact topic through the resolver and public sheet page. Bare/invalid links remain usable; no problem keys/progress changed. The owner confirmed projects remain learner assignments, not reference apps. The existing [execution report](../../docs/content/checks/roadmap-activities-examples.results.json) inventories all 127 project briefs across sixteen paths and separates 16 representative concept fixtures from full project execution. [Checks](../../TESTING.md#cross-module-gap-correction--26-december-2026).
## Phase 8A — interactive reading map complete locally

**26 December 2026:** Phase 8A is implemented locally for all **16 roadmaps / 127 existing milestones / 290 topic groups** using the same content, routes and IDs. Bare roadmap routes open Map; Read steps opens the existing reader. Legacy fragment-only URLs still open their original step/topic directly. Selecting a node never changes saved progress.

Desktop uses a compact connected route for paths without optional branches and a core route with a separate branch lane where branches exist. Mobile keeps one vertical core path, details beneath the selection and optional extensions in a separate section. Topic previews and descriptions come from existing authored data. Solid connections mean suggested reading order; the detail panel lists actual prerequisites. No false completion, lock, mastery or progress state is shown.

The owner authorised refinement after rejecting the first plain-box presentation and requested limited testing. Navbar, global CSS/animations, curriculum, planner catalogues, saved progress and Knowledge content are unchanged. No package, backend, AI call, database write, deployment or embedding refresh is needed for this UI-only change. Independent learner/physical-device review and owner acceptance of the final look remain separate.

[Current execution](../../BUILD_CHECKLIST.md#current-execution) and [verification](../../TESTING.md#phase-8a-interactive-visual-roadmaps--26-december-2026) define this delivery. Wider shared skill graphs, personalised evidence overlays and roadmap editing are not silently included. The sixteen phases and existing top-level build order remain intact.

## Current learner correction — 26 December 2026

Owner-approved correction is complete locally: **16 roadmaps / 127 steps / 290 topic groups / 1,231 named topic entries**. The connected step path, visible topics, entry guidance and Learn / Do / Check tasks replace the confusing presentation. All original 272 group IDs and 83 original milestone IDs remain; the nine planner catalogues, saved progress, Today, navbar and animations are preserved. Seven expansion readers remain reading paths, not new planner goals.

The owner rejected the added downloads/local API starter feature; it is removed. Do not add such features without discussion. Ordinary manual practice and official resources remain. Independent specialist review, learner comprehension, physical-device review and live deployment are separate; local checks do not prove those outcomes.

[Current execution](../../BUILD_CHECKLIST.md#current-execution) and [final evidence](../../TESTING.md#roadmap-learner-correction--26-december-2026) supersede earlier proposal/pending statements. The approved connected reader is implemented. Broader Phase 8A graph scope is not silently marked complete; discuss any further visual work before coding.

## Current publication checkpoint — 26 December 2026

Owner-approved production code now exposes all 16 roadmap readers, 127 milestones and 272 activities. The seven expansions are no longer development-only candidates in the UI; they remain unsupported as My Plan goals. Planner snapshots, original IDs and scheduling are unchanged. Historical candidate/draft labels below explain authoring provenance, not a current reader gate. Independent specialist review is pending and is not implied by owner publication approval. [Current checklist](../../BUILD_CHECKLIST.md#current-execution), [verification](../../TESTING.md#production-publication-readiness--26-december-2026), and [deployment/Knowledge steps](../../docs/HANDOFF.md#production-release-steps) distinguish code readiness from live deployment. Next: plan Phase 8A visual navigation without a duplicate curriculum or progress store.

## Current execution and refinement boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

**Prepared for:** Sahil Sameer Siddique, PrepStack  
**Date:** 21 December 2026 (IST)  
**Revision:** 1.8 — Phase 8.2 local presentation preview

**Scope:** Phase 8 Roadmaps and supporting research for later releases  
**Repository:** [SahilSameer18/prepstack](https://github.com/SahilSameer18/prepstack) · [Live PrepStack](https://prepstack-ss.vercel.app)

The [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) sets the build order. The [build checklist](../../BUILD_CHECKLIST.md#current-execution) records approved work. This companion gives Phase 8 a proposed first release and retains the research for later decisions.

**Current implementation scope.** Preserve and upgrade all nine existing paths and assess the seven named expansion candidates through the six subphases and explicit batches in [section 15](#15-implementation-sequencing-and-work-packages). Expansion research is approved scope; candidates become released paths or specialisations only after their own coverage, prerequisite and review checks. Sixteen directions in scope does not mean sixteen implemented or published roadmaps. Backend can be the first internal integration example; a single-milestone learner pilot is not a mandatory pause before drafting the rest. Keep reading public, reuse the supported My Plan preview/save flows, preserve IDs/progress and link only available material under its release gates. Learner feedback and independent review remain separate evidence; do not claim them from local tests.

**Release boundaries.** Phase 8A adds the visual graph after the list and links are stable, including expansion entries only as their underlying content is ready. The seven candidates below are now in Phase 8 planning/research scope; further career tracks and cross-module integrations require separate scope decisions. Publication and review gates still apply to every batch.

## Table of contents

1. [Executive summary and decisions](#1-executive-summary-and-decisions)
2. [Baseline and constraints](#2-baseline-and-constraints)
3. [Research methodology and competitor benchmark](#3-research-methodology-and-competitor-benchmark)
4. [Public learner feedback and opportunity matrix](#4-public-learner-feedback-and-opportunity-matrix)
5. [Demand research and roadmap expansion](#5-demand-research-and-roadmap-expansion)
6. [Product specification and user journeys](#6-product-specification-and-user-journeys)
7. [UX, information architecture and screens](#7-ux-information-architecture-and-screens)
8. [Curriculum framework and existing-track blueprint](#8-curriculum-framework-and-existing-track-blueprint)
9. [New-roadmap blueprints](#9-new-roadmap-blueprints)
10. [Example end-to-end roadmap](#10-example-end-to-end-roadmap)
11. [Realistic planning and scheduling](#11-realistic-planning-and-scheduling)
12. [Learning evidence, assessment and feedback](#12-learning-evidence-assessment-and-feedback)
13. [Architecture, content contracts and integration](#13-architecture-content-contracts-and-integration)
14. [Migration, privacy, security and operational limits](#14-migration-privacy-security-and-operational-limits)
15. [Implementation sequencing and work packages](#15-implementation-sequencing-and-work-packages)
16. [Testing, acceptance criteria and learner validation](#16-testing-acceptance-criteria-and-learner-validation)
17. [Content operations and maintenance](#17-content-operations-and-maintenance)
18. [Resource and evidence index](#18-resource-and-evidence-index)
19. [Open decisions and deliverables](#19-open-decisions-and-deliverables)

---

## 1. Executive summary and decisions

### 1.1 The problem

A learner can already find hundreds of good free tutorials, visual roadmaps, courses and lists of technologies. The hard problems are deciding **what matters now, what depth is appropriate, what's a realistic time commitment, how to practice independently, and what to do after falling behind**. A roadmap is only useful if it helps someone act.

PrepStack's existing product proposition is a free, realistic, recoverable interview study plan. The next roadmap module should make that promise applicable to learning a role or a skill.

### 1.2 Proposed product promise

**Explore what a role involves. Choose a realistic learning path. Build and demonstrate skills. Adapt your plan when life happens.**

Do not claim that following a roadmap makes a person employable or guarantees a placement. Role readiness varies by employer, team, seniority and assessment. A course-completion percentage, a resume evidence match and evidence of actual learning are different concepts.

### 1.3 Core decisions

| ID | Proposed decision | Rationale |
|---|---|---|
| RD-01 | Preserve all nine current tracks, content IDs/links, existing progress and planner behavior. | Protect learners and avoid rebuilding functioning systems. |
| RD-02 | Treat role, skill, stack branch and interview path as different views on one shared skill graph. | Avoid duplicate topics and conflicting progress. |
| RD-03 | Provide **Explore**, **My Path**, and **Interview** views, with an accessible list equivalent to the graph. | Reduce overwhelm without hiding the wider role. |
| RD-04 | Every promoted milestone defines prerequisites, outcomes, priority, effort components, practice and evidence criteria. | Make depth and completion actionable. |
| RD-05 | Reuse My Plan for estimation, calendar, recovery, review scheduling and preview/confirm writes. | One scheduler and one source of dates. |
| RD-06 | Keep completion, knowledge, implementation, transfer and defense evidence independent; no hiring score. | Avoid false reassurance. |
| RD-07 | Use curated canonical content and actual references; AI may suggest but cannot invent IDs or silently mutate paths. | Predictability, free-tier sustainability and trust. |
| RD-08 | Expand the catalog according to evidence, entry-level accessibility, reuse, cost and review capacity. | Avoid adding fashionable but shallow roadmaps. |
| RD-09 | Pilot one existing track first, then migrate in slices and add new tracks only after gates pass. | Minimize risk while testing the architecture. |
| RD-10 | Current phase remains roadmap infrastructure/content migration. Phase 13 is removed; retain external JS/TS resources. Phase 14 covers language-independent backend engineering. | Maintain agreed dependency order. |
| RD-11 | All roadmap pages publicly browseable; personalized persistence protected by login. | Preserve the free learning model. |
| RD-12 | Build original content/UI, use sources responsibly, cite primary documents and review licenses. | Respect intellectual property and avoid cloning competitors. |

### 1.4 Success criteria (proposed, not achieved)

- A first-time visitor can choose a role or skill, understand the next action and preview a feasible path without creating an account.
- A returning learner can resume a plan after an interruption without lost progress or duplicate tasks.
- Every published core milestone has stable IDs, valid references, a prerequisite explanation, at least one practice activity, and an honest definition of done.
- Role Analyzer recommendations resolve into existing skills; resume evidence is not labeled as competency.
- A new roadmap reuses common skills and does not create orphaned or duplicate progress.
- Mobile, keyboard-only and screen-reader users can complete the same navigation and planning tasks.
- Pilot evidence supports usability and content validity. No expansion is marked shipped based merely on headings, test stubs or AI review.

## 2. Baseline and constraints

### 2.1 Authoritative inputs for this proposal

- **PrepStack README** (user-supplied copy, 21 Dec 2026): documented product and engineering features.
- The [master roadmap](../whole/PREPSTACK_MASTER_ROADMAP.md) governs sequencing. The [content upgrade plan](../whole/CONTENT_UPGRADE_MASTER_PLAN_V2.md) supplies content and architecture safeguards.
- The public competitor and technical resources indexed in section 18.
- Local checks covered the roadmap catalog and planner capacity rules. Confirm the baseline commit, route map, saved progress and deployed behavior before Phase 8 implementation.

The local [plan data loader](../../server/src/modules/plan/planData.js) returned **nine roadmaps and 83 steps**, with **47 steps containing at least one practice entry**. Backend had practice entries for all eight steps. These counts describe existing links. Each resource and activity still needs review for coverage, access and fit before release.

### 2.2 Existing roadmap catalog (documented)

| Existing track | Keep | Potential improvement |
|---|---|---|
| Frontend | Yes | Accessibility, testing, realistic independent UI work, role vs framework path |
| Backend | Yes | Prerequisite order, stack choices, DB/HTTP/security/testing milestones |
| Full Stack MERN | Yes | Composition of frontend/backend shared skills; integration/deployment |
| Android Development | Yes | Kotlin/Compose progression, offline state/testing, device constraints |
| Data Analytics | Yes | SQL, cleaning, statistics, dashboard interpretation and data communication |
| Machine Learning | Yes | Stats, data preparation, baselines, evaluation and reproducibility |
| DSA & Problem Solving | Yes | Dependencies, application, independent variants, delayed recall |
| Java & Spring Boot | Yes | Stack branch with Java/OOP/testing, persistence/security/API |
| DevOps & Cloud | Yes | Linux/networking, CI/CD, containers, operations, cost and safe labs |

README says steps already contain objectives, topics, time ranges, related practice links, checkpoints, mini-projects and curated official resources. Preserve meaningful fields and history. Do not replace them with a graphic-only experience.

### 2.3 Existing capabilities to retain

- Deterministic My Plan generator/adjuster; public preview, confirm-before-save, stale-preview rejection, preserve completed work, pause/resume and lighter days.
- DSA sheets, quiz data, study results, review ladder and synchronization.
- Role Analyzer (closed, documented 120-skill catalog, server-computed resume evidence match; audit exact registry and coverage).
- AI project generator; semantic search and Ask PrepStack (documented local build/benchmark, deployment unverified).
- React/Vite/Tailwind frontend, Express/MongoDB backend, optional Redis/Valkey, existing validation/auth/rate limits and tests.
- Existing docs and mandatory protection/governance gates; free-tier design; private user records must not enter public retrieval index.

### 2.4 Explicitly out of scope for Phase 8 initial slice

- Replacing existing scheduler, rebuilding frontend, new database solely for a graph, new vector infrastructure, custom code judge, arbitrary hosted execution, mandatory paid tools, auto-editing resumes, guaranteed interview outcome predictions.
- Publishing incomplete placeholder curricula as released role roadmaps.
- Reproducing competitor diagrams, proprietary UI, source explanations, course content or project prompts.
- Implementing DebugLab independently here; integrate only via its approved plan/typed references when available.
- A standalone JS/TS course is removed. Keep language resources in Roadmaps; do not implement Phase 14 backend lessons as an unapproved roadmap rewrite.
- Claiming a new market ranking from job boards without a documented sample and methodology.

## 3. Research methodology and competitor benchmark

### 3.1 Approach and evidence labels

Public product pages, curricula and help/docs establish what providers claim or show. Reddit discussions provide qualitative reports, not causal evidence or representative ratings. Demand sources provide snapshots/projections, not all-market vacancy counts. No authenticated paid-course walkthrough, controlled head-to-head evaluation, live mobile screenshot audit or independently verified job-placement outcome was completed.

Evidence codes: **H** = historical PrepStack documentation; **C** = publicly observable/documented competitor capability; **U** = anecdotal learner feedback; **D** = labor-market/demand signal; **L** = learning/curriculum standard or research; **P** = PrepStack proposal; **V** = requires validation. Absence of public evidence does not prove a competitor lacks a feature.

### 3.2 Core benchmark (as of research access, Dec 2026)

| Competitor / type | How it presents the path | Realism & strengths | Gap to investigate / decision for PrepStack | Evidence |
|---|---|---|---|---|
| **roadmap.sh** — direct role/skill map | Interactive connected topics; detailed and beginner variants; clickable resources, tracking, role projects; AI creation/chat and code-review exercises | Wide landscape, alternatives, community curation; useful for discovery. Full-stack FAQ warns short timelines depend on prior ability. Breadth is not a fixed syllabus. | Some learners cannot identify the next step or depth. Offer compact default route, explicit required vs alternatives, outcomes, prerequisites and actual schedule integration. Do not assert it lacks AI, quizzes or projects. | C01–C05, U01–U04 |
| **Educative** — adaptive course/path | Onboarding quiz, curated course paths, weekly milestones, progress and adaptive pacing (provider description). | Promising personalized sequencing, written interactive learning and practice. Paid efficacy and actual execution not tested. | Make path rationale inspectable; deterministic baseline, previewed recovery, open resources and assessment provenance. Not a unique claim that personalization exists. | C06 |
| **The Odin Project** — structured curricula | Foundations then ordered full-stack courses, readings and projects. | Repeated practical builds; honest FAQ says duration varies. Independent work builds problem-solving. | Learners can get lost in readings or stalled by difficult projects. Give short internal objectives, optional bridge tasks, reset/recovery. | C07–C09, U05–U07 |
| **Boot.dev** — backend hands-on path | Sequenced courses/chapters with guided and independent projects. Published Python/Go path describes 16 courses, 8 projects and ~12 months for most beginners. | More realistic long-term framing than a short crash course; practice across tools. | Test prerequisite readiness before project jumps; provide local-first options and gradually fade hints. 12 months is provider estimate and not comparable to other workloads. | C10, U08–U09 |
| **Codecademy** — structured career paths | Course modules, estimated hours, prerequisites, projects, quizzes, certification; also job-check/simulation tools as advertised. | Clear syllabus and beginner onboarding. Full-stack path advertises ~150 hours of curriculum activities; supplemental learning is excluded. | Separate guided activity from independent transfer; no misleading completion-to-job claim. | C11–C13, U10 |
| **Full Stack Open** — technical curriculum | Ordered parts, growing applications, exercises and explicit programming/Git/web/database prerequisites. | Free, detailed, practical. For programming fluency it suggests substantial prior practice (100–200 hrs). | Don't recommend technical depth to a complete beginner without prerequisites; offer entry diagnostic and bridge route. | C14, U11 |
| **Frontend Mentor** — challenge learning | Level-based paths, short lessons followed by practical challenges/projects, including accessibility and testing. | Independent implementation, useful project briefs and feedback. | Tie challenge results back to specific skills; recommend review or next activity; encourage original extensions. | C15, U12 |
| **NeetCode** — DSA path | Compact dependency graph opens selected problem lists; solutions/explanations. | Suggested order reduces decision load within DSA. | Preserve existing DSA sheets, connect prerequisites and spaced review; test unseen variants, not just repeat questions. | C16, U13 |
| **Grind 75** — interview schedule | Configurable hours, weeks, topics and difficulty; organized practice lists. | Useful example of feasibility prioritization. | Reuse PrepStack scheduling/recovery across role + DSA/CS activities; never build a parallel calendar. | C17 |
| **Pluralsight** — role/skill learning paths | Levels, learning collections, labs and Skill IQ or verified assessments where available. | Entry-point and skill-depth assessment concept; custom paths. | Optional diagnostics, separately labeled evidence and no overconfidence from quiz results. | C18 |
| **CodeCrafters / Hello Interview** — adjacent practical/interview learning | Multi-stage systems projects/checks; interview-focused practice and explanation. | Demonstrate how to connect practical tasks and defense. | Reuse existing projects, upcoming DebugLab and simulations; don't clone or promise a hosted judge. | C19–C20 |

### 3.3 UI patterns to study, not replicate

| UI pattern | Example | Adopt | Avoid |
|---|---|---|---|
| Large graph with linked topics | roadmap.sh backend [view](https://roadmap.sh/backend) / [PDF](https://roadmap.sh/pdfs/roadmaps/backend.pdf) | Dependencies, branches, clickable node detail and alternatives | Default enormous map, visual-only information, exact copied layout |
| Compact dependency graph | [NeetCode](https://neetcode.io/roadmap) | Trace a manageable cluster; click for actions | Excessive cross-links, treating graph completion as competence |
| Ordered course tree | [Odin](https://www.theodinproject.com/paths/full-stack-javascript) | Expand/collapse sections, milestone summaries, project placement | Endless syllabus with no next action or alternative |
| Personalized path | [Educative](https://www.educative.io/blog/learn-to-code-personalized-learning-plans) | Goals and preferences, pacing and short checkpoints | Opaque recommendation score, forced quiz/sign-in before browsing |
| Project catalog | [Frontend Mentor](https://www.frontendmentor.io/learning-paths), [Boot.dev](https://www.boot.dev/paths/backend) | Short brief, level, acceptance criteria, self-directed implementation | Selecting project because it sounds impressive rather than teaches target skills |
| Curriculum facts | [Codecademy](https://www.codecademy.com/learn/paths/full-stack-engineer-career-path) | Audience, prerequisite, effort breakdown, list of modules | One universally promised completion date |
| Configurable schedule | [Grind 75](https://www.techinterviewhandbook.org/grind75) | Show time budget and exclusions early | Independent scheduling engine for every roadmap |

## 4. Public learner feedback and opportunity matrix

Public discussions are deliberately sampled for both benefits and friction. They are not a survey, and some older reports predate current features.

| Evidence | Date / source (full links in §18) | What learner reports | Proposed response | Validate |
|---|---|---|---|---|
| U01 | Jan 2023, r/developersIndia | BTech student overwhelmed by backend breadth and unsure which stack to choose; maintainer reply describes the map as a landscape. | Recommended stack branch + clear optional choices; explain “you don't need everything.” | First-click task, stack-choice comprehension |
| U02 | Aug 2026, r/Backend | First project required Git/API knowledge that learner hadn't encountered in expected order. | Validate practical prerequisites, bridge activities and dependency DAG. | Check every core project against its prerequisites; pilot first task |
| U03 | Apr 2024, r/Backend | Roadmap feels too extensive; others advised choosing a single language and building a project. | Default core path and “Explore more” after milestone. | Time to first useful action |
| U04 | Jun 2025, r/Backend | Comprehensive resource coverage is praised, but practice must be deliberately attached. | One action path per topic: learn → practice → checkpoint. | Practice start rate and resource satisfaction |
| U05 | Jan 2023, r/learnprogramming | Multiple external readings with different voices became confusing despite appreciation for structure. | One concise authored objective/explanation + primary references + optional alternatives. | Link usefulness and confusion interviews |
| U06 | Mar 2026, r/theodinproject | Inconsistent study caused forgotten material and repeated restarts. | Existing recoverable My Plan, spaced review, nonjudgmental catch-up. | Interrupted-week recovery scenario |
| U07 | Aug 2023, r/learnprogramming | Learner completed coursework but found a new independent full-stack application difficult. | Independent variant, integration capstone and defense; no automatic mastery for tutorial. | Unseen transfer task |
| U08 | Jul 2025, r/learnprogramming | Paid Boot.dev learner praised accessible basics/community but struggled at later conceptual jumps. | Prereq diagnostic, remediation and graded hint ladder. | Blocker reporting; successful bridge use |
| U09 | Nov 2025, r/learnprogramming | Boot.dev learner liked sequence/research and asked whether completion translates into job outcomes. | Explicit scope and limits; project evidence and interview practice separated from hiring prediction. | Learner can explain score meanings |
| U10 | Jun 2025, r/learnprogramming | Codecademy learner liked organization and interactivity but criticized excessive prompts and rigid answers. | Multiple acceptable implementations and gradually reduce scaffolding. | Run independent exercise and rubric |
| U11 | Nov 2021, r/webdev | One Full Stack Open learner benefited after strengthening JS/React prerequisites. | Make prerequisites observable and offer bridges instead of silent difficulty spikes. | Diagnostic validity |
| U12 | Sep 2025, r/HTML | Frontend Mentor user described repeated projects and uncertainty about next skill. | Map project evidence to learning recommendations; update study route with consent. | Recommendation relevance review |
| U13 | Sep 2023, r/leetcode | Users praised NeetCode's ordering for reducing overwhelm. | Progressive dependency groups across roles/skills. | Compare map-only vs guided usability |

### Opportunity matrix

| Problem | Existing competitive responses | PrepStack hypothesis | Evidence status |
|---|---|---|---|
| Overwhelm | Beginner maps, curated paths, diagnostics | Default “core route” with broader explore/optional nodes | C/U/P; needs user test |
| Unclear depth | Quizzes, course modules, assessments | Explicit exit criteria by target (explain, implement, debug, transfer, defend) | C/U/P |
| Unrealistic dates | Self-paced courses, time-based DSA study plans | Time-budgeted plan, omitted work summary, forecast and recoverable changes | H/C/P |
| Tutorial hell | Challenges and guided projects | Guided → independent task → variation → defense; preserve feedback | C/U/L/P |
| Scattered resources | Curated topic links and course platforms | Registry of short reviewed resources + internal notes/DSA/projects links | H/C/U/P |
| No personal next action | AI tutor and diagnostics exist | Explain why a particular activity is next; deterministic fallback | C/P |
| Inappropriate career goal | Career paths and job check tools exist | Role/JD gap view separated from demonstrated competency | H/C/P |

## 5. Demand research and roadmap expansion

### 5.1 Evidence, interpretation and limitations

This section answers “what is useful to add next?”; it is not a universal top-jobs ranking or a forecast with guaranteed outcomes. Use role-based demand, skills, entry-level suitability and the cost of maintaining good learning material together. Sources have different populations and periods.

| ID | Market evidence | Implication for catalog | Boundary |
|---|---|---|---|
| D01 | WEF Future of Jobs Report 2025 identifies AI/ML specialists, big-data specialists and software/application developers among fast-growing job categories, with AI/data and networks/cybersecurity among growing skill areas. | Keep general SWE; add data/AI/security paths. | Global employer expectation to 2030, not India's present junior vacancies. |
| D02 | India's 2026 job-posting sample reported by Careers360 (18,752 live postings, 26 Sep–26 Oct): software engineers 20.3%, data analysts 13.5%, DevOps 9.0%, data engineers 7.7%, QA 6.7%; only 4.3% tagged junior/entry. | Maintain software tracks, add data engineering and QA/SDET; keep realistic entry-level alternatives. | One sample reported from LinkedIn/Naukri company feeds; not all India jobs, deduplication and tags need source-method review. |
| D03 | Dec 2026 reporting on Naukri JobSpeak year-end review: AI/ML hiring rose 29% during 2026 while overall IT/software services hiring was flat; experienced/specialized demand remained strong. | Add applied AI engineering; make foundations and seniority explicit. | Secondary reporting of job-board index, not job guarantee or unique people hired. |
| D04 | India GCC Tech Talent Landscape reporting (Q2 FY27, Jul–Sep 2026) identifies increasing AI/data and cyber demand even as aggregate GCC technology hiring declined. | AI/data, cloud security and operational skills as extensions. | GCC-specific, not all India; do not extrapolate to fresher hiring. |
| D05 | DSCI/SANS Indian Cyber Security Skilling Landscape Report press release (May 2026): practical skills gaps and hard-to-fill roles; reports reduced entry-level operational reliance and need for advanced skills. | Defensive cybersecurity foundations with safe practical labs and honest progression. | Survey/industry study, not vacancy count; no exploit lab on real targets. |
| D06 | Dun & Bradstreet India GCC evolution report (2026) describes leaders' demand expectations for AI/ML, data and domain expertise. | Combine engineering with domain context; do not add a prompt-only career path on hype. | Intent survey, not realized hiring or entry-level accessibility. |
| D08 | CIEL HR (Aug 3, 2026) reports FDE hiring in India grew 130% year-on-year; 52 organizations were recruiting in July. | Add a distinct FDE specialization combining delivery, integration and engineering. | Recruiter analysis, not all-India vacancy count; growth may reflect a small initial base. |
| D09 | Indeed job-posting data reported by Indian Express (Oct 15, 2026) indicates Indian FDE postings grew 1,807% YoY in June 2026, then moderated. | Treat FDE as a rapidly growing, time-sensitive signal rather than a permanent ranking. | Secondary reporting; absolute postings and junior share not established. |
| D10 | Scaler-commissioned CMR Sep 2026 survey of >1,000 engineers and 200 enterprise decision-makers: 60% of surveyed employers were recruiting or intended to recruit FDE/FDE-like talent within 12 months; 66% preferred 3–5 years of experience, only 8% preferred under 3 years. | Provide early-career preparation and advanced transition routes; prioritize realistic entry prerequisites. | Surveyed sample; preferences can overlap, stated intentions are not completed hires, and course-provider commissioning warrants caution. |
| D11 | OpenAI's public FDE listing and Palantir's FDSE job description emphasize customer-facing delivery, integration, software engineering and end-to-end ownership. | Use employer task evidence to define an applied capstone rather than a generic chatbot project. | Individual job descriptions, not market-wide seniority requirements; OpenAI example is San Francisco, not India. |

### 5.2 Catalog hierarchy: avoid 100 disconnected roadmaps

The upgraded catalog should organize content as **career paths**, **skill paths**, **stack variants**, and **interview paths**. A career path is an audience-specific composition of shared skills; a stack is a decision/variant, not a duplicate role. A skill path can be short (e.g., SQL or Docker). An interview path combines relevant skills with a target role and DSA, CS and behavioral activities; it is not a new content corpus.

| Catalog group | Examples | Audience / status |
|---|---|---|
| Existing career tracks | Frontend, Backend, MERN Full Stack, Android, Data Analytics, ML, DevOps/Cloud | Existing; migrate without removing |
| Existing stack/skill tracks | Java + Spring Boot, DSA & Problem Solving | Preserve catalog entry and links; map to shared graph |
| Expansion Wave A — data / practical engineering | **Data Engineering, QA & Test Automation, AI Application Engineering (GenAI/LLM Systems)** | High-priority candidate role paths; require evidence, resources and reviewers |
| Expansion Wave B — safe security and infrastructure | **Cybersecurity Foundations / Security Analyst**, **Platform Engineering & SRE**, **MLOps / ML Engineering** | Foundational prerequisites; publish only core path first, no senior-role promise |
| Expansion Wave B — customer-facing applied engineering | **Forward Deployed Engineering (FDE / FDSE)** | High-priority specialization after relevant software/integration/deployment foundations; applied AI prerequisites only for its AI branch; students can explore a foundation bridge |
| Expansion Wave C — optional role candidates | iOS/mobile (Swift), cross-platform Flutter/React Native, cloud security / DevSecOps, Data Science / Applied AI, accessibility-oriented frontend or cloud solutions | Demand and reviewer validation first; combine with existing where overlap is high |
| Stack branches / skill packs | Python/FastAPI, .NET/C#, Go, Next.js, TypeScript, PostgreSQL, Redis, system design, Linux/Git, Docker, CI/CD, Kubernetes, AWS/Azure/GCP | Branch or skill path, not separate duplicate full career roadmaps |
| Emerging-specialization watchlist | AI agent systems, LLM evaluation & safety, AI security, multimodal applications, inference/model serving, event streaming, data platform governance, FinOps, edge AI, WebAssembly/Rust systems | Preview/experimental only after prerequisites; do not label widely in demand without specific evidence |
| Interview routes | Campus SDE/placement, backend internship, frontend internship, data analyst, QA automation etc. | Derived from role skills and My Plan; no employer guarantees |

### 5.3 Recommended expansion order

| Candidate | Evidence strength (qualitative) | Entry-level fit | Shared-content reuse | Effort/review risk | Recommendation and rationale |
|---|---|---|---|---|---|
| Data Engineering | Strong directional D01/D02/D04 | Foundation entry possible; production platforms need experience | SQL, Python, DBMS, backend | Medium-high | Wave A, first new role: clearly different tasks from analytics, strong documented signal |
| QA / SDET | Direct sample D02; role breadth needs more evidence | Strong fit for internships with coding/test fundamentals | DSA, frontend/backend, DebugLab, CS | Medium | Wave A; practical checks are aligned with PrepStack |
| AI Application Engineering | Strong broad AI signals D01/D03/D04/D06, exact junior role labels less certain | Intermediate; starter projects accessible after programming/API/data basics | Backend, RAG, ML, security, evaluation | High; API cost, freshness | Wave A after prerequisites; focus on evaluation, not buzzword prompts |
| Cybersecurity Foundations | Directionally strong D01/D04/D05 | Foundation path useful; specialized ops roles can be harder to enter | Networks, OS, web security, logs | High; safety/SME review | Wave B; safe defensive curriculum, separate career/specialization levels |
| Platform/SRE | DevOps signal D02; exact titles require fresh sample | Intermediate, operational experience matters | DevOps/Cloud, backend, HLD, monitoring | Medium-high | Wave B; derive from existing DevOps rather than duplicating |
| MLOps / ML Engineering | Related AI/data signals; direct title evidence needs validation | Intermediate/advanced | ML, data engineering, DevOps | High | Wave B after ML/data deployment content exists |
| Forward Deployed Engineering | Strong directional role-specific D08–D11; absolute junior demand remains uncertain | Intermediate/advanced; early-career bridge rather than direct job promise | Backend, AI App Eng, integrations, RAG/eval, DevOps, security, behavioral and project delivery | High; realistic simulations, domain context and specialist reviewer needed | High-priority Wave B specialization immediately after its shared prerequisites are released; no need to wait for unrelated MLOps content |
| Cloud security / DevSecOps | Related cybersecurity/cloud signals, exact demand validate | Intermediate | Cyber, DevOps, cloud | High | Skill specialization after foundational tracks |
| Agentic AI / AI eval | Emerging technical focus; title/demand not established by broad data | Not standalone beginner role | AI App Eng, testing, backend | High/fast-changing | Skill modules first; avoid “prompt engineer in 30 days” |
| Go/.NET/Python/Next.js | Stack-specific demand must be sampled | Stack dependent | Shared SWE | Medium | Technology variants only when role and evidence justify |
| iOS/cross-platform | Evidence not sufficient in current demand sample | Entry possible with tools/access | Android, frontend | High (device/tool limits) | Later candidate, validate demand and learner requests |

**Current scope:** nine existing paths plus seven named expansion candidates are included in Phase 8 planning and research. The Wave A/B labels above explain the earlier research grouping; the current execution batches and overlap decisions are in section 15. Up to **16 discoverable entries** are possible if all candidates qualify, but some are specialisation views over shared foundations, not duplicate full curricula. Do not describe them as built, released or a verified demand ranking. Existing skill/stack entries and their URLs remain discoverable.

### 5.4 Repeatable demand-review method (before new track approval)

1. Pick market and role level: India internships/freshers, India junior 0–2 years, India experienced, optional global separate.
2. Record source, date, methodology, search terms, platform, eligibility labels and time range. Use official employer pages or permitted datasets; do not scrape in violation of terms. Collect a manageable, deduplicated sample; distinguish missing seniority from junior.
3. Report observed counts and denominators by role family. Deduplicate same company/title/location/description where possible; retain reasonable uncertainty. Don't compare a job-board share with an employer forecast as if equivalent.
4. Map repeated requirements to canonical skill IDs; show “required”, “preferred”, “appeared in sample” and confidence. Note alternatives and contradictory requirements. Do not assume every job requires every skill.
5. Interview 5–10 proposed learners and 2–3 relevant reviewers/practitioners as a qualitative pilot; not representative research.
6. Score candidate on directional evidence, learner request, junior accessibility, shared-content reuse, reviewer capacity, exercise feasibility, cost/safety and freshness burden. Use ordinal rationale, not fake precision.
7. Require a named reviewer, prerequisite map, at least one complete milestone with real resource/preparation and acceptance criteria, verified links, production-safe assessment plan and content inventory before approval.
8. Refresh market evidence quarterly as a proposed operating cadence (or earlier if a major shift); source/date in UI. For low-confidence signals, show “emerging” or “insufficient data”, not “hot”.
9. On change: demote recommendation rather than delete a published roadmap or reset learner progress. Preserve historical versions.

## 6. Product specification and user journeys

### 6.1 Target audiences and jobs to be done

| Persona | Main constraint | Starting experience | Desired outcome |
|---|---|---|---|
| First/second-year student | Unsure which role is suitable | Little/no coding | Browse roles, see prerequisites, try a small task |
| Placement student | Fixed deadline, classes/exams | Some CS/DSA, uneven practical experience | Select interview scope and understand what fits |
| Intern candidate | Specific JD and stack | Small project experience | Target gaps, build a role-relevant artifact, rehearse |
| Career switcher | Limited weekly hours | Adjacent skills, full-time job | Skip verified basics, choose role route, recover from missed time |
| Working engineer | Job-specific upskilling | Some practical competency | Learn a specific skill or advanced branch efficiently |
| Returning learner | Interrupted history or forgotten topics | Completed activities, stale recall | Preserve history and resume realistically |

### 6.2 Functional requirements

These requirements cover the full module vision. The current subphases and later work are described in [section 15](#15-implementation-sequencing-and-work-packages).

| ID | Requirement |
|---|---|
| FR-01 | Browse roles, skills, stack variants and interview routes without signup; searchable/filterable catalog with accessibility equivalent. |
| FR-02 | Show audience, prerequisites, assumed background, alternative stacks, recommended depth, core/optional scope, effort range, reviewed version and data freshness. |
| FR-03 | Topic detail: plain-language objective, prerequisites and why, resources (internal first where verified), one recommended free resource, optional alternatives, practice activity, exit criteria, limitations and next action. |
| FR-04 | Select a goal/focus, skills already known (self-reported or demonstrated separately), hours/week, dates and preferences; preview via My Plan. |
| FR-05 | Show total required minutes/range, schedule capacity, review reserve, included/partial/excluded activities, possible completion range and why. Save only with explicit confirm. |
| FR-06 | Support multiple stack choices and existing track history; re-evaluate paths without marking alternate choices complete. |
| FR-07 | Allow direct exploration, non-blocking prerequisite warnings and an optional bridge; never force reading all content in graph order. Planner must respect hard dependency constraints. |
| FR-08 | Show separate activity completion, assessment evidence and review due; self-reported known topics clearly labeled. |
| FR-09 | Skill/topic links resolve to available content, practice, project, DebugLab and interview activities; unavailable future modules show planned status and a safe alternative. |
| FR-10 | User can pause, resume, change availability, switch goal or request new role; existing plan's review/preview semantics remain intact. |
| FR-11 | Integrate Role Analyzer by proposing skill priorities with user confirmation and explicit missing/unknown mapping. |
| FR-12 | Give resource/report issue action, last checked/review date, and transparent content revision notice. |
| FR-13 | Retain historical deep links, search index and accessibility when catalog is updated. |
| FR-14 | Offer evidence-backed relevance labels (established, growing signal, emerging, unverified); label region, observation date, seniority caveat, source. |
| FR-15 | Do not publish a new path until syllabus, prerequisites, practice, references, governance, review, migration and acceptance gates are met. |

### 6.3 User journeys

**J1 — Beginner exploring.** Open catalog → compare roles by work and prerequisites → choose Backend → default compact route (not every framework) → try first bridge or tiny practice → preview plan as guest → sign in only to save.

**J2 — Placement deadline.** Pick backend internship/interview focus → optionally link current DSA and CS preparation → provide available study days + date → My Plan says core priorities fit and lists omitted advanced skills → confirm → Today remains minimal → after a missed week preview reflow → confirm.

**J3 — Experienced learner.** Pick skill SQL indexing / testing → optional entry diagnostic → label prior demonstrated/self-reported evidence → schedule only selected milestones plus reviews → complete independent task → revisit unfamiliar variant later.

**J4 — Role Analyzer.** Analyze resume vs JD → review requirement quotes and match score (resume evidence only) → choose gaps (not guesses) → map confirmed requirements to shared skill IDs → show prerequisites and capacity → preview merge/replace existing plan → learner confirms.

**J5 — Switching stack.** User currently studies Java/Spring and switches to Node/TypeScript → shared HTTP/Git/relational concepts/activity history remain visible; Java-specific framework activity does not become Node completion → preview differences in scope, dates, evidence → confirmation.

**J6 — Learner returning.** After pause, show short summary of completed, review-due and next eligible action. Offer selective revisit or existing recovery flow. Do not restart completed milestones or guilt the learner.

**J7 — New roadmap discovery.** User filters “Growing in India” → sees dated evidence and role level caveat → compares Data Engineering vs Analytics vs ML → selects Data Engineering → visible prerequisite bridge from SQL/Python → no track appears as entry-level simply because it's trendy.

## 7. UX, information architecture and screens

### 7.1 Navigation

Proposed navigation structure (route names examples only; preserve actual routes verified in Phase 0):

- **Roadmaps** — catalog, categories and search.
- **Roadmap detail** — overview plus three tabs: Explore, My Path, Interview Focus.
- **Skill detail** — accessible drawer on desktop, full page/sheet on phone with canonical deep link.
- **My Plan** — existing home for daily execution, dates, review and recovery, not a duplicate inside roadmaps.
- **Projects/Practice/Notes** — existing module deep links. Project workspace and DebugLab only when implemented.

Keep global search and existing nav. Avoid a separate dashboard just for roadmaps if existing dashboard can render a compact “continue learning” link.

### 7.2 Catalog layout

Recommended primary screen, not a visual clone:

```text
Roadmaps                          [Search roles or skills]
Explore a role or choose a focused skill.

[Resume learning] [Compare paths]          [My Plan]

Choose a goal
[Career roles] [Skills] [Stacks] [Interview paths]

Filters: Experience • Category • Time commitment • Region/relevance
Sort: Recommended | Recently reviewed | A–Z

┌───────────────────────┐ ┌───────────────────────┐
│ Backend Developer     │ │ Data Engineering       │
│ Core + later depth    │ │ Candidate / released*  │
│ Prereqs: coding basics│ │ Prereqs: Python + SQL   │
│ 7 milestone groups    │ │ Growing signal: India   │
│ [Explore] [Plan]      │ │ [Explore] [Plan]        │
└───────────────────────┘ └───────────────────────┘

* Actual visible status and counts must be truthful; an unapproved candidate
  belongs in a preview/watchlist, not the released catalog.
```

Each card: title, one sentence describing tasks, intended audience, prerequisite indicator, published scope and last reviewed date. Career relevance may be shown on detail or filtered catalog, never filler labels. Do not use decorative rankings, guessed salaries, fabricated enrollment numbers or “100% job-ready” promises.

### 7.3 Roadmap detail

Phase 8 starts with a vertical milestone list, clear prerequisites and direct links to released activities. The graph, extra views and controls below are concepts for Phase 8A or later.

```text
Backend Development     [Share] [Save preference]
Role summary: Build and maintain APIs, data systems and reliable services.
Goal: [Learn role | Interview | Skill gap]       Stack: [Node/TS ▼]

[Explore]  [My Path]  [Interview Focus]

Explore (default compact map)               Skill detail
Foundations ── HTTP ── API ── Database       HTTP request/response
                 │        └─ Testing         Objective + prerequisites
                 └─ Auth/security            [Learn] [Practice]
                    │                         Exit criteria
                  Deploy                      Resource(s) + reviewed date
                    └─ Performance (later)    [Preview adding to My Plan]

[Show wider landscape]  [Accessible outline]
Legend: core • branch alternatives • extension • selected activity
```

- Graph edges mean prerequisite relation only; “related” links shown separately (not misleading arrows).
- Default is a small milestone-level subgraph. Collapse sections, expand locally, search a node, show focused prerequisites, zoom/pan optional. List is a first-class view, not an inferior fallback.
- On 360/390px phones default to vertical milestone sequence and skill detail page. No two-axis scrolling required for important content or interaction. Provide keyboard focus order, text labels for state and accessible filters.
- My Path shows current milestone, next action, reason, prerequisite gaps, estimated effort, link to plan preview/Today; do not show stale date if planner unavailable.
- Interview Focus shows role/seniority and goal-based skill groups, linked exercises/questions, user-confirmed JD priorities, coverage vs evidence; no universal employer-specific checklist.
- Learner can explore advanced topics without accidentally adding them to plan.
- State transitions: public/guest, signed in no plan, active plan, paused, archived, retired node, no match, slow network/API error, offline fallback, quota/outage, stale metadata. Preserve local exploration state carefully; do not imply unsaved changes were persisted.

### 7.4 Topic drawer/page anatomy

1. Title and target depth, skill ID stable URL.
2. Why it matters; work example.
3. Required prerequisites and reason; optional related skills.
4. Learning outcome + expected effort (learn, guided, independent, checkpoint; review cost separately).
5. Primary action **Learn** (verified internal content or selected external source).
6. Practice brief with starting conditions, deliverables, hints ladder, acceptance rubric and constraints.
7. Assess / reflect / review; evidence type explicit.
8. Sources, version, review date, report issue; related roadmap appearances share skill state.
9. Next recommended action and explanation, preview before add/modify plan.

### 7.5 Accessibility and performance requirements

Target WCAG 2.2 AA; see [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/). Use semantic structure, keyboard navigation and escape/focus restoration for modal/drawer, visible focus, contrast, meaningful alt/labels, non-color-only states, reflow and target sizing. Graph drawing must not prevent access to same content/actions through text. Support reduced motion; avoid mandatory drag/zoom. Test 320, 360, 390 and 768px widths plus desktop.

Measure current route loading, JS size, latency, interaction and browser memory under comparable conditions; define budgets after baseline. Prefer simple SVG/HTML for bounded clusters, lazy-loaded graph code only if necessary, static content projection, paginated/filterable catalog. Do not load entire registry/all project bodies and embedding chunks on first render. Accessibility/performance gates are release blockers for core journeys; no numeric superiority claims before testing.

## 8. Curriculum framework and existing-track blueprint

### 8.1 Role × skill × depth

One skill may occur in many roles with different priority and target depth. Example: HTTP is core for frontend/backend, supporting for data engineering, and security-relevant for cyber. “JavaScript” is a skill; Node and frontend are usage contexts. Avoid changing a learner's level merely by switching roles.

Use the existing governance's six depth levels and eight competencies (knowledge, reasoning, implementation, optimization, verification, engineering, communication, ownership). Exact names and meanings must be reconciled with CONTENT_GOVERNANCE_STANDARD.md. The following illustrative operational mapping must not override that standard:

| Example level | Observable task | Evidence |
|---|---|---|
| Recall | Define/explain a term without copying | Short-answer or quiz, method labeled |
| Reason | Explain a trade-off and predict failure | Scenario reasoning |
| Apply | Implement a small working task with minimal guidance | Reviewed artifact or tests |
| Verify/Debug | Find error, test edge cases, interpret failure | DebugLab/test result |
| Transfer/Optimize | Solve unfamiliar variant, measure and justify change | New task + comparison |
| Defend/Own | Explain design, limitations, maintenance/security and next steps | Structured rubric, peer/mentor if available |

A learner should know target outcomes before starting. Do not need every topic at maximum depth; tailor to chosen scope, role seniority and employer evidence. A quiz may test recall/reason; it cannot prove production engineering.

### 8.2 Anatomy of a roadmap path

- **Role definition:** tasks, assumed prerequisites, target audience and exclusions.
- **Foundation bridge:** selected common prerequisites (programming, Git, CLI, data/network basics).
- **Core skills:** highest priority concrete capabilities aligned to a selected goal, not all technologies.
- **Stack alternatives:** choose a valid branch; don't require every database/language/framework.
- **Milestones:** each milestone groups skill activities; end with observable task.
- **Extension:** advanced/specialization, clearly optional for a beginner goal.
- **Interview activities:** DSA/CS/practical/behavioral as appropriate, not a universal MAANG checklist.
- **Capstone:** integrate skills into a project with tests, documentation and design explanation.
- **Sources:** primary references and maintained curated resources; all claims reviewed.

### 8.3 Proposed track-level blueprint (preserve all existing steps; reconcile one-by-one)

These outlines are **planning targets, not a complete syllabus**. Existing content, links and checkpoints must be mapped to them, not removed. Standalone JS/TS curriculum is removed; language resources stay linked. Deeper language-independent backend engineering belongs to Phase 14.

| Existing path | Foundation → core progression | Independence/exit project | Advanced / optional |
|---|---|---|---|
| Frontend | Web/Git → semantic HTML, CSS layout → JS/DOM, async/API → framework components/state → accessibility → testing/deploy | Accessible responsive application, real API, loading/error states, unit/E2E tests | Perf profiling, SSR, design systems, deeper TypeScript |
| Backend | Language/Git → HTTP → API contracts and validation → SQL/data modeling → auth/security → tests/deploy | Inventory API with roles, tests, docs and logs | Caching, queues, observability, scaling, multi-service trade-offs |
| Full Stack MERN | Use frontend/backend foundations → React UI + Node/Express API + MongoDB → auth → integration/tests → deployment | Multi-user inventory/issues app with tested endpoints, accessibility and deployment notes | SQL alternative, performance, real-time, reliability |
| Android | Kotlin/Git → Compose UI/state → navigation → persistence/networking → error/offline handling → testing | Offline-capable task app with retry and state restoration | Background work, profiling, app release, architecture choices |
| Data Analytics | Questions → spreadsheets/SQL → cleaning and validation → statistics basics → visualizations/dashboard → communication | Reproducible sales analysis with clear data provenance and limitations | Experiment analysis, advanced SQL, one BI tool |
| Machine Learning | Python, math/stats → clean/split datasets → baseline → supervised/unsupervised selection → metrics, validation, leakage checks → reproducibility | Compare simple models on public/synthetic data with honest evaluation and error analysis | Deep learning, serving, responsible evaluation; MLOps branch later |
| DSA | Language/complexity → arrays/hashing → two pointers/stack/search → linked lists → recursion and backtracking → trees → heaps/graphs → DP/advanced patterns | Solve original unfamiliar variant independently, explain correctness/complexity, delayed review | Specialized harder patterns only when appropriate |
| Java & Spring Boot | Java fundamentals/OOP → collections/exceptions → HTTP → Spring REST/DI → persistence/transactions → testing/auth/deploy | Tested appointment API with validation, persistence, structured failures | Messaging, observability, JVM performance, Spring ecosystem extensions |
| DevOps & Cloud | Linux/CLI/networking/Git → automation and artifacts → CI → containers → simple deploy → logs/metrics/rollback | Reproduce local service deployment with pipeline, health checks and rollback procedure | IaC/cloud-provider branch, Kubernetes, SRE, cost and incident response |

### 8.4 Resource and project authoring rules

- At least one free, verified primary resource per core topic; where primary docs assume too much, add a short original bridge. Optional trusted secondary lessons; avoid resource dumping.
- Distinguish **read**, **watch**, **practice**, **reference**, **assessment** and **build**. Link exact sections where reviewed. Record source title, URL, version/runtime, checked date, license/usage notes, language, access limits and reason.
- Projects have original briefs, public/synthetic data, testable requirements, failure cases, safe setup, estimated effort, optional stretch and reflection. Do not copy challenge content or claim a self-reported project is verified.
- Prefer locally runnable examples with explicit prerequisites and versions; preserve current no-untrusted-server-execution policy.
- Avoid instruction to buy a cloud account, GPU, or paid course to complete a core path. Offer local alternatives and identify environment requirements/risk.

## 9. New-roadmap blueprints

Approval and demand checks in §5 apply. All new IDs and topic lists are conceptual. These are the first seven candidates; detailed curricula must be reviewed before any are published.

### 9.1 Data Engineering — Wave A (first candidate)

**Goal:** Collect, transform, validate and serve reliable data for analytics or applications. Distinguish from analysts (derive decisions) and data scientists (model/inference).

**Prerequisites:** Python or equivalent programming basics, SQL/relational concepts, CLI/Git. Bridge if not demonstrated.

| Milestone | Core skills | Example checkpoint |
|---|---|---|
| Data and storage | Schemas, SQL joins/aggregation, files, constraints | Validate messy input data and persist typed records |
| Batch ingestion | Fetch/read data, pagination, idempotency, retries | Repeat load without duplicates; report malformed records |
| Transformation/modeling | Normalization vs analytical modeling, incremental loads, tests | Transform order events into daily metrics with explicit assumptions |
| Orchestration | Dependencies, scheduling, retries, backfill | Simulate a failed batch then re-run safely |
| Quality/operations | Freshness, missing data, tests, logging, lineage | Detect missing batch and explain investigation |
| Capstone | Reproducible pipeline, documented data contract | Run on synthetic transactions locally and verify totals |

Optional: dbt, Airflow, Spark, warehouse/cloud provider, streaming, schema evolution, data governance. Do not mandate enterprise infrastructure for beginners. Resources: PostgreSQL, Python, pandas, Apache Airflow, dbt, Spark (R10, R13, R19, N01–N03). Use SQLite/PostgreSQL and local scripts for core without requiring cloud.

### 9.2 QA Engineering & Test Automation — Wave A

**Goal:** Design tests and automate checks that reveal defects, explain risk, and improve release confidence. Not just manual test-case memorization.

| Milestone | Core skills | Practice |
|---|---|---|
| Testing concepts | Requirement/risk, boundaries, equivalence, regression, bug reports | Write a test matrix for signup using a local demo app |
| Programming + test tooling | Functions, assertions, fixtures, deterministic data | Validate business rules with automated unit tests |
| API testing | HTTP/status, schema, auth permissions, negative cases | Test a local service and report unexpected behavior |
| UI automation | Roles/selectors, waits, accessibility basics, stable browser tests | Automate a sign-in/task flow on a disposable app |
| CI and reliability | Running tests pipeline, flaky-test diagnosis, failure artifacts | Reproduce/repair a nondeterministic test |
| Capstone | Risk-based test strategy across unit/integration/E2E | Submit tests, defect evidence, README and limitations |

Optional security checks (defensive sandbox only), performance testing, mobile automation, contract testing. Python/pytest or JS/TS/Playwright branch; use existing code/practice links. References N04/N05, R06, R23, R25.

### 9.3 AI Application Engineering (GenAI / LLM systems) — Wave A

**Goal:** Build and evaluate AI-powered applications with software engineering, retrieval, reliability, privacy and cost controls. Distinguish from ML research/training and from prompt-only tool use.

**Prerequisites:** Programming, HTTP/API, basic data handling, Git, security/privacy; introductory ML concepts useful, not a requirement for every hosted model integration.

| Milestone | Core skills | Practice |
|---|---|---|
| Fundamentals | Model input/output, uncertainty, tokens and failure modes | Compare responses on a fixed small task set; record limitations |
| Structured APIs | Schemas, validation, rate limits, error handling | Extract structured info; reject malformed output with deterministic checks |
| Retrieval/RAG | Chunking, retrieval, citations, abstention, retrieval vs generation quality | Search local public corpus and evaluate retrieval using labeled questions |
| Evaluation | Groundedness, answer support, regressions, adversarial/missing context | Build a small evaluation set, compare baseline and candidate on separate split |
| Tool/workflow | Bounded tool calls, authorization, confirmation, prompt-injection boundaries | Safe read-only local tool; require approval for side effects |
| Responsible operations | Budget, cache, timeouts, fallbacks, sensitive data handling, monitoring | Simulate provider outage/quota and return honest fallback |
| Capstone | Retrieval-based help application with verification, test suite and cost report | Demonstrate failures, abstention and reproducible eval; no private indexed data |

Optional agent workflows, multimodal, model serving, fine-tuning, on-device models, AI security. Grow these as versioned skill paths after foundational release. Do not require a paid model, expose secrets, imply model outputs are true, or rely on one provider. Offer authored exercises/mock responses/local retrieval and approved free API optional limits. References R16/R17, N06–N09. Reuse PrepStack's knowledge engine and AI budgets as real engineering examples only after confirming status.

### 9.4 Cybersecurity Foundations / Security Analyst — Wave B

**Goal:** Understand threats, defend applications/systems, analyze logs and communicate risk. Separate introductory foundation from job-specific analyst/AppSec/cloud security specializations.

| Milestone | Core skills | Practice (authorized sandbox only) |
|---|---|---|
| Systems/network foundations | Linux, permissions, networks, HTTP/TLS concepts | Inspect own lab logs and explain network flow |
| Risk and secure design | Threat modeling, least privilege, data classification | Review fictional app architecture and propose controls |
| Web/API security | Authentication/authorization, validation, secure configuration | Find and repair intentionally flawed code in a disposable local exercise |
| Detection fundamentals | Logs, alert triage, evidence handling, false positives | Analyze synthetic logs and document incident hypothesis |
| Defensive operations | Patch/review, hardening, backup and response basics | Verify a fictional service recovers safely and document actions |
| Capstone | Defensive review and incident report | Produce risk list, mitigations, verification and communication |

Optional cloud security, AppSec/DevSecOps, identity, GRC and AI security. No real network scanning or attack on third-party services; do not teach unauthorized access. Review with security SME; prefer intentionally designed local training labs/defensive exercises. Sources OWASP, NICE framework; see N10/N11 and R12. Do not publish dangerous payload collections or claim a security credential.

### 9.5 Platform Engineering & Site Reliability — Wave B

**Goal:** Build reproducible delivery systems, observe service behavior and respond to failures. Offer an extension of DevOps & Cloud rather than an unrelated full duplicate.

| Milestone | Core skills | Practice |
|---|---|---|
| Foundation bridge | Linux, networking, Git, containers and service lifecycle | Diagnose a local service startup |
| Delivery pipeline | Reproducible builds, artifact promotion, automated tests | Local/container CI pipeline |
| Infrastructure concepts | Config/environment, IaC principles, secrets, least privilege | Versioned local config and rollback |
| Observability | Metrics/logs/traces, SLIs/SLOs, alert fatigue | Measure demo endpoint and inspect failure |
| Reliability | Timeouts, retry policy, graceful degradation, incident learning | Simulate dependency outage in lab |
| Capstone | Operate local demo service with dashboard, runbook, incident retrospective | Evidence measured, not claimed uptime |

Optional Kubernetes, GitOps, cloud IAM, IaC tools, cost controls/FinOps. Offer local container or lightweight simulation for core; never auto-provision billable cloud resources. References R22–R25, N12–N14.

### 9.6 MLOps & ML Engineering — Wave B

**Goal:** Reproducibly train, package, serve and monitor ML systems. Not an introductory AI path.

**Prerequisites:** Existing ML core (evaluation/leakage/baselines), data engineering foundations and backend/API/test basics; DevOps/container bridge where needed.

| Milestone | Core skills | Practice |
|---|---|---|
| Reproducible training | Dataset/version, seed, parameters, metrics and environment | Re-run baseline on fixed data and compare results |
| Experiment and artifacts | Tracking, artifact version, model validation, provenance | Choose candidate using evidence, record limitations |
| Serving | Batch vs online, API/schema, latency/errors | Deploy local inference endpoint with tests |
| Pipeline/CI | Training/inference checks, release and rollback | Reproduce pipeline and reject failed candidate |
| Monitoring | Data quality, drift concepts, telemetry, rollback/alerts | Synthetic shift and error analysis |
| Capstone | Small local ML service and reproducible model/eval pipeline | Explain operational and ethical constraints |

Optional feature stores, streaming inference, model registry/cloud managed services, model governance. No GPU requirement for core; small local datasets/models. Sources scikit-learn, MLflow, OpenTelemetry, Docker. Require specialist review.

### 9.7 Forward Deployed Engineering (FDE / FDSE) — high-priority Wave B specialization

**Goal:** Work with customer/domain teams to discover a real problem, design and implement an integrated software or AI solution, deploy it responsibly, evaluate impact and hand over an operational system. FDE is a delivery model as well as a job title; not every FDE role is AI-specific. It is different from pure sales engineering, generic prompt engineering, model research, or architecture without implementation responsibility. Employers vary in role boundaries and travel/customer-facing expectations.

**Demand and audience:** D08–D11 support an emerging, growing role family. The CMR sample favored experienced candidates, while the publicly reviewed OpenAI FDE example asks for 5+ years of engineering/deployment experience with customer-facing work. These are role-specific signals, not universal requirements. Position this as a transition path, not a “fresher-ready in 90 days” claim. Students and junior engineers can build the underlying skills and complete a simulated deployment before pursuing genuine customer-facing experience.

**Prerequisites:** Demonstrated programming, Git/CLI, HTTP/API integration, data modeling/SQL basics, authentication and testing, local deployment and debugging. For the AI-focused branch add AI application engineering foundations (structured outputs, retrieval, evaluation, cost and failure handling). Offer bridges to the existing roadmap and validated new tracks rather than duplicating them. A learner already experienced in enterprise software can enter via diagnostic and confirmed evidence. Do not require ML model training or Kubernetes for all FDE roles.

| Milestone | Core skills | Practice / exit evidence |
|---|---|---|
| 1. Customer discovery | User workflows, stakeholder mapping, problem framing, constraints, baseline and success criteria | Interview a simulated client or use an original requirements packet; document the problem, unknowns and measurable acceptance criteria before choosing tools |
| 2. Technical scoping and design | API/data contracts, architecture trade-offs, feasibility, prioritization, dependency/risk mapping | Produce a design, architecture decision log and delivery milestones; defend what is out of scope |
| 3. Enterprise integration | Existing REST services, webhooks, mapping formats, schema validation, authentication, permissions, retry/idempotency | Integrate two disposable services using synthetic data; handle invalid input, access failures and duplicate events |
| 4. Applied AI implementation (AI branch) | Retrieval, structured outputs, workflow/tool boundaries, human review, safe alternatives | Build a source-grounded assistant or bounded workflow; validate outputs and permissions; include deterministic fallback |
| 5. Evaluation and business outcomes | Baselines, independent test/evaluation sets, acceptance criteria, latency/cost, failure quality, evidence | Compare baseline with solution on fixed synthetic cases; report observed results, uncertainties and exclusions rather than fabricated value |
| 6. Secure production-style rollout | Environment/configuration, least privilege, data protection, CI/CD, observability, alarms and rollback | Deploy locally or into an authorized disposable environment; exercise failure and rollback; document operational metrics |
| 7. Stakeholder communication | Technical explanations for different audiences, handling ambiguity/change, trade-off communication, demo and handover | Respond to a changed requirement using a revised scope and explain why; present a short demo, runbook and known limitations |
| 8. Capstone / defense | End-to-end ownership, incident response, adoption feedback, iteration and maintainability | Deliver a reviewed project and independently solve a new client-request variant; defend decisions, test evidence and remaining risks |

**Depth and track choices:** FDE foundation (early-career) prioritizes coding, integration, communication and a local simulated delivery; FDE transition targets experienced engineers and uses independent deployment, evaluation, customer discovery and defense; optional advanced branches include enterprise AI integration, data/platform implementation, cloud architecture and regulated-domain integration (domain and privacy review mandatory). Neither simulated client work nor course completion substitutes for professional experience.

**Original capstone — enterprise support workflow deployment:** A fictional service company has fragmented support records and an internal knowledge base. Define the problem and acceptance criteria with a simulated stakeholder; integrate an existing mock ticket API and public/synthetic documents; build a bounded support UI/workflow; test authorization and malformed inputs; if AI is used, evaluate citations, abstention and incorrect responses; run a reproducible local deployment, failure drill and rollback; present measured test/evaluation results, cost constraints and limitations. Include an independent change request (e.g., support a new ticket category or permission policy). Never index real resumes, customer PII or confidential documents. No untrusted server-side code execution or mandatory paid AI/cloud account.

**Assessment dimensions:** Requirements clarity, engineering correctness, integration reliability, data/security boundaries, evaluation quality, deployment verification, communication, adoption/handover and independent transfer. Use the existing evidence contract; distinguish self-report from automated checks and reviewed rubrics. No hiring-readiness score. Invite a qualified customer-facing engineer/practitioner to review the simulated client brief, acceptance criteria and capstone; avoid inventing employer-specific hiring rounds.

**Resource mapping:** D08–D11 for demand and role evidence; R05–R12 for delivery, APIs/data/security; R22–R28 and N12–N14 for local deployment/observability; N06–N09 for AI/eval optional branch; N23–N26 for discovery, API specification, architecture decisions and AI risk management. Reuse existing Role Analyzer (confirmed skills), My Plan (scope/recovery), Knowledge Engine (grounded retrieval), projects, DebugLab and behavioral/interview evidence. Do not introduce an FDE-specific planner or duplicate the underlying skills.

### 9.8 Expansion policy for additional tracks

Do not automatically add React, TypeScript, Go, .NET, Redis, Kubernetes and AWS as six full role curricula. Create skill paths and stack branches based on common outcomes and explicit differences. Consider a standalone roadmap only if the target has materially distinct tasks, curricula, evidence and reviewer capacity. Investigate UI/UX, embedded/IoT, game development, blockchain, AR/VR, quantum and other adjacent domains only upon validated user demand and fit; not all belong in an interview-prep product.

## 10. Example end-to-end roadmap

### 10.1 Pilot proposal — Backend foundation overlay

Pilot the *roadmap representation and integrations* using current existing Backend steps, not a premature rewrite of Phase 14 backend lessons. If Phase 0 finds weak link coverage, pilot a smaller well-covered DSA or other existing track instead. Select based on audit and reviewer availability. This sample uses a Node/TypeScript branch as a design example; it is not a new fixed/live syllabus.

```mermaid
flowchart TD
  A[Programming + Git bridge] --> B[HTTP and web fundamentals]
  B --> C[API design and validation]
  A --> D[Relational data foundations]
  C --> E[Integrated persistence]
  D --> E
  E --> F[Authentication and authorization]
  C --> G[Testing]
  F --> H[Deploy and observe]
  G --> H
  H --> I[Performance and reliability - optional depth]
  I --> J[Distributed systems - extension]
```

Edges are illustrative hard ordering for planner; actual assessment of each prerequisite may reveal softer or alternative paths. A learner can browse any node. Actual skill IDs and evidence criteria use canonical registry.

| Milestone | Core skills | Illustrative low–high active hours (all study/practice/checkpoint components) | Exit evidence |
|---|---|---:|---|
| Programming/Git | Functions, async/error handling, version control | 16–26 | CLI with error handling and explained commit history |
| HTTP | Requests, responses, JSON, status and API conventions | 6–10 | Explain and test local request lifecycle |
| API | Routes, validation, contracts, pagination | 12–20 | Implement CRUD API with negative tests |
| SQL/data | Schema, constraints, joins and transactions | 16–24 | Persist records; verify integrity and explain query |
| Auth/security | Identification, sessions, access control, safe secrets | 12–20 | Test permitted/denied access on sample app |
| Testing/deployment | Integration/E2E basics, logs, health, pipeline | 14–23 | Deploy local/free option and diagnose failure |
| Capstone integration | Extend original app independently, defend choices | 20–32 | Tested project, runbook, limitations and independent variant |
| **Illustrative total** | Excludes review minutes and advanced optional topics | **96–155** | NOT validated duration or hiring outcome |

Use these figures only for UX prototyping; do not publish as estimated hours until representative learners and reviewer validate each activity. Do not add arbitrary totals on top of split activities and already shared concepts.

### 10.2 Complete example topic card — Relational database indexes

| Field | Example |
|---|---|
| Skill | SQL query performance: database indexes |
| Prerequisites | SQL filtering, joins, table schema, basic query interpretation |
| Why | Queries can be slow; an index may reduce work, but adds costs for writes/storage |
| Outcomes | Explain purpose; choose candidate index for a specific query; inspect plan; measure; justify trade-off |
| Learn | Existing DBMS indexing note if verified; [PostgreSQL docs](https://www.postgresql.org/docs/current/) relevant index/query-plan sections after version check |
| Guided practice | Use a synthetic table and a reproducible query in a local DB; inspect plan before/after change |
| Independent practice | Given a different query and distribution, select an index or explain why not; report measured environment and results |
| Assessment | Correctness/interpretation, justified choice, limitations, reproducible commands |
| Failure cases | Tiny table may not benefit; planner can choose scans; selectivity and query shape matter |
| Evidence | Self-report, quiz, local output with rubric or verified known test; do not automatically mark all evidence types |
| Next | Database optimization / API performance or return to project; review scheduled through existing planner |

Specific claims, code and numeric outcomes must be checked against versioned DB docs and executed before publishing.

### 10.3 Original project milestone rubric (example)

Build an inventory API: users can view/change stock subject to permission; stock updates have validation and consistent persistence. Use synthetic data, no real customer information. Tests: correct read/update, invalid inputs, nonexistent record, forbidden update, concurrent update behavior where scoped. Document API contract, datastore choice, tests/run commands, known limitations and rationale. Add independent variation (low-stock alert or query optimization) only when prerequisite skills exist.

Rubric (record each dimension, method and result; no hiring score): functionality, correctness/edge cases, security/privacy, tests, maintainability, design reasoning, reproducibility and independence (with/without hints). Do not reward unnecessary architecture complexity.

## 11. Realistic planning and scheduling

### 11.1 The principle

A role map lists capabilities. A study plan assigns selected activities to actual available minutes. A learning estimate predicts effort with uncertainty; it is not a hiring forecast.

Use the existing deterministic My Plan scheduler. The roadmap supplies scoped activities and prerequisites. My Plan owns dates, capacity, review placement and recovery. Its [generator](../../server/src/modules/plan/planGenerator.js) uses daily limits of 85% for scheduled work overall and 70% for new work.

### 11.2 Estimate model

For each activity, record low/typical/high minutes; separate learning/read, guided practice, independent practice, checkpoint/project, and review where relevant. Avoid double-counting a shared skill or project that supplies multiple evidence dimensions. A reference article isn't equivalent to a complete skill.

A simple illustrative capacity model for UI explanation:

- Raw availability = sum of actual available day-minute budgets over the planning window.
- Overall scheduled capacity uses the 85% daily limit. New work has its own 70% daily limit, with both limits rounded down to whole minutes.
- Reviews, locked work and temporary lighter days can reduce the room for new work further. Use the preview to see what actually fits.
- Effort = sum of selected eligible unfinished activity estimates; use stable versioned activity IDs to deduplicate.
- Feasibility = compare assigned and omitted work using actual generator output, not an independent frontend estimate.

For example, 12 weeks at 10 hours per week gives 120 hours of availability. Before daily rounding and reservations, the limits are 102 hours overall and 84 hours for new work. A scope with 130 hours of new work is short by at least 46 hours. At seven hours of new work per week it needs at least 19 weeks, and the generated plan may need longer. Show the actual preview's coverage, omissions and available scope or deadline options.

### 11.3 Selection and scope

1. User chooses roadmap, target mode (orientation/core/interview/extended) and stack branch.
2. Resolve selected skill requirements to existing canonical activities and typed references, with required vs recommended and optional prerequisites.
3. Determine known/demonstrated/self-reported skills; confirm skips. Retain unknown status when evidence unavailable.
4. Include the transitive hard prerequisites needed for selected required skills. Alternative sets satisfy one valid branch, not all. Detect cycles and unknown IDs at publish time.
5. Priority order is deterministic and versioned: prerequisite closure, required goal scope, user-confirmed role priorities, reviews, then optional/advanced work if time permits. Exact algorithm must extend current planner rules, not introduce contradictory rules.
6. Preview includes assumptions, hours/ranges, omissions by priority, partially scheduled units and reason, forecast, required reviews/locked work. Never imply a partial milestone is complete.
7. User confirms preview; stale versions rejected. Changes from diagnostics, Role Analyzer or AI always produce preview, no silent writes.
8. After missed days/availability change, use existing pause/rebuild/recovery. Preserve completed work and locked dates. Update forecast and show diff.

### 11.4 Required edge cases

- No hours or deadline in past: clear validation; browse still works.
- Deadline too short even for first task: propose smallest meaningful chunk or bridge, not an empty unexplained plan. Do not split rehearsal/assessment requiring continuous slot.
- Review backlog exceeds reserve: existing catch-up rules and feasible preview; do not drop evidence.
- Known skill but expired/stale evidence: offer optional review or diagnostic; don't erase history.
- Already completed common skill in other track: show linked evidence without claiming version/target depth equivalence.
- Stack change/retired resource: preserve history, map equivalent skill only if reviewed; show explicit alternative; keep original record.
- Simultaneous changes in two tabs, stale registry version, timezone, DST, day boundaries, paused plan/sprint: existing planner semantics and concurrency checks take precedence.
- External link paywalled/dead, search or AI unavailable: authored fallback and public text navigation; no mandatory AI call.

### 11.5 No fake time certainty

Collect optional self-reported actual minutes for pilot activities; report number of observations and variance, never infer all learners' pace from small samples. Calibrate slowly, version estimates, preserve prior planned history. Keep unknown ranges if no evidence; label prototypes. Distinguish active study from elapsed calendar time and independent demonstration from content completion.

## 12. Learning evidence, assessment and feedback

### 12.1 Foundation

The US Institute of Education Sciences practice guide supports spacing, mixing worked examples with independent solving and combining visual/verbal representations (L01). ACM CS2023 competency framework connects tasks to knowledge, skills and dispositions (L02). These are useful design principles, not proof that PrepStack improves outcomes; validate with learners.

Use an incremental evidence ladder:
- **Activity state:** not started, in progress, completed, skipped, unavailable/retired.
- **Assessment method:** self-report, quiz/recall, rubric, test output, independent verified artifact when supported.
- **Competency evidence:** explain/reason, implementation, verification/debug, transfer, defense. Keep them separate; “review due” is scheduling state, not a competence downgrade.
- **Context:** skill/concept ID, activity/content version, method, outcome, attempted independently/hint level, timestamp, source and optional rubric details. Don't collect code or private artifacts unnecessarily.

Do not use a single number called “job ready,” ATS score, hiring probability or universal ability. Resume evidence match from Role Analyzer is separate. If a path shows percentage, explicitly label “X of Y selected activities completed” and “demonstrated outcomes X of Y with assessed evidence”; unknowns not treated as failures. Provide denominators and scope, no implied credential.

### 12.2 Assessment types and feedback

| Type | Measures (limited) | Example | Feedback and subsequent action |
|---|---|---|---|
| Entry diagnostic | Recall/reason, selected prerequisite application | Predict output, explain HTTP flow, small task | Optional bridge; skip suggestion only after learner confirms |
| Knowledge check | Concept recall/understanding | Explain why index may not help | Show explanation and source, suggest review |
| Guided practice | Learning activity with support | Follow incremental API tasks | Record support level; do not mark independent |
| Independent implementation | Ability to implement defined task | New route with validation/tests | Rubric/tests, specific gaps |
| Debugging | Diagnose/fix/test scoped defect | DebugLab when available | Failure hypothesis, verified change, regression |
| Transfer exercise | Apply concept in new context | Unseen query/variant | Evaluate reasoning and outcome; avoid duplicate practice contamination |
| Project defense | Explain decisions, limitations, trade-offs | Justify datastore and test strategy | Human/peer or self-report rubric; identify method |
| Delayed review | Retention in context | New question after some delay | Existing review scheduling; preserve initial evidence |

Keep no-answer gates optional for browsing. Support a progressive hint ladder: clarify task, reveal direction, smaller subproblem, example, full solution only when asked. Record hint use. For review, prefer new variants where feasible and stable versions.

### 12.3 Evidence use in recommendations

Recommendation logic must be transparent: required prerequisite not demonstrated → bridge; incomplete priority activity → next action; independently demonstrated and recent enough → suggest skip/review (not auto-complete); stalled → offer smaller task/hints; due review → My Plan. Distinguish absence of evidence from insufficient ability. No hidden inference of personality or employment probability. No auto-rewrite of current schedule.

## 13. Architecture, content contracts and integration

### 13.1 Shared authority model

Follow master plan: one content registry, skill taxonomy, evidence contract, scheduling engine, retrieval pipeline and AI budget authority. Reuse existing module boundaries; no new database merely for graph. A graph is an in-memory/public validated projection over canonical records. Baseline inspection must confirm actual source-of-truth, field names, ownership, schema and import rules.

```mermaid
flowchart LR
  A[Canonical content + skill registry] --> B[Validated roadmap projections]
  A --> C[Planner catalogs / content activities]
  A --> D[Search index projection]
  B --> E[Public Explore / Skill detail]
  B --> F[My Path and Interview scope selector]
  G[Role Analyzer: confirmed requirements] --> F
  H[Shared Evidence: activities and assessments] --> F
  F --> I[Existing My Plan preview]
  C --> I
  I --> J[Confirm with version/checksum]
  J --> K[Existing user plans and Today]
  K --> H
  E --> L[Notes / DSA / projects / DebugLab when released]
  L --> H
```

The graph view never mutates plans. My Plan owns session, schedule and history. Assessment/evidence module owns evidence. Role Analyzer owns requirements and resume evidence. Project workspace owns milestones and deliverables. Search indexes public content only. Dashboard presents derived state.

### 13.2 Canonical entity contracts (illustrative, pending baseline)

| Entity | Key fields | Notes/invariants |
|---|---|---|
| Skill | stable skillId; name; aliases; description; taxonomy; status; version; sourceRefs | Unique ID; aliases collision checked; never derive ID from title alone |
| Prerequisite relation | skillId/activityId → prerequisites; hard/soft; alternativeGroup; reason | Hard DAG acyclic; related links not prerequisites; context-specific requirements on path |
| Role/track | stable roadmapId, legacy slug aliases, type, audience, scope, milestone IDs, reviewed version/date, market signal refs | Same skill reused; legacy IDs map; no title-only join |
| Path requirement | skillId, target depth, priority core/extension, stack branch, required activity criteria | Role-specific constraints; choose branch, don't duplicate skill |
| Milestone | stable milestoneId; objective; ordered/grouped activity refs; exit condition | Preserve legacy step mapping and completion semantics |
| Activity | stable activityId, content/version refs, type, estimates, constraints, completion/evidence policy | Shared references; split allowed only if activity supports; no fake content |
| Source reference | sourceId, title, URL, version, access/license notes, checkedDate, reviewStatus | Source/version provenance; validation |
| Evidence event | eventId/idempotency key, userId, skillId(s), activityId, version, dimension, method, result, hint/attempt, timestamp | Account-private; append/idempotent; derived summaries; no unneeded payload |
| Market evidence | signalId, role family/skill, geography, seniority scope, observed window, publication date, method, URL, strength, reviewed date | Not a personal learner score; stale data demotes label |
| Preference | user-owned goal, chosen stack/role/scope, known skills w/provenance, active plan reference | Reuse account model; validate; not a new scheduler |

Example shape (not production schema; rename after actual code audit):

```json
{
  "schemaVersion": 1,
  "roadmapId": "example-backend",
  "version": "draft.1",
  "status": "draft",
  "audience": "Foundation / junior learning",
  "requirements": [
    {
      "skillId": "example-http",
      "priority": "core",
      "targetDepth": "apply",
      "requiresAll": ["example-programming"],
      "alternatives": [],
      "activities": ["example-http-read", "example-http-practice"]
    }
  ],
  "milestones": [
    {
      "id": "example-web-foundation",
      "skillIds": ["example-http"],
      "exitRule": "demonstrate request/response with a local example"
    }
  ]
}
```

```json
{
  "activityId": "example-http-practice",
  "skillIds": ["example-http"],
  "type": "practice",
  "contentRef": { "kind": "practice", "id": "example-local-http", "version": "draft.1" },
  "effortMinutes": { "low": 30, "typical": 45, "high": 75, "status": "unvalidated" },
  "constraints": { "splittable": true, "minimumChunkMinutes": 15 },
  "evidencePolicy": { "dimension": "implementation", "allowedMethods": ["self_report", "reviewed_rubric"] }
}
```

Proposed example IDs do not reference actual PrepStack content: validator should reject their publication until registered. Use concrete version pinning, known enums, unique IDs, resolved paths, bounded strings/arrays and graph cycle checks.

### 13.3 API and UI contracts (proposed, not new endpoints by default)

Check existing public roadmap data structure, planner endpoints and code before naming routes. Prefer extending existing calls/projections; if needed, add minimal read endpoints with versioned response.

| Operation | Auth | Contract |
|---|---|---|
| Catalog and public metadata | None | Filterable list; ID/slug, type, summary, scope, status, version, reviewed date; no private data |
| Roadmap skill/milestone graph | None | Versioned bounded graph and accessible outline; resolved safe references; ETag/cache as appropriate |
| Topic details | None | Objectives, prereqs, source/status, related practice; version; retired alias/tombstone |
| Personal state summary | JWT | Own activity/evidence/plan summary; no cross-account access |
| Plan preview | Existing public/auth behavior | Extend existing scoped request with valid roadmap+branch+activity references, known status; deterministic, checksum/version |
| Confirm plan change | JWT | Existing preview/confirm semantics, stale/conflict refusal; idempotent where existing contract allows |
| Record evidence | JWT | Existing evidence adapter or new approved shared contract; schema, policy, ownership, idempotency, server validation |
| Role Analyzer integration | JWT | Use existing reports and confirmed mapped skills; no raw resume transfer |

Responses should distinguish 400 invalid scope/ID, 401 login needed where appropriate, 403 not owned, 404 unavailable content, 409 stale/concurrent preview and 429 limits using existing error conventions. Confirm exact status semantics during API review.

### 13.4 Planner integration acceptance

- Build source projection for role milestones and per-activity work items; verify against existing plan catalog builder, roadmap choice data, generator/adjuster and tests.
- Do not count an entire split step as complete until existing semantics allow completion.
- Shared skills/content may be involved in multiple roadmap views but only one canonical activity in a plan unless deliberate review/independent variant.
- Use current review/sprint/rebuild/locked date logic. No parallel roadmap calendar or automated mutation by AI.
- Keep version-aware mapping; if registry content changes after preview, reject stale confirm and show revised diff.
- Reuse existing failure/recovery responses and public unauthenticated preview.

### 13.5 Integration matrix

| Module | Role | Direction | Guardrail |
|---|---|---|---|
| CS notes and quizzes | Explanations and knowledge evidence | Roadmap skill links to verified section IDs | No copied note content or duplicate quiz engine |
| DSA sheets | Practice + outcomes | Shared topic/problem refs; existing sync | No new sheets merely to support roadmap |
| SQL, LLD/machine coding | Practical planned modules | Typed refs when released | Unavailable paths marked planned; don't fake links |
| DebugLab | Practical debugging evidence | Skill-linked challenge when approved/released | Separate DebugLab v5 plan; no dependency on unreleased module to browse |
| Role Analyzer | JD requirements + resume evidence | Confirm mapped skill gaps; pass skill IDs not raw resumes | Keep score distinct from competence; unresolved aliases explicitly unknown |
| AI project generator | Optional projects | Selected confirmed skills/goal/constraints → original project brief | Auth, consent, quotas; deterministic authored project fallback |
| My Plan | Dates/capacity/recovery | Scope → preview → confirm → study/evidence | Authoritative dates; unchanged semantics |
| Knowledge Engine | Discovery/grounded Q&A | Public registry projection + versioned links | No private user data; same budget/pipeline; deploy status verified first |
| Dashboard | Continue/action + summaries | Derived state only | No misleading universal readiness score |
| Backend Engineering (Phase 14) | Practical engineering reasoning | Exact released activities where useful | [Eight pillars / 32 planned topics](../whole/MODULE_IMPLEMENTATION_PLANS.md#backend-engineering-phase-14); concrete implementation guarantees, no Phase 13 prerequisite |

### 13.6 File-level audit and developer work breakdown

Known documented references (verify exact paths before edits):

- `docs/plans/MY_PLAN_PLAN.md` — existing planner decisions.
- `server/src/modules/analyzer/skillCatalog.json` — documented closed skill catalog.
- `client/src/data/planChoices.json` — generated public choices per README.
- `server` scripts `build:plan-catalogs`, `build:plan-choices`, `build:knowledge-manifest`, `build:seo-content`; exact commands/outputs check.
- `planGenerator.js`, `planAdjust.js`, `chunker.js` names documented; find actual paths, inspect tests and authority.
- Master plan companions: CONTENT_COVERAGE_MATRIX.md, CONTENT_GOVERNANCE_STANDARD.md, UPGRADE_PROTECTION_POLICY.md, MODULE_IMPLEMENTATION_PLANS.md, PREPSTACK_MASTER_ROADMAP.md, PREPSTACK_PRODUCT_CHARTER.md.
- `BUILD_CHECKLIST.md#current-execution`, `PROJECT_STATUS.md`, `TESTING.md`, prior research and direction docs.

Proposed groups (not claims about present tree): canonical registry schema & validation; migration adapter/manifest; public catalog projection; route components and accessible outline; view state/path scope selector; My Plan additive adapter; existing evidence adapters; search manifest and SEO generation; tests/fixtures; content sources/review docs. For each approved work package add exact file paths/diffs, owner, dependencies, API/data impact, cost, tests and rollback.

## 14. Migration, privacy, security and operational limits

### 14.1 Migration plan

1. Record approved baseline SHA, content files/checksums and counts, legacy slugs, activity IDs, current progress shape, dependencies, expected routes and links. Inventory all nine tracks/steps; check actual counts, duplicates and historical “47 linked” meaning.
2. Generate mapping: old roadmap ID/step/content/practice link → canonical stable ID or explicitly retained alias. Never delete content merely because a new taxonomy is cleaner.
3. Run dry-run diff: every existing step must be mapped, retained, or explicitly corrected/deprecated with rationale and user-facing treatment. Unexplained loss = release blocker.
4. Migrate via additive readers/projections/dual compatibility before altering stored progress. Validate on disposable fixture data and a backup snapshot under authorized conditions; no live destructive migrations by default.
5. Keep raw prior evidence and history; translate only exact/correctly reviewed correspondence. Partial/ambiguous mapping requires remediation; don't falsely mark new outcome demonstrated.
6. Roll out with server-controlled feature flag or equivalent bounded release after owner approval. Ensure old route and planner still work. Retain rollback path and test restore; new writes either backward compatible or documented reversible mapping.
7. After pilot stability, migrate other tracks incrementally; remove obsolete structures only following protection policy and proven compatibility. Rebuild catalog/search/SEO projections with tests and index re-seed where required.

### 14.2 Security and privacy

Use existing session auth, ownership checks, request validation and rate-limit protections. Treat IDs/strings/URLs as untrusted. Validate typed references; escape/sanitize Markdown/rich text; avoid arbitrary external URL execution. Resource link checker should protect against internal/private endpoints and untrusted redirects; no fetching learner-supplied arbitrary URLs server-side without reviewed safeguards. Limit payloads/graph size/attempt frequency.

Private plans, evidence, resume report snippets, selected goals and notes stay account-private and are deleted with account per current policy. No raw resumes or personal artifacts in shared search index; no automatic export to AI. Consent before optional AI use with scoped skill IDs/selected constraints. Minimize logs and analytics; never log secrets or full resumes.

Practical exercises use local/disposable controlled environments. No server execution of untrusted learner code, arbitrary uploads, unauthorized security testing or auto-created billable resources. New cyber/AI labs require threat/privacy review, safety bounds and documented local alternatives.

### 14.3 Cost and failure behavior

- Core roadmap graph/catalog/read/preview = deterministic code; zero required generative AI requests.
- Optional AI uses existing provider/failover/budget authority; no new per-module quota system that bypasses global protections.
- Existing caching for public data; versioned keys and bounded data. Avoid a cache invalidation model that serves broken content cross-version.
- Do not pay for cloud execution or vector index expansion without measured demand, cost and explicit approval.
- Optional project or explanation AI unavailable? Curated fallback and meaningful error. Search unavailable? Public catalog/keyword links. Planner temporarily unavailable? Browse still works; show no estimate until real preview.
- Measure cold starts, page bundle, query count, API latency and free-tier usage under baseline and representative workload. Set quantitative budgets after audit; reject regressions or explain owner-approved trade-off.

## 15. Implementation sequencing and work packages

**Owner-approved build order: 8 → 7 → 6 → 5.** Roadmaps and Career are complete; the owner approved LLD/machine coding next, then SQL, on 28 December 2026. Phase numbers and scope stay unchanged; Phase 6 does not depend on Phase 5. Phase numbers remain stable labels; the numerical phase table is not the execution order. Later dependencies and publication gates remain unchanged.

The owner requested this execution change after Phase 4.5. The following six subphases are the current Phase 8 implementation plan. They replace the earlier R0–R7 Backend-first rollout sequence; the research examples and later expansion ideas elsewhere in this companion remain references, not extra work silently added to Phase 8.

### Phase 8 subphases

The following structure is internal curriculum metadata, not a requirement to expose four navigation levels. Reuse the 8.2 preview. Remaining 8.3 authoring/8.4 integration must provide one canonical learner-facing path with exact available resources. Preview replacement is clearly labelled; graph/list share one curriculum and preserved anchors/progress.

**Owner-approved learning structure:** roadmap → milestone → topic groups → named technical topics → learning resources → practice → understanding check. Keep simple English without hiding technical terms behind vague descriptions. For example, JavaScript groups can distinguish variables/data types, control flow, functions/scope, arrays/objects, DOM, events, asynchronous work, APIs/error handling and debugging. This is an illustrative structure, not a verified final syllabus or a fixed group count for every milestone.

The current screen already has expandable milestones and topic summaries. Improve it rather than rebuilding that list from scratch. Show group names and concise topic previews; opening a group reveals its scope, checked resources, an appropriate exercise and a concrete understanding check. Avoid multiple competing navigation layers. Reading stays public. Use available internal material or checked external destinations; do not imply a full internal course, grader or evidence producer exists for every topic.

**Research before each curriculum batch:** read the existing per-track source notes and this companion first; verify relevant primary documentation/established curricula; inspect attributed learner difficulties and interview/practical reports; record coverage, prerequisites, depth, resources and exercise decisions. Technical claims come from primary sources actually read. Public feedback guides emphasis, not interview-frequency statistics or proof of effectiveness. Distinguish beginner foundations from optional depth for experienced learners. Check access/relevance of exact resource destinations, not just HTTP success. Record access dates, uncertainty, resulting changes and source limits in the existing `docs/content/source-notes/roadmap-<slug>.md` files. Do not invent a new research file per topic or conduct paid AI calls. A reachability audit is not source verification.

**Compatibility before topic restructuring:** current planner milestone IDs include positional topic numbers. Preserve existing roadmap/step IDs, numeric route aliases, saved curriculum snapshots, split parts, completed/locked items and evidence identities. New topic-group IDs must be stable and mapped deliberately; never derive saved progress from a topic's new display position. The list, future graph, planner and Knowledge projections must agree on destinations and release availability. Do not force the current 4–8 topic-string validation rule onto the new group model; change its contract deliberately in later subphases with compatibility checks.

**Phase 8.0 complete locally:** the audit records the existing inventory and compatibility baseline only; no curriculum, UI or saved progress changed. Research-driven syllabus changes begin in 8.1; topic-level screens follow in 8.2/8.3. [Audit and baseline](../../docs/content/source-notes/roadmap-phase80.md).

**Phase 8.1 complete locally:** all nine existing paths and seven candidates have a [researched draft structure](../../docs/content/source-notes/roadmap-phase81.md): 127 milestone goals, 272 topic groups, 15 shared draft foundations and explicit prerequisite/depth choices. The [single overlay](../../docs/content/roadmap-curriculum.json) is not consumed by the app, planner or Knowledge. Sources, graph references/cycles, legacy identities and register/release boundaries are self-checked; this is not verified teaching effectiveness or publication. Six current-summary corrections are assigned to 8.3. Phase 8.2 now supplies a development presentation projection; the later approved authoring/release correction supplies group activities and resources.

| Subphase | Status | What we build or check | Why / exit evidence |
|---|---|---|---|
| **8.0 — Inspect and protect the current paths** | Complete locally — baseline | Audit all nine paths, current step counts/IDs, aliases, routes, topic links, sources, project/checkpoint content, time estimates and planner projections. Capture a reproducible baseline and saved-plan fixtures. | Know what is actually correct, missing or confusing before changing it. No lost progress, silent ID changes or guessed migration. Previously documented counts are baselines to verify, not assumed current facts. |
| **8.1 — Make the learning order clear** | Complete locally — research/draft structure | Research each batch and organise clear technical topic groups. Reconcile outcomes and prerequisites. Distinguish required foundations, optional depth and stack alternatives. Give each step a plain goal and an appropriate next action; reuse shared skill IDs where mapped. Validate prerequisite cycles and missing references. | A learner can understand what comes first and why. No unsupported readiness score, fake evidence mapping or forced completion of familiar material. Preserve existing estimates unless a justified, explicitly checked correction is needed. |
| **8.2 — Build understandable milestone screens** | Complete locally — production reader enabled; verification recorded in TESTING.md | Improve the existing public roadmap list/detail screens with clear topic-group names and previews. Open a group for scope, resources, practice and understanding checks. Keep concise outcomes, prerequisite explanations and honest empty/planned states. Reuse existing theme/components. Keep the existing sign-in flow for saves. | Reduce confusion without adding another dashboard. Keyboard, mobile and screen-reader behavior work; readable without login and no signed-out personal API calls. Build the list before a visual graph. |
| **8.3 — Make every path actionable** | Complete for the approved local scope; deployment/independent validation separate | Upgrade all nine existing paths and develop qualifying expansion candidates in batches A–F after their research and overlap decisions. Link exact available CS Notes, DSA guides and practice destinations; repair discarded topic precision. Supply original project briefs usable without AI and clear checkpoints for implementation/explanation. Record missing material individually. | Each milestone has a useful learning/practice/checkpoint route. Backend may be the first internal integration example; it is not a required single-milestone pilot pause before drafting the other eight paths. No standalone Phase 13 course; no premature Phase 14 backend curriculum rewrite. |
| **8.4 — Connect planning and discovery safely** | Complete for the approved local scope; deployment/independent validation separate | Use the existing supported My Plan goals, capacity preview, omissions and confirmation flow. Test save/retry, returning users, changed scope, missed days and saved split/completed/locked items. Reconcile available Knowledge/SEO projections and stable source links; keep draft/release gates. | The roadmap leads into a realistic schedule without replacing an existing plan silently or changing history. No second calendar, automatic AI plan mutation, duplicated completion/evidence store, extra Today controls or automatic support for the seven new candidate goals. Existing nine-path catalog/options and pure generation were checked in 8.0; new integrations still need their own API/compatibility checks. Unmapped goals get an honest fallback. |
| **8.5 — Finish verification and release preparation** | Complete for the approved local scope; deployment/independent validation separate | Reconcile the nine protected path inventories and all seven candidate dispositions, including batch links, prerequisites, content/source status, estimate arithmetic and project/checkpoint expectations. Run focused checks during work and full server/client/build/lint plus responsive/browser checks at integration. Record rollback, limits and review/publication status. | Concrete local acceptance evidence and a clear handoff. Learner feedback can refine the result and remains pending when unavailable; it is not claimed from automated checks. Independent review and approved live release remain separate gates. |

<a id="next-implementation--phase-82"></a>

### Approved presentation correction — 26 December 2026

**Delivery 3 update:** all 16 local directions now have 272 group reading/practice/self-check entries, 44 candidate project briefs and six local teaching corrections. Required versus optional deliverables are validated; FDE AI remains optional. The seven-candidate DEV directory is reachable from the catalogue; source data/IDs, planner catalogues, saved history, production gates and published Knowledge remain unchanged. [Authored source](../../docs/content/roadmap-activities.json), [research/scope](../../docs/content/source-notes/roadmap-phase81.md#delivery-3-authoring-update--26-december-2026) and [verification](../../TESTING.md#roadmaps-delivery-phase-3--26-december-2026) are current. Local authoring/reader integration is complete; tool-specific project execution, independent review and release are not. Delivery 4 integration/release preparation remains the next owner decision within 8.3–8.5; 8A is retained separately.

The owner approved the [catalogue/detail/mobile concept](../../docs/refinement-plans/roadmap-approved-design.png) and delivery phase 2. Its implementation is complete locally: nine-card catalogue, one step navigator with selected content, inline mobile step disclosure and preserved original content/routes/progress. Existing-path DEV preview links now alias canonical paths; candidate review remains gated. Production uses original topic text in the new layout and excludes unpublished group/candidate metadata. [Four delivery phases](../../docs/refinement-plans/ROADMAP_UX_REFINEMENT.md#four-delivery-phases--owner-review-sequence) organise the remaining work without renumbering 8.0–8.5/8A. [Focused verification](../../TESTING.md#roadmaps-delivery-phase-2--26-december-2026) is current; the earlier 8.2 counts below remain historical. Delivery 3 covers actionability and candidate batches; actual-screen acceptance, content review and publication are separate. No new planner goal, progress store or curriculum publication was introduced.

### Phase 8.2 implementation handoff

Use the completed [8.1 structure and source handoff](../../docs/content/source-notes/roadmap-phase81.md); do not restart the nine-path audit or silently expand into full activity authoring. This slice is now implemented locally as a development-only preview; see the [handoff and verification](../../docs/content/source-notes/roadmap-phase82.md). The next implementation slice is 8.3.

- [x] Define a small, checked presentation contract over the draft milestone/group IDs, goals, topic names, depth and prerequisite bridges. Inspect existing data/build conventions before choosing its export mechanism. Do not make the design overlay a second progress/evidence authority.
- [x] Improve the existing milestone list with clear technical group names and short topic previews. Open only the selected detail; do not display all 272 groups as one checklist or add competing navigation layers.
- [x] Group details show what to learn and genuine available destinations. Planned resources/practice/checks are labelled honestly; do not render active buttons for nonexistent activities. Exact per-group resources, original task text, rubrics and six recorded wording corrections remain 8.3 work.
- [x] Explain required versus optional depth and entry/prerequisite bridges in simple English. Keep terms such as closure, DOM, invariant and SLO visible with a short explanation. Reading or opening a group does not imply completion/mastery.
- [x] Preserve all nine current slugs, step anchors/numeric aliases, saved-plan snapshots and public reading. New candidate previews remain clearly unpublished and outside production navigation/SEO until their release gates pass. Do not invent new My Plan goals, schedules or Today controls.
- [x] Verify representative phone/tablet/laptop layouts, keyboard focus/expand/collapse, direct-link behavior, reduced motion and applicable loading/empty/error states. Use focused checks during work and broader checks at the actual integration handoff; no application tests for documentation-only edits.

Acceptance examples: JavaScript Core exposes its nine named groups clearly; an FDE candidate preview distinguishes its conventional core from the optional AI branch without implying it is live. Both use the same display contract, while existing live-route behavior/progress remains protected. These example screens are implemented locally; independent content review and approved publication remain held. Phase 8A remains pending after list/link stability and will share the same milestone/group identities and content.

### Expansion scope, overlap and prerequisites

The owner has included all seven named candidates in Phase 8 research/planning. The nine existing entries remain intact. The representation below is the working curriculum design, to validate in 8.1; it is not a finding from a fresh job-market study. Track candidates explicitly as retain/build, shared specialisation, or blocked with a named reason and follow-up. Do not silently drop a candidate or publish an empty placeholder to reach a count.

| Expansion candidate | Overlap to reuse | Distinct outcome / working representation | Entry prerequisites and boundaries |
|---|---|---|---|
| Data Engineering | Analytics SQL/Python, DBMS, backend ingestion | Career path for reliable ingestion, transformation, data quality, orchestration and pipeline operation; analytics remains focused on interpretation/decisions. | Programming, relational SQL, files/data formats and Git/CLI. Reuse current DBMS/SQL resources; Phase 5 exercises attach later. Streaming/distributed tooling is optional depth. |
| QA Engineering & Test Automation | Frontend/browser, backend/API, programming and CI | Career path for risk-based test design, automation, defect diagnosis and release evidence; not a copy of developer testing sections. | One programming branch, HTTP/API basics and basic browser behavior. Teach testing foundations before automation; no need to finish an entire Full Stack path or wait for DebugLab. |
| AI Application Engineering | Backend APIs, data handling, current retrieval/evaluation examples | Career path for building and evaluating AI-powered applications, distinct from model training/research. | Programming, HTTP, data handling, testing and privacy/security basics. ML concepts as needed; full ML training is not a universal prerequisite. Core exercises use mocks/local retrieval; paid APIs optional, never required. |
| Cybersecurity Foundations | OS, networks, Linux, backend auth/security and logs | Foundation path with later defensive analyst/AppSec branches; no promise that foundations alone qualify someone for every security role. | Computer/network basics, Linux and HTTP; offer bridges. Use authorised local defensive exercises and synthetic logs. Specialist review required. |
| Platform Engineering & SRE | Existing DevOps/Cloud, backend deployment and monitoring | Discoverable specialisation over DevOps, adding service reliability, platform usability, SLOs, incident work and delivery systems. | Linux/networking, Git, containers, deployment and testing. Do not force Kubernetes or a paid cloud account as the starting point. |
| MLOps / ML Engineering | Existing ML, Data Engineering and DevOps/Cloud | Shared deployment/evaluation foundation with explicit model-engineering and operational emphasis; avoid treating ML Engineer and MLOps roles as identical. | Model evaluation/leakage/baselines, data-pipeline foundations, APIs/testing and deployment bridge. Small local models; no mandatory GPU or cloud. |
| Forward Deployed Engineering (FDE/FDSE) | Backend, integration, deployment, communication; optional AI Application branch | Customer-facing delivery specialisation: discovery, scoping, integration, implementation, deployment, evaluation and handover. Prioritise once its relevant foundations are ready. | Programming, APIs/data, auth/testing, debugging and deployment. AI foundations only for the AI-focused branch; ML training, MLOps and Kubernetes are not universal requirements. Do not require Phase 7's future module to author a brief; attach deeper career material later. |

**Reuse rule:** share prerequisite concepts, source mappings and resource destinations rather than copying topic trees. Keep role-specific practice, projects and checkpoints where outcomes differ. Preserve all nine existing slugs/step IDs; new candidate slugs and stable topic-group identities are assigned deliberately during 8.1, not guessed into saved references now. Completing shared material is not automatically evidence of competence in a new role. Experienced learners may use an honest prerequisite bridge/skip flow; do not invent a graded diagnostic in this phase.

### Delivery batches

Batches are curriculum groups within 8.1–8.5, not new numbered phases or six extra full test-suite runs. Their order favours reuse and the owner's FDE priority; it is not a market-demand ranking. Prerequisites refer to relevant knowledge, not compulsory completion of whole roadmaps.

| Batch | Entries | Purpose and dependency |
|---|---|---|
| A — Software foundations | Existing Frontend, Backend, Full Stack MERN, Java & Spring Boot, DSA (5) | Establish shared programming/web/API/data/testing foundations and the first topic-group UI example. Keep Java and JS/TS as appropriate branches rather than requiring both for every learner. |
| B — Existing specialist paths | Existing Android, Data Analytics, Machine Learning, DevOps & Cloud (4) | Complete the remaining existing-path upgrades and identify reusable mobile/data/model/deployment foundations. Android is not a prerequisite for the new data/AI paths. |
| C — Data and test engineering | Data Engineering; QA & Test Automation (2 candidates) | Research/build distinct role outcomes using the relevant A/B foundations. Either can proceed when its own prerequisites are ready; they do not depend on each other. |
| D — AI applications | AI Application Engineering (1 candidate) | Build on programming/API/data/testing foundations. Reuse C's data-quality concepts where relevant; a full Data Engineering path is not mandatory. |
| E — Customer-facing delivery | FDE/FDSE (1 candidate) | Prioritise after backend/integration/deployment foundations. AI-focused content follows D; non-AI delivery can use the existing software foundation. Do not wait for unrelated MLOps/security specialisations. |
| F — Defensive and operational specialisations | Cybersecurity Foundations; Platform/SRE; MLOps/ML Engineering (3 candidates) | Each follows its own prerequisite chain: OS/network/Linux/web; DevOps/service operation; ML/data/API/deployment respectively. This row groups authoring work, not a dependency on FDE or a requirement to finish all three together. |

**How the subphases apply:** 8.1 keeps one scope/overlap/prerequisite matrix covering all nine existing paths and all seven candidates, and researches each batch before its curriculum changes. 8.2 establishes the shared group/list/detail contract using available content. 8.3 fills the researched batches and validates distinct projects/checkpoints. 8.4 checks each ready batch's exact links, supported planner inputs and Knowledge/SEO projections. 8.5 records integration/release evidence per ready batch and reconciles the whole scope register. Use focused checks during work and broader tests at genuine integration boundaries; do not run all suites for every wording change.

**Per-entry exit record:** audience and goal; required/optional depth; overlap/reuse decisions; prerequisite bridges and cycle checks; topic groups/named topics; sources and access dates; available learn/practise/check destinations; original project and rubric; time assumptions; stable identities/progress compatibility; planner/search availability; review and publication state. A blocked candidate stays explicitly tracked, not silently marked complete. Prefer available internal content and checked external resources to creating full courses. No specialist entry is assumed to work in My Plan merely because its public roadmap exists; verify support or show a clear fallback without creating an unsupported goal.

### Visual graph — Phase 8A

The owner-approved interactive reading map is implemented locally across all sixteen published readers. It shares the same milestone/topic-group identities, resources, prerequisites and reader destinations; it is not a duplicate curriculum or progress store. Desktop routes adapt to actual optional branches; mobile uses an ordered path with inline selected-step detail. Existing fragment bookmarks remain reader links, and no login or personal API is required for public exploration. [Verification and limits](../../TESTING.md#phase-8a-interactive-visual-roadmaps--26-december-2026) distinguish focused checks from broader learner/device validation. The owner's approved scope does not require pan/zoom, a graph library, new persistence or personalised skill scoring. Additional graph features need discussion. The top-level order remains **8 → 7 → 6 → 5**.

### Deferrals and release boundaries

- SQL (5) and LLD/machine coding (6) retain their complete agreed scope and return after Career (7). Existing related Notes remain usable; the deferred exercise libraries do not become available merely because a roadmap links their topic.
- Use checked external resources where appropriate. Otherwise show planned/unavailable internal material honestly, without dead links or completion controls for nonexistent activities.
- Phase 7 later supplies deeper resume, behavioral and project-defense resources. Phase 8 can use current available career references and attach later approved resources without remaking the paths.
- DebugLab integrates after its own activities ship; the standalone simulation adapter is removed. The seven named expansion candidates follow the current batches; additional career tracks, full skill/evidence inference and adaptive behavior retain their separate approval/dependency boundaries.
- Research/source reading and simple-English review precede changed curriculum claims. Preserve the nine paths, stable IDs, saved solves/reviews and My Plan Today. Deferred dependencies do not justify weaker content or unsupported claims.

## 16. Testing, acceptance criteria and learner validation

### 16.1 Requirements traceability and test matrix

Apply each gate when its feature ships. For the first release, verify the public Backend path, reviewed links, accessible navigation, My Plan handoff and preserved progress. Run the evidence and integration gates with their respective releases.

| Req / gate | Test layer | Pass condition |
|---|---|---|
| FR-01/02/03/12/14 | Content/schema + UI | Auth-free public catalog, valid fields, correct labels, source/date/scope visible, no broken mandatory links |
| RD-01 / FR-13 | Baseline comparison | Every existing ID/step/resource/path mapped or reviewed exception; old links resolve, preserved progress |
| RD-02 / FR-06/07 | Unit/property tests | Unique skill/alias handling, hard DAG cycle and unknown ref rejected, alternatives valid, related edges not hard deps |
| FR-04/05/10 | Planner integration | Same input+version yields same plan; no overscheduling; no duplicates, hard prereqs respected, explain omissions; stale preview refused |
| FR-06/08 | Evidence integration | Shared evidence reused carefully by context/version, branch-specific tasks not falsely complete; review state separate |
| FR-09/11 | Cross-module links | Released content refs resolve; unknown/planned shown correctly; Analyzer user confirms priorities; no raw resume transfer |
| FR-10 | Recovery scenario | Missed week, lighter days, paused plan, sprint, timezone and completed history retain existing semantics |
| Auth/ownership | API security | Guest cannot save; cross-account reads/writes fail; invalid IDs/payloads, duplicate event retries and concurrency handled |
| Accessibility | Browser & manual | Keyboard-only and screen-reader task parity, visible focus, contrast, reflow; test at small widths, graph equivalent |
| Performance/cost | Baseline benchmark | Measured budget accepted; no required LLM request per browse/preview; bounded cache/index/API payload |
| Content quality | Claim review/execution | Primary sources, version checks, all applicable examples executed, independent reviewer, no borrowed content |
| Migration/rollback | Dry run + fixture + restore | No unexplained data loss; tested return to safe old behavior; no deploy without approval |

Additional tests: directed graph generated edge cases, resource/version mismatch, roles with zero advanced tasks, unknown alias and ambiguous alias, duplicate reference to same activity across tracks, all known/none known, missing hours, tight deadline, explicitly selected alternative, partial/splittable work, stale estimate and resource retirement, server outage, quota outage, search fallback, API cache/version consistency. Capture screenshots and browser results on mobile/desktop; no screenshots with real user data.

README documents existing commands and tests: run actual `server npm test`, `client npm test`, lint/build and Playwright browser flows per current TESTING.md. Existing test counts/benchmarks are historical and cannot substitute for current test results. Run targeted new suites plus existing regression tests; use disposable fixtures and mocked optional services. Keep architecture-boundary test in force.

### 16.2 Scenario acceptance examples

**S1 Beginner with no prior skills:** open Backend from the public catalog, find the first skill, identify its prerequisite and open the existing plan preview as a guest.  
**S2 Existing learner changing branch:** shared skills remain, branch-specific progress does not transfer incorrectly; saved plan stays unchanged until confirm.  
**S3 12-week constrained student:** preview shows missing work and feasible alternative; no day over capacity; incomplete tasks labelled; change to lighter week and preserve completed activity.  
**S4 Role Analyzer:** verified quote-based report stays separate; unsupported/missing skill IDs explicitly reported; choose supported gaps and preview merge; no resume content in registry/index.  
**S5 Retired link:** previous progress/history preserved; old URL resolves safe tombstone/alias; alternative shows next action; no silent completion.  
**S6 Independent evidence:** completing reading doesn't equal implementation; quiz tests understanding; reviewed project recorded as different method; “review due” doesn't erase history.  
**S7 Later expansion, Data Engineering:** verify shared SQL skills carry over and the new path still has distinct role outcomes.  
**S8 Accessibility:** same first plan preview achievable using keyboard, list view and a small mobile device; graph not required.  
**S9 Outage:** AI, optional Redis and/or semantic search unavailable under existing fallback; core curated roadmaps and valid public navigation survive; don't promise plan dates when planner itself unavailable.  
**S10 Later expansion, FDE:** a beginner sees the foundation bridge and seniority caveat; an intermediate learner reuses demonstrated backend/AI skills, selects a scoped simulated customer deployment, previews the plan, handles a changed requirement, and records test/defense evidence without a hiring guarantee.

### 16.3 Pilot and evaluation

Use Phase 0 findings as the baseline. In R6, observe the first Backend flow before upgrading the other paths. Apply the remaining tasks when the relevant features are available.

Proposed staged qualitative pilot: 8–12 learners across beginners, placement students and working/switching candidates; invite 2–3 qualified independent reviewers for curriculum depth. Sample is exploratory and not statistical evidence. Obtain consent for minimal task/feedback collection; no raw resumes or personally identifying logs by default.

Tasks:
1. Choose role with no explanation; report first action and why.
2. Explain core vs optional, role vs stack, time estimate vs job readiness.
3. Find one prerequisite and complete a small bridge/task.
4. Preview plan with real availability and short deadline; locate omitted scope.
5. Simulate missing a week and recover; compare plan before/after.
6. Complete independent unfamiliar variant after learning; separately record guidance and method.
7. Switch role/stack and check shared progress.
8. Use small screen or accessible outline.

Metrics (pilot targets proposed, calibrate after baseline): observation counts/denominators, completion of task without researcher help, time to first appropriate action, correct explanation of trade-offs, plan feasibility comprehension, unresolved prerequisite blockers, abandoned steps, links reported broken, completion vs independent transfer, delayed recall, review backlog, retention after interruption. Record qualitative quotes only with consent and anonymization. Do not claim causality or publish percentages from tiny samples as market outcomes. Define comparison design (map-only vs guided) and larger evaluation later if warranted.

**Go/no-go:** no critical content/security/accessibility/ownership or migration issues; reviewers confirm scope and correct claims; representative users can complete core flows; cost/latency within approved budgets; rollback tested. Otherwise fix or hold expansion.

## 17. Content operations and maintenance

- **Owner and reviewer:** every published track has maintainer and qualified reviewer(s); independent technical review mandatory per master governance.
- **Source ledger:** specific technical claims → primary doc/version, exact section, author/date, review date, example/test commands/results. Check content licensing, terms and resource availability; do not redistribute competitor charts/course assets. roadmap.sh terms restrict reproduction/scraping ([terms](https://roadmap.sh/terms)); use high-level research and original authoring, not copied node lists or UI.
- **Freshness:** choose version-aware triggers; propose quarterly review of demand and rapidly changing AI/cloud tooling, semiannual core resources, event-triggered library/runtime/security changes. Recheck actual docs and learners' stack versions before modifying guidance. Do not mark untouched material “reviewed” on timestamp alone.
- **Link checking:** verify internal references in CI; periodically check approved public external links; classify missing/paywall/redirect/deprecated; keep alternatives/review queue; follow link security policy.
- **Content changes:** preserve IDs, version old records; classify add/correct/deprecate/replace; explain what changed and effect on plans/evidence; re-run generated projections/tests.
- **New tracks:** evidence and reviewer gate precedes publication. No crowd-sourced AI-generated full syllabus without claim review.
- **Reporting:** route learner feedback on content difficulty, inaccurate claim, broken link, prerequisite gap or assessment issue to review queue; no public display of personal data.
- **Operations:** measure provider quotas, dedupe caches and DB/index growth; avoid re-embedding unchanged corpus. Search manifests/version parity per existing workflow; don't assert deployed knowledge engine without verification.

## 18. Resource and evidence index

All links below point to external references, not material to copy. Public page/document access was checked during this and the preceding research session (21 Dec 2026), except where noted as a candidate navigation link or source requiring follow-up. Successful retrieval does not establish every page section, runtime, license, assessment or resource's free access indefinitely. At implementation, record exact section/version, checked date, access and permission; execute applicable examples and obtain independent review. Rapidly changing AI/cloud docs must be rechecked before publication.

### 18.1 Primary competitor sources (C)

| ID | Source | Use in research |
|---|---|---|
| C01 | [roadmap.sh About](https://roadmap.sh/about) | Interactive role/skill maps, resource and community curation |
| C02 | [roadmap.sh Backend](https://roadmap.sh/backend) · [beginner variant](https://roadmap.sh/backend?r=backend-beginner) · [public PDF](https://roadmap.sh/pdfs/roadmaps/backend.pdf) | Graph, broad topics, alternatives and role description; beginner URL referenced publicly; exact live interaction not tested |
| C03 | [roadmap.sh Projects](https://roadmap.sh/projects) · [Backend Code Reviews](https://roadmap.sh/backend/reviews) | Public practical challenges and AI-written-code review exercises, not just visual maps |
| C04 | [roadmap.sh Full Stack FAQ](https://roadmap.sh/full-stack) | Prior experience and limits of short timeframes |
| C05 | [Roadmap AI](https://roadmap.sh/ai) · [AI tutor example](https://roadmap.sh/ai/roadmap-chat/react-native) · [AI quiz](https://roadmap.sh/ai/quiz) | Personalized generation, progress/skip and recommendation capabilities as described; did not test authenticated behavior |
| C06 | [Educative Personalized Paths](https://www.educative.io/blog/learn-to-code-personalized-learning-plans) (Mar 10, 2026) | Provider-described onboarding, diagnostics, pathways and pacing; independent efficacy not verified |
| C07 | [The Odin Project paths](https://www.theodinproject.com/paths) · [Foundations](https://www.theodinproject.com/paths/foundations/courses/foundations) | Introductory progression, common foundation before paths |
| C08 | [Odin Full Stack JavaScript](https://www.theodinproject.com/paths/full-stack-javascript) · [JavaScript](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript) · [Node.js](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs) | Ordered courses and practice/project placement |
| C09 | [Odin FAQ](https://www.theodinproject.com/faq) | No universal time estimate; learner independence |
| C10 | [Boot.dev Backend (Python/Go)](https://www.boot.dev/paths/backend?tech=python-golang) · [TypeScript variant](https://www.boot.dev/paths/backend?tech=python-typescript) | Published course/project progression and estimates; provider claim |
| C11 | [Codecademy Full Stack Engineer](https://www.codecademy.com/learn/paths/full-stack-engineer-career-path) | Syllabus, activities, projects, advertised assessments |
| C12 | [Codecademy completion time help](https://help.codecademy.com/hc/en-us/articles/360012296653-Estimated-Career-Path-Completion-Times) | Estimate scope and individual variability |
| C13 | [Codecademy career path help](https://help.codecademy.com/hc/en-us/articles/360022552694-What-is-a-Career-Path) · [Choosing a path](https://help.codecademy.com/hc/en-us/articles/220453248-Picking-Your-Learning-Path) · [Getting a job after a path](https://help.codecademy.com/hc/en-us/articles/221020607-Getting-a-Job-After-Completing-a-Path) | Skill vs career paths, scope and caution about learning beyond one path |
| C14 | [Full Stack Open general information](https://fullstackopen.com/en/part0/general_info/) · [About](https://fullstackopen.com/en/about/) | Prerequisites and progressive exercises |
| C15 | [Frontend Mentor learning paths](https://www.frontendmentor.io/learning-paths) | Challenge/project model and levels |
| C16 | [NeetCode roadmap](https://neetcode.io/roadmap) · [NeetCode video on learning order](https://www.youtube.com/watch?v=tohk1ETx3ZM) | Topic order and linked practice; graph is client-rendered, not fully available in text retrieval; provider public description corroborated |
| C17 | [Grind 75 explanation](https://www.techinterviewhandbook.org/grind75/about) | Personalized schedule by hours, difficulty and topics |
| C18 | [Pluralsight learning paths](https://www.pluralsight.com/product/paths) · [Paths help](https://help.pluralsight.com/hc/en-us/articles/24418811505044-Paths) | Structured levels, labs and skill assessments |
| C19 | [CodeCrafters](https://codecrafters.io/) | Progressive systems-building practice |
| C20 | [Hello Interview](https://www.hellointerview.com/) | Interview-practice reference; premium content not audited |

Additional comparison candidates for later controlled tasks: [AlgoMonster](https://algo.monster/problems), [freeCodeCamp](https://www.freecodecamp.org/learn/), [takeUforward](https://takeuforward.org/), [GreatFrontEnd](https://www.greatfrontend.com/), [Microsoft Learn paths](https://learn.microsoft.com/en-us/training/paths/). They are discovery links where a fresh detailed review is still required, not proof of equivalent functionality.

### 18.2 Public learner discussion sources (U)

Individual self-reported observations selected for relevance. Sample is not random or representative; don't infer prevalence from votes or anecdotes. Posts may be edited/deleted; recheck before quoting. Do not expose user identities in PrepStack.

| ID | Public thread | Date | Theme |
|---|---|---|---|
| U01 | [r/developersIndia: Please suggest backend development path](https://www.reddit.com/r/developersIndia/comments/1017pgj/) | Jan 2023 | Overwhelm, stack choice, landscape |
| U02 | [r/Backend: I don't get roadmap.sh](https://www.reddit.com/r/Backend/comments/1vsyap9/i_dont_get_the_roadmapsh/) | Aug 2026 | Project/prerequisite order |
| U03 | [r/Backend: Learning backend dev](https://www.reddit.com/r/Backend/comments/1c2e8cj/) | Apr 2024 | Breadth, prioritize one stack |
| U04 | [r/Backend: Getting into backend development](https://www.reddit.com/r/Backend/comments/1lhdefn/) | Jun 2025 | Benefit of comprehensive reading plus deliberate practice |
| U05 | [r/learnprogramming: Odin external reading confusion](https://www.reddit.com/r/learnprogramming/comments/107w0u5/) | Jan 2023 | Fragmented explanations |
| U06 | [r/theodinproject: Time to complete foundations](https://www.reddit.com/r/theodinproject/comments/1s8gkcn/time_to_complete_foundations_has_anyone_done_it/) | Mar 2026 | Inconsistent pace, forgetting |
| U07 | [r/learnprogramming: Full stack dev is really hard](https://www.reddit.com/r/learnprogramming/comments/1654cuo/) | Aug 2023 | Independent application after courses |
| U08 | [r/learnprogramming: Boot.dev paying student's praise and concern](https://www.reddit.com/r/learnprogramming/comments/1lpd83d/bootdev_learning_fall_off_warning_from_a_paid/) | Jul 2025 | Good foundation, conceptual jumps |
| U09 | [r/learnprogramming: I joined Boot.dev](https://www.reddit.com/r/learnprogramming/comments/1p5k9f7/i_joined_bootdev/) | Nov 2025 | Structure, independent research, outcome uncertainty |
| U10 | [r/learnprogramming: Codecademy and alternatives](https://www.reddit.com/r/learnprogramming/comments/1ld89c6/) | Jun 2025 | Clear sequence vs hand-holding |
| U11 | [r/webdev: Full Stack Open prerequisites](https://www.reddit.com/r/webdev/comments/ooradh/does_full_stack_open_cover_enough_javascript_in/) | 2021 | Prior fluency affects difficulty |
| U12 | [r/HTML: Where to next?](https://www.reddit.com/r/HTML/comments/1nlfi9n/) | Sep 2025 | Practice without clear subsequent learning |
| U13 | [r/leetcode: Is following NeetCode roadmap enough?](https://www.reddit.com/r/leetcode/comments/1674dxo/is_following_neetcodeio_roadmap_enough/) | Sep 2023 | Helpful progressive topic order |

### 18.3 Demand sources (D)

| ID | Source and scope | How to use |
|---|---|---|
| D01 | [WEF Future of Jobs Report 2025](https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf), especially Figure 2.2 | Global employer survey and projected growth 2025–2030, not a current Indian junior-job count |
| D02 | [Careers360: Tech Hiring in India 2026](https://news.careers360.com/tech-hiring-india-2026-entry-senior-level-jobs-data-engineering-share-doubles-freshers-experienced-linkedin-naukri-job-posting) (Oct 27, 2026), reporting PrepNPlaced sample | Role shares of reported job postings and junior caution; obtain original report/methodology before using as published catalog signal |
| D03 | [Financial Express: Naukri JobSpeak 2026 year-end review reporting](https://www.financialexpress.com/jobs-career/ai-jobs-up-81-in-two-years-but-it-hiring-flat-naukri-4412569/) (Dec 16, 2026) | Directional AI hiring growth vs broader IT; secondary report, recheck primary methodology |
| D04 | [Mint: AI, data and cybersecurity reshape India's tech hiring priorities](https://www.livemint.com/cio/opinion/ai-data-and-cybersecurity-reshape-indias-tech-hiring-priorities-in-2026-291796889369804.html) (Dec 10, 2026), referencing Q2 FY27 Quess GCC report | GCC-specific skill composition; obtain original report before precise public metric |
| D05 | [DSCI and SANS Indian Cyber Security Skilling Landscape Report release](https://www.dsci.in/files/content/press-release/2026/dsci-sans-indian-cyber-security-skilling-landscape-report-v2.pdf) (May 1, 2026) | Primary industry study summary on availability, practical skills and changing entry-level roles |
| D06 | [Dun & Bradstreet: Signals of Change — Inside India's GCC Evolution](https://www.dnb.co.in/files/reports/Global-Capability-Center-NCR-2026.pdf), p.45 | Surveyed leader demand intent; not vacancy data |
| D07 | [foundit Insights Tracker March 2026](https://www.foundit.in/career-advice/wp-content/uploads/2026/04/foundit-Insights-Tracker-March-26-Trends.pdf) | Complementary recruiting and gig segment signals; separate gig from permanent roles |
| D08 | [CIEL HR: AI Implementation Drives 130% Growth in Demand for Forward Deployed Engineers](https://www.cielhr.com/news/press-release/ai-implementation-drives-130-growth-in-demand-for-forward-deployed-engineers-ciel-hr-study) (Aug 3, 2026) | Primary recruitment-firm analysis; directional demand |
| D09 | [Indian Express: India saw 1,807% surge in FDE jobs](https://indianexpress.com/article/education/india-1807-percent-surge-forward-deployed-engineer-jobs-salary-trends-manager-levels-courses-best-cities-indeed-survey-10919861/) (Oct 15, 2026), reporting Indeed data | Job-posting growth, not absolute vacancies or fresher hiring |
| D10 | [CMR–Scaler: India's FDE Opportunity Report 2026](https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/249/168/original/CMR_Scaler_FDE_Opportunity_Report_19_Oct_2026.pdf?1793078147=), especially pp. 3, 11, 32–33 | Primary commissioned survey; sample-specific 12-month intent and experience preferences |
| D11 | [OpenAI FDE job description (SF)](https://openai.com/careers/forward-deployed-engineer-%28fde%29-sf-san-francisco/) · [Palantir FDSE listing](https://jobs.lever.co/palantir/dab396d4-2f14-4796-aac0-0d82883dccf0) | Employer task and competency examples; listings can expire (Palantir search result retrieved, direct re-open unavailable); geography/seniority not generalizable |

### 18.4 Learning, competency and technical quality references (L)

| ID | Primary / established reference | Use |
|---|---|---|
| L01 | [IES Practice Guide: Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf) | Spacing, worked examples alternating with independent solving, visuals with explanations |
| L02 | [ACM CS2023 competency model](https://csed.acm.org/wp-content/uploads/2024/01/Introduction-to-Competency-Model-v1.pdf) · [CS2023 full report](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) | Task-linked knowledge/skills/dispositions; reference rather than transplanting university curriculum |
| L03 | [O*NET Software Developers tasks](https://www.onetonline.org/search/task/choose/15-1252.00) | Task categories such as requirements, testing, design, maintenance and communication; US occupational reference, not Indian hiring data |
| L04 | [WCAG 2.2 W3C Recommendation](https://www.w3.org/TR/WCAG22/) | Accessibility target and manual/automated test criteria |

### 18.5 Curated resources for current nine tracks (R)

Primary official documentation or established educational material. Links are starting points, not a complete verified syllabus. Map each assigned chapter to a milestone; pin runtime/version and estimate separately. Some services, exams, labs or tooling may have paid limits; ensure core activities have no mandatory paid dependency.

| ID | Resource | Recommended use |
|---|---|---|
| R01 | [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/) | Frontend foundations, web standards and coverage audit |
| R02 | [React Learn](https://react.dev/learn) | Components, state, effects and practical frontend architecture |
| R03 | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | Typed JS branch; deep expansion deferred per master plan |
| R04 | [web.dev Learn Accessibility](https://web.dev/learn/accessibility/) | Accessible frontend implementation and review |
| R05 | [Pro Git](https://git-scm.com/book/en/v2) | Shared version control and collaboration foundations |
| R06 | [Node.js Learn](https://nodejs.org/en/learn) | Backend runtime and tooling; use version-compatible docs |
| R07 | [Express routing guide](https://expressjs.com/en/guide/routing/) | API routing and middleware; test applicable version |
| R08 | [Full Stack Open](https://fullstackopen.com/en/) | Supplementary integrated full-stack learning; prerequisites explicit |
| R09 | [Odin Node.js curriculum](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs) | Resource navigation/sequence reference, not copied coursework |
| R10 | [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) · [full docs](https://www.postgresql.org/docs/current/) | Relational data, SQL and later performance; pin actual version |
| R11 | [MongoDB Docs](https://www.mongodb.com/docs/manual/) | MERN data modeling, queries and relevant trade-offs |
| R12 | [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) | Defensive API/application security, auth and validation; review scoped sections |
| R13 | [Python tutorial](https://docs.python.org/3/tutorial/) | Analytics/ML/data/backend foundations, check prerequisite level |
| R14 | [Dev.java Tutorials](https://dev.java/learn/) | Java foundations and language-specific skills |
| R15 | [Spring Guides](https://spring.io/guides/) | Java/Spring APIs, persistence, tests and deployment |
| R16 | [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) | ML concepts, metrics and data fundamentals |
| R17 | [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html) | Model baselines, evaluation, preprocessing and practice |
| R18 | [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course) | Android UI, state, app progression |
| R19 | [pandas Getting Started](https://pandas.pydata.org/docs/getting_started/) | Data cleaning, tabular analysis and transformation |
| R20 | [Microsoft Learn Power BI](https://learn.microsoft.com/en-us/training/powerplatform/power-bi) | Optional BI branch; use non-paid alternative if required |
| R21 | [Kotlin Getting Started](https://kotlinlang.org/docs/getting-started.html) | Android/Kotlin language foundations |
| R22 | [Docker Learn](https://docs.docker.com/learn/) | Local containers and reproducible environment |
| R23 | [GitHub Actions docs](https://docs.github.com/en/actions) | CI pipeline, test and artifact workflows; honor runner limits |
| R24 | [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) | Optional advanced infrastructure, not first deployment prerequisite |
| R25 | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessible UI/test criteria |
| R26 | [MIT OCW 6.006 Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) | DSA fundamentals, reasoning and complexity; link permitted material |
| R27 | [Redis development documentation](https://redis.io/docs/latest/develop/) | Caching/data structure skill extension; test local/Valkey compatibility |
| R28 | [Twelve-Factor App](https://12factor.net/) | Application configuration and operational design reference, not universal mandates |

### 18.6 Resources for expansion paths and emerging skill branches (N)

| ID | Resource | Use / boundary |
|---|---|---|
| N01 | [Apache Airflow tutorials](https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html) | Orchestration after pipeline basics; local/low-cost alternative |
| N02 | [dbt Developer Hub introduction](https://docs.getdbt.com/docs/introduction) | Data transformation/testing concepts; validate free/local options |
| N03 | [Apache Spark Quick Start](https://spark.apache.org/docs/latest/quick-start.html) | Advanced distributed data processing, optional |
| N04 | [Playwright introduction](https://playwright.dev/docs/intro) | Browser testing skills and disposable local app |
| N05 | [pytest getting started](https://docs.pytest.org/en/stable/getting-started.html) | Python test branch and fixtures |
| N06 | [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1) | Model/LLM learning reference; no mandatory GPU |
| N07 | [Google ML Crash Course: LLMs](https://developers.google.com/machine-learning/crash-course/llm) | Foundations and limitations |
| N08 | [Gemini developer documentation](https://ai.google.dev/gemini-api/docs) | Optional provider integration, recheck current redirect, model and quota docs; never hardcode keys |
| N09 | [OpenAI developer evaluation guidance entry](https://platform.openai.com/docs/guides/evals) | Optional provider-specific evaluation reference (redirected to migration guidance at research access; recheck current tool/API). Core eval remains reproducible and provider-agnostic. |
| N10 | [NIST NICE Framework Resource Center](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center) | Role/task/knowledge skill mapping for defensive security |
| N11 | [OWASP WebGoat](https://owasp.org/projects/webgoat) | Optional deliberately designed local training environment only; approved defensive/safe scope |
| N12 | [Google SRE Books](https://sre.google/books/) | Reliability principles, SLOs, incident learning; not a junior role guarantee |
| N13 | [OpenTelemetry Docs](https://opentelemetry.io/docs/) | Metrics/logs/traces in permitted local demonstration |
| N14 | [Prometheus Overview](https://prometheus.io/docs/introduction/overview/) | Monitoring concepts, optional operational practice |
| N15 | [MLflow Docs](https://mlflow.org/docs/latest/) | Experiment tracking/model artifacts and MLOps extension |
| N16 | [Apple SwiftUI tutorials](https://developer.apple.com/tutorials/swiftui) | Later iOS candidate, device/tooling prerequisites |
| N17 | [Flutter docs](https://docs.flutter.dev/) | Later cross-platform skill/stack candidate |
| N18 | [.NET documentation](https://learn.microsoft.com/en-us/dotnet/) | Backend stack variant if demand validated |
| N19 | [A Tour of Go](https://go.dev/tour/welcome/1) | Go branch, prerequisites and task-specific uses |
| N20 | [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/) | Python backend API branch after foundations |
| N21 | [Next.js Learn](https://nextjs.org/learn) | Frontend/full-stack framework extension |
| N22 | [AWS Docs](https://docs.aws.amazon.com/), [Azure Docs](https://learn.microsoft.com/en-us/azure/), [Google Cloud docs](https://cloud.google.com/docs) | Provider choices and version-specific references; do not require a billable account |
| N23 | [GOV.UK Service Manual: discovery phase](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) | Structured problem discovery, user needs and constraints; adapt to simulation rather than copying methodology wholesale |
| N24 | [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) | Version-aware API contracts for enterprise integrations |
| N25 | [Architecture Decision Records](https://adr.github.io/) | Record and defend design choices, alternatives and trade-offs |
| N26 | [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | Risk-aware AI implementation and evaluation reference; not certification or legal compliance proof |

Emerging topics should use independently verified current official sources with authored tasks: AI-assisted software development (review generated code, tests, privacy/security and verification), bounded agent/tool workflows, LLM evaluation, data governance, event streaming, model serving, cloud security/FinOps. WEF also lists projected growth for fintech engineering, UI/UX and IoT-related specialists; those are relevant **candidate domain/specialization paths to study**, not recommended immediate full curricula without PrepStack fit, prerequisites, market and reviewer validation (D01).

### 18.7 PrepStack internal references to reopen before implementation

The supplied master plan names these; exact paths and current contents must be recovered at approved baseline. Do not infer missing details.

- [Repository](https://github.com/SahilSameer18/prepstack)
- `README.md`, `PROJECT_STATUS.md`, `BUILD_CHECKLIST.md`, `TESTING.md`
- `direction/README.md`, prior strategy and learner research, seven-document content upgrade package
- `docs/plans/MY_PLAN_PLAN.md`
- `docs/research/STUDENT_CHECK.md`, `docs/research/ANALYZER_BENCHMARK.md`, `docs/research/KNOWLEDGE_BENCHMARK.md`
- Existing roadmap-content files, roadmap planner catalogs, analyzer skill catalog, content governance/coverage/claim ledgers, search manifests, UI plans, DebugLab v5 plan
- Prior reference research under `docs/content-upgrade/` — reconcile existing adopted/deferred decisions, not duplicate research

## 19. Open decisions and deliverables

### 19.1 Decisions for Sahil to approve

- [ ] Approve RD-01–RD-12 (or record retain/extend/conflict/defer for each against master docs).
- [ ] Confirm catalog taxonomy and terminology (role / skill / stack / interview).
- [x] Preserve the nine existing paths, include the seven named expansion candidates in Phase 8 research/planning, and use batches A–F. The 8.0 baseline is complete; learner feedback is separate from implementation progress.
- [ ] Confirm default view / mobile outline and basic visual identity; no competitor recreation.
- [x] Record prerequisite-led batches: existing foundations/specialists → Data Engineering and QA → AI applications → priority FDE → remaining defensive/operational specialisations. Each candidate still needs its own coverage, classification and release checks; no new demand ranking is asserted.
- [ ] Decide if a public emerging-path watchlist is useful; do not surface not-reviewed learning content as ready.
- [ ] Assign qualified reviewers for each specialist path and identify learner pilot.
- [x] Update planning scope after the baseline; implementation next starts with 8.1 research/topic structure. Runtime expansion work and publication have not been performed by this documentation change.
- [ ] Decide privacy/analytics constraints, cost/performance budgets, and target release gates after baseline.
- [ ] Reconcile UI/assessment, shared registry and roadmap work with upcoming master phases 9–15; keep DebugLab separate.

### 19.2 Where to record decisions and evidence

Record approved work in the build checklist, coverage and mappings in the existing content matrix, and test and learner pilot results in the existing testing record. Keep demand research in this companion and use existing source and review records for published lessons. Add a separate migration record if the rollout needs versioned mappings and rollback instructions beyond those records.

### 19.3 Definition of done for first upgraded module

The initial pilot is ready when a visitor can find the next Backend step, understand its prerequisite, open reviewed practice and preview a real plan with their available time. Verify that existing content IDs, links and saved progress survive the release and that a learner can use the existing missed-day recovery flow. Record learner findings, source review, compatibility tests, rollback verification and owner approval before upgrading the remaining paths.

### 19.4 Research limitations and status

Competitor and learner-feedback findings reflect the public sources available at research time. Authenticated or paid workflows, live mobile behavior, job outcomes and relative learning effectiveness have limited coverage. PrepStack catalog and capacity figures are local spot checks. Confirm routes, schemas, saved progress and deployment against the implementation baseline. Demand sources are directional, especially for entry-level roles. Review version, suitability, licensing and access for each published resource. Sample curricula, contracts and layouts remain proposals for review.

**Final recommendation:** Build an excellent connected roadmap experience for the current nine tracks, then expand into selected relevant role paths using one taxonomy and honest evidence. The benefit is not the number of roadmaps, but how reliably a learner can choose, learn, demonstrate, recover and move toward the right goal.


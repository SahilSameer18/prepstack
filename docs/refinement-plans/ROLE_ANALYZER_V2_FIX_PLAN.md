# PrepStack — Role Analyzer v2 corrective implementation plan

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Phase:** 10A | **Status:** Proposed corrective companion | **Audited revision:** `ff3468552bb18aa31af689c638e8be3ad1c1fdd5`

## 1. Agent execution contract
Read AGENTS.md, BUILD_CHECKLIST.md, PROJECT_STATUS.md, TESTING.md and the relevant direction documents before editing. Reconcile this plan with current code and approved scope. Reproduce findings, identify completed work, and prepare a checklist. Preserve existing reports, ownership, progress, routes, privacy and provider budgets. Do not access secrets, commit, push, or change master sequencing without authorization. No mandatory paid service or second scheduler.

## 2. Existing research and dependencies
- `direction/whole/PREPSTACK_MASTER_ROADMAP.md`: phases 0–15; 10A depends on 2A and 7.
- `direction/whole/MODULE_IMPLEMENTATION_PLANS.md`: F05 Role Analyzer.
- `direction/module/PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md`: v1.1, 21 December 2026, 17 sections.
- `docs/research/ANALYZER_BENCHMARK.md` and `docs/research/data/PREPSTACK_ANALYZER_BENCHMARK_STARTER.jsonl`: separate historical and newer development fixtures; reconcile before evaluation.

The existing desk research covers Jobscan, Teal, Resume Worded, Rezi, Huntr, Simplify, Kickresume, Careerflow, VMock and adjacent Big Interview. Preserve its evidence-led approach: explain requirements, document support and next actions. Matching alone is not a differentiator. Do not claim superiority from public product descriptions or anecdotal feedback.

## 3. Current implementation
| Area | Baseline |
|---|---|
| Input | PDF or pasted resume; pasted JD; 3–30 interview days |
| Extraction | PDF 3 MB, five pages, ten-second parsing limit; redaction; 6,000 resume characters and 4,000 JD character budget |
| Analysis | AI requirement extraction, met/partial/missing, required/preferred |
| Score | Server arithmetic, weights 3/1 and credits 1/0.5/0 |
| Evidence | Normalized quote presence and sentence caveat checks |
| Recommendations | Skill catalog, validated content references, technical questions and follow-ups, behavioral bank, DSA topics |
| Preparation | Daily checklist, persisted completion, existing My Plan import |
| Reports | History, deletion, PDF export, Plan/Skills/Questions/Resume Tips tabs |
| Reliability | Shared AI fallback, budgets, concurrency lock, rate limits |
| Privacy | Raw resume not persisted; redacted provider input; saved reports still private |

## 4. Findings and priorities
| ID | Finding | Priority / action |
|---|---|---|
| RA01 | Real quote can fail to support the specific requirement | Critical: evaluate entailment and qualifiers |
| RA02 | AI extraction controls score denominator | Critical: source-backed extraction, grouping, deduplication |
| RA03 | Missing evidence confused with missing skill | Critical: revise labels and actions |
| RA04 | No explicit unresolved state | High: version scoring policy; suppress misleading totals |
| RA05 | Truncated resume/JD may omit important evidence | High: preview and persistent warnings |
| RA06 | 30-day UI versus internal 14-day plan cap | High: reproduce and reconcile actual output |
| RA07 | Saved-report count falls after deletion | High: verify intended quota policy; change only with approval |
| RA08 | Resume factual filters do not establish contextual truth | High: evidence-grounded suggestions and user confirmation |
| RA09 | Plan-first report obscures findings | Medium: overview-first layout |
| RA10 | Independent AI evaluation pending | Critical: complete benchmark before accuracy claims |

These are source-level findings, not all reproduced runtime defects.

## 5. Product identity and boundaries
Answer five questions: what does the job require, what does my resume support, what gaps matter, how can I improve my resume truthfully, and how should I prepare? Keep the module independently useful. No full resume builder, job board, application tracker, auto-apply, hiring probability, salary prediction, recruiter platform or automatic portfolio crawling.

## 6. Input experience
Keep two required inputs: resume PDF/text and JD text. Make interview date and available effort optional. Support application evaluation, interview sprint and longer-term preparation without mandatory onboarding. Show extracted text, missing sections and truncation before interpretation; provide paste recovery for unreadable/scanned PDFs. Never treat extraction failure as a zero score. Display actual provider processing and retention consent, including fallback providers. Do not fetch URLs in resumes or JDs automatically. Keep raw text transient and avoid logging it.

## 7. Requirement and evidence contract
Preserve JD excerpt, priority (required/preferred/unclear), alternatives, conjunctions, years, ownership, scope and certification qualifiers. Deduplicate repeated requirements without changing importance. Exclude boilerplate and injection instructions; distinguish non-learning eligibility constraints. Use canonical skill IDs and aliases; keep unknown terms visible, never invent IDs. Java is not JavaScript; a database mention is not proof of transaction design.

Validate quote existence separately from semantic support. Check surrounding context, negation, team versus personal ownership, tutorial versus production, and compound requirements. Use conservative unresolved states when uncertain. Example: local Kubernetes tutorial does not demonstrate production operations. Do not treat an LLM judge as independent proof.

| State | Meaning | Action |
|---|---|---|
| Supported | Document supports required scope | Prepare to explain |
| Partially supported | Relevant evidence but qualifier unsupported | Clarify or strengthen |
| Not demonstrated | Insufficient document evidence | Confirm existing experience or learn |
| Unresolved | Input or interpretation prevents judgment | Review before deciding |

User corrections must retain provenance and distinguish self-report from resume evidence or assessed ability. Do not silently rewrite employer wording.

## 8. Score policy and history
Legacy score = round(100 × sum(weight × credit) / sum(weight)). Required=3, preferred=1; met=1, partial=0.5, missing=0. Preserve old reports and formula versions. Grouping alternatives changes the denominator; review and version any new policy. Define unresolved handling explicitly before implementation; do not silently exclude unresolved items or count them as zero. Suppress the percentage when analysis is incomplete. Explain numerator, denominator and coverage. Never call it an employer ATS score, hiring chance or readiness certificate. Avoid comparing scores across different JDs as a progress trend.

## 9. Report experience
Default to Overview, then Skill gaps, Resume, Interview and Plan. First viewport: role identity, input-quality warnings, evidence summary and three prioritized actions. Keep details expandable, not hidden behind mandatory steps. Each requirement shows JD wording, importance, evidence, explanation, unsupported qualifier and relevant action. Offer correction controls. Preserve history, export, deletion and checklist progress. Clearly distinguish saved analysis from current content recommendations.

Example synthetic priorities: clarify PostgreSQL transaction experience; learn Docker fundamentals if genuinely missing; practice API reliability questions. Do not present illustrative scores as measured results.

## 10. Resume and interview guidance
Resume suggestions must reuse actual facts. Ask for personal contribution, technologies, context and outcomes; accept qualitative outcomes when metrics were not measured. Never invent employers, tools, dates, achievements, metrics or leadership. Show proposed edits for review, not automatic replacement. Keep existing factual filters and add contextual tests.

Generate suggested interview questions from JD requirements, actual resume experience and important gaps. Include expected discussion points, progressive follow-ups, difficulty and relevance. Preserve validated behavioral-bank and DSA references. Label questions as preparation suggestions, not confirmed company questions. Reuse Phase 7 career guidance rather than duplicating it.

## 11. Preparation and optional integrations
Separate short interview sprint from longer development guidance. Use available effort and prerequisites; expose infeasible scope rather than promise full coverage. Preserve legacy checklist completion without interpreting it as mastery. Analyzer proposes tasks; My Plan owns scheduling, capacity and recovery. Preview selected tasks and merge/replace impact, require confirmation; never silently overwrite progress.

Optional links: CS Notes verified lessons, DSA Sheets practice, Roadmaps foundations, AI Project Ideas selected skill gaps, Behavioral & HR, Resume Guide, Knowledge Engine explanations. Only link released content with stable IDs and suitable level. No mandatory integration, no second scheduler, no automatic transfer of raw resume or private JD. Align deeper adaptive behavior with 10D and knowledge help with 10C.

## 12. Technical implementation map
Inspect and update only necessary files:
- `server/src/modules/analyzer/analyzer.service.js`: extraction, finalization, scoring, evidence and factual filters.
- `resume.service.js`, `upload.middleware.js`, `analyzer.validators.js`: bounded input processing.
- `analyzer.controller.js`, `analyzer.routes.js`, `interviewReport.model.js`: owner scope, persistence, quota and versioning.
- `skills.service.js`, `skillCatalog.json`, `analyzerContext.service.js`: canonical mappings and reference validation.
- `client/src/pages/analyzer/Analyzer.jsx`, `AnalyzerReport.jsx`: input and report hierarchy.
- `client/src/components/analyzer/`: ScoreStrip, RequirementRow, SkillGapCard, PlanChecklist, ReportsDash and helpers.
- `client/src/components/pdf/AnalyzerReportPDF.jsx`, existing ReportPlanImport and export utilities: parity and integration.

Use additive versioned fields, legacy adapters and migration tests. Reuse shared provider cascade, lock and budgets; bound retries and total latency. Audit idempotency, concurrent requests and deletion accounting. Do not introduce a paid verifier or unbounded AI repair loop. Keep fallback results subject to identical validation.

## 13. Benchmark and release criteria
Historical benchmark: 12 synthetic pairs, 90 requirements, draft labels; keyword baseline 85.6% agreement, 59.8% macro F1, 0% partial recall. These are historical keyword results, not AI accuracy. Independently review labels with two or more reviewers, retain disagreements, separate development and held-out pairs, expand to 30–50 then 100 as feasible. Include freshers, career switchers, transferable skills, negation, ownership, compound alternatives, truncation, injection and uncommon stacks. Keep real consented data outside repository.

Measure requirement recall, per-status precision/recall/F1, false reassurance, false gaps, quote presence and entailment separately, repeatability, provider differences, reliability and confidence intervals. Existing benchmark proposes at least 85% requirement recall, 80% status agreement, at most 5% false reassurance and 10% false gaps, mean score spread at most 5 points and status flips at most 10%; review thresholds and denominators before runs. Compare against keyword baseline, not just overall accuracy. Never tune on held-out cases. No known critical privacy, ownership, fabricated evidence or injection regressions in release fixtures.

Run existing server analyzer tests, benchmark scripts, client requirements/planProgress tests and `client/e2e/analyzer-report.spec.js`. Add cases for old reports, PDF failures, optional dates, 14/30-day behavior, quota deletion, concurrency, fallback, unknown mapping, mobile keyboard navigation, PDF wrapping and plan import preservation. Pilot with 6–10 learners (proposed): can they explain the score, identify the next action and distinguish missing evidence from missing ability without coaching? Record failures; do not invent results.

## 14. Implementation order
| Slice | Deliverable |
|---|---|
| 10A.1 | Baseline, reproduce issues, preservation tests |
| 10A.2 | Independent benchmark labels and frozen evaluation protocol |
| 10A.3 | Input preview, warnings and optional interview context |
| 10A.4 | Requirement extraction and evidence validation |
| 10A.5 | Versioned score and gap states |
| 10A.6 | Overview-first report and prioritized actions |
| 10A.7 | Truthful resume and progressive interview guidance |
| 10A.8 | Feasible preparation and optional confirmed integrations |
| 10A.9 | Held-out evaluation, privacy, security, accessibility and release |

These are proposed slices, not new master phases. Estimate after baseline and reviewer availability; do not promise dates without evidence. Release core standalone report before optional adapters. Roll back new report generation via existing release controls while preserving saved versions and progress.

## 15. Acceptance and audit limitations
Done means accurate and explainable requirements, conservative evidence interpretation, usable standalone guidance, preserved legacy reports, bounded free-tier usage, verified tests and documented evaluation. Report changed files, tests actually run, results, unresolved issues and rollback instructions. Current qualitative assessment 7.8/10; aspirational target 9.5/10, neither an accuracy metric.

This plan is based on the prior audit of relevant master-plan sections, substantial portions of the research companion, historical benchmark and selected source files at the pinned revision. No live AI evaluation, independent competitor retest, full test execution or complete line-by-line companion reread was performed. No repository changes have been made. Proposed UI, score policy and quota changes require owner review where they conflict with approved behavior.

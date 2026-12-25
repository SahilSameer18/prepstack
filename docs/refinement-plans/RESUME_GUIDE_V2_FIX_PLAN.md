# PrepStack — Resume Guide v2 corrective plan

## Consolidated authority and approval boundary

Documentation consolidation approved by the owner, 25 December 2026. Product implementation, sample screens and broad rollout remain pending approval. [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist; task lists here specify acceptance, not a separate backlog. The [educational standard](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#2-shared-teaching-contract-author-and-reviewer-not-a-screen-template) is proposed for learner-facing review. Its [screen proposals](PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md#reviewable-content-and-screen-proposals) are not implemented UI.

Preserve the sixteen phases, existing functionality, content depth, IDs and history. Integrations are optional and need a concrete learner benefit. Share infrastructure without requiring every module to exchange progress or personal data. My Plan alone owns scheduling. Record technical verification, content review, learner-experience validation and publication separately; unknown is not passed. No Java examples or verification harnesses are included in this documentation task; existing Java-first curriculum remains intact.

**Implementation:** Phase 7 | **Status:** Proposed implementation specification | **Audited revision:** ff3468552bb18aa31af689c638e8be3ad1c1fdd5

## 1. Purpose and scope
Transform the static guide into a free, standalone Software Engineering Resume Handbook and Practical Toolkit. Teach users to identify, demonstrate and communicate real engineering abilities. Prioritize the editable template library and complete resume examples separated by years of experience (YOE), as explicitly approved by the product owner. No mandatory AI, resume upload or My Plan integration. Preserve the current protected Resume Guide route in this consolidation; public access is a separate proposed policy change requiring approval, not an implicit requirement. Preserve the original 16-phase roadmap. Role Analyzer remains the job-specific analysis tool in Phase 10A.

## 2. Existing implementation and research
Read AGENTS.md and current repository instructions first. Reconcile `direction/whole/PREPSTACK_MASTER_ROADMAP.md`, `MODULE_IMPLEMENTATION_PLANS.md`, `PREPSTACK_PRODUCT_CHARTER.md`, `direction/module/PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md`, and `docs/content/SOURCES.md`. Phase 7 already calls for preserving the 11 instructional topics, Rahul Kumar example, checklist and before/after examples, adding fictional backend 2.5 YOE and frontend/full-stack 2 YOE resumes, and improving engineering evidence. The companion defers full resume editing and fact-bank workflows pending validation.

Inspect `client/src/data/resumeGuide.js`, `client/src/pages/Resume.jsx`, `client/src/components/pdf/ResumeChecklistPDF.jsx`, its test, `client/src/utils/exportResumeChecklistPdf.js`, routing and analyzer services. At the audited revision the guide contains five foundational topics, six resume sections, 13 weak/strong pairs, four role variants, one fictional fresher resume, two external tools and a 17-item PDF checklist. It has a long accordion-based page and repeated Analyzer links. The PDF is generated in the browser. Preserve useful content and existing URLs.

## 3. Correctness and editorial rules
- Replace absolute claims that Analyzer never invents unsupported skills with accurate descriptions of safeguards and limitations.
- Explain that selectable PDF text is a useful initial check, not proof of correct ATS extraction. OCR capabilities vary; PrepStack's current scanned-PDF limitations must be described accurately.
- Follow employer-specific instructions over generic advice. One page is a useful fresher default, not a universal rule. No universal ATS score, keyword threshold or hiring guarantee.
- Do not fabricate metrics, employers, experience, technologies, ownership, credentials or outcomes. Distinguish local tests from production results and team results from individual contributions.
- Use simple English, short examples, progressive detail and clear source attribution. Label every fictional resume and metric; use safe placeholder contact details and reserved example domains.
- Review official career guidance and ATS vendor documentation before publishing. Starting references: https://careerservices.fas.harvard.edu/ and https://support.greenhouse.io/ . Verify specific pages, dates and applicability; do not claim an Indian hiring-market study has been completed.

## 4. Information architecture
Eight destinations: Resume fundamentals; Section-by-section; Bullet writing; Engineering evidence; Role-specific guides; Resume examples; Free templates; Final checklist. Start with a clear choice between learning, exploring examples and downloading a template. Keep the main journey short; advanced details expandable. Reduce repetitive Analyzer CTAs to relevant contextual links and a final optional handoff. Preserve anchor links or provide compatible redirects. Mobile navigation must be easy to use without a crowded sidebar.

## 5. Career-stage and YOE separation (flagship)
Provide an experience filter independent of role. Suggested bands are navigation aids, not rigid seniority definitions.

| Experience | Guidance and evidence emphasis | Initial examples |
|---|---|---|
| Student / no internship | Coursework, projects, genuine contributions | Student with two projects |
| Fresher / 0–1 YOE | Internships, projects, technical fundamentals | Preserve Rahul Kumar; backend, frontend, full-stack variants |
| 1–3 YOE | Professional delivery, testing, reliability, individual contribution | Backend 2.5 YOE; frontend/full-stack 2 YOE |
| 3–5 YOE | Ownership, design decisions, delivery and trade-offs | Experienced engineer |
| 5+ YOE | Scope, architecture, mentoring and organizational impact where genuine | Later reviewed senior example |
| Career switcher | Transferable experience and evidence of new skills | Career-transition example |

Do not infer leadership from years alone. Show suggested section order: education and projects may lead for students; relevant experience usually leads for experienced candidates; summaries optional and specific. Role filters: SDE intern, backend, frontend, full-stack, Java/Spring Boot, data engineering, AI application development and DevOps. Add role variants incrementally after review. Avoid multiplying every role by every experience band without meaningful differences.

## 6. Complete annotated resume library (flagship)
Launch with the existing fresher, student without internship, backend 2.5 YOE and frontend/full-stack 2 YOE examples; then add fresher role variants, Java/Spring, data, AI, DevOps, experienced and switcher examples. Each entry must include stable ID, fictional label, role, experience band, full resume, rationale for section order, annotated bullets, evidence needed to support claims, common mistakes, interview follow-ups, template reference and review date. Show clean resume and annotated teaching views separately. Provide copy/download where appropriate. No claim that examples secured real offers. Use a single versioned content source for rendered and downloadable examples where feasible.

## 7. Free editable template library (flagship)
Build three original, restrained, single-column families: Classic (student/fresher), Engineering (professional technical experience), Professional (experienced engineers). Provide filters by experience and role; templates are flexible, not mandatory. Each template has a real rendered preview, editable DOCX, LaTeX source, sample PDF and plain text/Markdown where feasible. Use original or appropriately licensed assets; document licenses. Prefer static reviewed downloads, no paid dependency, no remote font requirement, no full resume editor. Include clear placeholders, instructions to remove unused sections, and a filled fictional example. Keep visual polish in typography, spacing and alignment rather than graphics that interfere with reading order.

Acceptance per template: open editable source, replace placeholders with short and long content, export, verify text extraction and reading order, verify links, page breaks, selectable text, no clipping, no hidden keyword text, and reasonable print legibility. Test Word-compatible editing and LaTeX compilation in supported environments. Provide explicit limitations for formats not tested. Do not label templates universally ATS-proof. Verify download links, filenames, MIME types and mobile behavior. Keep version and review date visible; no broken placeholder downloads in production.

## 8. Engineering evidence curriculum (flagship)
Cover performance (latency, indexing, caching), reliability (retries, recovery), testing (unit/integration/E2E), scalability (pagination, batching, load), security (auth, validation), architecture (decisions/trade-offs), databases (transactions/constraints), concurrency (race prevention), DevOps (CI/CD, monitoring), maintainability (refactoring/docs), business logic (rules/edge cases), ownership and delivery. For each: plain explanation, evidence to collect, measurement method and limitations, weak/strong bullet, qualitative alternative, interview defense and mistakes. Never encourage measuring invented impact. Explain baseline, environment, workload, sample size and reproducibility when discussing benchmarks.

Example (fictional): “Worked on backend APIs” becomes “Implemented REST APIs with request validation, role-based authorization and integration tests to enforce access rules for employee records.” Only include these details if actually implemented. A qualitative outcome is valid without fabricated numbers.

## 9. Practical bullet-writing toolkit
Teach action + contribution + method + actual outcome/purpose. Provide a deterministic worksheet with optional technology, challenge and result fields, editable draft, copy and reset. Do not require numbers or imply the worksheet verifies facts. Keep inputs local/transient by default; no resume database or provider call. Handle blank fields, punctuation and grammar gracefully; do not automatically add claims. Add authored exercises with weak bullets, fact cards, possible rewrites and explanations. Include project, internship, professional and team-contribution cases.

## 10. Fundamentals and role guidance
Preserve the five basics (length, bullet formula, format, ATS, links) and six sections (contact, education, skills, experience, projects, honors). Add optional summary guidance and career-stage ordering. Teach truthful JD tailoring, standard headings, clear links, readable exported text, appropriate coursework and honest skill lists. Expand role-specific examples around actual responsibilities, not trendy keywords. Include interview defensibility and GitHub/portfolio evidence without crawling user profiles. Explain common ATS myths, including universal scores, keyword stuffing, one-page absolutes and automatic AI superiority.

## 11. Checklist and exports
Preserve the existing 17-item PDF checklist and improve wording after review. Add interactive checklist with reset and optional device-local persistence only if approved; no account dependency. Include contact, evidence, metrics, ownership, role relevance, links, readable export, employer instructions, spelling and interview defense. Analyzer use is optional, not a condition of completion. Checklist completion is not a readiness score. Keep one-page PDF readable; if expanded content no longer fits, separate detailed checklist rather than shrink text excessively. Test generated PDF layout, text extraction and links.

## 12. UI and accessibility
Premium, restrained visual design consistent with PrepStack. Prioritize readable examples, strong typography, whitespace, clear experience/role filters, real template previews and accessible download actions. Avoid a generic grid of excessive cards or nested accordions. Use responsive layouts, keyboard focus, semantic headings, sufficient contrast, reduced-motion support and accessible status/error messages. Test at 320, 375, 390 and desktop widths, both themes. No mandatory animation or 3D assets. Keep static downloads lazy-loaded and avoid unnecessary network requests.

## 13. Integration and boundaries
Role Analyzer: optional JD-specific handoff; no duplicate analyzer. Behavioral & HR: optional links to defending genuine experiences. AI Project Ideas: optional guidance on presenting completed projects. Knowledge Engine: published reviewed content only, subject to Phase 10C contracts. No mandatory My Plan integration or Dashboard resume tracker. No full resume editor, ATS scoring engine, resume database, auto-apply, paid marketplace, cover-letter factory or mandatory AI. Do not introduce a new backend service for static educational content.

## 14. Implementation sequence
| Slice | Deliverable and exit gate |
|---|---|
| RG-R0 | Inventory current content, tests, source references and routes; record baseline |
| RG-R1 | Correct absolute/misleading guidance; preserve existing useful content |
| RG-R2 | Career-stage and role navigation with clear defaults |
| RG-R3 | Engineering evidence curriculum and reviewed examples |
| RG-R4 | YOE-separated annotated resume library; launch four core examples |
| RG-R5 | Local bullet worksheet and authored exercises |
| RG-R6 | Three template families with actual editable downloads and verified previews |
| RG-R7 | Interactive checklist and tested PDF export |
| RG-R8 | Premium responsive UI, accessibility and performance refinement |
| RG-R9 | Content review, learner pilot, regression and release gate |

Prioritize RG-R4 and RG-R6 as product differentiators, while respecting their content and navigation prerequisites. Ship in reviewable slices. Do not expand all example combinations before the core library is validated. Major work belongs to Phase 7; Phase 10A Analyzer remains separate.

## 15. Testing and acceptance
- Existing guide, anchors, checklist download and Analyzer link continue working.
- Every published example has correct experience metadata, explicit fictional labeling and reviewed evidence claims.
- Every advertised template format actually downloads, opens and passes the format-specific checks in section 7.
- Filters handle empty results, reset, mobile and keyboard navigation; no forced selection.
- Worksheet never adds unentered facts; no network transmission of personal inputs.
- Checklist state and export work; no implied hiring score.
- Verify no regressions in routing, auth, theme, mobile, accessibility and error states. Follow existing test conventions; add content schema and download integrity tests.
- Proposed learner pilot: 5–8 students and early-career engineers, including at least two experienced users if feasible. Observe finding a suitable example/template, writing a truthful bullet and explaining a claim. Proposed target: at least 80% complete core tasks without assistance; report sample limitations and actual results, not invented metrics.
- Release gate: zero known critical factual, privacy, broken-download or clipping defects. Record unresolved lower-priority issues and rollback path. Keep existing guide available until replacement passes checks.

## 16. Agent handoff and audit limitations
Before implementation, inspect current HEAD/local changes and instructions; reconcile this corrective companion with approved Phase 7 plans. Preserve stable IDs and existing content, free-core access and privacy. Do not silently change roadmap, auth policy or unrelated modules. Ask for approval on conflicts. Do not stage, commit, push or deploy unless explicitly authorized. Report changed files, actual tests and results, screenshots/preview checks, remaining limitations and next slice.

This plan is based on the prior source audit at the stated revision and the approved direction emphasizing templates and YOE-separated examples. No fresh live visual audit, checklist rendering, template creation, test execution or comprehensive Indian recruitment-market study was performed when authoring this file. The proposed examples, formats and pilot targets are implementation requirements, not completed assets or measured results. No repository code was modified.

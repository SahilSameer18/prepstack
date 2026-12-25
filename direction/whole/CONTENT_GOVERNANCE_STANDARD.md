# Content Governance Standard

## Consolidated execution and teaching boundary

The owner approved documentation consolidation on 25 December 2026. [Current execution](../../BUILD_CHECKLIST.md#current-execution) is the only execution checklist. The [Teaching & Learner Experience Fix](../../docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) is the proposed educational standard; samples/screens and implementation await approval. Keep existing scope, technical depth, IDs and functionality. Each module works independently; integrations require a concrete learner benefit. Shared infrastructure is not compulsory progress/personal-data exchange. My Plan owns scheduling. Separate technical verification, content review, learner-experience validation and publication; preserve dated evidence without treating a local test pass as a comprehension or release pass.

Version 3.1 | Phase 1 governance established 22 December 2026

## Phase 1 decisions and operating record

New sections must be recorded in sectionAdditions with subject, reason, owner-authorized scope and evidence. The checker requires the exact baseline section set plus these additions; a new lesson cannot replace an original one. New topics use permanent IDs without invented historical aliases. This authorization extends scope only; it never supplies independent review or publication approval.

The owner approved **Java first for DSA** and confirmed that no independent reviewers are available. Continue drafting, source checking, executable checks and self-review across the full curriculum. Record independent review as pending. AI checks, including another agent, do not count as independent human review. No paid service is required.

The [content register](../../docs/content/CONTENT_REGISTER.json) accounts for all 461 current CS Notes topics (426 original plus eight DBMS, eight OS, nine CN and ten Java OOP approved additions), batches, claim evidence and the active correction queue. [SOURCES.md](../../docs/content/SOURCES.md) retains primary references and historical reading records. Empty claim lists mean extraction is pending. Historical reading notes are leads until their applicability to current text is checked. Check claims in definitions, examples, diagrams, mistakes, follow-ups and quizzes.

Track source checking, example execution, self-review, independent review and release separately. Passing one stage does not pass another. Existing `lastChecked` dates are preserved as historical metadata; they do not establish independent review. Audit locators use section IDs and topic ordinals plus checksums, not new application IDs. Reconcile moved or changed text explicitly; Phase 2 owns canonical topic/skill IDs and compatibility contracts.

Phase 2 now links each register topic through `canonicalTopicId` to the assigned catalog identity. Keep this ID stable on rename/reorder; the original audit locator and Knowledge aliases remain compatibility records. See the [implemented identity contract](../../docs/ENGINEERING.md#shared-learning-foundation--phases-2-and-2a).

Current field/section claims bind exact text to topic or section checksums. `scope: section` covers overview, questions, mistakes, quizzes and diagrams; topic claims retain current locators and canonical IDs. Superseded findings stay in `claimHistory` and never count as current passing evidence. Record necessary additions in `contentAdditions` with owner authorization, reason and evidence; new topics must not take an original positional or Knowledge alias. The checker rejects unapproved additions and stale/unlinked records.

**Phase 1 completion means the tracking and process work.** It does not mean the Phase 3 content audit is complete. Reviewer availability recorded as unavailable satisfies the governance setup; independent review and explicit owner approval remain gates for publishing new or materially changed technical curriculum. No content is seeded or published in Phase 1. Existing published material retains its historical status with unresolved review visible in the register. New curriculum batches enter the register in their assigned phases.

## Corrections and release batches

Use the register's `corrections` as the single active queue. Record affected text/quiz, severity, evidence, expected change, acceptance checks and resolution. Reports start unconfirmed unless evidence establishes them. Fix the explanation, examples and quiz together; close a correction only after acceptance and required review. Critical unsafe security/data-loss advice needs prompt correction or suppression; high incorrect algorithms/answers/protocol rules block dependent expansion; medium qualifications follow; low presentation issues enter maintenance.

1. Select explicit topics, owner, source notes, revision and checksums. Preserve IDs, URLs and learner progress under the [upgrade policy](UPGRADE_PROTECTION_POLICY.md).
2. Extract claims, read sources, execute examples and adversarial cases, then self-review with the [checklist](../../docs/content/REVIEW_CHECKLIST.md). Record actual minutes per stage in `effortReports`; unknown effort is unreported, not zero. Reforecast from completed comparable topics and available capacity.
3. When available, a named qualified human accepts the exact version, checks sources and reruns examples. Record expertise, findings, resolution and sign-off. Until then, keep release on hold and continue work on other batches.
4. After required checks, obtain explicit owner publication approval. Record the before/after manifest, backup, compatibility and rollback checks. Run relevant tests, publish through the supported transactional seed and verify rendered pages, catalogs, search/cache and saved progress.
5. If a release is wrong, triage severity, stop dependent expansion and withdraw unsafe material or restore approved content. Preserve audit history and progress; obtain permission for destructive recovery. Recheck dependencies before rerelease.

Run `node docs/content/checks/governance-check.cjs` from the repository root. This checks tracking integrity, source-file snapshots and existing notes schemas. It does not prove technical correctness. Store each executable check's topic/claim IDs, checker/date, content version, runtime/platform, setup, exact command, inputs, expected/actual output, exit status and limitations under `docs/content/checks/`. Conceptual claims need an explicit verification method; mark execution not applicable only with a reason.

## Depth and format
Major concepts: L1 definition, L2 why/how, L3 internals, L4 limitations/trade-offs, L5 engineering application, L6 technical defense. Proportion depth to relevance; do not pad minor definitions. Start with standalone interview-ready answer in simple natural English; add explanation, mechanism, useful diagram, verified example, real scenario, edge cases, common misconceptions, alternatives, progressive cross-questions with answers, assessment/rubric, related concepts, source and version. Use original examples. Separate conceptual recall, implementation, engineering and defense. Role/level tags are guidance, not employer guarantees.

## Evidence hierarchy
Specifications and official docs; original papers and academic texts; production engineering reports; specialist educational curricula; candidate reports for interview themes only. Never use AI as sole authority. Record exact source version/section/date and applicable assumptions. References: OSTEP https://pages.cs.wisc.edu/~remzi/OSTEP/ ; Linux https://docs.kernel.org/ and https://man7.org/linux/man-pages/ ; PostgreSQL https://www.postgresql.org/docs/ ; MySQL https://dev.mysql.com/doc/ ; RFC https://www.rfc-editor.org/ ; JLS https://docs.oracle.com/javase/specs/ ; Google SRE https://sre.google/books/ ; Raft paper https://raft.github.io/raft.pdf ; MIT 6.006; Princeton Algorithms; official employer career guides. These are reference targets, not proof every claim was checked.

## Verification workflow
Inventory → source-check → execute applicable examples → adversarial counterexamples → editorial review → independent qualified human review → release → maintenance. Preserve existing docs/content/REVIEW_CHECKLIST.md, SOURCES.md and checks. Prior audit observed independent review records empty; do not label AI review independent human review. Block publication of new/changed technical content lacking required review; existing content with unresolved issues gets transparent status and severity-based remediation. Owner must arrange reviewers; no mandatory paid service assumed.

Claim record: claimId, contentId, exact location/text, source URL/section/version, assumptions, severity, verification method, result, test artifact, checked date, reviewer, content version, disposition. States: draft, source-checked, execution-checked, independent-review-pending, independently-reviewed, review-due, correction-required. Not applicable requires reason. Critical security/data-loss errors corrected or suppressed promptly; high wrong algorithms/protocols/answers before expansion; medium qualifications next batch; low presentation maintenance.

## Reviewer capacity and batch throughput

Record confirmed reviewer availability by subject, eligible scope and hours in the [source register](../../docs/content/SOURCES.md#outside-readers-people-who-know-the-subject). Leave availability unconfirmed until someone accepts. Use the existing claim and review records to track topics completed and actual hours spent on source checking, writing, running examples, and independent review for each batch. Reforecast from measured throughput and review capacity. Continue work across the full curriculum and release each batch after its required checks pass.

## Executable checks
OS scheduling/memory calculations and local demos; DBMS transactions/normalization/queries; CN subnet/protocol examples; Java compile/run and negative compile; HLD estimates/invariants; DSA brute-force oracle and randomized edge cases; SQL seeded expected results incl NULL/duplicates/ties/empty; LLD JUnit and state/concurrency invariants; DebugLab failing baseline and verified fix. Passing tests do not prove concurrency correctness. Pin runtime/database versions; store reproducible commands and outputs. Validate diagrams, units, quiz distractors, source links, internal links, IDs, schema, graph cycles, catalog sync and regression tests. Check external destination, not just hostname.

## Freshness
Stable OS/DSA/CN annually or specification change; DBMS/HLD 6–12 months; Java version-specific 6 months/release; JS 6 months; TS/Node/Express/React quarterly; security monthly/event-triggered; interview formats monthly; roadmaps quarterly; links monthly; behavioral/resume 6–12 months; executable checks on relevant changes. Reported errors trigger immediate triage. Dates are proposed review policy, not claims of automated scheduling. Stable IDs separate from content versions; typo edits preserve evidence, material changes trigger targeted reassessment.

## Originality and privacy
Study competitors' structure, never copy protected text, questions, diagrams or roadmap datasets. Check license before reuse. Use fictional resume examples clearly marked; no invented real achievements. Sanitize professional projects; minimize sensitive data, user-controlled deletion, no secrets in logs. No fake ATS or readiness scores. WCAG 2.2 AA target, keyboard, focus, contrast, reduced motion, mobile and readable code/diagrams.

## Flagship evaluation and AI governance
Generated project blueprints and analyzer reports are not independently verified curriculum. Label provenance and version. Validate schema, bounded lengths, references, contradictory requirements, stack feasibility and security; reject or repair invalid outputs within existing budgets. Project benchmark stratify stack/domain/difficulty/custom inputs; assess originality/repetition, feasibility, estimate assumptions, architecture, scope, testability, security, cost and evidence value. Include uncommon valid technologies and adversarial inputs. Human review sampled outputs, record provider/model/prompt version, latency, token/call consumption and failure. Do not promise global uniqueness or production readiness.

Analyzer: extend existing 12-pair benchmark and keyword baseline; independent labels, development/held-out split, requirement extraction, met/partial/missing classification, exact/contextual evidence, false reassurance, repeated identical input consistency, reviewer agreement and uncertainty. Separate resume alignment from demonstrated competence, preparation coverage and interview performance. Explain score formula and input coverage; never claim hiring probability. Test compound requirements, transferable skills, ambiguous experience, long and scanned resumes, prompt injection, ownership and deletion. Historical limits 3 MiB/5 pages/10s PDF, 6,000 resume and 4,000 JD characters, 4–12 requirements, 160-character quotes and 14-day plan must be verified before changes.

Knowledge: retrieval hit@k is not answer correctness. Test claim-level support, citation entailment, stale content, ambiguous/Hinglish queries, abstention, fallback, hidden-solution leakage, latency and memory. Fresh held-out set after corpus expansion; do not tune on test set. Versioned reindex and cache invalidation; no private records. Ask scope expansion explicit. Review historical 0.80 threshold and v0 fallback before changing.

Planner: preserve deterministic constraints; test no overbooking, rest/light days, protected history, dependencies, deadlines, review backlog, duplicate events, concurrent updates, preview nonmutation and confirmed changes. Compare old/new outputs using anonymized fixtures. Distinguish self-report, quiz recall, automated tests, human assessment; completion is not mastery. Measure time-to-first-activity, activation, seven-day return, four-week continuation, planned/actual effort, recovery, backlog, delayed recall, unfamiliar transfer, recommendation acceptance and correction frequency. Proposed exploratory cohort 30 (10 placement, 8 early career, 8 switchers, 4 returning); consent, minimal data, no representative claims. Set thresholds after baseline, before evaluation. No fabricated numerical superiority.

AI budget: verify 20s provider/55s total/5-call historical defaults, invalid/missing budget config, Redis outage across instances, deletion-related allowances and reserved capacity. Prefer bounded deterministic templates and curated fallback; no mandatory paid service. Security review and rollback required before rollout.

## Companion documents
- [PREPSTACK_PRODUCT_CHARTER.md](PREPSTACK_PRODUCT_CHARTER.md)
- [UPGRADE_PROTECTION_POLICY.md](UPGRADE_PROTECTION_POLICY.md)
- [CONTENT_COVERAGE_MATRIX.md](CONTENT_COVERAGE_MATRIX.md)
- [MODULE_IMPLEMENTATION_PLANS.md](MODULE_IMPLEMENTATION_PLANS.md)
- [CONTENT_UPGRADE_MASTER_PLAN_V2.md](CONTENT_UPGRADE_MASTER_PLAN_V2.md)
- [PREPSTACK_MASTER_ROADMAP.md](PREPSTACK_MASTER_ROADMAP.md)

Revision 3.1 adds the operational register and owner decisions. Reference lists remain research targets, not proof of a full curriculum audit. See [Phase 1 verification](../../TESTING.md#phase-1-content-governance) for checks actually run. Independent review and live deployment remain pending.

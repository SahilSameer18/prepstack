# Content Governance Standard
Version 3.0 | Quality, question format, verification and freshness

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

Revision 3 preserves the prior planning text (except explicitly corrected unsupported counts) and incorporates subsequent flagship and competitor research from the conversation. No fresh repository/source audit, test execution or live benchmark was performed during packaging. Proposed targets require approval and baseline reconciliation.

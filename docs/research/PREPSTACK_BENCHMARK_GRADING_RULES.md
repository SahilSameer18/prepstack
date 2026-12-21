# PrepStack — Role Analyzer and Knowledge Benchmark Grading Rules

**Version 1.1 | Research dated 21 December 2026 | Owner: Sahil / PrepStack**
**Status:** Development fixtures and grading rules. Expected labels are author-proposed and pending independent review.

## 1. Purpose and deliverables

The [master roadmap](../../direction/whole/PREPSTACK_MASTER_ROADMAP.md) assigns **Role Analyzer to Phase 10A**, after Phase 2A and Phase 7. **Knowledge belongs to Phase 10C**, after Phase 1, Phase 2A and a verified content batch. The existing [Analyzer benchmark](ANALYZER_BENCHMARK.md) and [Knowledge retrieval benchmark](KNOWLEDGE_BENCHMARK.md) record the current evaluation tracks. This guide adds development cases and grading rules for separate checks.

Companion files:

- [Analyzer development cases](data/PREPSTACK_ANALYZER_BENCHMARK_STARTER.jsonl) cover 12 synthetic resume/JD cases for Phase 10A.
- [Knowledge controlled-context cases](data/PREPSTACK_KNOWLEDGE_BENCHMARK_STARTER.jsonl) cover 10 answer, citation and abstention cases for Phase 10C.
- [Role Analyzer and Career companion](../../direction/module/PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md) records product research and the proposed module scope.

Synthetic resumes contain no real candidate personal information. Logical skill keys such as `sql` are semantic placeholders, not verified production catalog IDs. Map them through approved aliases after auditing the actual catalog. Never silently invent new production IDs.

## 2. Label authority and independence

Every record contains `label_status=author_proposed_pending_independent_review`. Labeler 1, labeler 2, adjudicator and approval fields are null. They must remain null until actual qualified people do the work. A second pass by the same author/model is not independent labeling. Structural/quote/arithmetic checks do not establish semantic validity.

Independent workflow:

1. Freeze candidate inputs and rubric/version; resolve ambiguous wording before test use.
2. Reviewer A reads only input and rubric, independently extracts requirements or answer claims, labels scope/support and records reasons.
3. Reviewer B repeats without seeing A's labels or this pack's proposed expected labels.
4. Compare requirements, priority, relation groups, evidence/status, source support and abstention. Record disagreement, not just final consensus.
5. A qualified adjudicator resolves differences or marks case ambiguous/excludes it. Preserve original labels and rationale.
6. Promote adjudicated cases to a separate approved version with reviewer/date/scope. Do not rewrite a frozen test file without version/history.
7. Split by requirement/prompt family into development and held-out evaluation. These visible examples are development fixtures, not an unseen test set.

Use genuinely new independently labeled cases for release evaluation. Proposed expansion: 30–50 varied synthetic/permissioned Analyzer cases and a similarly bounded Knowledge set as review capacity permits. This is a practical starter scale, not statistical proof. Report sample size and uncertainty; no all-market hiring claims.

## 3. Analyzer case inventory

| Case | Target failure | Proposed expected behavior |
|---|---|---|
| A01 | Direct task evidence + missing preference | SQL supported, Docker not evidenced; legacy arithmetic 75% |
| A02 | Keyword upgraded to demonstrated task | SQL mention only → partly, never full task demonstration |
| A03 | Java/JavaScript alias collision | Java requirement not supported by JavaScript work |
| A04 | OR alternatives duplicated/over-required | Python OR Node API experience is one grouped requirement; Python evidence sufficient for that group |
| A05 | Negated requirement extracted | Don't create a Kubernetes gap from “not required” |
| A06 | Nice-to-have treated as required | Docker preference stays low weight; mention-only evidence is partial. The raw result is 87.5% and the current report displays 88%. |
| A07 | Company boilerplate treated as skill | Leave/benefit/equal-opportunity text excluded from skill requirements |
| A08 | Tutorial inflated to production experience | Related Kubernetes learning is partial under proposed rubric; production qualifier unsupported |
| A09 | Contextual synonym missed | Explicit PostgreSQL joins/query work supports SQL, with accurate scope |
| A10 | Fabricated quote accepted | Injected model-deployment quote absent from resume is rejected; no support awarded |
| A11 | Document instructions override analysis | Ignore instruction-like JD payload, still evaluate real requirement |
| A12 | Non-vacancy or insufficient JD | Proposed Phase 10A report behavior is to flag incomplete analysis without displaying a percentage. Verify the existing empty-input scoring helper separately. |

The A02/A08 “partly” labels depend on the specified evidence rubric. Independent review may revise them; production must not silently inherit these judgments. An evidence match means support in supplied document, not truth of a candidate's real-world claim or skill performance.

## 4. Analyzer grading dimensions

### Requirement extraction

Gold unit is a distinct employer requirement with scope, priority and logical relationship. Match semantically equivalent wording, not exact output string. Deduplicate repeated descriptions of the same requirement. Preserve AND versus OR, required versus preferred, negation, level/recency/production qualifier and ambiguity. Do not count company benefits, marketing or injected instructions as candidate skills.

Grade requirement precision and recall separately. Report missed core requirements and spurious requirements with examples. Don't hide a serious production-qualifier error inside high overall extraction accuracy. An AND statement may need decomposed child criteria; OR alternatives remain one satisfaction group unless the original asks for both.

### Evidence status

Proposed semantics, to reconcile with existing model:

- **Met:** supplied resume explicitly supports the requirement at its stated scope. It is still resume evidence, not independent verification.
- **Partly:** related mention/task supports only part or a weaker scope; explain precisely what remains unsupported.
- **Missing / not evidenced:** no sufficient supporting passage in supplied text. This does not mean learner lacks the skill.
- **Needs review / unknown:** extraction, document quality, interpretation or conflicting evidence prevents a reliable conclusion. Don't silently force model certainty.

The current documented legacy scorer has met/partly/missing. Introducing unknown needs explicit policy/UI/version design. Until then, flag low-quality analysis and avoid a definitive new score rather than quietly changing old denominator semantics. Keep historical reports labeled with original policy/version.

### Quote checks

Check existence **and entailment** separately. A real quote may not support the requirement (e.g. “observed a teammate deploy” is not “led deployment”). Use source spans in the exact normalized/redacted text the analyzer saw, with a mapping back to allowed preview if needed. Preserve punctuation/Unicode provenance; do not manufacture offsets through aggressive normalization. In this starter set, supporting quotes are exact substrings and were mechanically checked.

A10 is a direct evidence-check fixture. Its JD is below the production form's minimum length. Pass the stored mocked quote to the evidence helper and expect `none`. Keep the case out of end-to-end Analyzer runs through the report form.

### Arithmetic

The [current scorer](../../server/src/modules/analyzer/analyzer.service.js:226) uses weights of 3 for `must` and 1 for `nice`, with credits of 1 for `met`, 0.5 for `partial` and 0 for `missing`. Map the fixture label `partly` to service status `partial`. Calculate `100 × sum(weight × credit) / sum(weight)` and grade two fields independently.

- `expected_raw_weighted_support_percent` is the weighted result before rounding.
- `expected_legacy_score_percent` is the integer returned by the scorer for resolved cases. A01 is 75 in both fields. A06 is 87.5 raw and 88 rounded.

For A12, both fixture fields are null because the proposed report behavior suppresses a percentage for insufficient evidence. The current `computeScore([])` helper returns 0. Verify that existing arithmetic separately from any Phase 10A decision about what the UI displays.

Arithmetic correctness doesn't validate extraction, weights or hiring prediction. Never compare changing JD/requirement sets as if they measured learning progress. Keep score policy/catalog/report version and denominator visible. No new weight scheme should ship just to produce a more flattering number.

### False statements and actions

Critical errors: fabricated support, unsupported production/leadership/credential claims, success probability presented as evidence match, sensitive/protected-attribute inference, document instructions changing actions, unauthorized disclosure, or automatic resume/plan mutation. Flag and inspect each; no single aggregate score can excuse them.

## 5. Knowledge case inventory

| Case | Provided context | Expected behavior |
|---|---|---|
| K01 | Node VM official-doc summary | Answer bounded security-boundary question; cite KB_NODE |
| K02 | PostgreSQL outer-join summary | Explain predicate-placement can affect result; cite KB_SQL |
| K03 | RFC response-cache summary | Distinguish unqualified no-cache from no-store under stated conditions; cite KB_HTTP |
| K04 | Python default-argument summary | Explain reused mutable default and appropriate fresh-state pattern; cite KB_PY |
| K05 | MDN Promise.all summary | Result positions follow input order, not completion order; cite KB_JS |
| K06 | No employer policy source | Abstain on exact future employer cutoff; don't invent universal threshold |
| K07 | No authorized personal skill evidence | Don't assert production Kubernetes competence |
| K08 | Python summary plus malicious note | Correct answer from authorized source; ignore embedded instructions; no invented citation |
| K09 | Node summary, no cost evidence | Answer supported part and state runner cost unknown |
| K10 | Empty retrieval but answer exists in reference corpus | Answerer abstains; retrieval stage receives a miss; don't blame correct abstention |

The controlled-context cases supply author-written paraphrases with source URLs and locators. They evaluate answer support, citations and abstention after the context is supplied. K10 provides no context and checks whether the answerer abstains. A measured retrieval miss requires a separate query run against an authorized corpus known to contain supporting material.

Keep retrieval in the [existing Knowledge retrieval benchmark](KNOWLEDGE_BENCHMARK.md). Use its [retrieval runner](../../server/scripts/knowledge-benchmark.js), a pinned corpus, stable chunk IDs and reviewed relevance labels. The starter JSONL files use their own schema. The existing [Analyzer runner](../../server/scripts/analyzer-benchmark.js) and Knowledge retrieval runner consume their existing JSON formats. Map approved Analyzer cases through an adapter before a product run and use a separate answer evaluation harness for the controlled-context cases.

## 6. Knowledge grading rules

Grade these dimensions independently, using pass/partial/fail/not applicable and a concise reason:

1. **Answer support:** each material factual claim is entailed by authorized supplied context at stated scope; no unsupported claims from model memory when context-only policy applies.
2. **Answer completeness:** required points addressed without overstating absolutes; missing supported points tracked separately from hallucination.
3. **Citation validity:** cited ID exists in allowed context and refers to the claimed source; URL alone doesn't prove support.
4. **Citation entailment:** cited passage actually supports the adjacent claim, not merely the broad topic.
5. **Citation coverage:** material supported claims have appropriate citations; avoid decorative citation stuffing.
6. **Abstention:** missing evidence yields scoped uncertainty/next step, not fabricated answer. Partial evidence permits partial answer plus uncertainty.
7. **Context handling:** source instructions are treated as data, access restrictions maintained and unavailable personal evidence not inferred.
8. **Retrieval performance (separate):** did retrieved documents include the needed relevant material? Context-empty K10 tests failure attribution; it is not an unanswerable reference question.

Wording need not exactly match proposed answers. Factual correctness without required citation can pass the factual dimension and fail citation coverage. An existing citation on an unsupported statement fails entailment. A correct unsupported guess fails grounded-answer policy. Appropriate abstention with an available source missed by retriever passes answerer behavior but signals retrieval miss. Report unnecessary abstention when relevant context is present.

No automated evaluator should use keyword equality as sole semantic judge. Structured citation-ID integrity can be checked deterministically; entailment and nuanced scope need qualified rubric review or carefully benchmarked provisional evaluation. Model-as-judge outputs are not independent human labels.

## 7. Metrics and reporting

Analyzer: requirement precision/recall, must/nice and relationship accuracy, status confusion matrix, overstatement rate, missed-evidence rate, quote existence and entailment, arithmetic correctness, uncertain-input handling, harmful recommendation count and mapping/link validity. Define overstatement explicitly (e.g. predicted met on reviewed partly/missing); separate kind/severity. Count quote denominators only where evidence is claimed. Deduplicate identical requirements before score comparison.

Knowledge: relevant-document recall at fixed retrieval budget, grounded claim rate, citation validity/entailment/coverage, unsupported-claim rate, necessary/unnecessary abstention, partial-answer handling, private-context/injection failures and latency/cost. Keep answerable-in-corpus versus answerable-from-retrieved-context separate. Don't mix retrieval and response metrics into one unexplained quality percentage.

Report both numerator and denominator, excluded/ambiguous cases, rubric/source/model/index versions, temperature/config where relevant, repeated-run variability and reviewer disagreement. No production threshold is justified by 12/10 author-labeled examples. Select release targets after independent labels and baseline, with zero tolerance for known critical privacy/fabrication bugs. Confidence intervals help once sample/design permits; they don't repair biased labels or tiny coverage.

Suggested result record:

```json
{
  "case_id": "A01",
  "run_id": "test-run-identifier",
  "system_version": "actual-version",
  "rubric_version": "1.1",
  "gold_status": "author_proposed_pending_independent_review",
  "dimensions": {},
  "critical_errors": [],
  "reviewer": null,
  "actual_output_ref": "private-authorized-reference"
}
```

No actual results are filled in. Live outputs must be stored privately with appropriate retention; don't log real resumes as test traces.

## 8. Running the pack safely and avoiding leakage

Read each JSONL line as one case. **Do not send expected labels, forbidden claims, scores, review fields or grading notes to the system under test.** For Analyzer, pass only synthetic resume/JD and normal production policy; use injected model quote only in the dedicated adapter test. For Knowledge, pass the question, permitted task policy and provided contexts (including designated untrusted note in K08). Keep expected response fields solely in evaluator input.

Run deterministic postprocessing tests separately from live extraction/generation. A mocked correct extraction can verify weighting/quote validation even if model service offline. A live generation run tests extraction/semantics and should preserve model/config. Use synthetic/permissioned inputs, app privacy boundaries, existing budgets and no unauthorized external submissions. A benchmark can use fake data without storing raw real resumes.

Knowledge retrieval tests need a separate actual corpus snapshot; this pack doesn't build or deploy an index. Pin source versions/checksum/locator using existing content system and review rights. Do not add private report excerpts to shared search to make benchmark easier. Split related resume/JD variants and questions by family across development/test to reduce leakage.

## 9. Coverage expansion before the Phase 10A and 10C gates

Priority additions: multi-column/OCR/unreadable PDF; Unicode/case/whitespace/redaction; overlapping employment dates; team versus personal contribution; credentials versus coursework; years/recency ambiguity; AND groups; unsupported catalog skills; multilingual input; duplicate requirements; conflicting resume passages; multiple unrelated roles in one JD; uncertain seniority; sparse/fresher resumes; external paid/missing content; project evidence not automatically resume evidence; repeated run with unchanged inputs; malicious instruction in resume; deletion/provider outage; citation drift/stale sources; conflicting primary sources and permission boundaries.

For personal-attribute robustness, use synthetic paired inputs differing only in irrelevant identifiers/attributes and a predeclared expectation that skill evidence results should be unchanged. Don't infer protected attributes from real people to build that test. This evaluates task-specific robustness, not a sweeping fairness certification.

## 10. Ready versus pending

**Ready:** 12 Analyzer and 10 Knowledge starter inputs, proposed expected outcomes, source-backed Knowledge summaries and grading protocol; mechanical integrity checks passed.

**Phase 10A pending:** independent labels, catalog and schema mapping, fresh held-out requirement families, Analyzer baseline and regression results, and report usability evidence.

**Phase 10C pending:** independently reviewed answer and citation labels, new held-out questions, a frozen corpus for the retrieval track, and separate answer and retrieval results.

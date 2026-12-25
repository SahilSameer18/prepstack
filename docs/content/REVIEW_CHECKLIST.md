# Review checklist for notes

## Learner experience and status

Use [BUILD_CHECKLIST.md](../../BUILD_CHECKLIST.md#current-execution) for execution and the [educational standard](../refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md) for teaching review. Before bulk changes, show complete learner-facing samples and screen proposals to the owner. Separately record: technical checks, exact-version content review, learner-experience validation and publication. Check a beginner can follow the reasoning, find the entry/next action and return without memorising URLs; technical tests do not establish comprehension. Keep essential caveats in the core explanation, and deeper material accessible. Retain prior review scope; do not transfer old sign-off to rewritten content.

Use before publication and material updates. The [governance standard](../../direction/whole/CONTENT_GOVERNANCE_STANDARD.md) governs this checklist. Track scope, versions, claims, corrections and stage effort in [CONTENT_REGISTER.json](CONTENT_REGISTER.json); retain primary references in [SOURCES.md](SOURCES.md).

Owner decision, 22 December 2026: Java first for DSA; no independent reviewers are available. Continue technical checking and drafting across the full curriculum. Keep human review pending. Phase 1 setup can finish, while publication of new or materially changed technical content remains on hold until required review and owner approval. AI self-review never fills the outside-reader box.

## The accuracy process (6 steps, every section)

1. **Write from the sources.** Draft the section using the books and docs for its subject in `SOURCES.md`.
2. **List the claims.** Write down every fact someone could dispute: numbers, defaults, version-specific behaviour, "always" and "never" statements. Record current claims in `CONTENT_REGISTER.json` with the source and page or section; keep references and historical reading records in `SOURCES.md`.
3. **Check each claim** against that source. If two sources disagree, say so in the notes or leave the claim out.
4. **Run what can be run.** Every code sample, SQL query and command is executed once and the output compared with what the notes say.
5. **Outside reader.** A person who knows the subject (a senior student, a working engineer, a teacher) reads the section and writes down every mistake or unclear sentence. Fix them. Record who read it below.
6. **Publish with approval.** Obtain explicit owner approval after required checks and independent review. Record the exact content version, backup/rollback and progress-compatibility evidence. Use the transactional seed only for an approved release, then verify rendered pages, catalogs, search/cache and saved progress. `lastChecked` is legacy validation/display metadata, not proof of independent sign-off.

## Checklist (tick every line)

**Shape**
- [ ] Follows `NOTES_TEMPLATE.md`: id, title, overview 60 to 120 words, 4 to 8 topics, 3 to 5 questions, 2 to 3 mistakes, 5 quiz questions, links, `lastChecked`.
- [ ] The id is unique and will not change.
- [ ] Every topic has a definition, why it matters, a concrete example and how it is probed.

**Accuracy**
- [ ] Before authoring, research interview topic/depth/follow-up themes for the batch. Record attributed source URLs, dates, roles/levels where known, a topic/depth map and evidence gaps in the existing source notes. Distinguish official guidance and candidate anecdotes; use primary technical references to check original follow-up answers. Keep simple English and prerequisites even when interview reports are sparse.
- [ ] Extract claims from diagrams, follow-ups, mistakes and quizzes too. Record exact text/location, source version/section, assumptions, checker/date, result and current content checksum. Empty claim lists mean pending extraction.
- [ ] Every disputable claim is in the current register with a source.
- [ ] No claim depends on one product's behaviour unless the product is named (for example "in PostgreSQL" or "in MySQL InnoDB").
- [ ] Code samples and queries were run and the output matches.
- [ ] Save exact commands, runtime/platform, fixtures, expected and actual outputs, exit status and limitations under `checks/`. Include edge cases and an independent oracle where applicable. Explain non-executable checks explicitly.
- [ ] Quiz answers re-checked by someone other than the author, and each explanation is correct.
- [ ] An outside reader read it (record below).

**Writing**
- [ ] Major concepts explain mechanism, limitations, application and follow-ups as well as the short answer. Match depth to relevance without filler. Java is the first DSA teaching language.
- [ ] Plain words; no unexplained jargon.
- [ ] No text copied from a book or site.
- [ ] Every diagram has a text caption.
- [ ] Separate measured facts, fictional example inputs and product choices. Remove unsupported frequency or hiring-success promises.

**Links**
- [ ] Sheet topic, roadmap step ids and next section all exist (the link-check script from stage 2 passes).
- [ ] If the section changes what the analyzer can advise on, `skillCatalog.json` (client and server copies) is updated and the sync test passes.

**Tracking and release**
- [ ] Run `node docs/content/checks/governance-check.cjs` from the repository root. It validates the register and current strict notes shape without a database; it does not verify every technical claim.
- [ ] Record actual minutes per stage in the batch's `effortReports`; unknown past effort stays unreported. Reforecast from completed work, not illustrative estimates.
- [ ] Resolve release-blocking corrections with evidence, preserving all affected section IDs and learner history. A changed checksum requires rechecking affected claims and examples.
- [ ] Assign a named human reviewer with relevant expertise and accepted scope/version. Record findings and resolution below. Keep unavailable review pending.
- [ ] Re-sync Ask PrepStack after each verified subject batch: rebuild the Knowledge manifest and generated SEO content, verify stable chunk IDs and test ingestion against disposable data. For an approved release, run Knowledge dry-run, full incremental re-seed and retrieval checks after the notes seed; verify corpus version/cache invalidation. Record local rebuild, test ingestion and live re-seed as separate results; never claim live sync from a manifest alone.
- [ ] Before release, run relevant example, content/link/catalog and rendering tests plus the roadmap's regression/build/lint gates. Record results and owner approval. Do not use a seed as a validation step.

## Review record

One row per section per review. Keep old rows.

No independent reviews are recorded for the Phase 1 audit baseline yet. Append actual reviews; retain earlier and rejected versions.

| Date | Batch / section | Content version | Author / self-checker | Human reviewer / expertise | Findings and resolution | Sign-off evidence |
| --- | --- | --- | --- | --- | --- | --- |

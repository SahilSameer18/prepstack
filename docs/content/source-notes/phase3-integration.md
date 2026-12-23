# Phase 3.7 — final subject integration

23 December 2026; baseline `ce697f9`. Scope: all five Phase 3 subjects, 66 sections / 467 topics / 330 quizzes / 127 diagrams. This reconciles the completed subject batches; it is not a claim that every primary source was re-read in full or that finite models prove deployed systems.

## Cross-subject review

| Boundary | Lessons checked | Result |
|---|---|---|
| HTTP method versus application operation | CN HTTP; HLD APIs; DBMS transactions; booking | Clarify that POST has no general repeat-safety guarantee, but an application can enforce one for a scoped operation. Keep retry uncertainty, changed parameters and expiry explicit. |
| C versus Java memory rules | OS synchronization; Java keywords and Singleton | Qualify the OS volatile warning as C. Java volatile has visibility/ordering semantics, but compound increments still need appropriate synchronization. |
| Database validity versus distributed observations | DBMS transactions/advanced concepts; HLD consistency | ACID validity, isolation and CAP linearizability are distinguished; no shared universal meaning of “consistent.” |
| Disk flush versus acknowledged commit | OS files/journaling; DBMS WAL/durability; HLD reliability | File/directory persistence, commit settings and backup/restore protect different boundaries. |
| Byte delivery versus accepted business work | OS IPC; CN transport; HLD chat/notifications | Socket send, durable acceptance, delivery and read receipts remain distinct. |
| Cache reuse versus application freshness | CN HTTP cache; HLD caching/feed | HTTP validators do not grant access; invalidation alone does not stop a stale refill; current authorization still applies. |
| Index eligibility versus measured performance | DBMS indexes; HLD choosing databases | Column order is not a universal exclusion rule; preserve PostgreSQL 18 skip-scan qualification and measured-plan guidance. CONTENT-001 remains awaiting independent review. |
| Local rollback versus external side effects | Java exceptions/resources; DBMS transactions; HLD outbox/booking | Catching an exception or rolling back locally does not cancel an already accepted external action. |

No extra topic, section, skill taxonomy or curriculum rewrite is needed for these integration corrections. Existing section chains teach introductory material before dependent lessons; all 11 HLD foundations precede the 12 cases. Roadmap step IDs and the current three-skill seed remain unchanged. Expanding the full skill graph and the 36 currently unlinked roadmap steps belongs to Phase 8, not a silent completeness claim here.

## Primary passages re-read

- [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2), §§9.2.1–9.2.2: intended effects and the client/proxy retry distinction. This supplies the changed CN wording; the existing CN source record covers unchanged HTTP details.
- [C11 N1570 draft](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf), §§5.1.2.4, 6.7.3: races, atomics and volatile qualification. This is explicitly the 2011 committee draft, not a claim about a newer C edition.
- [JLS SE21 chapter 17](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.4.5), §17.4.5: language-level happens-before, volatile and monitor ordering. This qualifies the C/Java contrast; it does not prove a Java algorithm from one successful execution.
- [PostgreSQL 18 transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html), §§13.2.2–13.2.3: snapshot/isolation and whole-transaction retry boundaries. The teaching runtime remains version 18.
- [Linux fsync manual](https://man7.org/linux/man-pages/man2/fsync.2.html), DESCRIPTION/RETURN VALUE: file persistence, separate directory entry and error boundaries. No physical power-loss experiment is claimed.

Interview-depth guidance and per-topic sources remain in the six completed subject/foundation/case source records. This integration does not invent new interview-frequency or learner-performance evidence.

## Verification and release

Technical self-check complete: the [read-only checker](../checks/phase3-integration-check.cjs) and [output](../checks/phase3-integration-check-output.txt) cover all 66 sections, 467 topics, 330 quiz answers, 127 diagrams and 666 Knowledge chunks. All current topic dispositions are complete: 265 scoped executions and 202 conceptual checks. Preserve all IDs/aliases, section links, historical dates and answer positions. Sixty-four lessons/register rows are unchanged; 18 superseded field/section checks are archived with original evidence. Two mutations reject a pending execution/self-review state. Saved-history preview regressions cover all 66 sections.

The full server run exercised 1,250 tests / 235 suites: 1,248 passed; two newly added Knowledge checks failed because their assertion still required a worked-case label. The fixture now uses its chosen content marker; the focused Knowledge rerun passes all 18 tests, including both corrected cases, with no failures/skips. No product-code change was needed for these failures. Client 224 tests / 18 files, lint, build/prerender and SEO pass (103 pages / 93 indexable / zero warnings). All 66 Chrome lesson journeys pass at 320/390/768/1366: 264 lesson-width combinations, 467 headings and 330 correct quiz choices. Selected phone/desktop captures were inspected. Existing Notes/Java/SQL/Linux runtime results remain evidence for unchanged code; this phase reran the relevant CN loopback/trace checker (79 checks) and OS finite models (807 assertions), not every unchanged example on every runtime.

Detailed commands, fixture issues and limits are in [TESTING.md](../../../TESTING.md#phase-37-final-subject-integration). Phase 3 technical integration is complete. Independent human review and approved publication remain pending.

## Knowledge and live release

Local manifest and SEO regeneration pass; all 666 IDs and the generated SEO content remain unchanged because the two edits do not alter indexed IDs, overview/title metadata or rounded reading estimates. Actual disposable ingestion restores the two changed topic bodies and missing topics, verifies current text/corpus version and keyword retrieval, then embeds zero on replay. Test vectors are synthetic: real provider embeddings and live Notes seeding did not run.

After required review and explicit owner approval: deploy matching source revisions, publish Notes transactionally, run a Knowledge dry-run and incrementally embed changed chunks with the deployed model, then verify corpus/cache version, retrieval and Ask on the live site. Reuse unchanged embeddings. Local artifacts and a passing fixture do not update production or establish real semantic-answer quality.


## Owner-confirmed teacher content review

The owner confirms that his teacher reviewed every note in the latest local Phase 3 material and assessed it positively. Review date: **23 December 2026**. The reviewer’s identity is deliberately not recorded, as requested by the owner. The register binds this owner-attested content review to all 66 current section checksums. No additional corrections were supplied in the owner’s report.

This records a completed external content review. It does not invent a direct reviewer report, independent source re-fetches or independently repeated runtime checks; formal per-topic source/execution sign-off and explicit publication approval remain separate release gates. Earlier no-reviewer statements describe the 22 December baseline.

---
id: dbms-normalization
title: Normalization
lastChecked: 2026-11-10
next: dbms-transactions
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-a.md (S1 slides ch7: 7.4 to 7.35, 7.55 to 7.73, 7.100 to 7.101; S7 for 2NF and the anomalies; S9 and S4 for the mistakes).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-normalization). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

Normalization organizes and splits tables to reduce unwanted repetition and update problems. Interviewers ask about it because it shows whether you understand why a bad design causes insert, update and delete problems, and whether you can name the rule a table breaks. After this section you can spot the anomalies (these problems) in a table, state 1NF, 2NF, 3NF and BCNF (the levels of good design) with the dependency each one forbids, split a table without losing information, and explain why BCNF and dependency preservation sometimes conflict.

## Topic: Why normalize: the three anomalies

**Definition:** A table that mixes facts about several things repeats information. The repetition causes insertion, update and deletion anomalies (problems when adding, changing or removing rows).

**Why:** Repeated facts can disagree with each other, and facts that live in the same row cannot be added or removed separately.

**Example:** Take staff(emp_id, name, dept_name, dept_building), where emp_id is the key. Insertion: a new department with no employees cannot be stored, because emp_id cannot be NULL. Update: when a department moves buildings, every one of its rows must change, and missing one leaves two different buildings for one department. Deletion: deleting the last employee of a department also deletes the department's building.

**Failure:** Normalization removes repetition but can add joins (combining rows of two tables), so it is not automatically faster. It also does not by itself guarantee data integrity: constraints such as keys and foreign keys do that.

Follow-up question: Can normalization slow a particular read?

Answer: Yes. A read may need more joins. First protect the facts and constraints, then use workload evidence to justify any deliberate duplication.

## Topic: First normal form (1NF)

**Definition:** A table is in 1NF when every column holds one indivisible (atomic) value: no lists, sets or repeating groups in a cell.

**Why:** Lists inside a cell are awkward to search, constrain and join, and they encourage storing the same data twice.

**Example:** student(roll_no, phones) with the cell "98100, 98200" breaks 1NF. The fix is one row per phone: student_phone(roll_no, phone), with {roll_no, phone} as the key.

**Failure:** Atomic means one value in the chosen relational domain. Being able to split a string into characters does not automatically violate 1NF. If the application treats several phone numbers as separate facts, model those facts explicitly. SQL products may offer arrays or JSON; their availability does not remove the need to reason about constraints and queries.

Follow-up question: Does a SQL product accepting an array settle the modelling question?

Answer: No. Decide whether the elements are independent facts with their own keys and relationships. Valid SQL storage and a useful normalized design are different questions.

## Topic: Second normal form (2NF)

**Definition:** A table is in 2NF when it is in 1NF and has no partial dependency. A partial dependency exists when a non-prime attribute (a column in no candidate key) depends on a proper subset of a candidate key. A candidate key is a smallest set of columns that identifies a row.

**Why:** A partial dependency repeats the same fact on every row that shares that part of the key.

**Example:** enrollment(student_id, course_id, student_name, grade) has the key {student_id, course_id}. student_name depends on student_id alone, so it repeats on every course a student takes. Fix: student(student_id, student_name) and enrollment(student_id, course_id, grade).

**Failure:** A partial dependency needs a key with more than one column, so a table whose candidate keys are all single columns cannot break 2NF.

Follow-up question: Does choosing a one-column surrogate primary key automatically establish 2NF?

Answer: No. Normal forms consider all candidate keys and the stated dependencies, not only the chosen primary key.

## Topic: Third normal form (3NF)

**Definition:** A table is in 3NF when, for every non-trivial dependency X → Y (a rule that columns X determine columns Y, where Y is not already inside X), one of these holds: X is a super key (a set of columns that tells every row apart), or every column of Y that is not in X is part of some candidate key.

**Why:** It stops a column that is not part of any key from depending on another column that is not a key, which repeats facts.

**Example:** book(book_id, author_id, author_country) has the key book_id. author_id → author_country: author_id is not a super key and author_country is in no key, so it breaks 3NF. Fix: author(author_id, author_country) and book(book_id, author_id).

**Failure:** Some sources shorten 3NF to "no transitive dependency" (a chain where A determines B and B determines C). This is only safe if it means a non-key column depending on another non-key column. Use the exact test above. Its second option, where the right side is part of a key, is what lets a table be in 3NF but not in BCNF.

Follow-up question: Must the right-side attribute belong to the same candidate key as another right-side attribute?

Answer: No. Apply the exact 3NF test to each non-trivial X → A. A may belong to any candidate key; X being a super key is the other route.

## Topic: Boyce-Codd normal form (BCNF)

**Definition:** A table is in BCNF when, for every non-trivial dependency X → Y, X is a super key. It is 3NF without the second option.

**Why:** It removes the repetition that 3NF still allows.

**Example:** advising(student, teacher, subject) where each teacher teaches one subject (teacher → subject) and a student has one teacher per subject ((student, subject) → teacher). The candidate keys are {student, subject} and {student, teacher}. The table is in 3NF, because subject is part of a candidate key, but not in BCNF, because teacher is not a super key. The subject is repeated for every student of a teacher.

**Failure:** BCNF (Boyce-Codd normal form) is stricter than 3NF, but it can still leave repetition when a row holds two unrelated lists, such as an instructor's phones and children in one table with no dependencies at all. That needs 4NF (the next level, which handles such lists). And it can lose a dependency, as the next topics show.

Follow-up question: Does BCNF remove every possible repeated fact?

Answer: No. BCNF addresses functional dependencies. Independent multivalued facts can require further analysis, such as the conditions handled by 4NF.

## Topic: A split must be lossless

**Definition:** A split of R into R1 and R2 is lossless when joining the pieces gives back exactly the original rows. A test: the columns the pieces share determine all of R1 or all of R2. This is enough to prove it. It is also required when the only rules are functional dependencies (rules where some columns decide the value of others).

**Why:** A lossy split (the opposite of lossless) loses information: after the join you cannot tell which rows were real.

**Example:** emp(emp_id, name, city) with rows (1, Asha, Pune) and (2, Asha, Delhi). Split into (emp_id, name) and (name, city), sharing name. Joining on name gives four rows, two of them invented. Split instead into (emp_id, name) and (emp_id, city): the shared column emp_id determines both pieces, so the join gives back the two original rows.

**Failure:** The word "lossy" is confusing: nothing is deleted, rows are added. What is lost is the ability to know which rows were the original ones.

Follow-up question: Can a split retain every column and still lose information?

Answer: Yes. Joining on a non-key such as a repeated name can invent row combinations. Check the lossless-join condition, not just the list of columns.

## Topic: Dependency preservation and the BCNF trade-off

**Definition:** A split preserves dependencies when the dependencies that can be checked inside single tables together imply all the original ones. Then no join is needed to enforce them. If not, enforcing a lost rule after an update needs a join.

**Why:** Checking a rule inside one table is cheap; checking it across a join on every update is expensive.

**Example:** Split advising into teacher_subject(teacher, subject) and student_teacher(student, teacher). It is in BCNF and lossless, but (student, subject) → teacher cannot be checked in one table any more, because student and subject are never in the same piece. The unsplit table keeps the rule, at the cost of repeating subject.

**Failure:** A lossless, dependency-preserving split into 3NF always exists. A lossless split into BCNF always exists too, but it may not preserve dependencies. So when the two goals conflict (a trade-off), you have to accept either some 3NF repetition or losing the cheap check of one rule.

Follow-up question: How can you choose 3NF over BCNF without ignoring correctness?

Answer: State the redundancy trade-off, retain a lossless design and explain how the required dependencies will be enforced. BCNF and dependency preservation are separate goals.

## Topic: Denormalization and deliberate redundancy

**Definition:** Denormalization deliberately repeats or precomputes data to serve an access pattern. It trades some write, storage and consistency work for a potentially simpler or faster read.

**Why:** A well-normalized design is a starting point; a measured workload may justify a separate read representation.

**Example:** A materialized view stores department totals computed from a base table. In PostgreSQL its stored result can remain unchanged after the base data changes until the view is refreshed. Define how fresh the total must be and how it can be rebuilt.

Practice ladder — try before checking.
Prompt: A staff table repeats department phone numbers. What must you check before splitting it?
Check: State the functional dependencies, candidate keys and intended business rules. Then check that the decomposition is lossless and which dependencies can still be enforced locally.
Change the requirement: A generated one-column primary key does not erase other candidate keys or dependencies; changing the declared primary key alone does not prove normalization.

**Failure:** Do not duplicate data merely because joins exist. Identify the source of truth, update/refresh policy, failure handling and repair path. Measure the actual read and write cost.

Follow-up question: What makes a cached total safe to use?

Answer: The application must accept its stated freshness and have a reliable update or refresh path. The presence of a stored total alone does not keep it correct.

## Questions

### What is normalization and why do we do it?

Organizing and splitting tables to reduce unwanted repetition and its insertion, update and deletion anomalies. The chosen normal form and constraints determine which problems are addressed.

### What is the difference between 2NF and 3NF?

2NF rules out a non-prime attribute depending on part of a candidate key. For the exact 3NF test, split the right side of a dependency into individual attributes: each non-trivial X → A needs X to be a super key or A to belong to some candidate key.

### What is the difference between 3NF and BCNF?

3NF lets X → Y pass if X is a super key or every column of Y that is not in X is part of a candidate key. BCNF only accepts the super key case, so it is stricter, but it may not preserve dependencies.

### What is a lossless decomposition?

A split where joining the pieces gives back exactly the original table. It is guaranteed when the shared columns determine all of one piece.

## Mistakes

- Saying normalization guarantees data integrity or faster queries. It removes repetition and often adds joins; integrity comes from constraints.
- Saying BCNF is always better than 3NF. It can lose a dependency, so 3NF is sometimes the better design.
- Saying any split that keeps all the columns is fine. The split must also be lossless.

## Quiz

### enrollment(student_id, course_id, student_name, grade) has the key {student_id, course_id}, and student_name depends only on student_id. Which normal form does it break first?

- [ ] 1NF
- [x] 2NF
- [ ] 3NF
- [ ] BCNF

Explanation: Every cell holds one value, so it is in 1NF. student_name depends on part of the key, which is a partial dependency, so it breaks 2NF.

### book(book_id, author_id, author_country) has the single-column key book_id, and author_id determines author_country. Which normal form does it break first?

- [ ] 1NF
- [ ] 2NF
- [x] 3NF
- [ ] It is in every normal form

Explanation: The key has one column, so there is no partial dependency and 2NF holds. author_id is not a super key and author_country is in no key, so 3NF breaks.

### advising(student, teacher, subject) has teacher → subject and (student, subject) → teacher. Its candidate keys are {student, subject} and {student, teacher}. Where does it stand?

- [ ] It is in BCNF
- [x] It is in 3NF but not in BCNF
- [ ] It is in 2NF but not in 3NF
- [ ] It is not in 2NF

Explanation: In teacher → subject, teacher is not a super key, so BCNF fails. But subject is part of the candidate key {student, subject}, so the second option of the 3NF test holds.

### Which test shows that a split of R into R1 and R2 is lossless?

- [x] The shared columns determine all of R1 or all of R2
- [ ] Each piece has a primary key
- [ ] Each piece has at least three columns
- [ ] The two pieces have the same number of columns

Explanation: If the shared columns determine a whole piece, each shared value matches one row there, so the join cannot invent rows.

### What can a BCNF decomposition fail to keep?

- [ ] Atomic values
- [x] Dependency preservation
- [ ] The ability to join the pieces back into the original rows
- [ ] Foreign keys

Explanation: The standard lossless BCNF decomposition procedure keeps reconstruction possible but may split a dependency across tables. Merely finding that every piece is in BCNF is not enough: an arbitrary split still needs a losslessness check.

## Diagram

```json
{ "kind": "layers", "caption": "Each normal form is stricter than the one above it, so a table in BCNF is also in 3NF, 2NF and 1NF.", "layers": [{ "label": "Any table" }, { "label": "1NF: every value is atomic" }, { "label": "2NF: no non-prime attribute depends on part of a candidate key" }, { "label": "3NF: non-trivial X → A needs X a super key or A in some candidate key" }, { "label": "BCNF: every non-trivial X → Y has X a super key" }] }
```

## Diagram

```json
{ "kind": "flow", "caption": "Splitting a table into BCNF, one violating dependency at a time.", "steps": [{ "label": "Find a dependency X → Y where X is not a super key" }, { "label": "Make one table with X and Y" }, { "label": "Keep the other columns, minus Y, with X, in another" }, { "label": "Check each new table again" }, { "label": "Stop when every table is in BCNF" }] }
```

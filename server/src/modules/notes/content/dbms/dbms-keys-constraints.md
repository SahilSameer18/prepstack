---
id: dbms-keys-constraints
title: Keys & Constraints
lastChecked: 2026-11-10
next: dbms-functional-dependency
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-a.md (S1 slides ch2, S2 PostgreSQL docs, S8 MySQL manual, S4/S7/S9 for alternate and composite key).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-keys-constraints). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A key is the rule that says which rows are different, and a constraint is a rule the database enforces so bad data never gets in. Interviewers ask about keys to see whether you can tell a super key from a candidate key, explain primary versus unique, and say what happens to child rows when a parent row is deleted. After this section you can define each key in one sentence, show it on a small table, and name the points where MySQL and PostgreSQL behave differently.

## Topic: Super key and candidate key

**Definition:** A super key is any set of columns whose values are enough to tell every row apart. A candidate key is a super key with nothing to spare (it is minimal): remove any column from it and it stops being unique.

**Why:** Without keys, a table cannot say which row an update or a reference points at, because two rows could look exactly the same.

**Example:** Take student(roll_no, email, name, phone), where roll_no and email are each required to be unique and non-NULL. {roll_no}, {email}, {roll_no, name} and {email, phone} are all super keys. Only {roll_no} and {email} are candidate keys: take name out of {roll_no, name} and what is left, {roll_no}, still works, so {roll_no, name} had a column to spare.

**Failure:** A key is a rule about every possible row, not about the rows you can see. If every name in today's five rows is different, that does not make name a key, because tomorrow two students can share one. Never decide a key from a sample.

Follow-up question: Does minimal mean the candidate key with the fewest columns overall?

Answer: No. It means no proper subset of that key still works. Different candidate keys can have different numbers of columns.

## Topic: Primary key

**Definition:** One candidate key is chosen by the designer as the primary key. Its values must be unique and never NULL (NULL means a missing or unknown value), and a table has at most one.

**Why:** It gives every row one agreed identifier (an ID) that other tables normally refer to.

**Example:** CREATE TABLE student (roll_no INT PRIMARY KEY, email VARCHAR(100) UNIQUE, name VARCHAR(50) NOT NULL); A second row with roll_no 7 is rejected if 7 already exists, and so is a row with roll_no NULL.
```sql
INSERT INTO student (roll_no, email, name) VALUES (7, 'a@x.com', 'Asha');
INSERT INTO student (roll_no, email, name) VALUES (7, 'b@x.com', 'Ravi');   -- rejected: duplicate key
INSERT INTO student (roll_no, email, name) VALUES (NULL, 'c@x.com', 'Meena'); -- rejected: NULL in primary key
```

**Failure:** A primary key can have several columns. In PostgreSQL a table may exist with no primary key at all, even though its documentation recommends one for every table. Do not say "every table must have one" as if it were a database rule.

Follow-up question: Does a surrogate primary key replace all business constraints?

Answer: No. It supplies row identity; a separate UNIQUE constraint may still be needed for a business identifier.

## Topic: Unique key and NULL

**Definition:** A UNIQUE constraint (a rule the database enforces) stops two rows from sharing the same value in a column or group of columns. Unlike a primary key, a table can have many of them, and a UNIQUE column can allow NULL.

**Why:** It prevents duplicate known values, such as an email address. To model an alternate candidate key in SQL, also require its columns to be NOT NULL.

**Example:** With email UNIQUE, two rows with email 'a@x.com' are rejected. Two rows with email NULL are accepted in PostgreSQL and in MySQL. This is because two NULLs are not treated as equal to each other.

**Failure:** The common wrong answer is "a unique column can hold only one NULL". PostgreSQL and MySQL allow many. The PostgreSQL documentation says the SQL standard leaves this to the implementation (each database decides for itself), so other databases can differ. PostgreSQL has an option, NULLS NOT DISTINCT, to change it. Say which database you mean.

Follow-up question: Is a nullable UNIQUE email automatically a classical candidate key?

Answer: No. The relational key must identify every row; SQL nullable uniqueness can permit several rows with unknown email. Add NOT NULL for that key role.

## Topic: Alternate key and composite key

**Definition:** An alternate key is a candidate key that was not chosen as the primary key. A composite key is a key made of more than one column (the word composite means made of parts).

**Why:** The names let you describe a design in one breath: "roll_no is the primary key and email is an alternate key."

**Example:** In enrollment(student_id, course_id, grade), neither column is unique alone, because one student takes many courses and one course has many students. The pair {student_id, course_id} is a composite key.

**Failure:** A composite key is not automatically the primary key, and a primary key is not automatically composite: the words describe the size of a key and its role separately. The textbook slides we read do not use these two names, so say what you mean by them when you use them.

Follow-up question: Can an alternate key itself be composite?

Answer: Yes. Alternate describes a candidate key not chosen as primary; composite describes a key with several columns. These properties are independent.

## Topic: Foreign key and referential integrity

**Definition:** A foreign key is a column, or group of columns, whose non-NULL values must match an eligible referenced key in the same table or another table. The table that holds it is the referencing table and the other is the referenced table. Keeping this true is called referential integrity (every reference that is not NULL points at a row that exists).

**Why:** It stops orphan rows (rows that point at something that does not exist), such as an enrollment for a student who does not exist.

**Example:** enrollment.student_id REFERENCES student(roll_no). Inserting an enrollment for student 99 is rejected when no student has roll_no 99. Inserting one with student_id NULL is accepted unless the column is declared NOT NULL.
```sql
CREATE TABLE enrollment (
  student_id INT REFERENCES student(roll_no),
  course_id  INT,
  grade      CHAR(1)
);
```

**Failure:** Use a primary key or an eligible unique target. PostgreSQL accepts a primary/unique constraint or suitable non-partial unique index. MySQL 8.4 deprecates the older InnoDB extension that referenced non-unique or partial keys; it requires an explicit compatibility setting, so do not depend on that extension in a new design. A foreign key does not automatically create a child-side index in PostgreSQL; evaluate one for joins and parent updates/deletes. InnoDB creates a required child-side index when needed. For a multicolumn foreign key, PostgreSQL's default MATCH SIMPLE skips the match check if any key column is NULL; MATCH FULL requires either all key columns to be NULL or a complete matching key.

Follow-up question: Why can a parent delete be slow even with a foreign key?

Answer: The database may need to find referencing rows. In PostgreSQL, consider a child-side index for that access pattern; declaring the foreign key alone does not create it.

## Topic: What happens on delete

**Definition:** ON DELETE and ON UPDATE say what the database does to child rows (the rows that refer to the parent) when the parent row is deleted or changed. CASCADE follows the change. SET NULL blanks the link. RESTRICT refuses it at once. NO ACTION checks at the constraint check time; in PostgreSQL a DEFERRABLE constraint can postpone that check. SET DEFAULT puts a default value in.

**Why:** The right choice depends on the relationship: order items should disappear with their order, but a product that has orders should not be deletable.

**Example:** order_item(order_id) REFERENCES orders ON DELETE CASCADE. Deleting order 5 also deletes its items. With ON DELETE RESTRICT the same delete fails while any item of order 5 exists.

**Failure:** The default is NO ACTION. In PostgreSQL, NO ACTION can be postponed to the end of the transaction only when the constraint is DEFERRABLE and the check is deferred; RESTRICT cannot be deferred. In MySQL InnoDB, NO ACTION behaves exactly like RESTRICT. SET NULL needs a column that allows NULL, and InnoDB rejects SET DEFAULT.

Follow-up question: When can NO ACTION be checked at transaction end in PostgreSQL?

Answer: When the foreign key is declared DEFERRABLE and its check is deferred. RESTRICT does not provide that deferral.

## Topic: NOT NULL and CHECK

**Definition:** NOT NULL rejects a missing value (NULL). CHECK rejects a row when its condition is false.

**Why:** They keep a rule that belongs to a single row (a price must be positive) inside the database instead of in every program that writes to it.

**Example:** price NUMERIC CHECK (price > 0): a price of -5 or 0 is rejected.
```sql
CREATE TABLE product (id INT PRIMARY KEY, price NUMERIC CHECK (price > 0));
INSERT INTO product VALUES (1, -5);   -- rejected
INSERT INTO product VALUES (2, NULL); -- accepted
```

Practice ladder — try before checking.
Prompt: A table has a generated primary key and a nullable email. Does it guarantee one account per email?
Check: No. A separate uniqueness rule is needed, and NULL behavior depends on the database and constraint definition. State whether email is required and what comparison means.
Change the requirement: If comparison ignores letter case, the stored/derived key and lookup must use a consistent policy; do not claim a plain unique constraint implements every policy.

**Failure:** A CHECK passes when its condition comes out as NULL, and most comparisons with NULL come out as NULL. So CHECK (price > 0) does not stop price being NULL; add NOT NULL for that. PostgreSQL does not support CHECK as a reliable cross-row or cross-table constraint. Use an appropriate unique/foreign-key constraint or a carefully designed transactional mechanism instead.

Follow-up question: Does CHECK (price > 0) also require a price?

Answer: No. NULL makes the comparison unknown, which passes CHECK. Add NOT NULL when a missing price must be rejected.

## Questions

### What is the difference between a primary key and a unique key?

A table has at most one primary key and it can never be NULL. A table can have many unique keys, and a unique column can usually hold NULL: PostgreSQL and MySQL allow several NULLs there.

### What is the difference between a super key and a candidate key?

A super key is any set of columns that identifies a row. A candidate key is a super key with no column to spare. Every candidate key is a super key, but not the other way round.

### Can a foreign key be NULL, and what can it point at?

Yes, unless the column is declared NOT NULL. A foreign key with a NULL in it is, by default, not checked (for a key of several columns the rule depends on MATCH SIMPLE or MATCH FULL, two settings that decide how a partly NULL key is checked). It should point at a primary key or another unique key of the referenced table.

### What happens when you delete a parent row that still has child rows?

It depends on the ON DELETE rule: CASCADE deletes the children, SET NULL blanks their link, and RESTRICT or NO ACTION refuses the delete. The default is NO ACTION.

## Mistakes

- Saying a unique column can hold only one NULL. In PostgreSQL and MySQL it can hold many.
- Saying a foreign key must point at the primary key. It can point at any unique key, though the primary key is the usual target.
- Treating a column that happens to be unique in a few sample rows as a key. A key must hold for all possible data.

## Quiz

### In student(roll_no, email, name), roll_no and email are each unique and non-NULL. Which set is a super key but not a candidate key?

- [ ] {roll_no}
- [ ] {email}
- [x] {roll_no, name}
- [ ] {name}

Explanation: {roll_no, name} identifies every row, but name can be removed and it still does, so it is not minimal (it has a column to spare). {roll_no} and {email} are minimal, and {name} is not unique.

### In PostgreSQL, a UNIQUE column already has one row with NULL. You insert a second row with NULL in that column. What happens?

- [ ] The insert is rejected as a duplicate
- [x] The insert is accepted, because two NULLs are not treated as equal
- [ ] The first NULL is replaced by the second
- [ ] The insert is rejected unless the column is the primary key

Explanation: By default PostgreSQL does not treat two NULLs as equal in a unique constraint, so both rows stay. MySQL behaves the same way. NULLS NOT DISTINCT in PostgreSQL changes this.

### order_item has a foreign key to orders with ON DELETE CASCADE. You delete order 5. What happens to its items?

- [ ] The delete fails while items exist
- [x] The items of order 5 are deleted too
- [ ] The order_id of those items becomes NULL
- [ ] The items stay and keep the old order_id

Explanation: CASCADE carries the delete down to the child rows (the items). RESTRICT would refuse the delete and SET NULL would blank the order_id.

### price NUMERIC CHECK (price > 0). Which insert is accepted?

- [ ] price = -5
- [ ] price = 0
- [x] price = NULL
- [ ] price = -0.01

Explanation: A CHECK rejects a row only when its condition is false. With NULL the condition is unknown (neither true nor false), so the row passes. Add NOT NULL to block it.

### In MySQL InnoDB, how does ON DELETE NO ACTION differ from ON DELETE RESTRICT?

- [ ] NO ACTION lets the delete happen and fixes the children later
- [ ] NO ACTION waits until the transaction commits
- [x] It does not differ: InnoDB treats them the same
- [ ] RESTRICT cascades the delete

Explanation: In InnoDB, NO ACTION is equivalent to RESTRICT and refuses the change at once. In PostgreSQL they differ: a DEFERRABLE NO ACTION check can be deferred, while RESTRICT cannot.

## Diagram

```json
{ "kind": "layers", "caption": "Each layer is a smaller group inside the one above it: every candidate key is a super key, and the primary key is the one candidate key you chose.", "layers": [{ "label": "Any set of columns" }, { "label": "Super keys: identify every row" }, { "label": "Candidate keys: super keys with no column to spare" }, { "label": "Primary key: the one candidate key you chose" }] }
```

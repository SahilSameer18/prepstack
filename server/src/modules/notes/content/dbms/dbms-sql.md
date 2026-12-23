---
id: dbms-sql
title: SQL
lastChecked: 2026-11-10
next: dbms-advanced-concepts
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-c.md (S1c slides ch3 and ch4, S2c PostgreSQL docs, S8c MySQL manual, S6c supplied SQL notes for coverage and mistakes).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-sql). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

SQL is the language you use to ask a relational database (data kept in tables) for data, and interviewers use it to see whether you think in sets rather than loops. This section covers joins (combining tables), GROUP BY with HAVING (grouping rows and filtering the groups), subqueries (a query inside a query), NULL (a missing value), and window functions (calculations across related rows). After this section you can say in what order a query is evaluated, choose the right join and predict its output, explain why WHERE x = NULL finds nothing, avoid the NOT IN trap, and use a window function to rank rows without collapsing them.

## Topic: What order a query runs in

**Definition:** A query is evaluated logically in an order different from the one it is written in. The database first takes the rows from FROM and its joins. It then filters them with WHERE, forms groups with GROUP BY, and filters the groups with HAVING. The SELECT list is then computed, and ORDER BY and LIMIT apply last.

**Why:** It explains most "why does this query fail or give a strange answer" cases, such as why WHERE cannot use an aggregate (a value worked out from many rows, like a count or an average).

**Example:** For SELECT city, count(*) FROM student WHERE marks >= 70 GROUP BY city HAVING count(*) >= 2, the rows with marks below 70 are removed first. Then the rest are grouped by city, and then groups with fewer than two rows are dropped.
```sql
SELECT city, count(*) FROM student
WHERE marks >= 70 GROUP BY city HAVING count(*) >= 2 ORDER BY city;
```

**Failure:** LIMIT without ORDER BY returns an unpredictable set of rows, so always pair them, with a unique order. A large OFFSET (the number of rows to skip) can be slow, because the skipped rows are still computed.

Follow-up question: Can a SELECT alias always be used in WHERE?

Answer: No. The logical evaluation stages matter. In PostgreSQL, output aliases can be used in supported ORDER BY/GROUP BY contexts but not as a general substitution in WHERE.

## Topic: NULL and three-valued logic

**Definition:** NULL means an unknown value or no value. This is called three-valued logic, because a condition can be true, false or unknown. Any ordinary comparison with NULL gives unknown, not true or false, and a WHERE condition that comes out unknown is treated as false.

**Why:** It is the cause of many silent wrong answers: rows that vanish from a result, or conditions that never match.

**Example:** WHERE salary = NULL returns no rows, even when salary is NULL, because NULL = NULL is unknown. The test is WHERE salary IS NULL. Arithmetic with NULL gives NULL, so 5 + NULL is NULL. The logic tables: true AND unknown is unknown; false AND unknown is false; true OR unknown is true; false OR unknown is unknown.
```sql
SELECT 1 WHERE NULL = NULL;     -- no rows
SELECT 1 WHERE NULL IS NULL;    -- one row
```

**Failure:** Never write expression = NULL. If you need NULL-safe equality, in PostgreSQL IS NOT DISTINCT FROM treats two NULLs as equal. Remember this also when filtering: WHERE x <> 5 does not return rows where x is NULL.

Follow-up question: How do you keep NULL rows when excluding a known value?

Answer: State the missing-value rule explicitly, for example WHERE x <> 5 OR x IS NULL. Ordinary inequality alone does not retain unknown values.

## Topic: Joins

**Definition:** A join combines rows of two tables using a condition. INNER JOIN keeps only matching pairs. LEFT JOIN also keeps every left row, with NULLs for the right columns when nothing matches. RIGHT JOIN is the mirror image. FULL JOIN keeps unmatched rows from both sides. CROSS JOIN pairs every row with every row. A self join joins a table to itself using two aliases (two different names for the same table).

**Why:** Related data lives in different tables, and joins put it back together.

**Example:** customer has Alice (1), Bob (2), Carol (3). orders has 101 Laptop and 102 Phone for Alice, 103 Headphones for Bob, and 104 Keyboard with no customer.
```text
INNER JOIN:  Alice Laptop | Alice Phone | Bob Headphones
LEFT JOIN:   Alice Laptop | Alice Phone | Bob Headphones | Carol NULL
RIGHT JOIN:  Alice Laptop | Alice Phone | Bob Headphones | NULL Keyboard
FULL JOIN:   three matching pairs plus Carol NULL and NULL Keyboard = 5 rows
CROSS JOIN:  3 customers x 4 orders = 12 rows
```
The customers who have no orders: LEFT JOIN orders o ON c.id = o.customer_id WHERE o.order_id IS NULL gives Carol.

**Failure:** With an outer join (a join that keeps unmatched rows), where you put a condition matters. A condition in ON is applied before the unmatched rows are added back. A condition in WHERE is applied after. LEFT JOIN orders o ON c.id = o.customer_id AND o.product = 'Phone' still lists Bob and Carol with NULL, but putting o.product = 'Phone' in WHERE leaves only Alice, because Bob's and Carol's NULL fails the test. Also, MySQL's JOIN syntax lists inner, cross, left, right and natural joins and no FULL JOIN. To emulate a full join while preserving duplicate matches, combine a LEFT JOIN with only the unmatched right rows using UNION ALL. Plain UNION removes duplicate result rows and is not a general bag-preserving replacement. NATURAL JOIN matches on every column with the same name, so an unrelated column with the same name (like dept_name in two tables) silently changes the result. Use ON or USING instead.

Follow-up question: How do you preserve unmatched left rows while filtering right-side matches?

Answer: Put the match condition in ON when that is the required meaning. A later WHERE test on the right side can remove the NULL-extended rows.

## Topic: GROUP BY and HAVING

**Definition:** GROUP BY puts rows with the same values in the listed columns into one group, so an aggregate such as count, sum, avg, min or max is computed per group (an aggregate is one value worked out from many rows). WHERE filters rows before grouping. HAVING filters the groups after grouping.

**Why:** It answers "per" questions: students per city, average salary per department.

**Example:** student rows: Delhi 90 and 70, Mumbai 95 and 92, Pune 60.
```text
GROUP BY city:                             Delhi 2 (max 90) | Mumbai 2 (max 95) | Pune 1 (max 60)
WHERE marks >= 70, then GROUP BY city:     Delhi 2 | Mumbai 2
GROUP BY city HAVING count(*) >= 2:        Delhi 2 | Mumbai 2
GROUP BY city HAVING max(marks) >= 92:     Mumbai 2
```

**Failure:** A column in the select list that is not in GROUP BY must be inside an aggregate, otherwise the query is wrong. PostgreSQL and MySQL also accept a non-grouped column that is functionally dependent on the grouped columns (its value is fixed by them), for example when the grouped column is the primary key. MySQL 8.4 (ONLY_FULL_GROUP_BY, on by default) rejects a query whose non-aggregated column is neither grouped nor dependent on grouped columns, with an error. ANY_VALUE() is its workaround. HAVING is how you filter groups on the aggregate values of the same query; WHERE cannot use that query's own aggregates.

Follow-up question: Why can COUNT(*) differ from COUNT(right_table.id) after a LEFT JOIN?

Answer: COUNT(*) counts the NULL-extended row, while COUNT(expression) ignores NULL. Choose the count that matches the business question.

## Topic: Subqueries

**Definition:** A subquery is a query inside another query. It can return one value (a scalar subquery), a list of values (for IN), or just whether any row exists (EXISTS). A correlated subquery refers to the outer row (logically, it is evaluated once for each outer row).

**Why:** It lets one question depend on the answer to another: "students scoring above the class average".

**Example:** With marks 90, 70, 95, 92 and 60 for ids 1 to 5, the class average is 81.4, so the students above it are ids 1, 3 and 4 (marks 90, 95 and 92).
```sql
SELECT id, marks FROM student
WHERE marks > (SELECT avg(marks) FROM student);   -- ids 1, 3, 4
```
EXISTS is true when the subquery returns at least one row, whatever the columns are: WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id).

**Failure:** NOT IN with a NULL in the subquery returns no rows at all. If table a has 1, 2, 3 and table b has 2 and NULL, a.v NOT IN (SELECT v FROM b) returns nothing, because the comparison with NULL is unknown, not true. NOT EXISTS (SELECT 1 FROM b WHERE b.v = a.v) returns 1 and 3 as expected. Prefer NOT EXISTS when the subquery column can be NULL.

Follow-up question: Does a correlated subquery force the same physical evaluation strategy every time?

Answer: No. It describes a logical dependence on the outer row; the optimizer may transform a suitable query. Use the actual plan to discuss performance.

## Topic: UNION, INTERSECT and EXCEPT

**Definition:** Set operations (treating results as mathematical sets) combine the results of two queries that have the same number of columns with compatible types. UNION gives rows in either, INTERSECT rows in both, EXCEPT rows in the first but not the second. They remove duplicates unless you add ALL.

**Why:** Some questions are about sets of results, such as "customers who are also suppliers".

**Example:** Query 1 returns Alice, Bob, Bob. Query 2 returns Bob, Dev.
```text
UNION:      Alice, Bob, Dev
UNION ALL:  Alice, Bob, Bob, Bob, Dev
INTERSECT:  Bob
EXCEPT:     Alice
```

**Failure:** UNION ALL is usually cheaper than UNION because it skips removing duplicates, so use it when duplicates are impossible or wanted. In PostgreSQL, INTERSECT (worked out first) binds tighter than UNION and EXCEPT, so a UNION b INTERSECT c means a UNION (b INTERSECT c). Also in PostgreSQL, a LIMIT written after the last query applies to the whole combined result, not to the last query.

Follow-up question: When would replacing UNION ALL with UNION change correctness?

Answer: When duplicate result rows carry meaning. UNION removes duplicates, so a performance rewrite must preserve the intended multiplicity.

## Topic: Window functions

**Definition:** A window function computes a value for each row from a set of related rows (its window) but keeps every row in the result. It is written as a function followed by OVER (PARTITION BY ... ORDER BY ...), where PARTITION BY splits the rows into groups. An ordinary aggregate with GROUP BY would collapse the rows into one per group.

**Why:** It answers "rank within a group", "running total" and "compare each row with its group average", which are common interview problems.

**Example:** emps: Asha dev 5000, Ravi dev 4000, Meena dev 6000, Kiran ops 3000, Zoya ops 3500.
```sql
SELECT name, dept, salary,
       row_number() OVER (PARTITION BY dept ORDER BY salary DESC) AS pos
FROM emps
ORDER BY dept, pos;
-- Meena dev 1, Asha dev 2, Ravi dev 3, Zoya ops 1, Kiran ops 2
```
avg(salary) OVER (PARTITION BY dept) puts 5000 on every dev row and 3250 on every ops row. sum(salary) OVER (ORDER BY salary) gives a running total (a sum that grows row by row): 3000, 6500, 10500, 15500, 21500.

Worked case — clarify what “top two” means before writing SQL.
Assume this salary dataset. Requirement A wants exactly two employees per department, with ID deciding ties. Requirement B wants everyone in the two highest distinct salary levels. Predict both results before running either query.

```sql
CREATE TEMP TABLE depth_employees(id int, dept text, salary int);
INSERT INTO depth_employees VALUES
(1, 'dev', 100), (2, 'dev', 100), (3, 'dev', 90),
(4, 'dev', 80), (5, 'ops', 70), (6, 'ops', 60);
WITH ranked AS (
    SELECT *, row_number() OVER
        (PARTITION BY dept ORDER BY salary DESC, id) AS position
    FROM depth_employees
)
SELECT id FROM ranked WHERE position <= 2 ORDER BY dept, position;
WITH ranked AS (
    SELECT *, dense_rank() OVER
        (PARTITION BY dept ORDER BY salary DESC) AS salary_level
    FROM depth_employees
)
SELECT id FROM ranked WHERE salary_level <= 2 ORDER BY dept, salary DESC, id;
```

Check: A returns IDs 1, 2, 5, 6; B returns 1, 2, 3, 5, 6. Adding ID to dense_rank's ordering would incorrectly split the equal-salary group. rank would give the next dev salary rank 3, so rank <= 2 is not B either.
Try a new dataset: add another employee tied at salary 90 and leave a department with only one employee. A still chooses at most two rows; B may return more than two. State the intended NULL-salary policy if NULL becomes legal. This is the reasoning to explain aloud, not a rule that one ranking function always wins.

**Failure:** Window functions are allowed only in SELECT and ORDER BY, not in WHERE, GROUP BY or HAVING. To keep only the top 2 per department, wrap the query as a subquery and filter on pos < 3. With ORDER BY inside OVER, the default window runs from the first row of the partition to the current row and its ties. Without it, the window is the whole partition. Rows that tie on the ORDER BY value (have the same value) get row_number values in no guaranteed order.

Follow-up question: How do you make a per-group top-N result deterministic?

Answer: Specify an appropriate tie-breaker in the window ordering, then filter the rank in an outer query. Choose row_number, rank or dense_rank according to the tie rule.

## Topic: Views and CTEs

**Definition:** A view is a saved query that you use like a table. A CTE (common table expression, written with WITH) is a named temporary result that exists only for one statement.

**Why:** Views hide columns from some users and name a complicated query once. CTEs break a long query into readable steps.

**Example:** CREATE VIEW faculty AS SELECT id, name, dept_name FROM instructor hides the salary column. A query on faculty is the saved query substituted into it. WITH regional_sales AS (SELECT ...) SELECT ... FROM regional_sales names an intermediate result.

Practice ladder — try before checking.
Prompt: Return exactly two employees per department, breaking equal salaries by employee ID.
Check: Use row_number over department ordered by salary descending and ID, then filter in an outer query. The outer result also needs ORDER BY if display order matters.
Change the requirement: If the requirement changes to two distinct salary levels, use dense_rank over salary only. Adding ID to that ranking changes the tie groups.

**Failure:** An ordinary view stores the query, not the rows, so its result follows the query's transaction snapshot rather than storing a separate copy of the result. In PostgreSQL a CTE can contain SELECT or a supported data-modifying statement. A CTE is not a promise of materialization: eligible side-effect-free queries can be folded into the parent query; MATERIALIZED/NOT MATERIALIZED control applicable cases. A materialized view is different from an ordinary view and needs refresh.

Follow-up question: Is a CTE a guaranteed performance barrier in PostgreSQL?

Answer: No. Eligible queries can be folded into the parent plan. Read the materialization rules and inspect the plan before using WITH as a tuning claim.

## Questions

### What is the difference between WHERE and HAVING?

WHERE filters rows before grouping and cannot use aggregates. HAVING filters groups after grouping and can use aggregates.

### What is the difference between INNER JOIN and LEFT JOIN?

INNER keeps only rows that match on both sides. LEFT also keeps every left row, with NULLs in the right columns when nothing matches.

### Why does WHERE x = NULL return nothing, and how do you test for NULL?

A comparison with NULL is unknown, and WHERE treats unknown as false. Use IS NULL or IS NOT NULL.

### What is the difference between UNION and UNION ALL?

UNION removes duplicate rows, UNION ALL keeps them and is usually cheaper.

### What is a window function and how is it different from GROUP BY?

It computes a value per row over a window of related rows and keeps all rows. GROUP BY collapses each group into one row.

## Mistakes

- Writing WHERE column = NULL. It never matches; use IS NULL.
- Using NOT IN against a subquery that can return NULL. It returns no rows; use NOT EXISTS.
- Putting a condition on the right table of a LEFT JOIN in WHERE, which usually turns it into an inner join because the NULL rows fail the test (an IS NULL test is the exception). Put it in ON if you want to keep the unmatched left rows.

## Quiz

### In which order are WHERE, GROUP BY and HAVING applied?

- [ ] HAVING, GROUP BY, WHERE
- [x] WHERE, GROUP BY, HAVING
- [ ] GROUP BY, WHERE, HAVING
- [ ] WHERE, HAVING, GROUP BY

Explanation: Rows are filtered first (WHERE), then grouped (GROUP BY), then the groups are filtered (HAVING). That is why HAVING can use aggregates and WHERE cannot.

### customer has Alice, Bob and Carol, and Carol has no orders. What does customer LEFT JOIN orders return for Carol?

- [ ] Carol is left out
- [x] Carol with NULL in the orders columns
- [ ] An error
- [ ] Carol repeated for every order

Explanation: A LEFT JOIN keeps every left row. When nothing matches, the right columns are NULL.

### Table a has 1, 2, 3 and table b has 2 and NULL. What does SELECT v FROM a WHERE v NOT IN (SELECT v FROM b) return?

- [ ] 1 and 3
- [ ] 1, 2 and 3
- [x] No rows
- [ ] 2

Explanation: For 1, the comparison with the NULL in b is unknown, so NOT IN is not true. No row passes. NOT EXISTS would return 1 and 3.

### What does WHERE salary = NULL return?

- [ ] Rows where salary is NULL
- [ ] Rows where salary is not NULL
- [x] No rows
- [ ] All rows

Explanation: NULL = NULL is unknown, not true, and WHERE keeps only rows where the condition is true. Use IS NULL.

### Query 1 returns Alice, Bob, Bob and query 2 returns Bob, Dev. How many rows does UNION ALL return?

- [ ] 3
- [ ] 4
- [x] 5
- [ ] 2

Explanation: UNION ALL keeps every row: Alice, Bob, Bob, Bob, Dev. UNION would remove duplicates and give 3.

## Diagram

```json
{ "kind": "flow", "caption": "Logical SQL stages. A physical plan can reorder equivalent work without changing the required result.", "steps": [{ "label": "FROM and joins" }, { "label": "WHERE filters rows" }, { "label": "GROUP BY makes groups" }, { "label": "HAVING filters groups" }, { "label": "SELECT list" }, { "label": "ORDER BY, then LIMIT" }] }
```

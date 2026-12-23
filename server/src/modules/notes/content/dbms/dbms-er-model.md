---
id: dbms-er-model
title: ER Model
lastChecked: 2026-11-10
next: dbms-keys-constraints
roadmapSteps: backend:database-design
---

<!-- Published 10 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date this section was checked against its sources by the author, not by a second person.
     Written from docs/content/source-notes/dbms-batch-d.md (S1d slides ch6, S4d supplied notes).
     Claims and sources: docs/content/SOURCES.md (rows for dbms-er-model). When an outside reader has gone through it, fill the "Checked by" cells of those rows. -->

<!-- Phase 3.1 technical self-review: 22 December 2026. Independent human review and release approval remain pending. Sources, interview-depth choices and executable evidence: docs/content/source-notes/dbms-phase31.md. Historical publication metadata above is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

The entity-relationship model is a way to design a database on paper before building it: you draw the things you store, their properties and how they relate. Interviewers ask about it because a good answer needs the vocabulary (entity, relationship, cardinality, weak entity) and the rules for turning a diagram into tables. After this section you can read an ER diagram, state each cardinality (how many on each side) and participation (must every entity take part), explain a weak entity set with an example, and convert a design into relational tables with the right keys.

## Topic: Entities and attributes

**Definition:** An entity is an object that exists and can be told apart from other objects. An entity set is a group of entities of the same type with the same properties. Attributes are the descriptive properties. Some of them together form the primary key, the column or columns that identify each entity.

**Why:** Deciding what the entities are is the first step of a design, and every later step builds on it.

**Example:** For a college: Student(roll_no, name, date_of_birth) and Course(course_id, title, credits). roll_no identifies a student and course_id identifies a course, so they are the primary keys, underlined in the diagram. A rectangle in the diagram is an entity set.

**Failure:** The key attributes must tell the entities of a set apart: no two entities may have the same key values. If they could, add an attribute that tells them apart.

Follow-up question: Does a generated ID stop the same student enrolling twice?

Answer: Not by itself. The row ID and the business uniqueness rule are different; the enrollment design needs an appropriate unique key.

## Topic: Types of attributes

**Definition:** A simple attribute cannot be split further. A composite attribute is made of parts. A single-valued attribute has one value per entity and a multivalued attribute can have several. A derived attribute can be computed from others (so it need not be stored).

**Why:** Each type is stored differently when you build the tables.

**Example:** age is derived from date_of_birth, so it need not be stored. name can be composite (first_name, middle_initial, last_name). phone_numbers is multivalued, because a student can have several. roll_no is simple and single-valued.

**Failure:** For a conventional normalized design, store independently searchable phone numbers as rows in a related table. PostgreSQL also supports array values, so a database accepting an array is not itself an SQL error. Choose the representation from the relationships, constraints and queries you need.

Follow-up question: When does a phone-number table help more than a comma-separated string?

Answer: When each phone needs independent search, validation or relationships. A related table lets constraints apply to each stored phone value.

## Topic: Relationships, degree and roles

**Definition:** A relationship is an association (a link) among entities, and a relationship set is a group of such associations. Its degree is the number of entity sets that take part: binary for two, ternary for three. A relationship set can have its own attributes. When one entity set appears twice, each appearance plays a role (a name for the part it plays).

**Why:** Relationships are where the questions are: which students take which courses, and with what grade.

**Example:** enrolls connects Student and Course and has its own attribute grade. A ternary relationship: students work on projects under an instructor, so proj_guide connects instructor, student and project. A role example: Course appears twice in prerequisite, once as the course and once as the prerequisite course. A diamond in the diagram is a relationship set.

**Failure:** Do not split a three-way fact into separate pairs unless those pairs preserve its meaning. A teacher approving a particular student for a particular project is a different fact from three independent pairwise links.

Follow-up question: Can three pairwise links always replace a three-way relationship?

Answer: No. They can allow combinations that were never recorded together. Check the meaning of the complete fact before splitting it.

## Topic: Cardinality and participation

**Definition:** Mapping cardinality says how many entities on one side can be associated with an entity on the other side: one to one, one to many, many to one or many to many. Participation says whether every entity must take part. Total participation means every entity does, and partial means some may not.

**Why:** These two constraints (rules on the design) decide where the keys go when the design becomes tables.

**Example:** One department has many students, and each student belongs to exactly one department: one to many from department to student, with total participation of student. A student can take many courses and a course can have many students: many to many. In the textbook notation used here, an arrow marks "one", a plain line marks "many", and a double line marks total participation. Other ER notations use different symbols, so read the diagram legend. A line can also carry a range l..h: 1..1 means exactly one, 0..* means any number including none.

**Failure:** Do not mix cardinality with participation. "Each student has at most one advisor" is a maximum (cardinality); "every student must have an advisor" is a minimum of one (total participation).

Follow-up question: Does a student-side foreign key force every department to have a student?

Answer: No. It validates references from student rows; it does not require a child row for every department. That minimum needs a separate design decision.

## Topic: Weak entity sets

**Definition:** A weak entity set is an entity set whose entities cannot be identified by their own attributes alone. They depend on an identifying (owner) entity set through an identifying relationship. They are identified by the owner's primary key plus extra attributes called the discriminator (the part that tells apart the weak entities of one owner).

**Why:** Some things only make sense inside another thing, and without this idea their key would be ambiguous.

**Example:** A section of a course: sec_id, semester and year do not identify a section alone, because many courses have a section "1" in "Fall 2026". Together with the owner's key course_id they do. The primary key of Section is (course_id, sec_id, semester, year). In a diagram the weak entity is a double rectangle, its discriminator has a dashed underline, and the identifying relationship is a double diamond.

**Failure:** A weak entity is identified through its owner and depends on it. An entity set that is not weak is a strong entity set. The relationship between a weak set and its owner needs no table of its own, because the weak entity's table already contains the owner's key.

Follow-up question: Can a weak entity also have a generated row ID in SQL?

Answer: Yes. A surrogate ID is an implementation choice, but keep the owner relationship and the business uniqueness rule that identifies the dependent entity.

## Topic: Keys of relationship sets

**Definition:** A relationship set has the primary keys of the entity sets that take part, plus its own attributes, as its columns. Its primary key is built from the participants' keys. Which ones are needed depends on the cardinality.

**Why:** It tells you how many times the same pair can be related.

**Example:** For many to many, such as enrolls, the key is both keys together: (roll_no, course_id). For one to many, the key of the "many" side is enough: each student has one department, so roll_no alone identifies the relationship. For one to one, either side's key works.

**Failure:** The key above allows each pair to be related only once. If the same pair can be related again later (a student retaking a course), the design needs something that tells the occurrences apart, such as a semester.

Follow-up question: What changes when a student may retake the same course?

Answer: The original pair of keys no longer identifies an occurrence. Add the relevant attempt or term identity and define the new business uniqueness rule.

## Topic: From an ER diagram to tables

**Definition:** Every entity set and relationship set can be written as a table. Strong entity sets become tables with the same attributes. A weak entity set becomes a table that also holds the owner's key. A composite attribute becomes one column per part. A multivalued attribute becomes a separate table. A many-to-many relationship becomes a table of the two keys plus its own attributes. A one-to-many relationship becomes a foreign key column (a column that points to a row in another table) on the "many" side.

**Why:** The result is the schema you will actually create.

**Example:** For the college design:
```sql
CREATE TABLE department (dept_id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE student (roll_no INT PRIMARY KEY, name VARCHAR(50), dept_id INT NOT NULL,
                      FOREIGN KEY (dept_id) REFERENCES department (dept_id));   -- one to many, total on student
CREATE TABLE student_phone (roll_no INT, phone VARCHAR(15),
                            PRIMARY KEY (roll_no, phone),
                            FOREIGN KEY (roll_no) REFERENCES student (roll_no));   -- multivalued attribute
CREATE TABLE course (course_id INT PRIMARY KEY, title VARCHAR(80));
CREATE TABLE enrollment (roll_no INT, course_id INT, grade CHAR(1),
                         PRIMARY KEY (roll_no, course_id),
                         FOREIGN KEY (roll_no) REFERENCES student (roll_no),
                         FOREIGN KEY (course_id) REFERENCES course (course_id));   -- many to many
CREATE TABLE section (course_id INT, sec_id INT, semester VARCHAR(10), year INT,
                      PRIMARY KEY (course_id, sec_id, semester, year),
                      FOREIGN KEY (course_id) REFERENCES course (course_id));   -- weak entity
```

Practice ladder — try before checking.
Prompt: Model course enrolment when a student can retake a course in another term.
Check: An enrolment connects student, course and term. Choose a key that permits different terms and forbids duplicate enrolment for the same chosen offering.
Change the requirement: If two sections of the course run in one term, introduce an offering/section identity rather than pretending the old key still expresses the rule.

**Failure:** If participation on the "many" side is partial, the foreign key column must allow NULL for entities with no partner, which is why some designers use a separate table for that relationship. A subgroup of an entity set, such as instructor as a kind of person, can be built in two ways. One way is a table for the general set plus one table per subgroup holding the general key. The other way is one table per entity set with all inherited attributes. In this second way, a person who is in no subgroup then needs a table of their own, and a person in two subgroups is repeated. The first way needs a join (combining rows of two tables) to read one entity. The second can repeat data.

Follow-up question: How would you enforce a one-to-one relationship?

Answer: A foreign key alone allows many children for one parent. Add uniqueness on that reference, and add NOT NULL where participation is required.

## Questions

### What is the difference between a strong and a weak entity set?

A strong entity set has its own primary key. A weak one does not, and is identified by the key of its owner entity set plus a discriminator.

### What are the cardinalities of a binary relationship?

One to one, one to many, many to one and many to many.

### How do you represent a many-to-many relationship as tables?

As a table holding the primary keys of both entity sets, plus any attributes of the relationship. Together the keys form the primary key.

### How do you handle a multivalued attribute?

Put it in its own table with the entity's primary key and the attribute, one row per value.

## Mistakes

- Using a comma-separated list for values that need their own relationships and constraints. A related table is the normalized design used here; native array types are a separate implementation choice.
- Mixing up participation and cardinality. One is the minimum (must it take part), the other the maximum (how many).
- Storing a derived attribute such as age, which goes out of date, instead of computing it from date_of_birth.

## Quiz

### Students and courses: a student can take many courses and a course has many students. How is the relationship stored?

- [ ] A column on the student table
- [ ] A column on the course table
- [x] A separate table with the keys of both
- [ ] It is not stored

Explanation: A many-to-many relationship needs its own table of the two keys, plus the relationship's own attributes such as grade.

### What is the primary key of a weak entity set?

- [ ] Its discriminator alone
- [ ] Any attribute it has
- [x] The owner's primary key plus the discriminator
- [ ] It has none and needs none

Explanation: A weak entity cannot be identified by its own attributes, so it uses the owner's key with the discriminator.

### A student has several phone numbers. How is this stored in tables?

- [ ] Several columns phone1, phone2, phone3
- [ ] One column with the numbers separated by commas
- [x] A separate table (roll_no, phone) with one row per number
- [ ] On the course table

Explanation: A multivalued attribute gets its own table, so each value is one row and every column holds one value.

### Each student belongs to exactly one department, and a department has many students. Where does the foreign key go?

- [ ] In the department table
- [x] In the student table, as dept_id
- [ ] In a separate table of both keys
- [ ] Nowhere

Explanation: For one to many, the key of the "one" side goes into the table of the "many" side. Because every student must have a department, the column is NOT NULL.

### Which attribute is a derived attribute?

- [ ] roll_no
- [ ] name
- [x] age, computed from date_of_birth
- [ ] phone_numbers

Explanation: A derived attribute can be calculated from other attributes, so storing it risks it going out of date.

## Diagram

```json
{ "kind": "graph", "caption": "A many-to-many relationship: Student and Course are connected through the relationship set Enrolls, which has its own attribute grade.", "nodes": [{ "id": "student", "label": "Student (roll_no)", "x": 15, "y": 50 }, { "id": "enrolls", "label": "Enrolls (grade)", "x": 50, "y": 50 }, { "id": "course", "label": "Course (course_id)", "x": 85, "y": 50 }], "edges": [{ "from": "student", "to": "enrolls", "label": "many" }, { "from": "enrolls", "to": "course", "label": "many" }] }
```

## Diagram

```json
{ "kind": "graph", "caption": "A weak entity: Section cannot be identified without its owner Course, so its key includes course_id.", "nodes": [{ "id": "course", "label": "Course (course_id)", "x": 20, "y": 50 }, { "id": "has", "label": "Identifying relationship", "x": 50, "y": 50 }, { "id": "section", "label": "Section (sec_id, semester, year)", "x": 82, "y": 50 }], "edges": [{ "from": "course", "to": "has", "label": "owner" }, { "from": "has", "to": "section", "label": "weak entity" }] }
```

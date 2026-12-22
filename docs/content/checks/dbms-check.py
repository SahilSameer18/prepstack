"""DBMS examples: Python 3.13 + PostgreSQL 18, synthetic localhost data only.

From the repository root:
  python docs/content/checks/dbms-check.py --pg-bin .tmp/phase31/runtime/pgsql/bin
The caller starts the disposable cluster on 127.0.0.1:54329, database prepstack_phase31.
Uses bundled libpq and the Python standard library; no pip/npm driver is needed.
Never run against an application database. Schemas are uniquely named and retained for inspection.
"""
import argparse
import ctypes
import itertools
import json
import math
import os
import re
import subprocess
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import monotonic, sleep

ROOT = Path(__file__).resolve().parents[3]
NOTES = ROOT / "server/src/modules/notes/content/dbms"
RESULTS = []


class DatabaseError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def load_libpq(directory):
    # Declare the C ABI explicitly so pointers are never truncated by ctypes defaults.
    handle = os.add_dll_directory(str(directory)) if os.name == "nt" else None
    library = ctypes.CDLL(str(directory / ("libpq.dll" if os.name == "nt" else "libpq.so")))
    signatures = {
        "PQconnectdb": (ctypes.c_void_p, [ctypes.c_char_p]),
        "PQstatus": (ctypes.c_int, [ctypes.c_void_p]),
        "PQerrorMessage": (ctypes.c_char_p, [ctypes.c_void_p]),
        "PQexec": (ctypes.c_void_p, [ctypes.c_void_p, ctypes.c_char_p]),
        "PQresultStatus": (ctypes.c_int, [ctypes.c_void_p]),
        "PQresultErrorField": (ctypes.c_char_p, [ctypes.c_void_p, ctypes.c_int]),
        "PQresultErrorMessage": (ctypes.c_char_p, [ctypes.c_void_p]),
        "PQntuples": (ctypes.c_int, [ctypes.c_void_p]),
        "PQnfields": (ctypes.c_int, [ctypes.c_void_p]),
        "PQgetisnull": (ctypes.c_int, [ctypes.c_void_p, ctypes.c_int, ctypes.c_int]),
        "PQgetvalue": (ctypes.c_char_p, [ctypes.c_void_p, ctypes.c_int, ctypes.c_int]),
        "PQclear": (None, [ctypes.c_void_p]),
        "PQfinish": (None, [ctypes.c_void_p]),
    }
    for name, (result, arguments) in signatures.items():
        function = getattr(library, name)
        function.restype = result
        function.argtypes = arguments
    return library, handle


class Session:
    def __init__(self, library):
        self.library = library
        self.connection = library.PQconnectdb(
            b"host=127.0.0.1 port=54329 dbname=prepstack_phase31 user=prepstack connect_timeout=5"
        )
        if not self.connection or library.PQstatus(self.connection) != 0:
            raise RuntimeError("Cannot connect to the disposable PostgreSQL cluster")
        self.query("SET statement_timeout='5s'; SET lock_timeout='2s'; SET client_min_messages=warning")

    def query(self, sql):
        result = self.library.PQexec(self.connection, sql.encode("utf-8"))
        if not result:
            raise RuntimeError("libpq returned no result")
        try:
            if self.library.PQresultStatus(result) not in (1, 2):
                code = self.library.PQresultErrorField(result, ord("C")) or b"unknown"
                message = self.library.PQresultErrorMessage(result) or b"unknown error"
                raise DatabaseError(code.decode(), message.decode())
            return [
                [None if self.library.PQgetisnull(result, row, column)
                 else self.library.PQgetvalue(result, row, column).decode("utf-8")
                 for column in range(self.library.PQnfields(result))]
                for row in range(self.library.PQntuples(result))
            ]
        finally:
            self.library.PQclear(result)

    def close(self):
        if self.connection:
            self.library.PQfinish(self.connection)
            self.connection = None


def check(section, name, actual, expected):
    assert actual == expected, f"{section}/{name}: expected {expected!r}, got {actual!r}"
    RESULTS.append({"section": section, "check": name, "result": "passed"})
    display = sorted(actual) if isinstance(actual, set) else actual
    print(f"PASS [{section}] {name}: {display!r}")


def error_code(session, sql):
    try:
        session.query(sql)
        return None
    except DatabaseError as error:
        return error.code


def code_blocks(section):
    text = (NOTES / f"{section}.md").read_text(encoding="utf-8")
    return re.findall(r"```sql\s*\n(.*?)```", text, re.S)


def schema(session, suffix):
    name = "phase31_" + suffix + "_" + uuid.uuid4().hex[:10]
    session.query(f"CREATE SCHEMA {name}; SET search_path TO {name},public")
    return name


def constraint_examples(db):
    section = "dbms-er-model"
    schema(db, "er")
    db.query(code_blocks(section)[0])
    db.query("INSERT INTO department VALUES(1,'CS'); INSERT INTO student VALUES(7,'Asha',1)")
    check(section, "missing referenced department", error_code(db, "INSERT INTO student VALUES(8,'Ravi',99)"), "23503")
    check(section, "required participation", error_code(db, "INSERT INTO student VALUES(8,'Ravi',NULL)"), "23502")
    db.query("INSERT INTO student_phone VALUES(7,'98100'),(7,'98200'); INSERT INTO course VALUES(1,'Databases')")
    db.query("INSERT INTO enrollment VALUES(7,1,'A')")
    check(section, "duplicate enrollment", error_code(db, "INSERT INTO enrollment VALUES(7,1,'B')"), "23505")
    db.query("INSERT INTO section VALUES(1,1,'Fall',2026)")
    check(section, "weak identity", error_code(db, "INSERT INTO section VALUES(1,1,'Fall',2026)"), "23505")
    check(section, "phone multiplicity", db.query("SELECT count(*) FROM student_phone"), [["2"]])
    db.query("CREATE TABLE advisor(student_id int PRIMARY KEY REFERENCES student,staff_id int UNIQUE)")
    db.query("INSERT INTO advisor VALUES(7,9)")
    db.query("INSERT INTO student VALUES(8,'Ravi',1)")
    check(section, "one-to-one uniqueness", error_code(db, "INSERT INTO advisor VALUES(8,9)"), "23505")

    section = "dbms-keys-constraints"
    schema(db, "keys")
    db.query("CREATE TABLE student(roll_no int PRIMARY KEY,email varchar(100) UNIQUE,name varchar(50) NOT NULL)")
    inserts = re.sub(r"--[^\n]*", "", code_blocks(section)[0]).split(";")
    for sql, expected in zip([sql for sql in inserts if sql.strip()], [None, "23505", "23502"]):
        check(section, "primary-key sample", error_code(db, sql), expected)
    db.query("INSERT INTO student VALUES(8,NULL,'Ravi'),(9,NULL,'Meena')")
    check(section, "nullable unique", db.query("SELECT count(*) FROM student WHERE email IS NULL"), [["2"]])
    db.query("CREATE TABLE nulls_equal(v int UNIQUE NULLS NOT DISTINCT); INSERT INTO nulls_equal VALUES(NULL)")
    check(section, "NULLS NOT DISTINCT", error_code(db, "INSERT INTO nulls_equal VALUES(NULL)"), "23505")
    db.query(code_blocks(section)[1])
    check(section, "orphan foreign key", error_code(db, "INSERT INTO enrollment VALUES(99,1,'A')"), "23503")
    db.query("INSERT INTO enrollment VALUES(NULL,1,'A')")
    statements = [sql for sql in re.sub(r"--[^\n]*", "", code_blocks(section)[2]).split(";") if sql.strip()]
    db.query(statements[0])
    check(section, "CHECK rejects negative", error_code(db, statements[1]), "23514")
    check(section, "CHECK accepts NULL", error_code(db, statements[2]), None)
    check(section, "CHECK rejects zero", error_code(db,"INSERT INTO product VALUES(3,0)"),"23514")
    db.query("CREATE TABLE pair_parent(a int,b int,PRIMARY KEY(a,b)); CREATE TABLE pair_child(a int,b int,FOREIGN KEY(a,b) REFERENCES pair_parent MATCH FULL)")
    check(section,"MATCH FULL rejects partly NULL key",error_code(db,"INSERT INTO pair_child VALUES(1,NULL)"),"23503")
    db.query("CREATE TABLE orders(id int PRIMARY KEY); CREATE TABLE order_item(id int REFERENCES orders ON DELETE CASCADE)")
    db.query("INSERT INTO orders VALUES(5); INSERT INTO order_item VALUES(5); DELETE FROM orders WHERE id=5")
    check(section, "cascade removes child", db.query("SELECT count(*) FROM order_item"), [["0"]])
    db.query("CREATE TABLE deferred_parent(id int PRIMARY KEY); CREATE TABLE deferred_child(id int REFERENCES deferred_parent DEFERRABLE INITIALLY DEFERRED)")
    db.query("BEGIN; INSERT INTO deferred_child VALUES(1); INSERT INTO deferred_parent VALUES(1); COMMIT")
    check(section, "deferred NO ACTION check", db.query("SELECT id FROM deferred_child"), [["1"]])


def query_examples(db):
    section = "dbms-introduction"
    schema(db, "intro")
    db.query("CREATE TABLE instructor(id int,name text,dept_name text); INSERT INTO instructor VALUES(1,'Asha','Comp. Sci.'),(2,'Ravi','History')")
    check(section, "actual SELECT example", db.query(code_blocks(section)[0]), [["Asha"]])
    db.query("INSERT INTO instructor VALUES(3,'Asha','Comp. Sci.')")
    check(section, "SQL projection keeps duplicates", db.query("SELECT name FROM instructor WHERE dept_name='Comp. Sci.'"), [["Asha"], ["Asha"]])
    check(section, "set projection removes duplicates", db.query("SELECT DISTINCT name FROM instructor WHERE dept_name='Comp. Sci.'"), [["Asha"]])

    section = "dbms-sql"
    schema(db, "sql")
    db.query("CREATE TABLE student(id int PRIMARY KEY,city text,marks int); INSERT INTO student VALUES(1,'Delhi',90),(2,'Delhi',70),(3,'Mumbai',95),(4,'Mumbai',92),(5,'Pune',60)")
    snippets = code_blocks(section)
    check(section, "actual grouping example", db.query(snippets[0]), [["Delhi", "2"], ["Mumbai", "2"]])
    check(section, "NULL equality", db.query("SELECT 1 WHERE NULL=NULL"), [])
    check(section, "IS NULL", db.query("SELECT 1 WHERE NULL IS NULL"), [["1"]])
    check(section, "NULL logic", db.query("SELECT true AND NULL,false AND NULL,true OR NULL,false OR NULL"), [[None, "f", "t", None]])
    check(section, "actual average query", sorted(db.query(snippets[2])), [["1", "90"], ["3", "95"], ["4", "92"]])
    check(section, "average arithmetic", db.query("SELECT round(avg(marks),1) FROM student"), [["81.4"]])
    db.query("CREATE TABLE customer(id int PRIMARY KEY,name text); INSERT INTO customer VALUES(1,'Alice'),(2,'Bob'),(3,'Carol'); CREATE TABLE orders(order_id int,customer_id int,product text); INSERT INTO orders VALUES(101,1,'Laptop'),(102,1,'Phone'),(103,2,'Headphones'),(104,NULL,'Keyboard')")
    for kind, count in [("INNER", "3"), ("LEFT", "4"), ("RIGHT", "4"), ("FULL", "5")]:
        check(section, f"{kind} join", db.query(f"SELECT count(*) FROM customer c {kind} JOIN orders o ON c.id=o.customer_id"), [[count]])
    check(section, "cross join", db.query("SELECT count(*) FROM customer CROSS JOIN orders"), [["12"]])
    check(section, "anti join", db.query("SELECT c.name FROM customer c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.order_id IS NULL"), [["Carol"]])
    check(section, "ON preserves unmatched", db.query("SELECT count(*) FROM customer c LEFT JOIN orders o ON c.id=o.customer_id AND o.product='Phone'"), [["3"]])
    check(section, "WHERE removes unmatched", db.query("SELECT count(*) FROM customer c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.product='Phone'"), [["1"]])
    check(section, "COUNT distinction", db.query("SELECT count(*),count(o.order_id) FROM customer c LEFT JOIN orders o ON c.id=o.customer_id WHERE c.id=3"), [["1", "0"]])
    db.query("CREATE TABLE a(v int); INSERT INTO a VALUES(1),(2),(3); CREATE TABLE b(v int); INSERT INTO b VALUES(2),(NULL)")
    check(section, "NOT IN with NULL", db.query("SELECT v FROM a WHERE v NOT IN(SELECT v FROM b)"), [])
    check(section, "NOT EXISTS", db.query("SELECT v FROM a WHERE NOT EXISTS(SELECT 1 FROM b WHERE b.v=a.v) ORDER BY v"), [["1"], ["3"]])
    check(section, "empty aggregate", db.query("SELECT count(*),sum(v) FROM a WHERE false"), [["0", None]])
    check(section, "UNION ALL multiplicity", db.query("SELECT count(*) FROM (VALUES('Alice'),('Bob'),('Bob') UNION ALL VALUES('Bob'),('Dev')) q"), [["5"]])
    check(section, "UNION deduplication", db.query("SELECT count(*) FROM (VALUES('Alice'),('Bob'),('Bob') UNION VALUES('Bob'),('Dev')) q"), [["3"]])
    db.query("CREATE TABLE emps(name text,dept text,salary int); INSERT INTO emps VALUES('Asha','dev',5000),('Ravi','dev',4000),('Meena','dev',6000),('Kiran','ops',3000),('Zoya','ops',3500)")
    check(section, "actual window example", db.query(snippets[3]), [["Meena", "dev", "6000", "1"], ["Asha", "dev", "5000", "2"], ["Ravi", "dev", "4000", "3"], ["Zoya", "ops", "3500", "1"], ["Kiran", "ops", "3000", "2"]])
    check(section, "running total", db.query("SELECT sum(salary) OVER(ORDER BY salary) FROM emps ORDER BY salary"), [[str(n)] for n in [3000,6500,10500,15500,21500]])
    check(section, "peer frame", db.query("SELECT sum(v) OVER(ORDER BY v) FROM (VALUES(1),(1),(2)) x(v) ORDER BY v"), [["2"],["2"],["4"]])
    check(section,"rank tie rules",db.query("SELECT row_number() OVER(ORDER BY v,id),rank() OVER(ORDER BY v),dense_rank() OVER(ORDER BY v) FROM (VALUES(1,1),(2,1),(3,2)) x(id,v) ORDER BY v,id"),[["1","1","1"],["2","1","1"],["3","3","2"]])
    check(section, "explicit ROWS frame", db.query("SELECT sum(v) OVER(ORDER BY v,id ROWS UNBOUNDED PRECEDING) FROM (VALUES(1,1),(2,1),(3,2)) x(id,v) ORDER BY v,id"), [["1"],["2"],["4"]])
    check(section, "window in WHERE rejected", error_code(db, "SELECT * FROM emps WHERE row_number() OVER(ORDER BY salary)=1"), "42P20")
    check(section, "CTE result", db.query("WITH high AS(SELECT * FROM student WHERE marks>=90) SELECT count(*) FROM high"), [["3"]])
    db.query("CREATE TABLE instructor(id int,name text,dept_name text,salary int); INSERT INTO instructor VALUES(1,'Asha','CS',100); CREATE VIEW faculty AS SELECT id,name,dept_name FROM instructor")
    check(section,"ordinary view projects columns",db.query("SELECT * FROM faculty"),[["1","Asha","CS"]])
    db.query("UPDATE instructor SET name='Ravi' WHERE id=1")
    check(section,"ordinary view follows visible base data",db.query("SELECT name FROM faculty"),[["Ravi"]])


def index_examples(db):
    section = "dbms-indexing-file-organization"
    schema(db, "index")
    db.query("CREATE TABLE student(roll_no int,marks int); INSERT INTO student VALUES(1,90),(2,70),(3,95),(4,92),(5,60)")
    snippets = code_blocks(section)
    db.query(snippets[0])
    check(section, "actual range example", db.query(snippets[1]), [["1","90"]])
    db.query("CREATE TABLE person(last_name text,first_name text,city text,active boolean); INSERT INTO person SELECT 'group'||(g%4),'name'||g,'city'||(g%10),g%2=0 FROM generate_series(1,50000)g")
    db.query(snippets[2])
    db.query("ANALYZE person")
    default_plan = json.loads(db.query("EXPLAIN(FORMAT JSON) SELECT first_name FROM person WHERE first_name='name4242'")[0][0])
    print("OBSERVED default later-column plan: " + json.dumps(default_plan[0]["Plan"], sort_keys=True))
    check(section, "later-column result", db.query("SELECT count(*) FROM person WHERE first_name='name4242'"), [["1"]])
    # The default choice is workload-dependent. Separately verify eligibility with scans discouraged.
    db.query("SET enable_seqscan=off; SET enable_bitmapscan=off")
    diagnostic = json.loads(db.query("EXPLAIN(FORMAT JSON) SELECT first_name FROM person WHERE first_name='name4242'")[0][0])[0]["Plan"]
    check(section, "later-column index eligibility", diagnostic.get("Index Name"), "idx_name")
    db.query("RESET enable_seqscan; RESET enable_bitmapscan")
    db.query("CREATE INDEX idx_lower ON person(lower(first_name)); CREATE INDEX idx_active ON person(first_name) WHERE active; CREATE INDEX idx_cover ON person(first_name) INCLUDE(city)")
    db.query("VACUUM ANALYZE person")
    check(section, "expression-index query", db.query("SELECT count(*) FROM person WHERE lower(first_name)='name4242'"), [["1"]])
    check(section, "partial-index predicate", db.query("SELECT count(*) FROM person WHERE first_name='name4242' AND active"), [["1"]])
    check(section, "covering-query result", db.query("SELECT city FROM person WHERE first_name='name4242'"), [["city2"]])
    db.query("CLUSTER person USING idx_name")
    check(section, "CLUSTER remembers chosen index", db.query("SELECT count(*) FROM pg_index WHERE indrelid='person'::regclass AND indisclustered"), [["1"]])
    check(section, "toy five-level minimum", 2*50**4, 12500000)


def transaction_examples(db, other):
    section = "dbms-transactions"
    name = schema(db, "transactions")
    other.query(f"SET search_path TO {name},public")
    check(section,"durable fixture fsync",db.query("SHOW fsync"),[["on"]])
    check(section,"durable fixture commit setting",db.query("SHOW synchronous_commit"),[["on"]])
    db.query("CREATE TABLE account(id text PRIMARY KEY,balance int); INSERT INTO account VALUES('A',100),('B',100)")
    db.query(code_blocks(section)[0])
    check(section, "actual transfer", db.query("SELECT balance FROM account ORDER BY id"), [["50"],["150"]])
    db.query("BEGIN; UPDATE account SET balance=0 WHERE id='A'; ROLLBACK")
    check(section, "rollback transfer", db.query("SELECT balance FROM account WHERE id='A'"), [["50"]])
    db.query("BEGIN; INSERT INTO account VALUES('C',1); SAVEPOINT optional_part")
    check(section, "savepoint statement error", error_code(db,"INSERT INTO account VALUES('C',2)"), "23505")
    check(section, "failed transaction cannot continue", error_code(db,"SELECT 1"), "25P02")
    db.query("ROLLBACK TO optional_part; RELEASE optional_part; COMMIT")
    check(section, "savepoint keeps earlier work", db.query("SELECT balance FROM account WHERE id='C'"), [["1"]])
    db.query("BEGIN; UPDATE account SET balance=9 WHERE id='A'")
    check(section, "other connection is not same transaction", other.query("SELECT balance FROM account WHERE id='A'"), [["50"]])
    db.query("ROLLBACK")

    section = "dbms-concurrency-control"
    db.query("UPDATE account SET balance=100 WHERE id='A'")
    stale_a = db.query("SELECT balance FROM account WHERE id='A'")[0][0]
    stale_b = other.query("SELECT balance FROM account WHERE id='A'")[0][0]
    db.query(f"UPDATE account SET balance={int(stale_a)+50} WHERE id='A'")
    other.query(f"UPDATE account SET balance={int(stale_b)+50} WHERE id='A'")
    check(section,"stale read-modify-write loses update",db.query("SELECT balance FROM account WHERE id='A'"),[["150"]])
    db.query("UPDATE account SET balance=100 WHERE id='A'; UPDATE account SET balance=balance+50 WHERE id='A'")
    other.query("UPDATE account SET balance=balance+50 WHERE id='A'")
    check(section,"atomic increment",db.query("SELECT balance FROM account WHERE id='A'"),[["200"]])
    db.query("BEGIN ISOLATION LEVEL READ COMMITTED; SELECT balance FROM account WHERE id='A'")
    other.query("UPDATE account SET balance=201 WHERE id='A'")
    check(section,"Read Committed re-read",db.query("SELECT balance FROM account WHERE id='A'"),[["201"]])
    db.query("ROLLBACK; BEGIN ISOLATION LEVEL REPEATABLE READ; SELECT balance FROM account WHERE id='A'")
    other.query("UPDATE account SET balance=202 WHERE id='A'")
    check(section,"Repeatable Read keeps snapshot",db.query("SELECT balance FROM account WHERE id='A'"),[["201"]])
    check(section,"Repeatable Read conflicting write",error_code(db,"UPDATE account SET balance=203 WHERE id='A'"),"40001")
    db.query("ROLLBACK")
    for level, expected in [("REPEATABLE READ",[None,None]),("SERIALIZABLE",[None,"40001"])]:
        db.query("UPDATE account SET balance=50 WHERE id IN('A','B')")
        db.query(f"BEGIN ISOLATION LEVEL {level}; SELECT sum(balance) FROM account WHERE id IN('A','B')")
        other.query(f"BEGIN ISOLATION LEVEL {level}; SELECT sum(balance) FROM account WHERE id IN('A','B')")
        db.query("UPDATE account SET balance=balance-80 WHERE id='A'")
        other.query("UPDATE account SET balance=balance-80 WHERE id='B'")
        codes = [error_code(db,"COMMIT"),error_code(other,"COMMIT")]
        check(section,level+" write-skew commit outcomes",sorted(codes,key=lambda v:v or ''),expected)
        if level=="REPEATABLE READ": check(section,"write skew total",db.query("SELECT sum(balance) FROM account WHERE id IN('A','B')"),[["-60"]])
    db.query("BEGIN; SELECT * FROM account WHERE id='A' FOR UPDATE")
    check(section,"ordinary read with row lock",other.query("SELECT count(*) FROM account WHERE id='A'"),[["1"]])
    check(section,"conflicting writer waits",error_code(other,"UPDATE account SET balance=0 WHERE id='A'"),"55P03")
    db.query("ROLLBACK; CREATE TABLE versioned(id int PRIMARY KEY,value text,version int); INSERT INTO versioned VALUES(1,'old',1)")
    check(section,"optimistic update winner",db.query("UPDATE versioned SET value='new',version=version+1 WHERE id=1 AND version=1 RETURNING version"),[["2"]])
    check(section,"optimistic stale update",other.query("UPDATE versioned SET value='stale',version=version+1 WHERE id=1 AND version=1 RETURNING version"),[])
    # Make a genuine cycle, waiting for the first lock request rather than sleeping blindly.
    db.query("SET application_name='phase31_lock_a'; SET deadlock_timeout='100ms'; SET lock_timeout='4s'; BEGIN; UPDATE account SET balance=1 WHERE id='A'")
    other.query("SET deadlock_timeout='100ms'; SET lock_timeout='4s'; BEGIN; UPDATE account SET balance=1 WHERE id='B'")
    monitor = Session(db.library)
    try:
        with ThreadPoolExecutor(max_workers=1) as pool:
            waiting = pool.submit(error_code, db, "UPDATE account SET balance=1 WHERE id='B'")
            deadline = monotonic()+1.5
            while monotonic()<deadline:
                if monitor.query("SELECT count(*) FROM pg_stat_activity WHERE application_name='phase31_lock_a' AND wait_event_type='Lock'")==[["1"]]: break
                sleep(0.01)
            code_b = error_code(other,"UPDATE account SET balance=1 WHERE id='A'")
            code_a = waiting.result(timeout=6)
            check(section,"deadlock victim",sorted([code_a,code_b],key=lambda v:v or ''),[None,"40P01"])
    finally:
        db.query("ROLLBACK"); other.query("ROLLBACK"); monitor.close()


def design_examples(db):
    section = "dbms-normalization"
    schema(db,"design")
    db.query("CREATE TABLE employee(id int PRIMARY KEY,name text,city text); INSERT INTO employee VALUES(1,'Asha','Pune'),(2,'Asha','Delhi')")
    check(section,"lossy name split invents rows",db.query("SELECT count(*) FROM (SELECT id,name FROM employee) a JOIN (SELECT name,city FROM employee) b USING(name)"),[["4"]])
    check(section,"lossless ID split",db.query("SELECT count(*) FROM (SELECT id,name FROM employee) a JOIN (SELECT id,city FROM employee) b USING(id)"),[["2"]])
    db.query("CREATE MATERIALIZED VIEW city_totals AS SELECT city,count(*) AS n FROM employee GROUP BY city")
    db.query("INSERT INTO employee VALUES(3,'Ravi','Pune')")
    check(section,"materialized result before refresh",db.query("SELECT n FROM city_totals WHERE city='Pune'"),[["1"]])
    db.query("REFRESH MATERIALIZED VIEW city_totals")
    check(section,"materialized result after refresh",db.query("SELECT n FROM city_totals WHERE city='Pune'"),[["2"]])
    section = "dbms-advanced-concepts"
    db.query("CREATE TABLE tenk1(unique1 int PRIMARY KEY); INSERT INTO tenk1 SELECT generate_series(1,10000); ANALYZE tenk1")
    plan = db.query(code_blocks(section)[0])
    check(section,"EXPLAIN returns a plan",bool(plan),True)
    db.query("EXPLAIN ANALYZE UPDATE tenk1 SET unique1=20000 WHERE unique1=10000")
    check(section,"EXPLAIN ANALYZE executes writes",db.query("SELECT count(*) FROM tenk1 WHERE unique1=20000"),[["1"]])
    db.query("UPDATE tenk1 SET unique1=30000 WHERE unique1=20000")
    db.query("VACUUM ANALYZE tenk1")
    check(section,"vacuum preserves current rows",db.query("SELECT count(*),max(unique1) FROM tenk1"),[["10000","30000"]])
    check(section,"cost illustration arithmetic",345*1.0+10000*0.01,445.0)
    check(section,"nested-loop block arithmetic",5000*400+100,2000100)
    check(section,"outer-fits block arithmetic",100+400,500)
    check(section,"hash routing example",[7%3,9%3],[1,0])
    check(section,"range routing example",[sum(value>=edge for edge in [5,11]) for value in [2,8,20]],[0,1,2])


def closure(attributes, dependencies):
    result = set(attributes)
    while True:
        before = set(result)
        for left,right in dependencies:
            if set(left)<=result: result.update(right)
        if result==before: return result


def theory_examples():
    section = "dbms-functional-dependency"
    dependencies = [("A","B"),("B","C"),("CD","E")]
    check(section,"AD closure",''.join(sorted(closure("AD",dependencies))),"ABCDE")
    check(section,"A closure",''.join(sorted(closure("A",dependencies))),"ABC")
    check(section,"D closure",''.join(sorted(closure("D",dependencies))),"D")
    check(section,"AB does not imply A",closure("A",[("AB","C")]),{"A"})
    for attributes in [set(combo) for size in range(4) for combo in itertools.combinations("ABC",size)]:
        check(section,"canonical-cover equivalence "+''.join(sorted(attributes)),closure(attributes,[("A","B"),("B","C"),("A","C")]),closure(attributes,[("A","B"),("B","C")]))
    columns = set("STU")
    fds = [("T","U"),("SU","T")]
    superkeys = [set(c) for size in range(4) for c in itertools.combinations("STU",size) if closure(c,fds)==columns]
    keys = [key for key in superkeys if not any(other<key for other in superkeys)]
    check("dbms-normalization","advising candidate keys",sorted(''.join(sorted(key)) for key in keys),["ST","SU"])
    check("dbms-normalization","BCNF violation",closure("T",fds)==columns,False)
    check("dbms-normalization","3NF prime RHS",all(set(right)<=set().union(*keys) for _,right in fds),True)
    def acyclic(schedule):
        edges = {(a[1],b[1]) for i,a in enumerate(schedule) for b in schedule[i+1:] if a[1]!=b[1] and a[2]==b[2] and 'W' in (a[0],b[0])}
        nodes = {operation[1] for operation in schedule}
        while nodes:
            roots = {node for node in nodes if not any(target==node and source in nodes for source,target in edges)}
            if not roots: return False
            nodes-=roots
        return True
    serializable = [('R',1,'A'),('W',1,'A'),('R',2,'A'),('W',2,'A'),('R',1,'B'),('W',1,'B'),('R',2,'B'),('W',2,'B')]
    cycle = [('R',1,'A'),('R',2,'A'),('W',1,'A'),('W',2,'A')]
    check("dbms-transactions","acyclic schedule",acyclic(serializable),True)
    check("dbms-transactions","cyclic schedule",acyclic(cycle),False)


def recovery_example(library, binaries, db, other):
    # This intentionally crashes ONLY the verified scratch cluster. It is not a power-loss test.
    name = schema(db, "recovery")
    db.query("CREATE TABLE wal_probe(id int PRIMARY KEY); INSERT INTO wal_probe VALUES(1)")
    writer = Session(library)
    writer.query(f"SET search_path TO {name},public; BEGIN; INSERT INTO wal_probe VALUES(2)")
    db.close()
    other.close()
    cluster = ROOT / '.tmp/phase31/pgdata'
    control = binaries / ('pg_ctl.exe' if os.name=='nt' else 'pg_ctl')
    # A regular file avoids waiting for a Windows background server to close an inherited PIPE.
    with (ROOT/'.tmp/phase31/control.log').open('a',encoding='utf-8') as output:
        try:
            subprocess.run([str(control),'-D',str(cluster),'-m','immediate','-w','stop'],check=True,stdout=output,stderr=subprocess.STDOUT,timeout=20)
        finally:
            writer.close()
            subprocess.run([str(control),'-D',str(cluster),'-l',str(ROOT/'.tmp/phase31/postgres.log'),'-o','-h 127.0.0.1 -p 54329','-w','start'],check=True,stdout=output,stderr=subprocess.STDOUT,timeout=20)
    probe = Session(library)
    try:
        check('dbms-transactions','process recovery keeps commit, removes uncommitted row',probe.query(f'SELECT id FROM {name}.wal_probe ORDER BY id'),[['1']])
    finally:
        probe.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pg-bin',type=Path,required=True)
    parser.add_argument('--restart-check',action='store_true',help='Crash/restart the verified disposable cluster to check recovery')
    args = parser.parse_args()
    library, directory_handle = load_libpq(args.pg_bin.resolve())
    db,other = Session(library),Session(library)
    try:
        actual = os.path.normcase(os.path.realpath(db.query('SHOW data_directory')[0][0]))
        expected = os.path.normcase(os.path.realpath(ROOT/'.tmp/phase31/pgdata'))
        assert actual==expected, 'Refusing a cluster outside the owned scratch directory'
        version = db.query('SHOW server_version')[0][0]
        assert version.startswith('18.'), 'This check targets PostgreSQL 18'
        print('Runtime: PostgreSQL '+version+'; synthetic loopback database; libpq + Python standard library')
        constraint_examples(db)
        query_examples(db)
        index_examples(db)
        transaction_examples(db,other)
        design_examples(db)
        theory_examples()
        if args.restart_check: recovery_example(library,args.pg_bin.resolve(),db,other)
    finally:
        db.close(); other.close()
        if directory_handle: directory_handle.close()
    print('SUMMARY '+json.dumps({'checks':len(RESULTS),'passed':len(RESULTS),'limits':'No MySQL, replication-cluster or power-loss test; conceptual source checks are separate.'}))


if __name__=='__main__':
    main()

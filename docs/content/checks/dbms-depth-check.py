"""Run the applied DBMS lessons against the retained, disposable local cluster.

python docs/content/checks/dbms-depth-check.py --pg-bin .tmp/phase31/runtime/pgsql/bin
Uses the existing libpq wrapper, fixed synthetic database and no application .env.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import importlib.util
import json
from pathlib import Path
import re
from time import monotonic, sleep
import uuid

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("dbms_examples", Path(__file__).with_name("dbms-check.py"))
examples = importlib.util.module_from_spec(spec)
spec.loader.exec_module(examples)
passed = 0


def check(label, actual, expected):
    global passed
    assert actual == expected, f"{label}: {actual!r} != {expected!r}"
    passed += 1
    print(f"PASS {label}: {actual!r}", flush=True)


def lesson_sql(section, marker):
    text = (ROOT / f"server/src/modules/notes/content/dbms/{section}.md").read_text(encoding="utf-8")
    blocks = re.findall(r"```sql\n(.*?)```", text, re.S)
    matches = [block for block in blocks if marker in block]
    assert len(matches) == 1, f"Ambiguous lesson code: {marker}"
    return matches[0]


def nodes(plan):
    yield plan
    for child in plan.get("Plans", []):
        yield from nodes(child)


def plan_case(session):
    plans = []
    sql = lesson_sql("dbms-advanced-concepts", "CREATE TEMP TABLE depth_orders")
    for statement in sql.split(";"):
        if not statement.strip():
            continue
        result = session.query(statement)
        if statement.lstrip().startswith("EXPLAIN"):
            plans.append(json.loads(result[0][0])[0])
    check("both exact lesson plans executed", len(plans), 2)
    before, after = [list(nodes(plan["Plan"])) for plan in plans]
    check("initial fixture scans without a secondary index", any(n["Node Type"] == "Seq Scan" for n in before), True)
    check("initial fixture sorts", any(n["Node Type"] == "Sort" for n in before), True)
    check("indexed fixture uses the new index", any(n.get("Index Name") == "depth_recent_orders" for n in after), True)
    check("indexed fixture supplies ordering", any(n["Node Type"] == "Sort" for n in after), False)
    result = session.query("SELECT id FROM depth_orders WHERE customer_id=42 AND status='paid' ORDER BY created_at DESC,id DESC LIMIT 5")
    expected = [[str(n)] for n in sorted((n for n in range(1, 100001) if n % 1000 == 42 and n % 3 == 0), reverse=True)[:5]]
    check("query result agrees with independent integer filtering", result, expected)
    check("published expected order", result, [[str(n)] for n in [99042, 96042, 93042, 90042, 87042]])
    # Keep complete measured plans for inspection; timing is never a pass threshold.
    scratch = ROOT / ".tmp/phase3-depth"
    scratch.mkdir(parents=True, exist_ok=True)
    (scratch / "dbms-depth-plans.json").write_text(json.dumps(plans, indent=2), encoding="utf-8")
    for label, plan in zip(["before", "after"], plans):
        summary = [(n["Node Type"], n["Actual Rows"], n["Actual Loops"]) for n in nodes(plan["Plan"])]
        print(f"OBSERVED {label}: nodes/rows/loops={summary}; execution_ms={plan['Execution Time']}; local_hits={plan['Plan'].get('Local Hit Blocks', 0)}; local_reads={plan['Plan'].get('Local Read Blocks', 0)}")


def ranking_case(session):
    results = []
    sql = lesson_sql("dbms-sql", "CREATE TEMP TABLE depth_employees")
    for statement in sql.split(";"):
        if statement.strip():
            result = session.query(statement)
            if statement.lstrip().startswith("WITH"):
                results.append(result)
    check("exact top-two rows", results[0], [[str(n)] for n in [1, 2, 5, 6]])
    check("top-two distinct salary levels", results[1], [[str(n)] for n in [1, 2, 3, 5, 6]])
    session.query("INSERT INTO depth_employees VALUES (7,'dev',90),(8,'qa',50)")
    queries = [statement for statement in sql.split(";") if statement.lstrip().startswith("WITH")]
    check("fresh tie and one-person department: exact rows", session.query(queries[0]), [[str(n)] for n in [1, 2, 5, 6, 8]])
    check("fresh tie and one-person department: salary levels", session.query(queries[1]), [[str(n)] for n in [1, 2, 3, 7, 5, 6, 8]])
    check("rank leaves a gap after the first tie", session.query(queries[1].replace("dense_rank()", "rank()")), [[str(n)] for n in [1, 2, 5, 6, 8]])


def stock_case(first, second):
    schema = "depth_" + uuid.uuid4().hex
    first.query(f"CREATE SCHEMA {schema}; SET search_path TO {schema}")
    second.query(f"SET search_path TO {schema}")
    first.query("CREATE TABLE depth_inventory(sku text PRIMARY KEY,quantity int CHECK(quantity>=0)); INSERT INTO depth_inventory VALUES ('book',1)")
    second_pid = int(second.query("SELECT pg_backend_pid()")[0][0])
    update = lesson_sql("dbms-concurrency-control", "UPDATE depth_inventory")
    for commit_first in [True, False]:
        first.query("UPDATE depth_inventory SET quantity=1")
        first.query("BEGIN")
        second.query("BEGIN; SET LOCAL lock_timeout='5s'")
        check("first buyer reserves", first.query(update), [["0"]])
        with ThreadPoolExecutor(max_workers=1) as pool:
            waiting = pool.submit(second.query, update)
            try:
                deadline = monotonic() + 3
                while monotonic() < deadline:
                    blocked = first.query(f"SELECT cardinality(pg_blocking_pids({second_pid}))")[0][0]
                    if blocked != "0":
                        break
                    sleep(0.01)
                check("second owned session is actually blocked", blocked != "0", True)
            finally:
                first.query("COMMIT" if commit_first else "ROLLBACK")
            check("waiting buyer outcome", waiting.result(timeout=6), [] if commit_first else [["0"]])
        second.query("COMMIT")
        check("stock never oversold", first.query("SELECT quantity FROM depth_inventory"), [["0"]])
    print(f"Synthetic schema retained: {schema}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--pg-bin", type=Path, required=True)
    args = parser.parse_args()
    library, dll_handle = examples.load_libpq(args.pg_bin.resolve())
    first, second = examples.Session(library), examples.Session(library)
    try:
        print("Runtime:", first.query("SHOW server_version")[0][0])
        check("fixed disposable database", first.query("SELECT current_database()")[0][0], "prepstack_phase31")
        plan_case(first)
        ranking_case(first)
        stock_case(first, second)
        print(f"PASS: {passed} DBMS applied-depth checks; no timing threshold, production connection or power-loss claim.")
    finally:
        first.close()
        second.close()
        if dll_handle:
            dll_handle.close()


if __name__ == "__main__":
    main()

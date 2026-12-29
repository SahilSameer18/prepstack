"""Check/export original SQL lessons using only a disposable PostgreSQL 18 cluster.

From the repository root, with the isolated cluster already running:
  python docs/content/checks/sql-learning.py --write
Omit --write to check generated-file parity offline. Add --run-sql to execute the
fixtures on the fixed isolated database. No app config or network service is read.
"""
import argparse
from collections import Counter
import ctypes
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import re
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[3]
FIXTURES = ROOT / "docs/content/sql/examples"
MODULES = ROOT / "client/src/data/sql/modules"
DSN = b"host=127.0.0.1 port=54339 dbname=prepstack_sql_learning user=prepstack_sql connect_timeout=5"
SETTINGS = "SET timezone='UTC'; SET datestyle='ISO, YMD'; SET intervalstyle='postgres'; SET extra_float_digits=1; SET statement_timeout='10s'; SET lock_timeout='2s'; SET client_min_messages=warning;"
REPORT = Path(__file__).with_name("sql-learning-output.txt")
DOWNLOAD = ROOT / "client/public/sql/downloads/prepstack-sql-lessons-v1.zip"

spec = importlib.util.spec_from_file_location("dbms_examples", Path(__file__).with_name("dbms-check.py"))
dbms = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dbms)


def require(condition, message):
    if not condition:
        raise AssertionError(message)


def json_bytes(value):
    return (json.dumps(value, indent=2, ensure_ascii=False) + "\n").encode("utf-8")


def rows_equal(actual, expected, policy, label):
    require(policy in ("ordered", "bag"), f"{label}: unknown comparison policy")
    for row in expected:
        require(isinstance(row, list) and all(v is None or isinstance(v, str) for v in row),
                f"{label}: expected cells must be strings or null")
    left, right = actual, expected
    if policy == "bag":
        left, right = Counter(map(tuple, actual)), Counter(map(tuple, expected))
    require(left == right, f"{label}: expected {expected!r}, got {actual!r}")


class Session:
    def __init__(self, library):
        self.library = library
        self.connection = library.PQconnectdb(DSN)
        if not self.connection or library.PQstatus(self.connection) != 0:
            if self.connection:
                library.PQfinish(self.connection)
            raise RuntimeError("Cannot connect to isolated SQL learning database at 127.0.0.1:54339")
        self.query(SETTINGS)

    def query(self, sql):
        result = self.library.PQexec(self.connection, sql.encode("utf-8"))
        require(bool(result), "libpq returned no result")
        try:
            if self.library.PQresultStatus(result) not in (1, 2):
                state = self.library.PQresultErrorField(result, ord("C")) or b"unknown"
                message = self.library.PQresultErrorMessage(result) or b"unknown error"
                raise dbms.DatabaseError(state.decode(), message.decode())
            count = self.library.PQnfields(result)
            columns = [self.library.PQfname(result, i).decode("utf-8") for i in range(count)]
            rows = [[None if self.library.PQgetisnull(result, r, c)
                     else self.library.PQgetvalue(result, r, c).decode("utf-8")
                     for c in range(count)] for r in range(self.library.PQntuples(result))]
            return columns, rows
        finally:
            self.library.PQclear(result)

    def close(self):
        self.library.PQfinish(self.connection)


def identifier(name):
    require(isinstance(name, str) and re.fullmatch(r"[a-z_][a-z_0-9]*", name),
            f"Unexpected teaching identifier: {name!r}")
    return '"' + name + '"'


def table_data(db, table, columns=None):
    quoted = identifier(table)
    if columns is None:
        columns = db.query(f"SELECT * FROM {quoted} LIMIT 0")[0]
    expressions = [f"{identifier(c)}::text AS {identifier(c)}" for c in columns]
    order = ", ".join(f"{i + 1} NULLS FIRST" for i in range(len(columns)))
    _, rows = db.query(f"SELECT {', '.join(expressions)} FROM {quoted} ORDER BY {order}")
    return {"title": table, "columns": columns, "rows": rows}


def inputs(db, case):
    if "inputTables" in case:
        for table in case["inputTables"]:
            match = re.match(r"[a-z_][a-z_0-9]*", table["title"])
            require(bool(match), f"{case['id']}: input title must start with its table name")
            actual = table_data(db, match[0], table["columns"])
            rows_equal(actual["rows"], table["rows"], "bag", case["id"] + "/input/" + table["title"])
        return case["inputTables"]
    return []


def statement(db, step, label, default_policy="ordered"):
    expected_error = step.get("expectedSqlState")
    try:
        columns, rows = db.query(step["sql"])
    except dbms.DatabaseError as error:
        require(error.code == expected_error,
                f"{label}: expected SQLSTATE {expected_error}, got {error.code}: {error}")
        return
    require(expected_error is None, f"{label}: expected SQLSTATE {expected_error}, query succeeded")
    if columns:
        require("columns" in step and "expected" in step, f"{label}: query result lacks a contract")
    if "columns" in step:
        require(columns == step["columns"], f"{label}: expected columns {step['columns']}, got {columns}")
    if "expected" in step:
        require(all(len(row) == len(columns) for row in step["expected"]), f"{label}: result width mismatch")
        rows_equal(rows, step["expected"], step.get("compare", default_policy), label)


def verify_case(library, source):
    db = Session(library)
    case = dict(source)
    try:
        if case.get("setup", "").strip():
            db.query(case["setup"])
        inputs(db, case)
        if "steps" in case:
            require("sql" not in case and case["steps"], f"{case['id']}: choose sql or steps")
            require(isinstance(case.get("displayStep"), int) and 0 <= case["displayStep"] < len(case["steps"]),
                    f"{case['id']}: invalid zero-based displayStep")
            for i, step in enumerate(case["steps"]):
                statement(db, step, f"{case['id']}/step-{i + 1}", case.get("compare", "ordered"))
        else:
            statement(db, case, case["id"])
        if "afterSql" in case:
            after_columns, after_rows = db.query(case["afterSql"])
            require("afterExpected" in case, f"{case['id']}: afterSql needs afterExpected")
            require(all(len(row) == len(after_columns) for row in case["afterExpected"]),
                    f"{case['id']}: after-result width mismatch")
            if "afterColumns" in case:
                require(after_columns == case["afterColumns"], f"{case['id']}: after-column mismatch")
            rows_equal(after_rows, case["afterExpected"], case.get("afterCompare", "ordered"), case["id"] + "/after")
        return case
    finally:
        db.close()


def shared_notes(modules):
    # Pure content loaders only: no app bootstrap, .env, database or provider modules.
    script = r"""
const dbms = require('./server/src/modules/notes/content/dbms');
const catalog = require('./server/src/modules/learning/topicCatalog.json');
const refs = JSON.parse(process.argv[1]);
const result = {};
for (const id of refs) {
  const group = catalog.sections.find(s => s.subject === 'dbms' && s.topics.some(t => t.id === id));
  if (!group) throw new Error('Unknown DBMS reference: ' + id);
  const permanent = group.topics.find(t => t.id === id);
  const section = dbms.sections.find(s => s.id === group.id);
  const topic = section?.topics[permanent.legacyIndex];
  if (!topic || topic.name !== permanent.name || !topic.definition || !topic.why) throw new Error('Stale topic mapping: ' + id);
  result[id] = {id, title: topic.name, definition: topic.definition, why: topic.why,
    sourcePath: 'server/src/modules/notes/content/dbms/' + group.id + '.md'};
}
process.stdout.write(JSON.stringify(result));
"""
    refs = sorted({ref for module in modules for ref in module["coreRefs"]})
    output = subprocess.run(["node", "-e", script, json.dumps(refs)], cwd=ROOT, check=True,
                            capture_output=True, encoding="utf-8")
    return json.loads(output.stdout)


def validate_content(modules, examples, notes):
    require(len(modules) == 14, "Expected fourteen lesson modules")
    slugs = {module["slug"] for module in modules}
    require(len(slugs) == len(modules), "Duplicate module slug")
    require(sorted(module["order"] for module in modules) == list(range(1, 15)), "Module orders must be 1..14")
    referenced = {"sql-overview-customer-orders"}
    for module in modules:
        require(module["id"] == "sql-module-" + module["slug"], "Module identity mismatch")
        require(all(p in slugs for p in module["prerequisites"]), f"{module['slug']}: unknown prerequisite")
        require(all(ref in notes for ref in module["coreRefs"]), f"{module['slug']}: unknown core reference")
        section_ids = [s["id"] for s in module["sections"]]
        require(len(section_ids) == len(set(section_ids)), f"{module['slug']}: duplicate section IDs")
        for section in module["sections"]:
            if "caseId" in section:
                require(section["caseId"] in examples, f"{module['slug']}: unknown case {section['caseId']}")
                referenced.add(section["caseId"])
    require(referenced == set(examples), "Unreferenced examples: " + str(sorted(set(examples) - referenced)))
    for case in examples.values():
        require(isinstance(case.get("setup"), str), f"{case['id']}: missing setup string")
        require(("sql" in case) != ("steps" in case), f"{case['id']}: choose sql or steps")
        for step in case.get("steps", [case]):
            require(isinstance(step.get("sql"), str) and step["sql"].strip(), f"{case['id']}: empty SQL")
            require(step.get("compare", "ordered") in ("ordered", "bag"), f"{case['id']}: unknown comparison policy")
            if "expectedSqlState" in step:
                require(bool(re.fullmatch(r"[0-9A-Z]{5}", step["expectedSqlState"])), f"{case['id']}: invalid SQLSTATE")
            if "expected" in step:
                columns = step.get("columns", [])
                for row in step["expected"]:
                    require(len(row) == len(columns) and all(v is None or isinstance(v, str) for v in row),
                            f"{case['id']}: expected output needs matching columns and string/null cells")
        if "steps" in case:
            index = case.get("displayStep")
            require(isinstance(index, int) and 0 <= index < len(case["steps"]), f"{case['id']}: invalid displayStep")
            require("columns" in case["steps"][index], f"{case['id']}: displayStep must select a result")


def preservation():
    baseline = json.loads((ROOT / "docs/research/data/sql-phase50-baseline.json").read_text(encoding="utf-8"))
    exceptions = {"client/src/app.routes.jsx", "client/src/data/destinations.js"}
    preserved = 0
    additive_manifests = 0
    for name, expected in baseline["protectedFiles"].items():
        if name in exceptions:
            continue  # The owner approved these two navigation changes for this implementation.
        content = (ROOT / name).read_bytes()
        if name == 'server/src/modules/knowledge/knowledge-manifest.json' and hashlib.sha256(content).hexdigest() != expected:
            # Phase 5.4 appends SQL teaching. Reconstruct and hash the exact old
            # manifest; an altered/deleted legacy ID must still fail this guard.
            manifest = json.loads(content)
            require(manifest['totalChunks'] == len(manifest['chunkIds']), 'Knowledge count mismatch')
            original_ids = [identity for identity in manifest['chunkIds'] if not identity.startswith('sql:')]
            original = {**manifest, 'totalChunks': len(original_ids), 'chunkIds': original_ids}
            require(hashlib.sha256(json_bytes(original)).hexdigest() == expected, 'Legacy Knowledge manifest changed')
            additive_manifests += 1
            continue
        require(hashlib.sha256(content).hexdigest() == expected,
                "Protected Phase 5.0 file changed: " + name)
        preserved += 1
    return (f"PASS {preserved} protected Phase 5.0 files byte-exact; {additive_manifests} additive SQL manifests retain the exact old IDs; "
            "only routes/destinations excluded as approved.")


def binding_lines(notes):
    def digest(paths):
        manifest = "".join(str(path.relative_to(ROOT)).replace('\\', '/') + ":" +
                           hashlib.sha256(path.read_bytes()).hexdigest() + "\n" for path in sorted(paths))
        return hashlib.sha256(manifest.encode("utf-8")).hexdigest()
    groups = {
        "Fixtures": list(FIXTURES.glob("*.json")),
        "Modules": list(MODULES.glob("*.json")),
        "Canonical Notes sources": [ROOT / name for name in sorted({note["sourcePath"] for note in notes.values()})],
        "Research source notes": [ROOT / "docs/content/source-notes/sql-phase50.md"],
        "Verifier source": [Path(__file__), Path(__file__).with_name("dbms-check.py")],
        "Generated JSON": [ROOT / "client/src/data/sql/examples.json", ROOT / "client/src/data/sql/sharedNotes.json"],
        "Download ZIP": [DOWNLOAD],
    }
    return [f"BIND {label} SHA256: {digest(paths)}" for label, paths in groups.items()]


def case_script(case):
    parts = ["-- Original worked example: " + case["title"], "-- Assumed synthetic data; disposable PostgreSQL 18 database only.",
             "\\set ON_ERROR_STOP on", SETTINGS, case.get("setup", "")]
    for step in case.get("steps", [case]):
        if "expectedSqlState" in step:
            parts += ["-- Expected SQLSTATE " + step["expectedSqlState"] + "; inspect this error and continue.",
                      "\\set ON_ERROR_STOP off", step["sql"], "\\set ON_ERROR_STOP on"]
        else:
            parts.append(step["sql"])
    if "afterSql" in case:
        parts.append(case["afterSql"])
    return "\n\n".join(p for p in parts if p) + "\n"


def download_bytes(examples):
    readme = """# PrepStack SQL worked examples v1

These original, assumed-data examples accompany the fourteen lessons. They are
worked references, not the separate 25-exercise practice collection or a grader.
Reading the lessons needs no installation. To execute examples locally, install
PostgreSQL 18 and use a new disposable database containing no application data.
They were checked locally with PostgreSQL 18.7; results use UTC and ISO dates.

1. Create a disposable database: createdb prepstack_sql_sandbox
2. From this extracted folder run ONE case in ONE fresh psql connection:
   psql -X -d prepstack_sql_sandbox -f examples/m01-select-normal.sql
3. Compare every output row/column, duplicate count and NULL with its expected
   JSON in expected/. ordered means row order matters; bag ignores order only.
   psql's blank cell is NULL by default; use \\pset null '[NULL]' if helpful.

Do not split setup and query across separate psql calls: TEMP tables and
transaction steps belong to the same connection. Do not wrap scripts in an
extra transaction. A few boundary examples intentionally produce an error;
their expected SQLSTATE is marked inline and in expected/. These scripts allow
only that step to continue, so the following ROLLBACK/recovery steps can run.
Inspect the error code with psql's \\set VERBOSITY verbose when desired.

All files are original PrepStack teaching material. Technical references and
the independent-review status remain in the lessons. These examples establish
small-fixture behavior, not production speed, independent ability or concurrent
session outcomes. Use the separately recorded two-session checks for concurrency.
Nothing connects to an application database, uploads work or saves progress.
"""
    files = {"README.md": readme.encode("utf-8")}
    for case_id, case in examples.items():
        files[f"examples/{case_id}.sql"] = case_script(case).encode("utf-8")
        # Keep every step's contract, expected errors and resulting-state checks together.
        files[f"expected/{case_id}.json"] = json_bytes({key: value for key, value in case.items()
            if key in ("id", "title", "columns", "expected", "compare", "expectedSqlState", "steps", "displayStep", "afterExpected", "afterColumns", "afterCompare")})
    result = io.BytesIO()
    with zipfile.ZipFile(result, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(name, date_time=(2026, 12, 29, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = 0o644 << 16
            archive.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    return result.getvalue()


def artifact(path, data, write):
    if write:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    else:
        require(path.is_file() and path.read_bytes() == data, f"Generated artifact is stale: {path.relative_to(ROOT)} (run --write)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="write exports, ZIP and verification report")
    parser.add_argument("--run-sql", action="store_true", help="execute fixtures against the fixed disposable database")
    parser.add_argument("--pg-bin", type=Path, default=ROOT / ".tmp/phase31/runtime/pgsql/bin")
    args = parser.parse_args()
    if args.run_sql:
        library, dll_handle = dbms.load_libpq(args.pg_bin.resolve())
        library.PQfname.restype = ctypes.c_char_p
        library.PQfname.argtypes = [ctypes.c_void_p, ctypes.c_int]
        db = Session(library)
        try:
            version = db.query("SHOW server_version")[1][0][0]
            require(version.startswith("18."), f"Expected PostgreSQL 18, got {version}")
            identity = db.query("SELECT current_database(),current_user,host(inet_server_addr()),inet_server_port()::text")[1]
            require(identity == [["prepstack_sql_learning", "prepstack_sql", "127.0.0.1", "54339"]], "Unexpected database identity")
            locale = db.query("SELECT current_setting('server_encoding'), datcollate, datctype FROM pg_database WHERE datname=current_database()")[1][0]
        finally:
            db.close()
    modules = sorted((json.loads(p.read_text(encoding="utf-8")) for p in MODULES.glob("*.json")), key=lambda m: m["order"])
    sources, errors, lines = {}, [], []
    for path in sorted(FIXTURES.glob("*.json")):
        for case in json.loads(path.read_text(encoding="utf-8")):
            require(case["id"] not in sources and re.fullmatch(r"[a-z0-9-]+", case["id"]), "Duplicate/unsafe case ID")
            sources[case["id"]] = case
    examples = dict(sorted(sources.items()))
    if args.run_sql:
        for case_id, case in examples.items():
            try:
                verify_case(library, case)
                lines.append("PASS " + case_id)
            except (AssertionError, dbms.DatabaseError) as error:
                errors.append(case_id + ": " + str(error))
                lines.append("FAIL " + errors[-1])
        print("\n".join(lines))
        require(not errors, f"{len(errors)} SQL fixture(s) failed")
    notes = shared_notes(modules)
    validate_content(modules, examples, notes)
    protected = preservation()
    zip_data = download_bytes(examples)
    outputs = {ROOT / "client/src/data/sql/examples.json": json_bytes(examples),
               ROOT / "client/src/data/sql/sharedNotes.json": json_bytes(notes), DOWNLOAD: zip_data}
    for path, data in outputs.items():
        artifact(path, data, args.write)
    if args.run_sql:
        digest = hashlib.sha256((args.pg_bin.resolve() / "postgres.exe").read_bytes()).hexdigest()
        report = [f"PostgreSQL {version}; disposable fixed loopback database verified.",
              f"Encoding/collation/ctype: {', '.join(locale)}; sessions UTC, ISO YMD, postgres intervals.",
              f"postgres.exe SHA256: {digest}", "", *lines, "",
              f"PASS {len(modules)} module contracts; {len(notes)} stable shared Notes references.",
              f"PASS {len(examples)} independent SQL cases, declared input tables, result columns/rows, SQLSTATE and after-state contracts.",
              f"Download SHA256: {hashlib.sha256(zip_data).hexdigest()}",
              protected, *binding_lines(notes),
              "Generated JSON and deterministic ZIP checked byte-for-byte when run without --write.",
              "Limits: no browser/full-suite, real learner, independent review, production-speed or multi-session claim in this report."]
        artifact(REPORT, ("\n".join(report) + "\n").encode("utf-8"), args.write)
    elif not args.write:
        evidence = REPORT.read_text(encoding="utf-8")
        for line in [protected, *binding_lines(notes)]:
            require(line in evidence, "Saved SQL execution evidence has stale/missing binding: " + line)
    print(f"PASS {len(modules)} modules / {len(examples)} fixture contracts; generated artifacts {'written' if args.write else 'match'}" + ("; SQL executed" if args.run_sql else "; offline only"))


if __name__ == "__main__":
    try:
        main()
    except (AssertionError, RuntimeError, subprocess.CalledProcessError) as error:
        print(f"FAIL {error}", file=sys.stderr)
        sys.exit(1)

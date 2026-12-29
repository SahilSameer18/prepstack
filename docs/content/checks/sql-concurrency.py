"""Controlled PostgreSQL 18 SQL lesson evidence on a disposable loopback database.

Run: python docs/content/checks/sql-concurrency.py --pg-bin .tmp/phase31/runtime/pgsql/bin
Only this script's unique schema is created/removed. No application data or env files.
Uses only the existing libpq ABI loader and Python standard library.
"""
import argparse
import importlib.util
import json
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import monotonic, sleep

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("dbms_loader", Path(__file__).with_name("dbms-check.py"))
loader = importlib.util.module_from_spec(spec)
spec.loader.exec_module(loader)
DSN = b"host=127.0.0.1 port=54339 dbname=prepstack_sql_learning user=prepstack_sql connect_timeout=5"


class SqlError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


class Session:
    def __init__(self, library):
        self.lib = library
        self.conn = library.PQconnectdb(DSN)
        if not self.conn or library.PQstatus(self.conn) != 0:
            message = library.PQerrorMessage(self.conn).decode() if self.conn else 'no connection handle'
            self.close()
            raise RuntimeError('Cannot connect to disposable SQL learning database: ' + message)
        self.query("SET timezone='UTC'; SET statement_timeout='8s'; SET lock_timeout='5s'; SET client_min_messages=warning")

    def query(self, sql):
        result = self.lib.PQexec(self.conn, sql.encode())
        if not result:
            raise RuntimeError("libpq returned no result")
        try:
            if self.lib.PQresultStatus(result) not in (1, 2):
                code = self.lib.PQresultErrorField(result, ord('C')) or b'unknown'
                raise SqlError(code.decode(), self.lib.PQresultErrorMessage(result).decode())
            return [[None if self.lib.PQgetisnull(result, r, c) else self.lib.PQgetvalue(result, r, c).decode()
                     for c in range(self.lib.PQnfields(result))] for r in range(self.lib.PQntuples(result))]
        finally:
            self.lib.PQclear(result)

    def close(self):
        if self.conn:
            self.lib.PQfinish(self.conn)
            self.conn = None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--pg-bin', type=Path, required=True)
    args = parser.parse_args()
    lib, dll_handle = loader.load_libpq(args.pg_bin.resolve())
    sessions = [Session(lib) for _ in range(3)]
    admin, a, b = sessions
    schema = 'sql_evidence_' + uuid.uuid4().hex[:12]
    report = {'scope': 'Synthetic local PostgreSQL only; no production workload or runtime guarantee.',
              'dsn': DSN.decode(), 'schema': schema, 'checks': [], 'plans': {}}

    def check(name, actual, expected):
        assert actual == expected, f'{name}: expected {expected!r}, got {actual!r}'
        report['checks'].append({'name': name, 'actual': actual, 'status': 'passed'})

    def expect_error(session, sql, code):
        try:
            session.query(sql)
        except SqlError as error:
            check(sql, error.code, code)
        else:
            raise AssertionError(f'Expected SQLSTATE {code}: {sql}')

    try:
        report['version'] = admin.query('SELECT version()')[0][0]
        admin.query(f'CREATE SCHEMA {schema}')
        for session in sessions:
            session.query(f'SET search_path TO {schema},pg_catalog')
        admin.query("CREATE TABLE orders(id int PRIMARY KEY,customer_id int,placed_at date,amount int); INSERT INTO orders SELECT n,n%1000,date '2026-01-01'+(n%365),n%100 FROM generate_series(1,30000) n; ANALYZE orders")
        target = "SELECT id,amount FROM orders WHERE customer_id=7 AND placed_at>=date '2026-02-01' ORDER BY id"
        before = admin.query(target)
        report['plans']['query'] = target
        report['plans']['assumptions'] = '30000 generated rows; customer_id=n%1000; placed_at=2026-01-01+n%365; fresh ANALYZE; default planner settings.'
        report['plans']['before'] = json.loads(admin.query('EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) ' + target)[0][0])
        admin.query('CREATE INDEX orders_customer_date ON orders(customer_id,placed_at); ANALYZE orders')
        report['plans']['after'] = json.loads(admin.query('EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) ' + target)[0][0])
        check('index preserves complete ordered result', admin.query(target), before)

        def nodes(plan):
            yield plan
            for child in plan.get('Plans', []):
                yield from nodes(child)

        before_nodes = list(nodes(report['plans']['before'][0]['Plan']))
        after_nodes = list(nodes(report['plans']['after'][0]['Plan']))
        check('unindexed customer predicate uses sequential scan on this fixture', any(n['Node Type'] == 'Seq Scan' for n in before_nodes), True)
        check('matching index participates on this fixture', any(n.get('Index Name') == 'orders_customer_date' for n in after_nodes), True)
        check('actual plan rows match query output', report['plans']['after'][0]['Plan']['Actual Rows'], len(before))

        admin.query('CREATE TABLE stock(id int PRIMARY KEY,quantity int CHECK(quantity>=0)); INSERT INTO stock VALUES(1,5)')
        a.query('BEGIN')
        check('A reserves 3 of 5', a.query('UPDATE stock SET quantity=quantity-3 WHERE id=1 AND quantity>=3 RETURNING quantity'), [['2']])
        bpid = int(b.query('SELECT pg_backend_pid()')[0][0])
        apid = int(a.query('SELECT pg_backend_pid()')[0][0])
        with ThreadPoolExecutor(max_workers=1) as pool:
            pending = pool.submit(b.query, 'UPDATE stock SET quantity=quantity-3 WHERE id=1 AND quantity>=3 RETURNING quantity')
            deadline = monotonic() + 4
            blocked = False
            while monotonic() < deadline:
                if admin.query(f'SELECT {apid}=ANY(pg_blocking_pids({bpid}))') == [['t']]:
                    blocked = True
                    break
                sleep(0.02)
            check('B is observed waiting for A, not merely submitted', blocked, True)
            a.query('COMMIT')
            check('B rechecks guard after A commits', pending.result(timeout=6), [])
        check('competing stock invariant', admin.query('SELECT quantity FROM stock'), [['2']])

        for isolation, initial, changed, expected in [('READ COMMITTED', 5, 8, 8), ('REPEATABLE READ', 8, 11, 8)]:
            admin.query(f'UPDATE stock SET quantity={initial}')
            a.query(f'BEGIN ISOLATION LEVEL {isolation}')
            check(isolation + ' first snapshot', a.query('SELECT quantity FROM stock'), [[str(initial)]])
            b.query(f'UPDATE stock SET quantity={changed}')
            check(isolation + ' after B committed', a.query('SELECT quantity FROM stock'), [[str(expected)]])
            a.query('ROLLBACK')

        a.query('BEGIN')
        a.query('UPDATE stock SET quantity=1 WHERE id=1')
        expect_error(a, 'UPDATE stock SET quantity=-1 WHERE id=1', '23514')
        a.query('ROLLBACK')
        check('failed transaction restores prior state', admin.query('SELECT quantity FROM stock'), [['11']])

        a.query('BEGIN')
        a.query('SELECT * FROM stock')
        b.query("SET lock_timeout='200ms'")
        expect_error(b, 'ALTER TABLE stock ADD COLUMN note text', '55P03')
        a.query('ROLLBACK')
        b.query('ALTER TABLE stock ADD COLUMN note text')
        check('migration can retry after blocker ends', b.query("SELECT count(*) FROM information_schema.columns WHERE table_schema=current_schema() AND table_name='stock' AND column_name='note'"), [['1']])

        admin.query("CREATE TABLE unique_build(id int PRIMARY KEY,label text); INSERT INTO unique_build VALUES(1,'same'),(2,'same')")
        expect_error(admin, 'CREATE UNIQUE INDEX CONCURRENTLY unique_build_label ON unique_build(label)', '23505')
        check('failed concurrent unique build leaves invalid index', admin.query("SELECT indisvalid::text FROM pg_index WHERE indexrelid='unique_build_label'::regclass"), [['false']])
        admin.query('DROP INDEX CONCURRENTLY unique_build_label')
        admin.query('DELETE FROM unique_build WHERE id=2')
        admin.query('CREATE UNIQUE INDEX CONCURRENTLY unique_build_label ON unique_build(label)')
        check('repaired concurrent unique build is valid', admin.query("SELECT indisvalid::text FROM pg_index WHERE indexrelid='unique_build_label'::regclass"), [['true']])
        report['status'] = 'passed'
    finally:
        for session in (a, b):
            try:
                session.query('ROLLBACK')
            except Exception:
                pass
        # The identifier is generated above, never supplied by a caller.
        admin.query(f'DROP SCHEMA IF EXISTS {schema} CASCADE')
        report['cleanup'] = 'Dropped only the generated schema.'
        for session in sessions:
            session.close()
    destination = Path(__file__).with_name('sql-concurrency-output.txt')
    destination.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    print(f"PASS {len(report['checks'])} controlled checks; actual plans and outcomes: {destination}")


if __name__ == '__main__':
    main()

"""Owned-session SQL practice evidence; synthetic PostgreSQL 18 only.

Run: python docs/content/checks/sql-practice-concurrency.py --pg-bin .tmp/phase31/runtime/pgsql/bin
The DSN is fixed to the dedicated learning database. No app config is loaded.
The existing lesson checker is imported only for its libpq connection helper;
its main() and its evidence output are never invoked or changed.
"""
import argparse
import hashlib
import importlib.util
import json
import uuid
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from time import monotonic, sleep

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
spec = importlib.util.spec_from_file_location('sql_lesson_connection', HERE / 'sql-concurrency.py')
connection = importlib.util.module_from_spec(spec)
spec.loader.exec_module(connection)
EXPECTED_DSN = b'host=127.0.0.1 port=54339 dbname=prepstack_sql_learning user=prepstack_sql connect_timeout=5'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pg-bin', type=Path, required=True)
    args = parser.parse_args()
    if connection.DSN != EXPECTED_DSN:
        raise RuntimeError('Refusing a connection helper with a different database target')
    lib, dll_handle = connection.loader.load_libpq(args.pg_bin.resolve())
    sessions = []
    schema = 'sql_practice_' + uuid.uuid4().hex[:16]
    created = False
    report = dict(scope='Synthetic local practice schedules, not production race or speed guarantees.',
                  checkedAt=datetime.now(timezone.utc).isoformat(), dsn=EXPECTED_DSN.decode(),
                  schema=schema, checks=[], schedules=[], plans={})
    advanced = sorted(path for path in (ROOT/'docs/content/sql/practice').glob('*.json')
                      if json.loads(path.read_text(encoding='utf-8'))['exercise']['order'] >= 18)
    report['sourceBindings'] = {
        path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
        for path in [Path(__file__).resolve(), *advanced]
    }
    report['primarySourcesReopened'] = sorted({source['url'] for path in advanced
        for source in json.loads(path.read_text(encoding='utf-8'))['exercise']['sources']})

    def check(name, actual, expected):
        if actual != expected:
            raise AssertionError(f'{name}: expected {expected!r}; actual {actual!r}')
        report['checks'].append(dict(name=name, actual=actual, expected=expected, status='passed'))

    def error(session, sql, code, label):
        try:
            session.query(sql)
        except connection.SqlError as exc:
            check(label, exc.code, code)
        else:
            raise AssertionError(f'{label}: SQLSTATE {code} was not raised')

    try:
        for _ in range(3):
            sessions.append(connection.Session(lib))
        admin, a, b = sessions
        report['version'] = admin.query('SELECT version()')[0][0]
        check('pinned major PostgreSQL version', admin.query("SELECT current_setting('server_version_num')::int/10000"), [['18']])
        admin.query(f'CREATE SCHEMA {schema}')
        created = True
        for session in sessions:
            session.query(f'SET search_path TO {schema},pg_catalog')
        apid = int(a.query('SELECT pg_backend_pid()')[0][0])
        bpid = int(b.query('SELECT pg_backend_pid()')[0][0])
        check('independent owned connections', apid != bpid, True)

        def while_blocked(name, sql, release, expected):
            # Only B is used from the worker thread. Every wait has a deadline;
            # the Session helper also sets server-side statement/lock timeouts.
            with ThreadPoolExecutor(max_workers=1) as pool:
                pending = pool.submit(b.query, sql)
                try:
                    deadline = monotonic()+3
                    observed = False
                    while monotonic() < deadline:
                        if admin.query(f'SELECT {apid}=ANY(pg_blocking_pids({bpid}))') == [['t']]:
                            observed = True
                            break
                        if pending.done():
                            break
                        sleep(0.02)
                    check(name+' observed B blocked by A', observed, True)
                finally:
                    # Always release A before joining B, even on an assertion failure.
                    a.query(release)
                actual = pending.result(timeout=6)
                check(name+' B returned rows', actual, expected)
                return actual

        admin.query('CREATE TABLE stock(sku text PRIMARY KEY,quantity int NOT NULL CHECK(quantity>=0)); INSERT INTO stock VALUES (\'pen\',5)')
        reserve = "UPDATE stock SET quantity=quantity-3 WHERE sku='pen' AND quantity>=3 RETURNING sku,quantity"
        a.query('BEGIN ISOLATION LEVEL READ COMMITTED')
        check('A21 A reserves three', a.query(reserve), [['pen','2']])
        while_blocked('A21 competing reservation', reserve, 'COMMIT', [])
        check('A21 final available units', admin.query('SELECT sku,quantity FROM stock'), [['pen','2']])
        report['schedules'].append(dict(exercise='A21',requirement='reserve',
            steps=['Start quantity 5','A BEGIN Read Committed','A reserves 3 and returns 2',
                   'B submits guarded reserve 3','Admin observes B blocked by A',
                   'A COMMIT','B returns zero rows','Final quantity 2']))

        admin.query('UPDATE stock SET quantity=5')
        release = "UPDATE stock SET quantity=quantity+3 WHERE sku='pen' RETURNING sku,quantity"
        a.query('BEGIN')
        check('A21 changed A releases three', a.query(release), [['pen','8']])
        while_blocked('A21 changed concurrent release', release, 'COMMIT', [['pen','11']])
        check('A21 changed final units include both releases', admin.query('SELECT quantity FROM stock'), [['11']])
        report['schedules'].append(dict(exercise='A21',requirement='changed release',
            steps=['Start quantity 5','A releases 3 and returns 8 inside BEGIN',
                   'B release waits; pg_blocking_pids confirms A','A COMMIT',
                   'B returns 11','Final quantity 11']))

        admin.query('UPDATE stock SET quantity=5')
        check('A21 wrong A cached read', a.query('SELECT quantity FROM stock'), [['5']])
        check('A21 wrong B cached read', b.query('SELECT quantity FROM stock'), [['5']])
        a.query('BEGIN')
        stale = "UPDATE stock SET quantity=2 WHERE sku='pen' RETURNING sku,quantity"
        check('A21 wrong A stale overwrite claims success', a.query(stale), [['pen','2']])
        while_blocked('A21 wrong stale overwrite', stale, 'COMMIT', [['pen','2']])
        check('A21 wrong two successes accounted for only one reservation', admin.query('SELECT quantity FROM stock'), [['2']])

        admin.query('CREATE TABLE report_totals(id int PRIMARY KEY,amount int NOT NULL); INSERT INTO report_totals VALUES (1,5),(2,7)')
        total = 'SELECT SUM(amount) AS total FROM report_totals'
        for isolation, wanted in [('READ COMMITTED','15'),('REPEATABLE READ','12')]:
            admin.query('UPDATE report_totals SET amount=5 WHERE id=1')
            a.query(f'BEGIN ISOLATION LEVEL {isolation} READ ONLY')
            first = a.query(total)
            check('A24 '+isolation+' first read', first, [['12']])
            check('A24 '+isolation+' B committed update', b.query('UPDATE report_totals SET amount=8 WHERE id=1 RETURNING id,amount'), [['1','8']])
            second = a.query(total)
            check('A24 '+isolation+' read after B commit', second, [[wanted]])
            a.query('COMMIT')
            check('A24 '+isolation+' next transaction sees writer', a.query(total), [['15']])
            report['schedules'].append(dict(exercise='A24',requirement=isolation,
                steps=['Reset total to 12',f'A BEGIN {isolation} READ ONLY',
                       'A first SELECT', 'B UPDATE amount=8 WHERE id=1 in autocommit',
                       'A second SELECT','A COMMIT','A new SELECT'],
                first=first,second=second,afterCommit=[['15']]))

        admin.query('UPDATE report_totals SET amount=5 WHERE id=1')
        a.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY')
        b.query('UPDATE report_totals SET amount=8 WHERE id=1')
        check('A24 BEGIN does not pin snapshot before first data read', a.query(total), [['15']])
        a.query('COMMIT')

        # A23 reads canonical SQL so evidence cannot silently drift from the exercise.
        packet = json.loads((ROOT/'docs/content/sql/practice/diagnose-slow-query.json').read_text(encoding='utf-8'))
        base = next(f for f in packet['fixtures'] if f['role']=='base')
        admin.query(base['setup'])
        query = base['sql']
        before = admin.query(query)
        check('A23 complete result before index', before, base['expected'])
        report['plans']['assumptions'] = packet['exercise']['assumptions']
        report['plans']['query'] = query
        report['plans']['before'] = json.loads(admin.query('EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) '+query)[0][0])
        admin.query('CREATE INDEX events_customer_id ON events(customer_id,id); ANALYZE events')
        report['plans']['after'] = json.loads(admin.query('EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) '+query)[0][0])
        check('A23 complete ordered result preserved', admin.query(query), before)
        check('A23 plan actual rows equal returned rows', report['plans']['after'][0]['Plan']['Actual Rows'], len(before))
        changed = next(f for f in packet['fixtures'] if f['role']=='changed')
        report['plans']['changed'] = json.loads(admin.query('EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) '+changed['sql'])[0][0])
        check('A23 changed LIMIT output', admin.query(changed['sql']), changed['expected'])
        # Node choice and timing are observations, never universal test contracts.
        report['plans']['interpretation'] = 'Compare Plan Rows with Actual Rows, scan and sort nodes, buffer blocks and timing. No fixed runtime threshold or forced node type.'

        admin.query("CREATE TABLE profiles(id int PRIMARY KEY,label text NOT NULL); INSERT INTO profiles VALUES (1,'Ada'),(2,'Lin')")
        a.query('BEGIN')
        a.query('SELECT id,label FROM profiles ORDER BY id')
        b.query('BEGIN')
        b.query("SET LOCAL lock_timeout='250ms'")
        error(b,'ALTER TABLE profiles ADD COLUMN display_name text','55P03','A25 bounded DDL wait reaches lock_timeout')
        error(b,'SELECT 1','25P02','A25 timeout leaves explicit transaction aborted')
        b.query('ROLLBACK')
        a.query('ROLLBACK')
        b.query("BEGIN; SET LOCAL lock_timeout='250ms'; ALTER TABLE profiles ADD COLUMN display_name text; COMMIT")
        check('A25 retry adds exactly one column', admin.query("SELECT count(*) FROM information_schema.columns WHERE table_schema=current_schema() AND table_name='profiles' AND column_name='display_name'"), [['1']])
        admin.query('UPDATE profiles SET display_name=label WHERE display_name IS NULL AND id<=1')
        admin.query('UPDATE profiles SET display_name=label WHERE display_name IS NULL AND id<=1')
        b.query("INSERT INTO profiles(id,label) VALUES (3,'Mira')")
        check('A25 old and fallback readers agree after old insert', admin.query('SELECT id,label,COALESCE(display_name,label) FROM profiles ORDER BY id'), [['1','Ada','Ada'],['2','Lin','Lin'],['3','Mira','Mira']])
        b.query("UPDATE profiles SET label='Ada edited' WHERE id=1")
        check('A25 COALESCE alone cannot fix stale non-null backfill', admin.query('SELECT label,COALESCE(display_name,label) FROM profiles WHERE id=1'), [['Ada edited','Ada']])
        # Assume old writers are now retired: reconcile using the authoritative label.
        admin.query('UPDATE profiles SET display_name=label WHERE display_name IS DISTINCT FROM label')
        admin.query('ALTER TABLE profiles ADD CONSTRAINT display_required CHECK(display_name IS NOT NULL) NOT VALID; ALTER TABLE profiles VALIDATE CONSTRAINT display_required; ALTER TABLE profiles ALTER COLUMN display_name SET NOT NULL')
        check('A25 reconciliation before cutover', admin.query('SELECT id,label,display_name FROM profiles ORDER BY id'), [['1','Ada edited','Ada edited'],['2','Lin','Lin'],['3','Mira','Mira']])
        # Only this owned schema has simulated retired old readers.
        admin.query('ALTER TABLE profiles DROP CONSTRAINT display_required; ALTER TABLE profiles DROP COLUMN label')
        check('A25 final new-only reader', admin.query('SELECT id,display_name FROM profiles ORDER BY id'), [['1','Ada edited'],['2','Lin'],['3','Mira']])
        report['schedules'].append(dict(exercise='A25',requirement='bounded expansion and retirement',
            steps=['A holds ACCESS SHARE after SELECT in BEGIN','B BEGIN and SET LOCAL lock_timeout=250ms',
                   'B ALTER reaches 55P03; next statement returns 25P02','B ROLLBACK; A ROLLBACK',
                   'B retries entire migration transaction successfully','Restartable ID-bounded backfill',
                   'Old INSERT remains readable','Old UPDATE demonstrates stale fallback hazard',
                   'Assume old writers retired; reconcile authoritative labels',
                   'Validate and enforce non-null; assume old readers retired; drop old column']))
        report['status'] = 'passed'
    finally:
        for session in sessions:
            try:
                session.query('SET client_min_messages=error')
                session.query('ROLLBACK')
            except Exception:
                pass
        if created:
            sessions[0].query(f'DROP SCHEMA IF EXISTS {schema} CASCADE')
            report['cleanup'] = 'Dropped only generated schema '+schema
        for session in sessions:
            session.close()
    output = HERE/'sql-practice-concurrency-output.txt'
    output.write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    print(f"PASS {len(report['checks'])} owned-session checks; evidence: {output}")


if __name__ == '__main__':
    main()

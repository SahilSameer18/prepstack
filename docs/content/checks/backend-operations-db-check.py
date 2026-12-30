"""Actual scoped PostgreSQL checks. Fixed disposable loopback identity, no app env.
Run from repository root: python docs/content/checks/backend-operations-db-check.py
"""
import importlib.util
import json
import re
import subprocess
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import monotonic, sleep

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location('probe', Path(__file__).with_name('sql-concurrency.py'))
probe = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe)
lib, handle = probe.loader.load_libpq(ROOT / '.tmp/phase31/runtime/pgsql/bin')
schema = 'beop_' + uuid.uuid4().hex[:16]
assert re.fullmatch(r'beop_[a-f0-9]{16}', schema)
sessions = []
created = False
report = {'scope': 'Real local PostgreSQL atomicity and competing claims; not broker or remote-effect durability.', 'checks': []}

def check(name, actual, expected):
    assert actual == expected, (name, actual, expected)
    report['checks'].append({'name': name, 'result': 'passed', 'actual': actual})

try:
    sessions = [probe.Session(lib) for _ in range(3)]
    admin, a, b = sessions
    identity = admin.query('SELECT current_database(),current_user,host(inet_server_addr()),inet_server_port()::text')
    assert identity == [['prepstack_sql_learning', 'prepstack_sql', '127.0.0.1', '54339']], identity
    version = admin.query('SHOW server_version')[0][0]
    assert version.startswith('18.'), version
    report['postgresVersion'] = version
    admin.query(f'CREATE SCHEMA {schema}')
    created = True
    for session in sessions:
        session.query(f'SET search_path TO {schema},pg_catalog')
    admin.query('CREATE TABLE orders(id text PRIMARY KEY); CREATE TABLE outbox(id text PRIMARY KEY,order_id text REFERENCES orders(id),sent boolean DEFAULT false); CREATE TABLE inbox(source text,event text,PRIMARY KEY(source,event)); CREATE TABLE balance(id text PRIMARY KEY,amount integer NOT NULL); INSERT INTO balance VALUES(\'a\',0)')
    a.query("BEGIN; INSERT INTO orders VALUES('rolled-back'); INSERT INTO outbox(id,order_id) VALUES('e0','rolled-back'); ROLLBACK")
    check('business-and-intent-rollback-together', admin.query('SELECT (SELECT count(*) FROM orders),(SELECT count(*) FROM outbox)'), [['0', '0']])
    a.query("BEGIN; INSERT INTO orders VALUES('o1'); INSERT INTO outbox(id,order_id) VALUES('e1','o1'); COMMIT")
    check('business-and-intent-commit-together', admin.query("SELECT id,order_id,sent FROM outbox"), [['e1', 'o1', 'f']])
    # Simulated send followed by a crashed mark: a new relay still observes pending.
    a.query("BEGIN; UPDATE outbox SET sent=true WHERE id='e1'; ROLLBACK")
    check('publish-before-mark-recovery-retains-same-event', b.query('SELECT id FROM outbox WHERE NOT sent'), [['e1']])
    a.query("BEGIN; INSERT INTO inbox VALUES('orders','e1'); UPDATE balance SET amount=amount+10 WHERE id='a'")
    pid = int(b.query('SELECT pg_backend_pid()')[0][0])
    def duplicate():
        b.query('BEGIN')
        accepted = b.query("INSERT INTO inbox VALUES('orders','e1') ON CONFLICT DO NOTHING RETURNING event")
        if accepted:
            b.query("UPDATE balance SET amount=amount+10 WHERE id='a'")
        b.query('COMMIT')
        return accepted
    with ThreadPoolExecutor(max_workers=1) as executor:
        future = executor.submit(duplicate)
        until = monotonic() + 4
        blocked = False
        while monotonic() < until:
            if admin.query(f'SELECT wait_event_type FROM pg_stat_activity WHERE pid={pid}') == [['Lock']]:
                blocked = True
                break
            sleep(.02)
        check('concurrent-duplicate-observed-waiting', blocked, True)
        a.query('COMMIT')
        check('duplicate-claim-has-no-new-effect', future.result(timeout=6), [])
    check('one-receipt-one-balance-effect', admin.query('SELECT (SELECT count(*) FROM inbox),(SELECT amount FROM balance)'), [['1', '10']])
    a.query("BEGIN; INSERT INTO inbox VALUES('orders','e2'); UPDATE balance SET amount=999 WHERE id='a'; ROLLBACK")
    check('effect-and-receipt-rollback-together', admin.query("SELECT (SELECT count(*) FROM inbox WHERE event='e2'),(SELECT amount FROM balance)"), [['0', '10']])
    # Each worker selects a different unlocked due row; row locks belong to tx.
    admin.query("CREATE TABLE jobs(id integer PRIMARY KEY,generation integer NOT NULL DEFAULT 0,owner text,done boolean NOT NULL DEFAULT false); INSERT INTO jobs(id) VALUES(1),(2)")
    a.query('BEGIN')
    check('worker-a-claims-first-due-job', a.query('SELECT id FROM jobs WHERE NOT done ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1'), [['1']])
    b.query('BEGIN')
    check('worker-b-skips-locked-job', b.query('SELECT id FROM jobs WHERE NOT done ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1'), [['2']])
    a.query("UPDATE jobs SET owner='a',generation=1 WHERE id=1; COMMIT")
    b.query("UPDATE jobs SET owner='b',generation=1 WHERE id=2; COMMIT")
    admin.query("UPDATE jobs SET owner='replacement',generation=2 WHERE id=1")
    check('stale-claim-cannot-finalize', a.query("UPDATE jobs SET done=true WHERE id=1 AND owner='a' AND generation=1 RETURNING id"), [])
    check('current-claim-can-finalize', b.query("UPDATE jobs SET done=true WHERE id=1 AND owner='replacement' AND generation=2 AND NOT done RETURNING id"), [['1']])
    check('completed-job-not-finalized-twice', b.query("UPDATE jobs SET done=true WHERE id=1 AND owner='replacement' AND generation=2 AND NOT done RETURNING id"), [])
    # Execute the exact distributed SQL file too, in its own TEMP-only session.
    fixture = ROOT / 'docs/content/backend/operations.sql'
    result = subprocess.run([str(ROOT / '.tmp/phase31/runtime/pgsql/bin/psql.exe'), '-X', '-d', probe.DSN.decode(), '-f', str(fixture)], capture_output=True, text=True)
    assert result.returncode == 0, result.stderr
    assert 'expected_ten_after_duplicate' in result.stdout and 'expected_one_outbox_event' in result.stdout
    report['downloadedSqlOutput'] = result.stdout
    report['checks'].append({'name': 'actual-distributed-sql-executed', 'result': 'passed'})
finally:
    for session in sessions:
        try:
            session.query('ROLLBACK')
        except Exception:
            pass
    try:
        if created:
            sessions[0].query(f'DROP SCHEMA {schema} CASCADE')
    finally:
        for session in sessions:
            session.close()
report['cleanup'] = 'Only generated schema removed in verified disposable database; no product data/environment read.'
Path(__file__).with_name('backend-operations-db-output.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print(f"PASS {len(report['checks'])} actual PostgreSQL checks on {version}; scoped schema cleaned.")

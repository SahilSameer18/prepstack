"""Build/check the 25 original SQL tasks without a provider, app DB or .env.

Default: offline canonical-source/export/download/evidence parity.
--write: generate artifacts. --run-sql: execute against the isolated SQL database.
Runtime: existing PostgreSQL 18.7/libpq; no dependency install required.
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
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[3]
SOURCE = ROOT / 'docs/content/sql/practice'
CLIENT = ROOT / 'client/src/data/sql'
DOWNLOADS = ROOT / 'client/public/sql/downloads/practice'
REPORT = Path(__file__).with_name('sql-practice-output.json')
spec = importlib.util.spec_from_file_location('sql_lessons', Path(__file__).with_name('sql-learning.py'))
lessons = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lessons)


def require(condition, message):
    if not condition:
        raise AssertionError(message)


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode('utf-8')


def digest_files(paths):
    manifest = '\n'.join(f'{p.relative_to(ROOT).as_posix()}:{hashlib.sha256(p.read_bytes()).hexdigest()}'
                         for p in sorted(paths))
    return hashlib.sha256(manifest.encode()).hexdigest()


def load():
    records = [json.loads(p.read_text(encoding='utf-8')) for p in sorted(SOURCE.glob('*.json'))]
    records.sort(key=lambda record: record['exercise']['order'])
    require(len(records) == 25, f'Expected 25 exercise families, found {len(records)}')
    require(Counter(r['exercise']['level'] for r in records) ==
            Counter({'Foundation': 8, 'Intermediate': 9, 'Advanced': 8}), 'Incorrect level distribution')
    exercises, cases, seen = [], {}, set()
    modules = {json.loads(p.read_text(encoding='utf-8'))['slug'] for p in (CLIENT / 'modules').glob('*.json')}
    for order, record in enumerate(records, 1):
        exercise = record['exercise']
        slug = exercise['slug']
        require(bool(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug)), f'Unsafe exercise slug: {slug}')
        require(slug not in seen and exercise['order'] == order, 'Duplicate slug or broken numbering')
        seen.add(slug)
        require(exercise['code'] == f'{"F" if order <= 8 else "I" if order <= 17 else "A"}{order:02}',
                f'Unexpected task identity: {slug}')
        require(exercise['id'] == f"sql-practice-{exercise['code']}", f'Unexpected canonical ID: {slug}')
        require(exercise['version'] == 1, f'Unrecognised task version: {slug}')
        for field in ['task', 'summary', 'outputRule']:
            require(isinstance(exercise.get(field), str) and exercise[field].strip(), f'{slug}: missing {field}')
        for field in ['requirements', 'assumptions', 'skills', 'sources']:
            require(exercise.get(field), f'{slug}: empty {field}')
        require(exercise['modules'] and set(exercise['modules']) <= modules, f'{slug}: invalid prerequisites')
        require(len(exercise['hints']) >= 2 and exercise['solution']['reasoning'] and
                exercise['solution']['edgeChecks'] and exercise['changed']['prompt'], f'{slug}: incomplete teaching')
        local = {case['id']: case for case in record['fixtures']}
        require(len(local) == len(record['fixtures']), f'{slug}: duplicate fixture ID')
        require(set(exercise['caseIds']) == set(local), f'{slug}: fixture/source coverage differs')
        require(exercise['baseCaseId'] in local and local[exercise['baseCaseId']]['role'] == 'base', f'{slug}: missing base')
        require(local[exercise['changed']['caseId']]['role'] == 'changed', f'{slug}: missing changed task')
        require({'base', 'edge', 'wrong', 'changed'} <= {c['role'] for c in local.values()}, f'{slug}: missing fixture role')
        alternative = exercise['solution'].get('alternativeCaseId')
        if alternative:
            require(alternative in local, f'{slug}: missing alternative')
        base = local[exercise['baseCaseId']]
        require(base.get('inputTables'), f'{slug}: no public input rows')
        for case_id, case in local.items():
            require(case_id not in cases and re.fullmatch('[a-z0-9-]+', case_id), f'Duplicate/unsafe case ID: {case_id}')
            require(isinstance(case.get('setup'), str), f'{case_id}: missing setup')
            require(('sql' in case) != ('steps' in case), f'{case_id}: choose sql or steps')
            require('CREATE TABLE ' not in case['setup'].upper(), f'{case_id}: use only TEMP teaching tables')
            for statement in case.get('steps', [case]):
                require(statement.get('sql', '').strip(), f'{case_id}: empty SQL')
            cases[case_id] = case
        exercises.append(exercise)
    return exercises, dict(sorted(cases.items()))


def check_inputs(db, case):
    for table in case.get('inputTables', []):
        if table.get('sql'):
            columns, rows = db.query(table['sql'])
            require(columns == table['columns'], f"{case['id']}: preview columns differ")
        else:
            match = re.match('[a-z_][a-z_0-9]*', table['title'])
            require(match, f"{case['id']}: input title must begin with its SQL table name")
            data = lessons.table_data(db, match[0], table['columns'])
            rows = data['rows']
        lessons.rows_equal(rows, table['rows'], 'bag', f"{case['id']}/input/{table['title']}")


def execute(library, case):
    # Each case owns one connection. TEMP objects and transaction state cannot leak.
    db = lessons.Session(library)
    try:
        if case['setup'].strip():
            db.query(case['setup'])
        check_inputs(db, case)
        for i, step in enumerate(case.get('steps', [case])):
            lessons.statement(db, step, f"{case['id']}/step-{i + 1}", case.get('compare', 'ordered'))
        if case.get('afterSql'):
            columns, rows = db.query(case['afterSql'])
            require('afterExpected' in case, f"{case['id']}: missing after-state contract")
            if case.get('afterColumns'):
                require(columns == case['afterColumns'], f"{case['id']}: after columns differ")
            lessons.rows_equal(rows, case['afterExpected'], case.get('afterCompare', 'ordered'), case['id'] + '/after')
    finally:
        db.close()


def zip_bytes(files):
    result = io.BytesIO()
    with zipfile.ZipFile(result, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
        for name, body in sorted(files.items()):
            info = zipfile.ZipInfo(name, date_time=(2026, 12, 29, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, body.encode('utf-8') if isinstance(body, str) else body)
    return result.getvalue()


def task_readme(exercise, base):
    return '\n'.join([
        '# ' + exercise['title'], '', 'Original PrepStack practice. All input data is synthetic.', '',
        exercise['task'], '', '## Requirements', *['- ' + item for item in exercise['requirements']], '',
        '## Assumptions', *['- ' + item for item in exercise['assumptions']], '',
        '## Output contract', exercise['outputRule'], '',
        'Use PostgreSQL 18 in a new disposable local database with no application data.',
        'These files were checked with PostgreSQL 18.7, UTC, ISO dates and C locale.',
        'Reading the question needs no installation. No browser grader or saved completion is provided.', '',
        'Create a sandbox once: createdb prepstack_sql_sandbox',
        'Edit answer.sql, then run from this extracted directory:',
        'psql -X -d prepstack_sql_sandbox -f run.sql', '',
        'run.sql loads setup.sql and answer.sql in ONE connection. TEMP tables disappear on exit.',
        'Do not load setup in one psql process and run the answer in another.',
        'Do not wrap a whole task in an extra transaction: some tasks test transaction boundaries.',
        'Display NULL clearly with psql: \\pset null \'[NULL]\'',
        'Compare all output columns, duplicate counts, NULL values and the required row order.',
        'expected.json describes the normal example. It is data to inspect, not an automatic grade.', '',
        '## Changed requirement', exercise['changed']['prompt'], '',
        'Two-session and plan tasks have additional session instructions on the exercise page.',
        'A single serial reference run does not establish concurrency safety or production speed.', '',
        '## Sources', *[source['url'] for source in exercise['sources']], '',
    ])


def session_files(exercise, base, reference=False):
    if exercise['code'] not in ('A21', 'A24'):
        return {}
    schema = 'prepstack_sql_' + exercise['code'].lower() + '_practice'
    prefix = f'SET search_path TO {schema},pg_catalog;\n'
    setup = '\\set ON_ERROR_STOP on\n' + f'CREATE SCHEMA {schema};\n' + prefix
    setup += base['setup'].replace('CREATE TEMP TABLE', 'CREATE TABLE') + '\n'
    intro = f'''# Two sessions: {exercise['title']}

Use a disposable local database containing no application data. Open TWO interactive
psql windows connected to that SAME database: psql -X -d prepstack_sql_sandbox
Do not launch one psql -f process per step: exiting closes the connection/transaction.
Temporary tables are private to a session, so the normal setup.sql/run.sql sample
is only a serial check. For this task run \\i shared-setup.sql ONCE in window A.
It creates the exercise-owned schema {schema}. Existing schemas are never replaced.
Every supplied session file sets its own search_path. Keep each window open.

Starter session files contain TODOs. Write your approach before opening the separate
reference download. \\i loads a file into your current interactive psql connection.
'''
    if exercise['code'] == 'A21':
        intro += '''
1. In A: load session-a.sql. Begin a transaction and reserve three pens; keep it open.
2. In B: load session-b.sql. Attempt the same guarded reservation while A holds its lock.
3. B should wait. Switch to A and COMMIT; B then declines with zero returned rows.
4. End any open B transaction and inspect stock: exactly two pens remain.
5. A 30-second lock timeout is a safety bound, not success; if it expires, ROLLBACK
   B and retry the schedule after resetting the synthetic inputs.
'''
        commands = {'session-a.sql': prefix + 'BEGIN;\n' + base['sql'],
                    'session-b.sql': prefix + "SET lock_timeout='30s';\nBEGIN;\n" + base['sql'] + '\nCOMMIT;\n'}
    else:
        query = next(step['sql'] for step in base['steps'] if step.get('columns'))
        intro += '''
1. In A: load session-a-rc.sql, then read the initial total (12).
2. In B: load session-b.sql; change account 1 from five to eight and commit.
3. In A: load read-again.sql. Read Committed now sees 15. COMMIT A.
4. Reset account 1 to five after both transactions end. Repeat with session-a-rr.sql.
5. Repeatable Read sees 12 on both reads inside A, then 15 after A commits.
   The first data query establishes that snapshot, not BEGIN by itself.
'''
        commands = {
            'session-a-rc.sql': prefix + 'BEGIN ISOLATION LEVEL READ COMMITTED READ ONLY;\n' + query,
            'session-a-rr.sql': prefix + 'BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;\n' + query,
            'session-b.sql': prefix + 'UPDATE report_totals SET amount=8 WHERE id=1;\n',
            'read-again.sql': prefix + query,
        }
    intro += f'\nAfter both windows finish, remove only these synthetic objects if desired:\nDROP SCHEMA {schema} CASCADE;\n'
    if not reference:
        commands = {name: prefix + '-- TODO: ' + ('Read the report total without ending A.\n' if name == 'read-again.sql'
                    else 'Write this session step following the question and two-session.md.\n') for name in commands}
    return {'two-session.md': intro, 'shared-setup.sql': setup, **commands}


def artifacts(exercises, cases):
    catalog_fields = ['id', 'code', 'slug', 'order', 'version', 'level', 'title', 'summary', 'modules', 'skills']
    outputs = {
        CLIENT / 'practiceContent.json': encoded({'exercises': exercises, 'cases': cases}),
        CLIENT / 'practiceCatalog.json': encoded([{key: e[key] for key in catalog_fields} for e in exercises]),
    }
    for exercise in exercises:
        base = cases[exercise['baseCaseId']]
        readme = task_readme(exercise, base)
        expected = {key: base[key] for key in ['columns', 'expected', 'compare', 'displayStep', 'afterExpected'] if key in base}
        if 'steps' in base:
            expected['steps'] = [
                {key: step[key] for key in ['columns', 'expected', 'compare', 'expectedSqlState'] if key in step}
                for step in base['steps']
            ]
        starter = {
            'README.md': readme,
            'setup.sql': lessons.SETTINGS + '\n\n' + base['setup'] + '\n',
            'answer.sql': '-- ' + exercise['task'] + '\n-- Write your SQL here. The checked reference is a separate download.\n',
            'run.sql': '\\set ON_ERROR_STOP on\n\\ir setup.sql\n\\ir answer.sql\n',
            'expected.json': encoded(expected),
        }
        starter.update(session_files(exercise, base))
        reference = {'README.md': readme + '\nReference material: attempt the task before reading these solutions.\n'}
        reference.update(session_files(exercise, base, reference=True))
        for case_id in exercise['caseIds']:
            case = cases[case_id]
            reference[f'cases/{case_id}.sql'] = lessons.case_script(case)
            reference[f'expected/{case_id}.json'] = encoded({key: value for key, value in case.items() if key not in ['setup', 'sql', 'inputTables']})
        reference['explanation.json'] = encoded({'solution': exercise['solution'], 'changed': exercise['changed']})
        prefix = f"{exercise['slug']}-"
        outputs[DOWNLOADS / (prefix + 'starter-v1.zip')] = zip_bytes(starter)
        outputs[DOWNLOADS / (prefix + 'reference-v1.zip')] = zip_bytes(reference)
    return outputs


def bindings(outputs):
    return {
        'canonicalSources': digest_files(SOURCE.glob('*.json')),
        'verifier': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
        'lessonModules': digest_files((CLIENT / 'modules').glob('*.json')),
        'lessonFixtures': digest_files((ROOT / 'docs/content/sql/examples').glob('*.json')),
        'artifacts': {path.relative_to(ROOT).as_posix(): hashlib.sha256(data).hexdigest() for path, data in outputs.items()},
    }


def verify_downloads(library, exercises, cases, outputs):
    # Execute the real extracted ZIP scripts, not a separate in-memory solution copy.
    pg_bin = ROOT / '.tmp/phase31/runtime/pgsql/bin'
    executable = pg_bin / ('psql.exe' if sys.platform == 'win32' else 'psql')
    import subprocess
    import tempfile
    checks = []
    for exercise in exercises:
        reference_path = DOWNLOADS / f"{exercise['slug']}-reference-v1.zip"
        with tempfile.TemporaryDirectory(prefix='prepstack-sql-', dir=ROOT / '.tmp') as directory:
            with zipfile.ZipFile(io.BytesIO(outputs[reference_path])) as archive:
                archive.extractall(directory)
            for case_id in exercise['caseIds']:
                result = subprocess.run([str(executable), '-X', '-h', '127.0.0.1', '-p', '54339', '-U', 'prepstack_sql',
                                         '-d', 'prepstack_sql_learning', '-f', f'cases/{case_id}.sql'],
                                        cwd=directory, capture_output=True, text=True, timeout=20)
                require(result.returncode == 0, f'{case_id}: downloaded reference failed: {result.stderr}')
        starter_path = DOWNLOADS / f"{exercise['slug']}-starter-v1.zip"
        with tempfile.TemporaryDirectory(prefix='prepstack-sql-', dir=ROOT / '.tmp') as directory:
            with zipfile.ZipFile(io.BytesIO(outputs[starter_path])) as archive:
                archive.extractall(directory)
            # Substitute only the authored base answer into the actual learner starter.
            # The unmodified distributed answer file stays blank and spoiler-free.
            base = cases[exercise['baseCaseId']]
            answer = '\n\n'.join(step['sql'] for step in base.get('steps', [base]))
            Path(directory, 'answer.sql').write_text(answer, encoding='utf-8')
            result = subprocess.run([str(executable), '-X', '-h', '127.0.0.1', '-p', '54339', '-U', 'prepstack_sql',
                                     '-d', 'prepstack_sql_learning', '-f', 'run.sql'],
                                    cwd=directory, capture_output=True, text=True, timeout=20)
            require(result.returncode == 0, f"{exercise['slug']}: starter one-session flow failed: {result.stderr}")
        checks.append(exercise['code'])
    return checks


def verify_session_downloads(library, exercises, outputs):
    checked = []
    for exercise in exercises:
        if exercise['code'] not in ('A21', 'A24'):
            continue
        archive_path = DOWNLOADS / f"{exercise['slug']}-reference-v1.zip"
        with zipfile.ZipFile(io.BytesIO(outputs[archive_path])) as archive:
            files = {name: archive.read(name).decode('utf-8') for name in archive.namelist() if '/' not in name}
        schema = 'prepstack_sql_' + exercise['code'].lower() + '_practice'
        a, b = lessons.Session(library), lessons.Session(library)
        created = False
        try:
            require(a.query(f"SELECT to_regnamespace('{schema}')::text")[1] == [[None]], 'Session-kit schema already exists; refusing to replace it')
            # psql meta-commands are client-side; execute the same setup SQL on the owned connection.
            setup = '\n'.join(line for line in files['shared-setup.sql'].splitlines() if not line.startswith('\\'))
            a.query(setup)
            created = True
            if exercise['code'] == 'A21':
                a.query(files['session-a.sql'])
                b.query(f'SET search_path TO {schema},pg_catalog')
                require(b.query('SELECT quantity FROM stock')[1] == [['5']], 'Second session cannot see committed shared input')
                a.query('COMMIT')
                b.query(files['session-b.sql'])
                require(b.query('SELECT quantity FROM stock')[1] == [['2']], 'Shared reservation state differs')
            else:
                require(a.query(files['session-a-rr.sql'])[1] == [['12']], 'Initial report differs')
                b.query(files['session-b.sql'])
                require(a.query(files['read-again.sql'])[1] == [['12']], 'Repeatable report snapshot differs')
                a.query('COMMIT')
                require(a.query(files['read-again.sql'])[1] == [['15']], 'New report snapshot differs')
            checked.append(exercise['code'])
        finally:
            for db in (a, b):
                db.query('ROLLBACK')
            if created:
                a.query(f'DROP SCHEMA {schema} CASCADE')
            a.close()
            b.close()
    return checked


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--run-sql', action='store_true')
    parser.add_argument('--downloads', action='store_true', help='execute actual downloaded scripts as well')
    args = parser.parse_args()
    exercises, cases = load()
    outputs = artifacts(exercises, cases)
    for path, data in outputs.items():
        lessons.artifact(path, data, args.write)
    bound = bindings(outputs)
    if args.write and not args.run_sql:
        print(f'Generated {len(exercises)} exercise families / {len(cases)} fixtures; SQL verification still required')
        return
    if args.run_sql:
        library, dll_handle = lessons.dbms.load_libpq(ROOT / '.tmp/phase31/runtime/pgsql/bin')
        library.PQfname.restype = ctypes.c_char_p
        library.PQfname.argtypes = [ctypes.c_void_p, ctypes.c_int]
        probe = lessons.Session(library)
        try:
            identity = probe.query('SELECT current_database(),current_user,host(inet_server_addr()),inet_server_port()::text')[1]
            require(identity == [['prepstack_sql_learning', 'prepstack_sql', '127.0.0.1', '54339']], 'Unsafe DB identity')
            version = probe.query('SHOW server_version')[1][0][0]
            require(version.startswith('18.'), 'Expected PostgreSQL 18')
        finally:
            probe.close()
        results, errors = [], []
        for case in cases.values():
            try:
                execute(library, case)
                results.append({'id': case['id'], 'role': case['role'], 'status': 'passed'})
            except (AssertionError, lessons.dbms.DatabaseError) as error:
                errors.append(f"{case['id']}: {error}")
        if errors:
            print('\n'.join(errors), file=sys.stderr)
            raise AssertionError(f'{len(errors)} SQL practice contracts failed')
        downloads = verify_downloads(library, exercises, cases, outputs) if args.downloads else []
        shared_downloads = verify_session_downloads(library, exercises, outputs) if args.downloads else []
        report = {'scope': 'Original practice on isolated synthetic local PostgreSQL; no independent learner/production-readiness claim.',
                  'version': version, 'families': len(exercises), 'cases': len(cases), 'checks': results,
                  'downloadedStarterAndReferenceFamilies': downloads, 'bindings': bound,
                  'downloadedSharedSessionKits': shared_downloads,
                  'limits': 'Serial checks do not prove concurrency; see separate controlled evidence. No live seed or paid API.'}
        REPORT.write_bytes(encoded(report))
        print(f'PASS {len(exercises)} families / {len(cases)} SQL cases / {len(downloads)} executed starter/reference families')
    else:
        require(REPORT.exists(), 'Execute SQL once before claiming offline evidence parity')
        report = json.loads(REPORT.read_text(encoding='utf-8'))
        require(report['bindings'] == bound, 'Saved practice execution evidence is stale')
        print(f'PASS {len(exercises)} families / {len(cases)} contracts; source/export/download/evidence parity (offline)')


if __name__ == '__main__':
    try:
        main()
    except (AssertionError, RuntimeError, KeyError, ValueError) as error:
        print(f'FAIL {error}', file=sys.stderr)
        sys.exit(1)

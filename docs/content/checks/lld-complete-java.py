"""Execute the actual exported ZIPs using an existing Java 21 / offline Maven cache.

No installation, network, database or provider operations. Verification writes only
ignored workspaces and the explicit evidence report. Compile failures never count as
successful reference tests or killed behavior mutations.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[3]
DOWNLOADS = ROOT / 'client/public/lld/downloads'


def counts(project):
    suites = [ET.parse(path).getroot() for path in (project / 'target/surefire-reports').glob('TEST-*.xml')]
    result = {key: sum(int(suite.get(key, 0)) for suite in suites) for key in ['tests', 'failures', 'errors', 'skipped']}
    return result, suites


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--java-home', type=Path, required=True)
    parser.add_argument('--maven', type=Path, required=True)
    parser.add_argument('--repository', type=Path, required=True)
    parser.add_argument('--only', nargs='*', help='Rerun exact ZIP filenames and retain other recorded results')
    parser.add_argument('--stale', action='store_true', help='Recheck only changed or failed ZIPs from the preceding run')
    args = parser.parse_args()
    workspace = Path(tempfile.mkdtemp(prefix='lld-complete-zips-', dir=ROOT / '.tmp'))
    env = {**os.environ, 'JAVA_HOME': str(args.java_home.resolve())}
    flags = ['-o', '-q', '-B', '-ntp', f'-Dmaven.repo.local={args.repository.resolve()}']
    import importlib.util
    spec = importlib.util.spec_from_file_location('exports', Path(__file__).with_name('lld-complete.py'))
    exports = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(exports)
    archives = [DOWNLOADS / f'{slug}-{form}-{kind}-v1.zip'
                for slug in exports.TASKS for form in ['guided', 'independent'] for kind in ['starter', 'reference']]
    archives.append(DOWNLOADS / 'prepstack-lld-cases-v2.zip')
    if args.only: archives = [path for path in archives if path.name in args.only]
    target = ROOT / 'docs/content/checks/lld-complete-java-output.json'
    if args.stale:
        previous = {item['archive']: item for item in json.loads(target.read_text(encoding='utf-8'))['exports']}
        archives = [path for path in archives if not previous[path.name]['verified'] or
                    hashlib.sha256(path.read_bytes()).hexdigest() != previous[path.name]['sha256']]

    def verify(archive):
        project = workspace / archive.stem
        with zipfile.ZipFile(archive) as source:
            assert all(not name.startswith('/') and '..' not in Path(name).parts for name in source.namelist())
            assert not any('/target/' in name or name.endswith('.class') for name in source.namelist())
            source.extractall(project)
        run = subprocess.run([str(args.maven.resolve()), *flags, 'test'], cwd=project, env=env,
                             capture_output=True, text=True, timeout=120)
        (project / 'verification.log').write_text(run.stdout + run.stderr, encoding='utf-8')
        result, suites = counts(project)
        starter = '-starter-' in archive.name
        if starter:
            todo = sum(1 for suite in suites for error in suite.iter('error')
                       if error.get('type') == 'java.lang.UnsupportedOperationException' and 'TODO' in (error.get('message') or ''))
            passed = run.returncode != 0 and result['tests'] > 0 and todo > 0 and result['errors'] == todo
        else:
            todo = 0
            passed = run.returncode == 0 and result['tests'] > 0 and not any(result[key] for key in ['failures', 'errors', 'skipped'])
        return {'archive': archive.name, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(),
                'kind': 'starter' if starter else 'reference', 'counts': result,
                'expectedTodoErrors': todo, 'verified': passed}

    with ThreadPoolExecutor(max_workers=1) as pool:
        results = []
        for result in pool.map(verify, archives):
            results.append(result)
            print(('OK ' if result['verified'] else 'FAIL ') + result['archive'], flush=True)
    target = ROOT / 'docs/content/checks/lld-complete-java-output.json'
    if args.only or args.stale:
        replacements = {item['archive']: item for item in results}
        results = [replacements.get(item['archive'], item) for item in json.loads(target.read_text(encoding='utf-8'))['exports']]
    report = {'date': '2026-12-29', 'host': 'Windows / native Java 21 / offline Maven 3.9.9',
              'scope': 'Actual exported projects; starters compile and produce only expected TODO errors, references pass public tests.',
              'independentReview': 'pending', 'learnerValidation': 'pending', 'exports': results}
    target.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    assert all(item['verified'] for item in results), f'Inspect failed export logs under {workspace}'
    print(f'OK: {len(results)} exported projects verified', flush=True)


if __name__ == '__main__': main()

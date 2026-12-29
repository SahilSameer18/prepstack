"""Run the actual design ZIP on local Java 21 with a pre-populated Maven cache.

No runtime install/provider call. Selected mutations run in fresh ignored ZIP copies.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[3]
ARCHIVE = ROOT / 'client/public/lld/downloads/prepstack-lld-design-v1.zip'
MUTATIONS = [
    ('terminal-move-accepted', 'TicTacToe.java', 'TicTacToeTest',
     'status != Status.PLAYING || player != turn', 'player != turn'),
    ('car-uses-small-spot', 'ParkingGarage.java', 'ParkingGarageTest',
     'kind == Kind.MOTORCYCLE || spot.size() == Size.LARGE', 'true'),
    ('exit-retry-loses-receipt', 'ParkingGarage.java', 'ParkingGarageTest',
     'if (closed.containsKey(ticketId)) return Optional.of(closed.get(ticketId));',
     'if (closed.containsKey(ticketId)) return Optional.empty();'),
    ('member-overflow-committed', 'ExpenseBook.java', 'ExpenseBookTest',
     'balancesOf(next); // Detect unrepresentable member totals before publishing any change.',
     '// Deliberately broken: skip the pre-commit balance check.'),
    ('cache-hit-not-promoted', 'LruCache.java', 'LruCacheTest',
     '        unlink(node);\n        append(node);', '        // Deliberately broken: no promotion.'),
    ('safe-counter-does-not-increment', 'CounterExample.java', 'GuideExamplesTest',
     'safeValue = Math.incrementExact(safeValue);', 'safeValue = safeValue;'),
]


def reports(project):
    roots = [ET.parse(path).getroot() for path in (project / 'target/surefire-reports').glob('TEST-*.xml')]
    return {key: sum(int(item.get(key, 0)) for item in roots) for key in ['tests', 'failures', 'errors', 'skipped']}, roots


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--java-home', type=Path, required=True)
    parser.add_argument('--maven', type=Path, required=True)
    parser.add_argument('--repository', type=Path, required=True)
    parser.add_argument('--wrapper-home', type=Path, required=True)
    args = parser.parse_args()
    env = {**os.environ, 'JAVA_HOME': str(args.java_home.resolve()), 'MAVEN_USER_HOME': str(args.wrapper_home.resolve())}
    workspace = Path(tempfile.mkdtemp(prefix='lld-design-check-', dir=ROOT / '.tmp'))
    flags = ['-o', '-q', '-B', '-ntp', f'-Dmaven.repo.local={args.repository.resolve()}']

    def extract(name):
        with zipfile.ZipFile(ARCHIVE) as archive:
            archive.extractall(workspace / name)
        return workspace / name / 'prepstack-lld-design'

    baseline = extract('baseline')
    wrapper = baseline / ('mvnw.cmd' if os.name == 'nt' else 'mvnw')
    command = [str(wrapper)] if os.name == 'nt' else ['sh', str(wrapper)]
    run = subprocess.run([*command, *flags, 'test'], cwd=baseline, env=env, capture_output=True, text=True, timeout=120)
    counts, roots = reports(baseline)
    assert run.returncode == 0 and counts['tests'] > 0 and counts['failures'] == counts['errors'] == counts['skipped'] == 0, run.stdout + run.stderr
    print(f"Distributed ZIP: {counts['tests']} tests passed on native Java 21", flush=True)
    killed = []
    for name, filename, test, before, after in MUTATIONS:
        project = extract(name)
        source = project / 'src/main/java/org/prepstack/lld/design' / filename
        text = source.read_text(encoding='utf-8')
        assert text.count(before) == 1, f'Stale mutation: {name}'
        source.write_text(text.replace(before, after), encoding='utf-8')
        broken = subprocess.run([str(args.maven.resolve()), *flags, f'-Dtest={test}', 'test'], cwd=project,
                                env=env, capture_output=True, text=True, timeout=90)
        result, _ = reports(project)
        assert broken.returncode != 0 and result['tests'] > 0 and result['failures'] > 0 and result['errors'] == 0, f'Mutation survived or failed to execute assertions: {name}\n{broken.stdout[-1500:]}\n{broken.stderr[-500:]}'
        killed.append({'mutation': name, 'tests': result['tests'], 'assertionFailures': result['failures'], 'killed': True})
        print(f'Killed: {name}', flush=True)
    evidence = {
        'date': '2026-12-29', 'scope': 'Actual distributed design v1 ZIP; native Java 21; offline Maven Wrapper baseline; six selected behavioral mutations',
        'host': os.name, 'java': subprocess.check_output([str(args.java_home / 'bin/java'), '-version'], stderr=subprocess.STDOUT, text=True).strip(),
        'downloadSha256': hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(),
        'baseline': counts, 'testCases': [case.get('name') for root in roots for case in root.findall('testcase')],
        'mutations': killed,
        'limits': ['selected finite tests, not exhaustive correctness or mutation coverage', 'other-OS native execution not checked', 'independent review and learner/device validation pending', 'no deployment, backend/evidence writes, Knowledge ingestion or paid API'],
    }
    (ROOT / 'docs/content/checks/lld-design-java-output.json').write_text(json.dumps(evidence, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()

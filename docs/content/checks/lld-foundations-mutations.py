"""Check that six deliberately broken mandatory behaviors fail the Java tests.

Works only in fresh ignored copies of the distributed ZIP. Uses an already populated
Maven cache offline. Never edits the canonical project or runs other module tests.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[3]
MUTATIONS = [
    ('full-capacity-accepted', 'ParkingRules.java', 'return occupied < capacity;', 'return occupied <= capacity;'),
    ('blank-value-accepted', 'VehicleId.java', 'value == null || value.isBlank()', 'value == null'),
    ('exit-does-not-close', 'ParkingLot.java', 'return activeTickets.remove(ticketId) != null;', 'return activeTickets.containsKey(ticketId);'),
    ('overflow-silently-wraps', 'ExpenseLedger.java', 'long nextTotal = Math.addExact(Math.subtractExact(total, oldAmount), amount);', 'long nextTotal = total - oldAmount + amount;'),
    ('expiry-boundary-late', 'EntryPass.java', 'return !clock.instant().isBefore(expiresAt);', 'return clock.instant().isAfter(expiresAt);'),
    ('occupied-spot-reused', 'ParkingLot.java', '.noneMatch(ticket -> ticket.spot().equals(spot)))', '.noneMatch(ticket -> false))'),
]


def main():
    import os
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--java-home', required=True, type=Path)
    parser.add_argument('--maven', required=True, type=Path)
    parser.add_argument('--repository', required=True, type=Path)
    args = parser.parse_args()
    environment = {**os.environ, 'JAVA_HOME': str(args.java_home.resolve())}
    workspace = Path(tempfile.mkdtemp(prefix='lld-mutations-', dir=ROOT / '.tmp'))
    archive = ROOT / 'client/public/lld/downloads/prepstack-lld-foundations-v1.zip'
    results = []
    for name, filename, before, after in MUTATIONS:
        with zipfile.ZipFile(archive) as download:
            download.extractall(workspace / name)
        project = workspace / name / 'prepstack-lld-foundations'
        source = project / 'src/main/java/org/prepstack/lld/foundations' / filename
        text = source.read_text(encoding='utf-8')
        assert text.count(before) == 1, f'Outdated mutation: {name}'
        source.write_text(text.replace(before, after), encoding='utf-8')
        run = subprocess.run([str(args.maven.resolve()), '-o', '-q', '-B', '-ntp',
                              f'-Dmaven.repo.local={args.repository.resolve()}', 'test'],
                             cwd=project, env=environment, capture_output=True, text=True, timeout=60)
        reports = list((project / 'target/surefire-reports').glob('TEST-*.xml'))
        failures = sum(int(ET.parse(report).getroot().get('failures', 0)) for report in reports)
        # A compiler/dependency failure is not a killed behavioral mutation.
        assert run.returncode != 0 and failures > 0, f'Mutation survived or did not execute tests: {name}\n{run.stdout[-1000:]}'
        results.append({'mutation': name, 'behavioralAssertionFailures': failures, 'killed': True})
        print(f'Killed: {name}', flush=True)
    evidence = {'scope': 'Six selected mandatory behaviors, not an exhaustive mutation score',
                'downloadSha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'results': results}
    (ROOT / 'docs/content/checks/lld-foundations-mutations-output.json').write_text(json.dumps(evidence, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()

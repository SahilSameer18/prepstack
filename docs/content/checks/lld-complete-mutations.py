"""Selected behavior mutations for each Phase 6 Build task and remaining case.

These test-sensitivity checks are not an exhaustive mutation score. Each mutation
must compile and produce an assertion failure. Canonical Java is never edited.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[3]
PROJECT = ROOT / 'docs/content/lld/java-complete-v1'
MUTATIONS = [
    ('game-terminal', 'SnakeLadder', 'Game rejects moves after winning', 'if (winner != null)', 'if (false)'),
    ('game-turn', 'SnakeLadder', 'Turns advance after a nonwinning move', '(turn + 1) % players.size()', 'turn'),
    ('expense-edit', 'ExpenseTracker', 'Invalid edits leave existing data unchanged', 'validate(expense);\n        if (!expenses.containsKey', '// validation removed\n        if (!expenses.containsKey'),
    ('expense-overflow', 'ExpenseTracker', 'Totals reject integer overflow', 'Math.addExact(sum, expense.amountMinor())', 'sum + expense.amountMinor()'),
    ('parking-eligibility', 'ParkingLot', 'Cars require large spots', 'kind == Kind.MOTORCYCLE || spot.size() == Size.LARGE', 'true'),
    ('parking-replay', 'ParkingLot', 'Repeated exit returns saved receipt', 'return Optional.of(closed.get(ticketId));', 'return Optional.empty();'),
    ('parking-tariff', 'ParkingLot', 'Graduated tariff charges each rounded later hour', 'hours(elapsed) - 1', '0'),
    ('split-overflow', 'ExpenseBook', 'No partial posting on member overflow', 'balancesOf(next); // Detect unrepresentable member totals before publishing any change.', '// removed balance validation'),
    ('split-overpayment', 'ExpenseBook', 'Settlement cannot exceed the direct debt', 'if (owed < amount)', 'if (false)'),
    ('kv-deadline', 'KvStore', 'An entry expires exactly at its deadline', 'time >= value.expiresAt()', 'time > value.expiresAt()'),
    ('kv-version', 'KvStore', 'Stale compare-and-set cannot replace a newer value', 'current.map(Value::version).orElse(0L) != expected', 'false'),
    ('log-level', 'LogPipeline', 'Each sink applies its threshold', 'level.compareTo(target.minimum()) >= 0', 'true'),
    ('log-close', 'LogPipeline', 'Closed logger rejects further writes', 'if (closed) throw new IllegalStateException("Logger closed");', 'if (false) throw new IllegalStateException("Logger closed");'),
    ('inventory-stock', 'InventoryReservations', 'Reservation cannot exceed available stock', 'if (old.available() < quantity)', 'if (false)'),
    ('inventory-deadline', 'InventoryReservations', 'Confirm at expiry returns EXPIRED', '!time.isBefore(old.expiresAt())', 'time.isAfter(old.expiresAt())'),
    ('token-refill', 'TokenBucketLimiter', 'No token is created before a full interval', '(now - old.refilledAt()) / interval', '(now - old.refilledAt() + interval - 1) / interval'),
    ('token-empty', 'TokenBucketLimiter', 'Empty bucket rejects without a negative count', 'boolean accepted = tokens > 0;', 'boolean accepted = tokens >= 0;'),
    ('job-due', 'JobScheduler', 'Future jobs do not run early', 'if (queue.peek().due().isAfter(now)) break;', 'if (false) break;'),
    ('job-retry', 'JobScheduler', 'Explicit retry is allowed only once', 'attempts.get(id) >= 2', 'attempts.get(id) >= 3'),
    ('pubsub-unsubscribe', 'PubSub', 'Unsubscribe affects the next publish', 'boolean removed = subscribers.remove(id) != null;', 'boolean removed = subscribers.containsKey(id);'),
    ('pubsub-reentrant', 'PubSub', 'Reentrant publish is rejected', 'if (delivering.get())', 'if (false)'),
    ('fixed-limit', 'FixedWindowLimiter', 'At most limit accepted requests in one window', 'used == limit', 'used > limit'),
    ('elevator-door', 'Elevator', 'Door close is a separate stationary step', 'if (state == State.DOOR_OPEN)', 'if (false)'),
    ('seat-deadline', 'SeatBookings', 'A hold cannot confirm at its deadline', 'time.isBefore(old.expiresAt()) ? requested', '!time.isAfter(old.expiresAt()) ? requested'),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--java-home', type=Path, required=True)
    parser.add_argument('--maven', type=Path, required=True)
    parser.add_argument('--repository', type=Path, required=True)
    parser.add_argument('--only', nargs='*', help='Rerun named failures and retain the other recorded results')
    args = parser.parse_args()
    work = Path(tempfile.mkdtemp(prefix='lld-complete-mutants-', dir=ROOT / '.tmp'))
    env = {**os.environ, 'JAVA_HOME': str(args.java_home.resolve())}

    def verify(row):
        name, source, requirement, before, after = row
        project = work / name
        shutil.copytree(PROJECT, project, ignore=shutil.ignore_patterns('target'))
        path = project / f'src/main/java/org/prepstack/lld/practice/{source}.java'
        text = path.read_text(encoding='utf-8')
        assert before in text, f'Mutation no longer matches: {name}'
        path.write_text(text.replace(before, after, 1), encoding='utf-8')
        test = 'SharedExpenses' if source == 'ExpenseBook' else source
        selector = test + 'Test'
        if name == 'game-turn': selector += '#turnsJumpAndExactFinish'
        run = subprocess.run([str(args.maven.resolve()), '-o', '-q', '-B', '-ntp',
                              f'-Dmaven.repo.local={args.repository.resolve()}', f'-Dtest={selector}', 'test'],
                             cwd=project, env=env, capture_output=True, text=True, timeout=120)
        (project / 'verification.log').write_text(run.stdout + run.stderr, encoding='utf-8')
        suites = [ET.parse(path).getroot() for path in (project / 'target/surefire-reports').glob('TEST-*.xml')]
        failures = sum(int(suite.get('failures', 0)) for suite in suites)
        errors = sum(int(suite.get('errors', 0)) for suite in suites)
        return {'id': name, 'source': source, 'requirement': requirement, 'test': selector,
                'assertionFailures': failures, 'errors': errors,
                'killed': run.returncode != 0 and failures > 0 and errors == 0}

    selected = [row for row in MUTATIONS if not args.only or row[0] in args.only]
    with ThreadPoolExecutor(max_workers=1) as pool:
        results = []
        for result in pool.map(verify, selected):
            results.append(result)
            print(('KILLED ' if result['killed'] else 'FAIL ') + result['id'], flush=True)
    target = ROOT / 'docs/content/checks/lld-complete-mutations-output.json'
    if args.only:
        replacements = {item['id']: item for item in results}
        results = [replacements.get(item['id'], item) for item in json.loads(target.read_text(encoding='utf-8'))['mutations']]
    report = {'date': '2026-12-29', 'scope': 'Selected requirement → test → behavior-mutation checks, not exhaustive coverage.', 'mutations': results}
    (ROOT / 'docs/content/checks/lld-complete-mutations-output.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    assert all(item['killed'] for item in results), f'Inspect mutation logs at {work}'


if __name__ == '__main__': main()

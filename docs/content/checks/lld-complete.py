"""Deterministic Phase 6 exports. No network, database, provider or seed operations.

Use --write after editing canonical Java; default verifies byte-for-byte parity.
Starters retain public types/signatures, never implementation bodies. Public tests
are deliberately red until the learner implements the TODOs.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import textwrap
import zipfile

ROOT = Path(__file__).resolve().parents[3]
PROJECT = ROOT / 'docs/content/lld/java-complete-v1'
DATA = ROOT / 'client/src/data/lld'
PACKAGE = 'src/main/java/org/prepstack/lld/practice/'
TEST = 'src/test/java/org/prepstack/lld/practice/'
TASKS = {
    'snake-ladder': ('SnakeLadder', ['SnakeLadder']),
    'expense-tracker': ('ExpenseTracker', ['ExpenseTracker']),
    'parking-lot': ('ParkingLot', ['ParkingLot']),
    'splitwise': ('SharedExpenses', ['SharedExpenses', 'ExpenseBook']),
    'kv-ttl': ('KvStore', ['KvStore']),
    'logging': ('LogPipeline', ['LogPipeline', 'BoundedDispatcher', 'AsyncLogger']),
    'inventory-reservation': ('InventoryReservations', ['InventoryReservations']),
    'rate-limiter': ('TokenBucketLimiter', ['TokenBucketLimiter']),
    'job-scheduler': ('JobScheduler', ['JobScheduler']),
    'pub-sub': ('PubSub', ['PubSub', 'BoundedDispatcher', 'AsyncPubSub']),
}


def masked(source):
    # Preserve positions while ignoring punctuation inside comments/literals.
    return re.sub(r'//[^\n]*|/\*[\s\S]*?\*/|"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'',
                  lambda match: ''.join('\n' if char == '\n' else ' ' for char in match[0]), source)


def starter(source):
    clean = masked(source)
    start = clean.index('{', clean.index('public final class'))
    result = [source[:start + 1], '\n    // TODO: implement the public contract.\n']
    cursor = start + 1
    while cursor < len(clean):
        end = cursor
        while end < len(clean) and clean[end] not in ';{}':
            end += 1
        if end == len(clean) or clean[end] == '}':
            break
        header = clean[cursor:end].strip()
        if clean[end] == ';':
            # No solution fields or initializers belong in the starter.
            cursor = end + 1
            continue
        depth, close = 1, end + 1
        while depth:
            if clean[close] == '{': depth += 1
            if clean[close] == '}': depth -= 1
            close += 1
        if re.search(r'\bpublic\b', header):
            if re.search(r'\b(record|enum|interface)\b', header):
                # Value types are the API; their validation is not the exercise.
                declaration = textwrap.dedent(source[cursor:close]).strip()
                # Spot uses the outer reference's private ID helper. Inline
                # that small value check so the API-only starter stands alone.
                declaration = declaration.replace('requireId(id);',
                    'if (id == null || id.isBlank()) throw new IllegalArgumentException("Blank ID");')
                result.append(textwrap.indent(declaration, '    ') + '\n')
            else:
                signature = re.sub(r'//[^\n]*|/\*[\s\S]*?\*/', '', source[cursor:end]).strip()
                result.append('    ' + signature + ' {\n        throw new UnsupportedOperationException("TODO");\n    }\n')
        cursor = close
    result.append('}\n')
    return '\n'.join(result)


def archive(files):
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, 'w', zipfile.ZIP_DEFLATED) as output:
        for name, raw in sorted(files.items()):
            entry = zipfile.ZipInfo(name, (2026, 12, 29, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = (0o100755 if name.endswith('/mvnw') else 0o100644) << 16
            output.writestr(entry, raw)
    return buffer.getvalue()


def readme(slug, form, kind):
    return f'''# PrepStack — {slug} / {form} / {kind} v1

Java 21, Maven 3.9.9, JUnit 5.11.4. No backend, account or upload.
Read the complete contract at https://prepstack-ss.vercel.app/lld/practice/{slug}?form={form}
The included TASK.md is the matching versioned offline contract.

Install JDK 21, set JAVA_HOME, and check java -version and javac -version.
From this extracted folder, Windows PowerShell: `.\\mvnw.cmd test-compile`, then `.\\mvnw.cmd test`.
macOS/Linux: `sh mvnw test-compile`, then `sh mvnw test`.
The first run needs internet for the pinned Maven/dependencies. Offline `-o` works only with a populated cache.
Native Windows Java 21 is verified; other operating systems are not claimed tested.

{'This is an unfinished starter. test-compile must succeed. Tests are expected to fail with TODO/UnsupportedOperationException until you implement the contract. A Maven/JDK/dependency error is a setup error, not an expected exercise failure. All public methods are API stubs; value records define inputs/results.' if kind == 'starter' else 'This is the full reference and counts as help. Run tests before studying it, then explain the choices and limits. It is one implementation, not the only valid design or production-ready infrastructure.'}

Guided tests cover the core contract. Independent tests additionally exercise the changed rule.
Do not change the supplied tests to obtain green results; add tests for assumptions and alternatives.
Public tests are not exhaustive, a hiring cutoff, an independent review or proof of mastery.
All state is local/in-memory. No persistence or multi-process safety is promised.
See target/surefire-reports for actual test outcomes. Keep personal data out of test fixtures.
'''


def assets():
    base = {name: (PROJECT / name).read_bytes() for name in ['pom.xml', 'mvnw', 'mvnw.cmd', 'LICENSE', 'WRAPPER-LICENSE.txt']}
    for path in sorted((PROJECT / '.mvn').rglob('*')):
        if path.is_file(): base[path.relative_to(PROJECT).as_posix()] = path.read_bytes()
    generated, snippets = {}, {}
    for source in sorted((PROJECT / PACKAGE).glob('*.java')):
        text = source.read_text(encoding='utf-8')
        for match in re.finditer(r'// teaching:start ([\w-]+)\n([\s\S]*?)\s*// teaching:end \1', text):
            assert match[1] not in snippets, f'Duplicate excerpt {match[1]}'
            snippets[match[1]] = {'file': PACKAGE + source.name, 'code': textwrap.dedent(match[2]).rstrip()}
    generated[DATA / 'completionSnippets.json'] = (json.dumps(snippets, ensure_ascii=False, indent=2) + '\n').encode()
    for slug, (test_class, sources) in TASKS.items():
        item = json.loads((DATA / 'assignments' / f'{slug}.json').read_text(encoding='utf-8'))
        for form in ['guided', 'independent']:
            tests = (PROJECT / TEST / f'{test_class}Test.java').read_text(encoding='utf-8')
            if form == 'guided': tests = re.sub(r'\s*// challenge:start[\s\S]*?// challenge:end', '', tests)
            for kind in ['starter', 'reference']:
                files = dict(base)
                for name in sources:
                    source = (PROJECT / PACKAGE / f'{name}.java').read_text(encoding='utf-8')
                    if kind == 'starter':
                        if name == 'ExpenseBook': continue
                        source = starter(source)
                    files[PACKAGE + f'{name}.java'] = source.encode()
                files[TEST + f'{test_class}Test.java'] = tests.encode()
                files[TEST + 'Fixtures.java'] = (PROJECT / TEST / 'Fixtures.java').read_bytes()
                files['README.md'] = readme(slug, form, kind).encode()
                variant = item['forms'][form]
                files['TASK.md'] = ('# ' + item['title'] + f' — {form} v1\n\n' + item['intro'] + '\n\n## Contract\n\n' +
                    '\n'.join('- ' + rule for rule in item['requirements'] + item['invariants']) + '\n\n## This form\n\n' +
                    variant['change'] + '\n\n' + '\n'.join('- ' + rule for rule in variant['requirements']) + '\n').encode()
                name = f'{slug}-{form}-{kind}-v1.zip'
                generated[ROOT / 'client/public/lld/downloads' / name] = archive(files)
    # New cases and tariff supplement live separately from immutable v1 downloads.
    files = dict(base)
    for name in ['LogPipeline', 'BoundedDispatcher', 'AsyncLogger', 'Elevator', 'FixedWindowLimiter', 'SeatBookings', 'ParkingLot']:
        files[PACKAGE + name + '.java'] = (PROJECT / PACKAGE / (name + '.java')).read_bytes()
    for name in ['Fixtures', 'LogPipelineTest', 'ElevatorTest', 'FixedWindowLimiterTest', 'SeatBookingsTest', 'ParkingLotTest']:
        files[TEST + name + '.java'] = (PROJECT / TEST / (name + '.java')).read_bytes()
    files['README.md'] = ('''# PrepStack — remaining worked cases v2

Java 21 references and tests for Logging, Elevator, fixed-window Rate Limiter,
BookMyShow seat holds and the alternative Parking Lot tariff. This ZIP contains
these cases only; task-specific starters/references are separate downloads.
These are original teaching examples, not production infrastructure.

Install JDK 21 and set JAVA_HOME. Windows: `.\\mvnw.cmd test`.
macOS/Linux: `sh mvnw test`. Check java -version and javac -version first.
Maven 3.9.9 / compiler 3.13.0 / Surefire 3.5.2 / JUnit 5.11.4 are pinned.
First run needs internet for dependencies; `-o test` needs a populated cache.
Native Windows Java 21 is checked; native other-OS execution remains unverified.

Read the matching contracts at /lld/cases/logging, /elevator, /rate-limiter,
and /bookmyshow on PrepStack. The Parking Lot supplement explains the new tariff.
All state is in one process. Expiry uses explicit sweeping/terminal operations.
The elevator is a simulator. Pricing is a quote, not payment processing.
Synchronous sink callbacks must terminate and must not reenter the logger.
Async logging is bounded, not durable, and reports a finite drain timeout.
Tests/self-review do not establish independent skill or hiring readiness.
''').encode()
    generated[ROOT / 'client/public/lld/downloads/prepstack-lld-cases-v2.zip'] = archive(files)
    return generated


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    generated = assets()
    for path, raw in generated.items():
        if args.write:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)
        else:
            assert path.read_bytes() == raw, f'Stale export: {path.relative_to(ROOT)}'
    tracked = [path for path in DATA.rglob('*') if path.is_file() and path.suffix in ['.json', '.js'] and not path.name.endswith('.test.js')]
    tracked += [path for path in PROJECT.rglob('*') if path.is_file() and 'target' not in path.relative_to(PROJECT).parts]
    tracked += list(generated)
    report = {'scope': '6.4–6.7 reproducible assets; execution evidence is separate',
              'guides': 12, 'cases': 8, 'assignments': 10,
              'files': {path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest() for path in sorted(set(tracked))}}
    target = ROOT / 'docs/content/checks/lld-complete-output.json'
    if args.write: target.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    else: assert json.loads(target.read_text(encoding='utf-8')) == report, 'Stale completion inventory'
    print(f'OK: {len(generated)-1} reproducible ZIPs and exact Java excerpts')


if __name__ == '__main__': main()

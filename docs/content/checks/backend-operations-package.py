"""Build a deterministic optional download and run its actual extracted checks.
Run: python docs/content/checks/backend-operations-package.py
No dependencies, product config, network or database access.
"""
import hashlib
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')

ROOT = Path(__file__).resolve().parents[3]
SOURCE = ROOT / 'docs/content/backend'
ARCHIVE = ROOT / 'client/public/backend/downloads/operations-reference.zip'
FILES = {
    'README.md': 'operations.README.md',
    'operations-reference.mjs': 'operations-reference.mjs',
    'operations-reference.test.mjs': 'operations-reference.test.mjs',
    'operations-http.test.mjs': 'operations-http.test.mjs',
    'operations.sql': 'operations.sql',
}
with zipfile.ZipFile(ARCHIVE, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
    for target, origin in FILES.items():
        item = zipfile.ZipInfo(target, date_time=(2026, 12, 30, 0, 0, 0))
        item.compress_type = zipfile.ZIP_DEFLATED
        archive.writestr(item, (SOURCE / origin).read_bytes())
with tempfile.TemporaryDirectory(prefix='backend-operations-', dir=ROOT / '.tmp') as temporary:
    with zipfile.ZipFile(ARCHIVE) as archive:
        assert set(archive.namelist()) == set(FILES)
        archive.extractall(temporary)
    for target, origin in FILES.items():
        assert (Path(temporary) / target).read_bytes() == (SOURCE / origin).read_bytes()
    run = subprocess.run(['node', '--test', 'operations-reference.test.mjs', 'operations-http.test.mjs'], cwd=temporary, capture_output=True, text=True, encoding='utf-8')
    assert run.returncode == 0, run.stdout + run.stderr
    # Specific removed protections must be caught by the independent fixtures.
    mutations = [
        ('tenant-boundary', '&& actor.tenantId === order.tenantId', ''),
        ('stale-generation', '|| job.generation !== claim.generation', ''),
        ('lease-expiry', '|| now >= job.leaseUntil', ''),
        ('explicit-false', "values.FEATURE_ON === 'true'", 'Boolean(values.FEATURE_ON)'),
    ]
    module = Path(temporary) / 'operations-reference.mjs'
    original = module.read_text(encoding='utf-8')
    killed = []
    for name, old, new in mutations:
        assert old in original
        module.write_text(original.replace(old, new, 1), encoding='utf-8')
        changed = subprocess.run(['node', '--test', 'operations-reference.test.mjs'], cwd=temporary, capture_output=True, text=True, encoding='utf-8')
        assert changed.returncode != 0, f'Protection removal was not caught: {name}'
        killed.append(name)
    module.write_text(original, encoding='utf-8')
report = {
    'scope': 'Actual five-file extracted ZIP/source parity and Node/model/loopback execution. Selected mutation sensitivity is not a universal mutation score.',
    'archive': str(ARCHIVE.relative_to(ROOT)).replace('\\', '/'),
    'sha256': hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(),
    'fileHashes': {target: hashlib.sha256((SOURCE / origin).read_bytes()).hexdigest() for target, origin in FILES.items()},
    'result': 'passed',
    'testOutput': run.stdout,
    'selectedCaughtMutations': killed,
}
Path(__file__).with_name('backend-operations-reference-output.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print(run.stdout)
print(f'PASS {len(FILES)} extracted files match sources; {len(killed)} selected removed protections caught.')

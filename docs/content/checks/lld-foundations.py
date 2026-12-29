"""Bind web excerpts/downloads to the canonical Java project. No network calls.

Run with --write after editing source; otherwise fail on stale generated assets.
Java execution is separate: unzip the download, set JAVA_HOME to Java 21, run mvnw test.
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
PROJECT = ROOT / 'docs/content/lld/java'
DATA = ROOT / 'client/src/data/lld'
DOWNLOAD = ROOT / 'client/public/lld/downloads/prepstack-lld-foundations-v1.zip'


def generated_assets():
    files = sorted(path for path in PROJECT.rglob('*') if path.is_file()
                   and ('target' not in path.relative_to(PROJECT).parts)
                   and path.suffix != '.log')
    snippets = {}
    for path in files:
        if path.suffix != '.java':
            continue
        source = path.read_text(encoding='utf-8').replace('\r\n', '\n')
        for match in re.finditer(r'^[ \t]*// teaching:start ([\w-]+)\n(.*?)^[ \t]*// teaching:end \1', source, re.M | re.S):
            identity, code = match.groups()
            if identity in snippets:
                raise ValueError(f'Duplicate teaching marker: {identity}')
            snippets[identity] = {'file': path.relative_to(PROJECT).as_posix(),
                                  'code': textwrap.dedent(code).strip()}
    raw_snippets = (json.dumps(snippets, ensure_ascii=False, indent=2) + '\n').encode('utf-8')
    archive = io.BytesIO()
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as output:
        for path in files:
            relative = path.relative_to(PROJECT).as_posix()
            entry = zipfile.ZipInfo('prepstack-lld-foundations/' + relative, (2026, 12, 29, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = (0o100755 if relative == 'mvnw' else 0o100644) << 16
            output.writestr(entry, path.read_bytes())
    return snippets, {DATA / 'snippets.json': raw_snippets, DOWNLOAD: archive.getvalue()}, files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    snippets, assets, files = generated_assets()
    for path, data in assets.items():
        if args.write:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
        elif not path.exists() or path.read_bytes() != data:
            raise ValueError(f'Stale asset: {path.relative_to(ROOT)}. Run with --write.')

    catalog = json.loads((DATA / 'catalog.json').read_text(encoding='utf-8'))
    assert [len(catalog[key]) for key in ['guides', 'cases', 'assignments']] == [12, 8, 10]
    identities = [item['id'] for group in ['guides', 'cases', 'assignments'] for item in catalog[group]]
    assert len(identities) == len(set(identities))
    # This immutable v1 archive covers only the original six guides; later batches have separate assets.
    available = [item for item in catalog['guides'][:6] if item['status'] == 'available']
    assert len(available) == 6
    for item in available:
        guide = json.loads((DATA / (item['slug'] + '.json')).read_text(encoding='utf-8'))
        assert guide['id'] == item['id'] and guide['order'] == item['order']
        assert len(guide['sections']) >= 5 and guide['sources'] and guide['exercise']['check']
        for section in guide['sections']:
            if 'codeId' in section:
                assert section['codeId'] in snippets
        assert all(source['url'].startswith('https://') for source in guide['sources'])

    result = {'scope': 'Phase 6.1 generated-content parity; Java execution recorded separately',
              'guides': len(available), 'snippets': len(snippets), 'projectFiles': len(files),
              'downloadSha256': hashlib.sha256(DOWNLOAD.read_bytes()).hexdigest(),
              'sourceSha256': {path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
                               for path in files}}
    report = ROOT / 'docs/content/checks/lld-foundations-output.json'
    if args.write:
        report.write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    else:
        assert json.loads(report.read_text(encoding='utf-8')) == result, 'Stale source inventory'
    print(f"OK: {len(available)} guides, {len(snippets)} source-bound snippets, {len(files)} project files; download matches source")


if __name__ == '__main__':
    main()

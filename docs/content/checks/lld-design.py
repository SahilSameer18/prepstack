"""Generate/check versioned Phase 6.2–6.3 snippets and download; no network or Java execution.

Java execution and mutations are separate. --write refreshes deterministic assets before release.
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
PROJECT = ROOT / 'docs/content/lld/java-design-v1'
DATA = ROOT / 'client/src/data/lld'
DOWNLOAD = ROOT / 'client/public/lld/downloads/prepstack-lld-design-v1.zip'


def assets():
    files = sorted(path for path in PROJECT.rglob('*') if path.is_file()
                   and 'target' not in path.relative_to(PROJECT).parts and path.suffix != '.log')
    snippets = {}
    archive = io.BytesIO()
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as output:
        for path in files:
            relative = path.relative_to(PROJECT).as_posix()
            entry = zipfile.ZipInfo('prepstack-lld-design/' + relative, (2026, 12, 29, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = (0o100755 if relative == 'mvnw' else 0o100644) << 16
            output.writestr(entry, path.read_bytes())
            if path.suffix != '.java':
                continue
            source = path.read_text(encoding='utf-8').replace('\r\n', '\n')
            for match in re.finditer(r'^[ \t]*// teaching:start ([\w-]+)\n(.*?)^[ \t]*// teaching:end \1', source, re.M | re.S):
                identity, code = match.groups()
                assert identity not in snippets, f'Duplicate excerpt: {identity}'
                snippets[identity] = {'file': relative, 'code': textwrap.dedent(code).strip()}
    return snippets, files, {
        DATA / 'designSnippets.json': (json.dumps(snippets, ensure_ascii=False, indent=2) + '\n').encode('utf-8'),
        DOWNLOAD: archive.getvalue(),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    snippets, files, generated = assets()
    old_snippets = json.loads((DATA / 'snippets.json').read_text(encoding='utf-8'))
    assert not (old_snippets.keys() & snippets.keys()), 'Do not replace v1 foundation excerpts'
    for path, raw in generated.items():
        if args.write:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)
        else:
            assert path.read_bytes() == raw, f'Stale asset: {path.relative_to(ROOT)}'
    catalog = json.loads((DATA / 'catalog.json').read_text(encoding='utf-8'))
    assert [len(catalog[key]) for key in ['guides', 'cases', 'assignments']] == [12, 8, 10]
    assert all(item['status'] == 'available' for item in catalog['guides'])
    # This immutable v1 check owns the original four cases, not future catalogue
    # availability. The completion check owns all 12/8/10 current identities.
    assert all(item['status'] == 'available' for item in catalog['cases'][:4])
    for item in catalog['guides'][6:]:
        guide = json.loads((DATA / (item['slug'] + '.json')).read_text(encoding='utf-8'))
        assert guide['id'] == item['id'] and guide['order'] == item['order']
        assert len(guide['sections']) >= 5 and guide['guidedTask']['answer']
        for section in guide['sections']:
            if 'codeId' in section:
                assert section['codeId'] in snippets
    for item in catalog['cases'][:4]:
        case = json.loads((DATA / 'cases' / (item['slug'] + '.json')).read_text(encoding='utf-8'))
        assert case['id'] == item['id'] and case['version'] == 1
        assert list(case['stages']) == ['understand', 'model', 'implement', 'defend']
        assert len(case['review']) == 7 and case['sources']
        for stage in case['stages'].values():
            assert stage['task']['answer'] and len(stage['sections']) >= 3
            for section in stage['sections']:
                if 'codeId' in section:
                    assert section['codeId'] in snippets
        assert any('diagram' in section for section in case['stages']['model']['sections'])
    report = {
        'scope': '6.2–6.3 exact source/download/excerpt parity; Java results recorded separately',
        'guidesAdded': 6, 'fullCases': 4, 'assignmentsImplemented': 0, 'snippets': len(snippets),
        'downloadSha256': hashlib.sha256(DOWNLOAD.read_bytes()).hexdigest(),
        'sourceSha256': {path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest() for path in files},
        'foundationV1Sha256': hashlib.sha256((DOWNLOAD.parent / 'prepstack-lld-foundations-v1.zip').read_bytes()).hexdigest(),
        'contentSha256': {
            path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_text(encoding='utf-8').replace('\r\n', '\n').encode('utf-8')).hexdigest()
            for path in [DATA / 'catalog.json', *[DATA / (item['slug'] + '.json') for item in catalog['guides']],
                         *[DATA / 'cases' / (item['slug'] + '.json') for item in catalog['cases'][:4]]]
        },
    }
    target = ROOT / 'docs/content/checks/lld-design-output.json'
    if args.write:
        target.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    else:
        recorded = json.loads(target.read_text(encoding='utf-8'))
        if (ROOT / 'docs/content/checks/lld-complete-output.json').exists():
            current = json.loads((ROOT / 'docs/content/checks/lld-complete-output.json').read_text(encoding='utf-8'))
            catalog_path = 'client/src/data/lld/catalog.json'
            assert current['files'][catalog_path] == hashlib.sha256((DATA / 'catalog.json').read_bytes()).hexdigest()
            report['contentSha256'][catalog_path] = recorded['contentSha256'][catalog_path]
        assert recorded == report, 'Stale source inventory'
    print(f'OK: 6 new guides, 4 full cases, {len(snippets)} excerpts; versioned download matches source')


if __name__ == '__main__':
    main()

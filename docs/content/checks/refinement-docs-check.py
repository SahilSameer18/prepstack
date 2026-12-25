"""Check the consolidated plans without an app, database, provider or Downloads folder."""
from pathlib import Path
from urllib.parse import unquote
import json
import re

ROOT = Path(__file__).resolve().parents[3]
FILES = list((ROOT / 'docs/refinement-plans').glob('*.md'))
FILES += list((ROOT / 'direction/whole').glob('*.md'))
FILES += [ROOT / name for name in [
    'BUILD_CHECKLIST.md', 'PROJECT_STATUS.md', 'TESTING.md', 'README.md',
    'direction/README.md', 'docs/HANDOFF.md', 'docs/content/NOTES_TEMPLATE.md',
    'docs/content/REVIEW_CHECKLIST.md', 'docs/plans/DSA_LESSONS_PLAN.md',
    *['direction/module/' + name for name in [
        'MY_PLAN_MODULE.md', 'ROADMAP_MODULE.md',
        'PREPSTACK_PROJECTS_WORKSPACE_MASTER_PLAN.md',
        'PREPSTACK_ROLE_ANALYZER_CAREER_MASTER_PLAN.md',
        'PREPSTACK_KNOWLEDGE_SEARCH_ASK_MASTER_PLAN.md',
        'PREPSTACK_PRACTICE_SKILL_ASSESSMENT_MASTER_PLAN.md',
    ]],
]]


def anchors(path):
    text = path.read_text(encoding='utf-8-sig')
    headings = re.findall(r'^#{1,6}\s+(.+?)\s*#*$', text, re.M)
    result = set()
    for heading in headings:
        heading = re.sub(r'<[^>]+>', '', heading).lower()
        result.add(re.sub(r'[^\w\- ]', '', heading).replace(' ', '-'))
    result.update(re.findall(r'(?:id|name)=["\']([^"\']+)', text))
    return result


broken = []
checked = 0
for path in FILES:
    text = path.read_text(encoding='utf-8-sig')
    for match in re.finditer(r'(?<!!)\[[^\]\n]+\]\(([^)\n]+)\)', text):
        url = match.group(1).strip('<>')
        if re.match(r'\w+:', url) or url.startswith('//'):
            continue
        checked += 1
        destination, _, fragment = unquote(url).partition('#')
        target = (path.parent / destination).resolve() if destination else path
        if not target.exists() or (
            fragment and target.suffix in ['.md', '.html'] and fragment not in anchors(target)
        ):
            broken.append(f'{path.relative_to(ROOT)}: {url}')
    if path.parent.name == 'refinement-plans':
        assert 'Consolidated authority and approval boundary' in text, path
        assert 'BUILD_CHECKLIST.md#current-execution' in text, path

standard = (ROOT / 'docs/refinement-plans/PREPSTACK_TEACHING_AND_LEARNER_EXPERIENCE_FIX.md').read_text(encoding='utf-8')
assert '```java' not in standard, 'No Java sample blocks in this review'
samples = standard.split('## Reviewable content and screen proposals', 1)[1]
# Check the displayed traces against enumeration, not an algorithm claimed to be taught.
window = [2, 4, 1, 7, 3, 5]
expected = [sum(window[i:i + 3]) for i in range(len(window) - 2)]
for index, total in enumerate(expected):
    group = ','.join(map(str, window[index:index + 3]))
    assert f'[{group}] = {total}' in samples
pairs = [3, -1, 6, 2, -4, 5]
pair_trace = ', '.join(str(sum(pairs[i:i + 2])).replace('-', '−') for i in range(len(pairs) - 1))
assert f'sums {pair_trace}' in samples
checklist = (ROOT / 'BUILD_CHECKLIST.md').read_text(encoding='utf-8')
assert '**Next decision — owner approval:**' in checklist
assert all(label in checklist for label in ['Content review', 'Technical verification', 'Learner-experience validation', 'Publication'])
print(json.dumps({'documents': len(FILES), 'local_links': checked, 'broken_links': broken,
                  'checks': 'authority links, approval gate, four status dimensions, no Java sample blocks, worked trace arithmetic'}, indent=2))
raise SystemExit(bool(broken))

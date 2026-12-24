// Compile the exact authored Java, compare every worked result, then run
// deliberately slower independent references. No database, network or AI calls.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '../../..');
const directory = 'client/src/pages/dsaThinking/content/linear';
const manifest = require('../../../client/src/pages/dsaThinking/content/linear/manifest.json');

const calls = {
  'limiting-wall': 'containerArea(new int[]{2,5,1,4})',
  'side-bounded-water': 'trappedWater(new int[]{3,0,2,0,4})',
  'last-seen-jump': 'longestUnique("abba")',
  'prefix-suffix-product': 'productsExcept(new int[]{2,0,3})',
  'row-major-search': 'rowMajorContains(new int[][]{{1,3,5},{7,9,11}},9)',
  'earlier-minimum': 'oneTradeProfit(new int[]{8,2,6,1,4})',
  'output-contract': 'firstMatch(new int[]{7,7,1}, 7)',
  'trace-state': 'countMatches(new int[]{7,1,7}, 7)',
  'boundaries-and-cost': 'totalAsLong(new int[]{2147483647,1})',
  'complement-lookup': 'hashPair(new int[]{6,2,5}, 7)',
  'frequency-counts': 'equalPairs(new int[]{2,2,2})',
  'canonical-grouping': 'groupWords(new String[]{"ab","ba","aab"})',
  'set-runs': 'longestRun(new int[]{8,3,2,4,3})',
  'static-range-sums': 'rangeSum(new int[]{3,-2,6,1}, 1, 3)',
  'prefix-frequency': 'targetRanges(new int[]{0,0}, 0)',
  'offline-difference': 'rangeAdd(4, new int[][]{{1,3,5}})',
  'rectangle-prefix': 'rectangleSum(new int[][]{{1,2},{3,4}},0,1,2,2)',
  'sorted-pair': 'findPair(new int[]{1,3,5,8,12},11)',
  'symmetric-ends': 'exactPalindrome("abba")',
  'anchor-and-pair': 'zeroTriples(new int[]{-2,0,1,1,2})',
  'stable-filter': 'keepNonzero(new int[]{0,4,0,2})',
  'sorted-deduplication': 'uniqueSorted(new int[]{1,1,3,3,5})',
  'three-way-partition': 'threeWay(new int[]{1,2,0})',
  'fixed-sum': 'maxWindowSum(new int[]{-4,2,-1,3},2)',
  'fixed-frequency': 'fixedDistinct(new int[]{2,2,3},2)',
  'fixed-anagram': 'containsPermutation("cbab","ab")',
  'longest-at-most': 'longestAtMost(new int[]{1,2,1,3},2)',
  'shortest-nonnegative-sum': 'shortestNonnegative(new int[]{2,1,4},5)',
  'minimum-cover': 'minimumCover("baca","aa")',
  'exactly-k-via-at-most': 'exactlyDistinct(new int[]{1,2,1},2)',
  'sort-and-scan': 'sortedDuplicate(new int[]{4,1,4})',
  'merge-sorted-streams': 'mergeOrdered(new int[]{1,4},new int[]{2,4})',
  'partition-selection': 'selectRank(new int[]{7,1,5},1)',
  'merge-inversions': 'inversions(new int[]{3,1,2})',
  'lower-upper-bound': 'equalRange(new int[]{1,3,3,5},3)',
  'monotone-predicate': 'firstTrue(new boolean[]{false,false,true,true})',
  'rotated-order': 'rotatedIndex(new int[]{5,7,1,3},1)',
  'search-answer-space': 'shippingCapacity(new int[]{2,3,2},2)',
  'nested-delimiters': 'balancedBrackets("([])")',
  'postfix-evaluation': 'evaluatePostfix(new String[]{"8","2","/","3","-"})',
  'fifo-simulation': 'queueFinish(new int[]{1,2,1},1)',
  'next-greater': 'nextGreaterIndices(new int[]{2,2,3})',
  'histogram-boundaries': 'histogramArea(new int[]{2,1,2})',
  'window-extreme': 'windowMaxima(new int[]{4,1,3},2)',
  'negative-sum-shortest': 'shortestSigned(new int[]{1,-1,5},5)',
  'merge-closed': 'mergeClosed(new int[][]{{1,3},{3,5},{8,9}})',
  'half-open-peak': 'peakConcurrent(new int[][]{{1,3},{3,5}})',
  'union-length': 'coveredLength(new int[][]{{1,4},{3,6},{8,9}})',
  'earliest-finish': 'mostCompatible(new int[][]{{0,4},{1,2},{2,3}})',
  'farthest-reachable': 'canReach(new int[]{2,0,1,0})',
  'minimum-jump-layers': 'minimumJumps(new int[]{2,3,0,1,0})',
  'kadane-ending-here': 'maximumSum(new int[]{-3,4,-1,2})',
  'product-extremes': 'maximumProduct(new int[]{-2,3,-4})',
  'majority-candidate': 'majority(new int[]{3,1,3})',
  'two-majority-candidates': 'frequentThirds(new int[]{2,2,3,3,1})',
  'spiral-boundaries': 'spiral(new int[][]{{1,2,3},{4,5,6}})',
  'square-rotation': 'rotateSquare(new int[][]{{1,2},{3,4}})',
  'row-column-markers': 'zeroRowsColumns(new int[][]{{1,0},{1,1}})',
  'staircase-search': 'staircaseContains(new int[][]{{1,4,7},{2,5,8}},5)',
};

async function loadGuides() {
  return Promise.all(manifest.map(async ({ patternId }) => {
    const module = await import(pathToFileURL(path.join(root, directory, patternId + '.js')).href);
    return module.default;
  }));
}

function sourceVersion() {
  const files = fs.readdirSync(path.join(root, directory)).filter((file) => /\.(js|json)$/.test(file)).sort().map((file) => `${directory}/${file}`);
  files.push('client/src/pages/dsaThinking/content/developmentGuide.js');
  files.push('docs/content/checks/dsa-linear-check.cjs', 'docs/content/checks/dsa-linear-reference.java');
  const hash = createHash('sha256');
  for (const file of files) hash.update(file + '\n' + fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n'));
  return { files, sha256: hash.digest('hex') };
}

async function main() {
  const guides = await loadGuides();
  const { assertGuide } = await import(pathToFileURL(path.join(root, 'client/src/pages/dsaThinking/guideValidation.js')).href);
  const catalog = require('../../../client/src/data/dsaThinkingCatalog.json');
  for (const guide of guides) assertGuide(guide, catalog.patterns.find((entry) => entry.id === guide.patternId));
  const units = guides.flatMap((guide) => guide.subpatterns.map((unit) => ({ ...unit, family: guide.patternId })));
  assert.equal(units.length, 59);
  assert.deepEqual([...new Set(units.map((unit) => unit.id))].sort(), Object.keys(calls).sort());
  const code = [...new Set(units.map((unit) => unit.example.code))].join('\n\n');
  const printExamples = units.map((unit) => `System.out.println("EXAMPLE\\t${unit.id}\\t" + DsaLinearReference.render(${calls[unit.id]}));`).join('\n');
  const target = path.join(root, '.tmp/phase42/java');
  fs.mkdirSync(target, { recursive: true });
  const generated = path.join(target, 'DsaLinearCheck.java');
  fs.writeFileSync(generated, `import java.util.*;\nimport java.math.BigInteger;\npublic class DsaLinearCheck {\n${code}\npublic static void main(String[] args) {\n${printExamples}\nDsaLinearReference.run();\n}\n}\n`);
  execFileSync('javac', ['--release', '21', '-d', target, generated, path.join(__dirname, 'dsa-linear-reference.java')], { stdio: 'pipe' });
  const output = execFileSync('java', ['-cp', target, 'DsaLinearCheck'], { encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 });
  const results = new Map(output.trim().split(/\r?\n/).filter((line) => line.startsWith('EXAMPLE\t')).map((line) => { const [, id, value] = line.split('\t'); return [id, value]; }));
  for (const unit of units) assert.equal(results.get(unit.id), unit.example.expected, `${unit.family}/${unit.id} displayed result`);
  const report = {
    phase: '4.2', status: 'self-checked-development', sources: sourceVersion(),
    compiler: execFileSync('javac', ['-version'], { encoding: 'utf8' }).trim(), target: 'Java 21 on installed JVM; not a native Java 21 runtime',
    guides: guides.map((guide) => ({ id: guide.id, version: guide.version, sha256: createHash('sha256').update(JSON.stringify(guide)).digest('hex'), subpatterns: guide.subpatterns.map((unit) => unit.id), tasks: guide.tasks.map((task) => task.id) })),
    workedResults: results.size,
    referenceOutput: output.trim().split(/\r?\n/).filter((line) => !line.startsWith('EXAMPLE\t')),
    limits: 'Exact authored code and finite references only. Trace wording/source/conditions are self-reviewed, not a proof of every possible input or verified learner performance. No database, paid API or production release.',
  };
  fs.writeFileSync(path.join(__dirname, 'dsa-linear-check-output.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ guides: guides.length, subpatterns: units.length, tasks: guides.flatMap((guide) => guide.tasks).length, workedResults: results.size, references: report.referenceOutput }, null, 2));
}

if (require.main === module) main().catch((error) => { console.error(error.stderr?.toString() || error); process.exitCode = 1; });
module.exports = { loadGuides, sourceVersion };

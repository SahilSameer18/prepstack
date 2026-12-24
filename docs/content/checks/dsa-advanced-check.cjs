// Exact authored Java + independent finite references. Local JDK only.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '../../..');
const directory = 'client/src/pages/dsaThinking/content/advanced';
const manifest = require('../../../client/src/pages/dsaThinking/content/advanced/manifest.json');
const calls = {
  'save-next-reverse': 'listValues(reverseLinks(list(1,2,3)))',
  'dummy-gap-removal': 'listValues(removeFromEnd(list(4,5),2))',
  'slow-fast-entry': 'cycleExample()',
  'merge-linked-frontiers': 'listValues(mergeLinks(list(1,4),list(2,4)))',
  'recursive-contract': 'sumFrom(new int[]{2,-1,4},0)',
  'divide-shrinking-region': 'rangeMaximum(new int[]{3,8,1,6},0,4)',
  'reuse-one-half-result': 'exactPower(3,5)',
  'subset-choose-skip': 'allSubsets(new int[]{1,2})',
  'permutation-used-choices': 'uniquePermutations(new int[]{1,1,2})',
  'positive-combination-pruning': 'combinations(new int[]{2,3},6)',
  'grid-path-undo': 'boardWord(new char[][]{{\'a\',\'b\'},{\'c\',\'d\'}},"abdc")',
  'subtree-height-diameter': 'treeSummary(tree(2,leaf(1),leaf(3)))',
  'root-leaf-carried-state': 'rootLeafSum(tree(2,leaf(3),null),2)',
  'tree-path-gain': 'maximumTreePath(tree(-2,leaf(4),leaf(5)))',
  'lowest-common-identity': 'ancestorExample()',
  'snapshot-level-size': 'treeLevels(tree(1,leaf(2),leaf(3)))',
  'first-real-leaf': 'minimumLeafDepth(tree(7,null,leaf(8)))',
  'bst-safe-subtree': 'bstContains(tree(4,leaf(2),leaf(6)),6)',
  'ancestor-bounds': 'strictBst(tree(5,null,tree(8,leaf(4),null)))',
  'inorder-rank': 'bstRank(tree(4,leaf(2),leaf(6)),2)',
  'bounded-top-k': 'kthLargest(new int[]{5,1,5,3},2)',
  'heap-merge-frontiers': 'mergeRuns(new int[][]{{1,6},{2,4},{}})',
  'two-heap-median': 'prefixMedians(new int[]{2,8,4})',
  'trie-terminal-prefix': 'trieQuery(new String[]{"cart"},"car")',
  'trie-wildcard-branching': 'wildcardWord(new String[]{"cat","cup"},"c.t")',
  'component-outer-loop': 'components(new int[][]{{1},{0},{},{}})',
  'multi-source-grid': 'nearestSources(new int[][]{{1,0,0,1}})',
  'bipartite-colouring': 'bipartite(new int[][]{{1,2},{0,2},{0,1}})',
  'state-key-inventory': 'movesWithKey(new int[][]{{1,2},{0},{}},0,2,1,2)',
  'unmet-dependency-queue': 'dependencyOrder(new int[][]{{2},{2},{}})',
  'active-finished-dfs': 'directedCycle(new int[][]{{1,2},{2},{}})',
  'union-connectivity': 'joinedComponents(4,new int[][]{{0,1},{1,2},{0,2}})',
  'union-cycle-edge': 'cycleClosingEdges(2,new int[][]{{0,1},{0,1}})',
  'nonnegative-relaxation': 'dijkstraDistances(3,new int[][]{{0,1,7},{0,2,2},{2,1,1}},0)',
  'zero-one-relaxation': 'zeroOneDistances(3,new int[][]{{0,1,1},{0,2,0},{2,1,0}},0)',
  'negative-edge-passes': 'bellmanDistances(3,new int[][]{{0,1,4},{0,2,5},{1,2,-3}},0)',
  'all-pairs-intermediate': 'allPairs(3,new int[][]{{0,1,4},{1,2,-1},{0,2,8}})',
  'kruskal-safe-join': 'kruskalForest(4,new int[][]{{0,1,2},{1,2,1},{0,2,5}})',
  'prim-cut-frontier': 'primForest(3,new int[][]{{0,1,4},{0,2,5},{1,2,2}})',
  'lowlink-bridge-identity': 'bridgeIds(3,new int[][]{{0,1},{0,1},{1,2}})',
  'lowlink-cut-root': 'articulationVertices(3,new int[][]{{0,1},{1,2}})',
  'mutual-reachability-reference': 'strongGroupReference(new int[][]{{1},{0,2},{3},{2}})',
  'euler-edge-contract': 'eulerKind(3,new int[][]{{0,1},{1,2}})',
  'memo-complete-state': 'memoFibonacci(6)',
  'grid-dependency-order': 'gridPaths(new int[][]{{0,0,0},{0,1,0}})',
  'minimum-unreachable-state': 'minimumCoins(new int[]{1,3,4},6)',
  'zero-one-capacity': 'zeroOneValue(new int[]{2},new int[]{3},4)',
  'unbounded-capacity': 'unlimitedValue(new int[]{2},new int[]{3},4)',
  'sequence-reconstruction': 'commonSubsequence("abc","ac")',
  'strict-increasing-tails': 'increasingLength(new int[]{3,1,2,2})',
  'tree-selected-state': 'independentTree(tree(4,leaf(3),leaf(3)))',
  'interval-split-order': 'matrixChain(new int[]{2,3,4,2})',
  'subset-assignment-state': 'assignmentCost(new int[][]{{4,1},{2,5}})',
  'digit-state-reference': 'digitSumReference(20,2)',
  'xor-paired-counts': 'unpairedValue(new int[]{4,-2,4})',
  'fixed-width-one-bits': 'oneBits(-1)',
  'bounded-subset-masks': 'maskSubsets(new int[]{6,9})',
  'remainder-gcd': 'intGcd(18,12)',
  'exact-choice-count': 'chooseCount(4,2)',
  'exact-turn-orientation': 'turnSign(0,0,2,0,1,3)',
  'kmp-border-fallback': 'exactMatches("aaaa","aa")',
  'z-prefix-window': 'zValues("ababa")',
  'hash-filter-exact-check': 'filteredMatches("ababa","aba")',
  'dynamic-sum-reference': 'assignedRangeReference(new int[]{2,3,4},1,8,0,3)',
  'associative-summary-reference': 'rangeMinimumReference(new int[]{1,7,4},1,3)',
  'range-update-contract-reference': 'addedTotalReference(new int[]{1,2,3},0,2,4)',
};

async function loadGuides() {
  return Promise.all(manifest.map(async entry => (await import(pathToFileURL(path.join(root,directory,entry.patternId+'.js')).href)).default));
}
function sourceVersion() {
  const files = fs.readdirSync(path.join(root,directory)).filter(file => /\.(js|json)$/.test(file)).sort().map(file => `${directory}/${file}`);
  files.push('client/src/pages/dsaThinking/content/linear/authoring.js', 'client/src/pages/dsaThinking/content/linear/manifest.json', 'client/src/data/dsaThinkingCatalog.json', 'docs/content/checks/dsa-advanced-check.cjs','docs/content/checks/dsa-advanced-reference.java');
  const hash = createHash('sha256');
  for (const file of files) hash.update(file+'\n'+fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n'));
  return { files, sha256: hash.digest('hex') };
}
async function main() {
  const guides = await loadGuides();
  const catalog = require('../../../client/src/data/dsaThinkingCatalog.json');
  const { assertGuide } = await import(pathToFileURL(path.join(root,'client/src/pages/dsaThinking/guideValidation.js')).href);
  for (const guide of guides) assertGuide(guide,catalog.patterns.find(entry => entry.id === guide.patternId));
  const units = guides.flatMap(guide => guide.subpatterns);
  assert.equal(units.length,66);
  assert.deepEqual(units.map(unit => unit.id).sort(),Object.keys(calls).sort());
  const support = [...new Set(guides.flatMap(guide => [guide.supportCode || []].flat()))].join('\n\n');
  const methods = [...new Set(units.map(unit => unit.example.code))].join('\n\n');
  const print = units.map(unit => `System.out.println("EXAMPLE\\t${unit.id}\\t"+render(${calls[unit.id]}));`).join('\n');
  const target = path.join(root,'.tmp/phase4344/java'); fs.mkdirSync(target,{recursive:true});
  const generated = path.join(target,'DsaAdvancedCheck.java');
  fs.writeFileSync(generated,`import java.util.*;\nimport java.math.BigInteger;\npublic class DsaAdvancedCheck {\n${support}\n${methods}\n}\nclass DsaAdvancedRunner extends DsaAdvancedReference {\npublic static void main(String[] args) {\n${print}\nrun();\n}\n}\n`);
  execFileSync('javac',['--release','21','-d',target,generated,path.join(__dirname,'dsa-advanced-reference.java')],{stdio:'pipe'});
  const output = execFileSync('java',['-cp',target,'DsaAdvancedRunner'],{encoding:'utf8',maxBuffer:2*1024*1024});
  const lines = output.trim().split(/\r?\n/);
  const results = new Map(lines.filter(line => line.startsWith('EXAMPLE\t')).map(line => { const [,id,value] = line.split('\t'); return [id,value]; }));
  for (const unit of units) assert.equal(results.get(unit.id),unit.example.expected,unit.id+' displayed result');
  const report = {
    phase: '4.3–4.4', status: 'self-checked-development', sources: sourceVersion(),
    compiler: execFileSync('javac',['-version'],{encoding:'utf8'}).trim(), target: 'Java 21 release target on installed JVM, not a native Java 21 runtime',
    guides: guides.map(guide => ({id:guide.id,version:guide.version,sha256:createHash('sha256').update(JSON.stringify(guide)).digest('hex'),subpatterns:guide.subpatterns.map(unit => unit.id),tasks:guide.tasks.map(task => task.id)})),
    workedResults: results.size, referenceOutput: lines.filter(line => !line.startsWith('EXAMPLE\t')),
    limits: 'Finite exact-code/reference checks and authored-answer arithmetic; no learner code grading, independent review, live data, paid APIs or release.',
  };
  fs.writeFileSync(path.join(__dirname,'dsa-advanced-check-output.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({guides:guides.length,units:units.length,tasks:guides.flatMap(guide=>guide.tasks).length,references:report.referenceOutput},null,2));
}
if (require.main === module) main().catch(error => { console.error(error.stderr?.toString() || error); process.exitCode=1; });
module.exports = { loadGuides, sourceVersion };

import { catalog } from './thinkingCatalog';
import { assertGuide } from './guideValidation';
import manifest from './content/linear/manifest.json' with { type: 'json' };
import advancedManifest from './content/advanced/manifest.json' with { type: 'json' };

// Owner-approved guides load on demand. Their authored versions stay unchanged
// so existing task IDs, help tracking and indexed source references remain valid.
const developmentGuides = {
  foundations: () => import('./content/linear/foundations.js'),
  hashing: () => import('./content/linear/hashing.js'),
  'prefix-difference': () => import('./content/linear/prefix-difference.js'),
  'inward-pointers': () => import('./content/linear/inward-pointers.js'),
  'read-write-pointers': () => import('./content/linear/read-write-pointers.js'),
  'fixed-window': () => import('./content/linear/fixed-window.js'),
  'variable-window': () => import('./content/linear/variable-window.js'),
  'sorting-selection': () => import('./content/linear/sorting-selection.js'),
  'binary-search': () => import('./content/linear/binary-search.js'),
  'stack-queue': () => import('./content/linear/stack-queue.js'),
  'monotonic-stack-deque': () => import('./content/linear/monotonic-stack-deque.js'),
  'intervals-sweep': () => import('./content/linear/intervals-sweep.js'),
  greedy: () => import('./content/linear/greedy.js'),
  'running-state': () => import('./content/linear/running-state.js'),
  'matrix-traversal': () => import('./content/linear/matrix-traversal.js'),
  'linked-pointers': () => import('./content/advanced/linked-pointers.js'),
  recursion: () => import('./content/advanced/recursion.js'),
  backtracking: () => import('./content/advanced/backtracking.js'),
  'tree-dfs': () => import('./content/advanced/tree-dfs.js'),
  'tree-bfs': () => import('./content/advanced/tree-bfs.js'),
  bst: () => import('./content/advanced/bst.js'),
  heaps: () => import('./content/advanced/heaps.js'),
  trie: () => import('./content/advanced/trie.js'),
  'graph-traversal': () => import('./content/advanced/graph-traversal.js'),
  'topological-order': () => import('./content/advanced/topological-order.js'),
  dsu: () => import('./content/advanced/dsu.js'),
  'shortest-paths': () => import('./content/advanced/shortest-paths.js'),
  mst: () => import('./content/advanced/mst.js'),
  'graph-structure': () => import('./content/advanced/graph-structure.js'),
  'dp-state': () => import('./content/advanced/dp-state.js'),
  'dp-variants': () => import('./content/advanced/dp-variants.js'),
  bits: () => import('./content/advanced/bits.js'),
  math: () => import('./content/advanced/math.js'),
  'string-matching': () => import('./content/advanced/string-matching.js'),
  'range-structures': () => import('./content/advanced/range-structures.js'),
};
const taskSources = new Map([...manifest, ...advancedManifest].flatMap((entry) => entry.taskIds.map((id) => [id, entry.patternId])));

export const availablePatternIds = Object.keys(developmentGuides);
export const hasDevelopmentGuide = (patternId) => Object.hasOwn(developmentGuides, patternId);

export async function loadGuide(patternId) {
  const pattern = catalog.patterns.find((entry) => entry.id === patternId);
  if (!pattern) return { status: 'missing' };
  if (!hasDevelopmentGuide(patternId)) return { status: 'planned', pattern };
  const module = await developmentGuides[patternId]();
  return { status: 'ready', pattern, guide: assertGuide(module.default, pattern) };
}

export async function loadTask(taskId) {
  const patternId = taskSources.get(taskId);
  if (!patternId) return { status: 'missing' };
  // Load only the owning guide, rather than downloading every guide to search.
  const result = await loadGuide(patternId);
  const task = result.guide.tasks.find((entry) => entry.id === taskId);
  if (!task) throw new Error('Reconcile the authored task manifest');
  return { ...result, task };
}

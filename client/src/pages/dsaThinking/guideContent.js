import { catalog } from './thinkingCatalog';
import { assertGuide } from './guideValidation';
import manifest from './content/linear/manifest.json';

// A mapped destination does not publish material. These authored drafts remain
// behind the existing development-route boundary until the release checks pass.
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
};
const taskSources = new Map(manifest.flatMap((entry) => entry.taskIds.map((id) => [id, entry.patternId])));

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

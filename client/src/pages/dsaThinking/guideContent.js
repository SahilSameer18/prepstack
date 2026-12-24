import { catalog } from './thinkingCatalog';
import { assertGuide } from './guideValidation';

// Adding a mapping does not publish a guide. This registry is development-only.
const developmentGuides = {
  'inward-pointers': () => import('./content/developmentGuide'),
};

export const hasDevelopmentGuide = (patternId) => Object.hasOwn(developmentGuides, patternId);

export async function loadGuide(patternId) {
  const pattern = catalog.patterns.find((entry) => entry.id === patternId);
  if (!pattern) return { status: 'missing' };
  if (!hasDevelopmentGuide(patternId)) return { status: 'planned', pattern };
  const module = await developmentGuides[patternId]();
  return { status: 'ready', pattern, guide: assertGuide(module.default, pattern) };
}

export async function loadTask(taskId) {
  for (const patternId of Object.keys(developmentGuides)) {
    const result = await loadGuide(patternId);
    const task = result.guide.tasks.find((entry) => entry.id === taskId);
    if (task) return { ...result, task };
  }
  return { status: 'missing' };
}

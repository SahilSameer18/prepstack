import { studyMaterial } from './studyPlan';
export const STUDY_HELP_OPENED_EVENT = 'prepstack:study-help-opened';

/**
 * Deterministic-first "Stuck?" help resolver for My Plan task detail dialog.
 * - Catalog notes / roadmap / behavioral items already know their PrepStack link (0 API calls).
 * - Custom student tasks fall back to on-demand semantic search (/api/knowledge/search).
 * - DSA problems return 'none' in v1 (external links, no CS notes mapping).
 */
export function resolveRelatedHelp(item) {
  if (!item) return { kind: 'none' };

  if (item.type === 'notes' || item.type === 'roadmap' || item.type === 'behavioral') {
    const mat = studyMaterial(item);
    if (mat?.path && mat.path.startsWith('/')) {
      return { kind: 'direct', to: mat.path, label: mat.label || 'Open PrepStack guide' };
    }
    return { kind: 'none' };
  }

  if (item.type === 'custom') {
    const query = String(item.title || '').trim();
    if (query.length >= 2) return { kind: 'search', query: query.slice(0, 200) };
  }

  return { kind: 'none' };
}

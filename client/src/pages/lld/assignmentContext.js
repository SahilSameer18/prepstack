import { draftKey, readDraft, writeDraft } from './draftStorage';

export function assignmentQuery(params) {
  return {
    form: params.get('form') === 'independent' ? 'independent' : 'guided',
    view: ['review', 'reference'].includes(params.get('view')) ? params.get('view') : 'workspace',
  };
}

export function assignmentPath(slug, form, view = 'workspace') {
  const params = new URLSearchParams({ form });
  if (view === 'review' || view === 'reference') params.set('view', view);
  return `/lld/practice/${encodeURIComponent(slug)}?${params}`;
}

export function contextKey(item, form) {
  return draftKey(`${item.id}-${form}-context`, item.version);
}

export function readContext(storage, item, form) {
  const saved = readDraft(storage, contextKey(item, form));
  const empty = { hints: false, reference: false, previousExposure: false };
  if (!saved.text) return { ...empty, persisted: saved.persisted };
  try {
    const value = JSON.parse(saved.text);
    if (['hints', 'reference', 'previousExposure'].some((key) => typeof value[key] !== 'boolean')) {
      return { ...empty, previousExposure: true, persisted: false };
    }
    return {
      hints: value.hints,
      reference: value.reference,
      previousExposure: value.previousExposure,
      persisted: saved.persisted,
    };
  } catch {
    return { ...empty, previousExposure: true, persisted: false };
  }
}

export function hasExposure(context) {
  return context.hints || context.reference || context.previousExposure;
}

export function updateContext(storage, item, form, current, event) {
  // A reset starts new practice; it cannot undo having seen help.
  const next = event === 'reset'
    ? { hints: false, reference: false, previousExposure: hasExposure(current) }
    : { ...current, [event]: true };
  const text = JSON.stringify({
    hints: next.hints,
    reference: next.reference,
    previousExposure: next.previousExposure,
  });
  return { ...next, persisted: writeDraft(storage, contextKey(item, form), text) };
}

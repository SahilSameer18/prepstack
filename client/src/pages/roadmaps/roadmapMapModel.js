// This is a reading projection, never a new curriculum or progress record.
export function buildMapRows(steps) {
  const byId = new Map(steps.map(step => [step.id, step]));
  const core = steps.filter(step => step.depth !== 'optional');
  const rows = core.map((step, index) => ({ step, number: index + 1, branches: [] }));
  const coreOrder = new Map(core.map((step, index) => [step.id, index]));

  function coreAncestors(step, visited = new Set()) {
    if (visited.has(step.id)) return [];
    visited.add(step.id);
    return step.prerequisites.flatMap(id => {
      const prerequisite = byId.get(id);
      if (!prerequisite) return [];
      return coreOrder.has(id) ? [id] : coreAncestors(prerequisite, visited);
    });
  }

  for (const step of steps.filter(step => step.depth === 'optional')) {
    const ancestors = coreAncestors(step);
    // Place a branch after its latest core prerequisite, not its source position.
    // If none is recorded, keep it beside the preceding core reading step.
    const preceding = steps.slice(0, steps.indexOf(step)).findLast(item => coreOrder.has(item.id));
    const index = ancestors.length
      ? Math.max(...ancestors.map(id => coreOrder.get(id)))
      : (coreOrder.get(preceding?.id) ?? 0);
    rows[index]?.branches.push(step);
  }
  return rows;
}

export function coreStepNumber(steps, id) {
  const index = steps.filter(step => step.depth !== 'optional').findIndex(step => step.id === id);
  return index < 0 ? null : index + 1;
}

// Old fragment-only bookmarks still open the reader. Map links opt in explicitly
// so selecting a node survives refresh and Back without changing any saved IDs.
export function roadmapViewSearch(search, view) {
  const params = new URLSearchParams(search);
  params.set('view', view);
  return `?${params.toString()}`;
}

export function isMapView(search, hash) {
  const view = new URLSearchParams(search).get('view');
  return view === 'map' || (view !== 'read' && !hash);
}

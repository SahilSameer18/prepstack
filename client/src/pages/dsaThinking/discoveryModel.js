// Bounded teaching traces stay separate from released assessment definitions.
export function windowTrace(values, size) {
  if (
    !Array.isArray(values) ||
    !values.length ||
    values.length > 32 ||
    !values.every(Number.isSafeInteger) ||
    !Number.isInteger(size) ||
    size < 1 ||
    size > values.length
  ) {
    throw new Error("Use 1–32 whole numbers and a group size that fits.");
  }
  let sum = values.slice(0, size).reduce((total, value) => total + value, 0);
  if (!Number.isSafeInteger(sum))
    throw new Error("These totals are too large for this example.");
  let best = sum;
  const steps = [{ start: 0, sum, best, leaving: null, entering: null }];
  for (let start = 1; start <= values.length - size; start++) {
    const leaving = values[start - 1],
      entering = values[start + size - 1];
    sum = sum - leaving + entering;
    if (!Number.isSafeInteger(sum))
      throw new Error("These totals are too large for this example.");
    best = Math.max(best, sum);
    steps.push({ start, sum, best, leaving, entering });
  }
  return steps;
}

// Queue snapshots for the existing guide's undirected component example.
export function componentTrace(graph) {
  if (
    !Array.isArray(graph) ||
    graph.length > 12 ||
    graph.some(
      (edges) =>
        !Array.isArray(edges) ||
        edges.some(
          (next) => !Number.isInteger(next) || next < 0 || next >= graph.length,
        ),
    )
  ) {
    throw new Error("Use at most 12 vertices with valid neighbour positions.");
  }
  if (
    graph.some((edges, from) => edges.some((to) => !graph[to].includes(from)))
  )
    throw new Error("This example needs an undirected graph.");
  const seen = new Set(),
    queue = [],
    steps = [];
  let count = 0;
  const save = (text, active = null) =>
    steps.push({ text, active, seen: [...seen], queue: [...queue], count });
  save("No vertices have been visited yet.");
  for (let start = 0; start < graph.length; start++) {
    if (seen.has(start)) continue;
    count++;
    seen.add(start);
    queue.push(start);
    save(`Start at vertex ${start}. This begins component ${count}.`, start);
    while (queue.length) {
      const node = queue.shift();
      for (const next of graph[node])
        if (!seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      save(
        `Visit vertex ${node}. ${queue.length ? "Its unvisited neighbours join the queue." : "The queue is empty; this component is finished."}`,
        node,
      );
    }
  }
  return steps;
}

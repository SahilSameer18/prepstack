import ThinkingScene from './ThinkingScene';

const scenes = {
  arrays: { kind: 'sequence', values: [10, 4, 7, 4, 12] },
  strings: { kind: 'sequence', values: ['s', 't', 'r', 'i', 'n', 'g'] },
  'sorting-searching': { kind: 'sequence', values: [1, 4, 7, 9, 12], markers: [{ index: 2, label: 'middle' }] },
  'linked-lists': { kind: 'list', directed: true, nodes: [{ id: 'a', label: '10' }, { id: 'b', label: '20' }, { id: 'c', label: '30' }], edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }] },
  'trees-bst': { kind: 'tree', nodes: [{ id: 'a', label: '8', x: 50, y: 5 }, { id: 'b', label: '3', x: 20, y: 80 }, { id: 'c', label: '12', x: 80, y: 80 }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }] },
  graphs: { kind: 'graph', nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }, { id: 'd', label: 'D' }], edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' }, { from: 'a', to: 'd' }] },
  'dynamic-programming': { kind: 'grid', caption: 'Ways to reach each cell from the top left, moving only right or down.', cells: [[1, 1, 1], [1, 2, 3], [1, 3, 6]] },
  'stacks-queues': { kind: 'stack', values: [4, 9, 2], front: 'Example stack: 2 is at the top.' },
  'matrices-grids': { kind: 'grid', cells: [[1, 2, 3], [4, 5, 6]] },
  'recursion-backtracking': { kind: 'tree', nodes: [{ id: 'a', label: '3', x: 50, y: 5 }, { id: 'b', label: '2', x: 35, y: 45 }, { id: 'c', label: '1', x: 20, y: 85 }], edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }], directed: true },
  heaps: { kind: 'tree', nodes: [{ id: 'a', label: '1', x: 50, y: 5 }, { id: 'b', label: '4', x: 20, y: 80 }, { id: 'c', label: '7', x: 80, y: 80 }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }] },
  'greedy-intervals': { kind: 'intervals', items: [{ id: 'a', label: 'A', start: 1, end: 4 }, { id: 'b', label: 'B', start: 3, end: 6 }] },
  'tries-matching': { kind: 'tree', directed: true, nodes: [{ id: 'root', label: 'root', x: 50, y: 5 }, { id: 'a', label: 'a', x: 20, y: 80 }, { id: 'b', label: 'b', x: 80, y: 80 }], edges: [{ from: 'root', to: 'a' }, { from: 'root', to: 'b' }] },
  'bits-maths': { kind: 'table', columns: ['Value', 'Binary'], rows: [[3, '0011'], [6, '0110']] },
  'range-queries': { kind: 'sequence', values: [3, 1, 4, 2], range: [1, 3] },
};
export default function TopicSketch({ topic, compact = false }) {
  const scene = scenes[topic] || { kind: 'sequence', values: [1, 2, 3] };
  return <div className={compact ? 'dt-topic-sketch dt-topic-sketch-small' : 'dt-topic-sketch'} aria-hidden={compact || undefined}><ThinkingScene scene={scene} label="A small example of this topic" /></div>;
}

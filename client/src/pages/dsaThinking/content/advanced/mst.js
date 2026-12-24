import { example, step, makeGuide, practice, sources, unionType, weightedType } from './authoring.js';
const subpatterns = [{
  id: 'kruskal-safe-join',
  title: 'Take cheap edges only when they join components',
  when: 'Minimize total connecting-edge weight in an undirected graph.',
  think: 'Sort a copy of edges by weight. Add an edge only when DSU joins two components. Track remaining component count.',
  why: 'The cheapest crossing edge can be exchanged into a minimum spanning forest without increasing cost. Joining different components avoids cycles.',
  fails: 'This minimizes total network weight, not every route from a source. Disconnected input yields a forest; negative weights are allowed.',
  costs: 'O(V + E log(E+1) + E α(V)) time and O(V+E) storage including the copied edge array. Input edge rows are read only.',
  example: example({
    title: 'A forest must report disconnection',
    input: 'Four vertices, undirected weighted edges [0,1,2], [1,2,1], [0,2,5]. Return [forest weight, component count].',
    values: [0, 1, 2, 3],
    columns: ['Selected', 'Total'],
    steps: [step(['1–2, then 0–1', '1 + 2 = 3'], [0, 1, 2], 'Reject 0–2 because its endpoints are already joined.'), step(['Vertex 3 remains isolated', '2 components'], [3], 'Do not label this a complete spanning tree.')],
    expected: '[3, 2]',
    code: `static long[] kruskalForest(int n, int[][] input) {
    int[][] edges = input.clone(); Arrays.sort(edges,Comparator.comparingInt(edge -> edge[2]));
    UnionGroups groups = new UnionGroups(n); long total = 0;
    for (int[] edge : edges) if (groups.join(edge[0],edge[1])) total = Math.addExact(total,edge[2]);
    return new long[]{total,groups.count};
}`
  })
}, {
  id: 'prim-cut-frontier',
  title: 'Grow a component using the lightest crossing edge',
  when: 'Grow minimum connecting forests from adjacency frontiers of an undirected graph.',
  think: 'Queue edges by their own connection weight. On selecting a new vertex, add its outgoing edges. Restart at each unselected component.',
  why: 'The least edge crossing selected to unselected vertices is a safe cut choice. An obsolete entry to an already selected vertex can be skipped.',
  fails: 'Using accumulated route distance changes the key into a different objective. One start misses disconnected components. Self-loops cannot add a new vertex.',
  costs: 'O(V + E log(E+1)) time and O(V+E) storage with duplicate heap entries. Checked long sums; valid IDs, int weights, input not mutated.',
  example: example({
    title: 'Connection weight is not distance from the start',
    input: 'Triangle edges [0,1,4], [0,2,5], [1,2,2].',
    values: [0, 1, 2],
    columns: ['Cut edge', 'Forest total'],
    steps: [step(['0–1 cost 4', '4'], [0, 1], 'Begin a selected component.'), step(['1–2 cost 2', '6'], [1, 2], 'Use edge cost 2 as the key, not route cost 6.')],
    expected: '[6, 1]',
    code: `static long[] primForest(int n, int[][] edges) {
    List<List<int[]>> graph = weightedGraph(n,edges,true);
    boolean[] selected = new boolean[n]; long total = 0; int components = 0;
    PriorityQueue<long[]> queue = new PriorityQueue<>(Comparator.comparingLong(item -> item[0]));
    for (int start = 0; start < n; start++) if (!selected[start]) {
        components++; queue.add(new long[]{0,start});
        while (!queue.isEmpty()) {
            long[] item = queue.remove(); int v = (int) item[1];
            if (selected[v]) continue;
            selected[v] = true; total = Math.addExact(total,item[0]);
            for (int[] edge : graph.get(v)) if (!selected[edge[0]]) queue.add(new long[]{edge[1],edge[0]});
        }
    }
    return new long[]{total,components};
}`
  })
}];
export default makeGuide({
  patternId: 'mst',
  goal: 'Minimize total connection cost and report honestly whether the graph is connected.',
  supportCode: [unionType, weightedType],
  overview: {
    when: 'Connect all vertices of an undirected weighted graph at minimum total selected-edge cost.',
    think: 'State connectivity, edge direction and objective. Compare Kruskal’s component joins with Prim’s selected-set frontier.',
    why: 'Both rely on safe cut choices. Their selected acyclic edges form a minimum spanning forest, a tree only when connected.',
    fails: 'An MST need not give shortest source-to-target routes. A directed graph or added degree constraints requires another problem definition.'
  },
  baseline: 'For tiny graphs, enumerate acyclic connecting edge subsets and compare total weights. Equal weights can give several valid minimum trees; compare validity and cost, not one exact edge list.',
  terms: [{
    term: 'Cut',
    meaning: 'A split of vertices into two groups; a crossing edge joins the groups.'
  }, {
    term: 'Spanning forest',
    meaning: 'One connecting tree for each connected component, including isolated vertices.'
  }],
  subpatterns,
  partial: {
    question: 'A four-vertex input leaves an isolated vertex. Is the selected forest a complete MST?',
    options: ['Yes, if its edges are cheap', 'No; report the disconnected forest'],
    answer: 1,
    explanation: 'No edge set can connect all vertices when the graph itself is disconnected.'
  },
  practice: [practice('neetcode-150', 'advanced-graphs', 'min-cost-to-connect-all-points', 'Connect Points — total network objective')],
  sources: [sources.kruskal, sources.prim, sources.dsu],
  tasks: [{
    prompt: 'Assumption: undirected triangle with costs 0–1=2, 1–2=3 and 0–2=8. Find minimum total connecting cost.',
    constraints: ['Connect all three vertices.', 'Do not require every direct edge.'],
    hints: ['Two suitable edges connect three vertices.', 'The expensive direct edge is unnecessary.'],
    answer: {
      explanation: '5 using costs 2 and 3. The resulting tree connects all vertices without a cycle.',
      rubric: ['I minimized total selected cost.', 'I checked connectivity and acyclicity.', 'I accepted alternative equal-cost valid trees if present.'],
      next: 'Remove connectivity.'
    }
  }, {
    prompt: 'Assumption: three vertices, only undirected edge 0–1 cost 4. Can a complete spanning tree be returned?',
    constraints: ['Vertex 2 is isolated.', 'All vertices must be covered.'],
    hints: ['No edge reaches vertex 2.', 'A forest can still be described.'],
    answer: {
      explanation: 'No. The minimum forest has weight 4 and two components; it is not a complete spanning tree.',
      rubric: ['I reported disconnection.', 'I included the isolated vertex.', 'I did not invent an edge.'],
      next: 'Compare cost objectives.'
    }
  }, {
    prompt: 'Assumption: triangle costs 0–1=2, 1–2=2, 0–2=3. The MST uses both cost-2 edges. Does its route from 0 to 2 have the cheapest possible route cost?',
    constraints: ['A route may use any original edge.', 'Compare total network cost with one route.'],
    hints: ['The MST route costs 4.', 'The original direct edge costs 3.'],
    answer: {
      explanation: 'No. MST total is 4, but its 0→2 route costs 4 while the original graph offers cost 3. The objectives differ.',
      rubric: ['I distinguished tree total and route cost.', 'I used the original graph for route comparison.', 'I did not call an MST a shortest-path tree.'],
      next: 'Use graph structure only for the question it answers.'
    }
  }]
});

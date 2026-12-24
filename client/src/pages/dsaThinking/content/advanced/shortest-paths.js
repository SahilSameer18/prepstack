import { example, step, makeGuide, practice, sources, distanceLimit, weightedType } from './authoring.js';
const subpatterns = [{
  id: 'nonnegative-relaxation',
  title: 'Use Dijkstra only with nonnegative weights',
  when: 'Find single-source distances in a directed graph whose weights are all nonnegative.',
  think: 'Pop the smallest known distance, skip obsolete entries and relax outgoing edges. Queue entries store snapshots, not mutable ordering keys.',
  why: 'A nonnegative continuation cannot improve a popped current minimum through a farther unprocessed vertex.',
  fails: 'First discovery is not final. Negative edges invalidate the usual finalization proof. BFS minimizes edge count, not general weighted cost.',
  costs: 'With duplicate queue entries: O(V + E log(E+1)) time, O(V+E) storage. All weighted examples assume n ≤ 1000, |weight| ≤ 10⁶, valid IDs/source; FAR means unreachable.',
  example: example({
    title: 'A later route can improve a discovery',
    input: 'Directed edges 0→1 cost 7, 0→2 cost 2, 2→1 cost 1. Source 0.',
    values: [0, 1, 2],
    columns: ['Pop', 'Relaxation'],
    steps: [step(['0 at 0', 'd(1)=7; d(2)=2'], [0], 'Discovery is tentative.'), step(['2 at 2', 'd(1)=3'], [2, 1], 'Later skip the obsolete (7,1) entry.')],
    expected: '[0, 3, 2]',
    code: `static long[] dijkstraDistances(int n, int[][] edges, int source) {
    for (int[] edge : edges) if (edge[2] < 0) throw new IllegalArgumentException("negative edge");
    List<List<int[]>> graph = weightedGraph(n,edges,false);
    long[] distance = new long[n]; Arrays.fill(distance,FAR); distance[source] = 0;
    PriorityQueue<long[]> queue = new PriorityQueue<>(Comparator.comparingLong(item -> item[0]));
    queue.add(new long[]{0,source});
    while (!queue.isEmpty()) {
        long[] item = queue.remove(); int v = (int) item[1];
        if (item[0] != distance[v]) continue;
        for (int[] edge : graph.get(v)) {
            long candidate = item[0]+edge[1];
            if (candidate < distance[edge[0]]) { distance[edge[0]] = candidate; queue.add(new long[]{candidate,edge[0]}); }
        }
    }
    return distance;
}`
  })
}, {
  id: 'zero-one-relaxation',
  title: 'Use both deque ends for costs zero and one',
  when: 'Every directed edge cost is exactly 0 or 1.',
  think: 'Relax distances. Put improved zero-cost arrivals at the front and one-cost arrivals at the back. Skip stale distance snapshots.',
  why: 'From a current minimum d, new candidates have distance d or d+1. The deque preserves this processing order.',
  fails: 'A permanent first-discovery mark can freeze a worse route. An edge cost of 2 breaks this particular two-distance argument.',
  costs: 'O(V+E) time and O(V+E) storage with queued snapshots; same bounded weighted-input contract as above.',
  example: example({
    title: 'An improved zero-cost route must remain eligible',
    input: '0→1 cost 1, 0→2 cost 0, 2→1 cost 0. Source 0.',
    values: [0, 1, 2],
    columns: ['Route', 'Distance to 1'],
    steps: [step(['Direct', '1'], [1], 'Tentative only.'), step(['Through 2', '0'], [2, 1], 'Relax again and push the zero-cost improvement forward.')],
    expected: '[0, 0, 0]',
    code: `static long[] zeroOneDistances(int n, int[][] edges, int source) {
    for (int[] edge : edges) if (edge[2] < 0 || edge[2] > 1) throw new IllegalArgumentException("not zero-one");
    List<List<int[]>> graph = weightedGraph(n,edges,false);
    long[] distance = new long[n]; Arrays.fill(distance,FAR); distance[source] = 0;
    Deque<long[]> queue = new ArrayDeque<>(); queue.add(new long[]{0,source});
    while (!queue.isEmpty()) {
        long[] item = queue.removeFirst(); int v = (int) item[1];
        if (item[0] != distance[v]) continue;
        for (int[] edge : graph.get(v)) if (item[0]+edge[1] < distance[edge[0]]) {
            distance[edge[0]] = item[0]+edge[1]; long[] next = {distance[edge[0]],edge[0]};
            if (edge[1] == 0) queue.addFirst(next); else queue.addLast(next);
        }
    }
    return distance;
}`
  })
}, {
  id: 'negative-edge-passes',
  title: 'Allow negative edges and detect reachable negative cycles',
  when: 'Single-source routes may have negative edges; a bounded-size graph makes repeated passes feasible.',
  think: 'Relax all edges up to V−1 passes, only from reachable vertices. An additional possible improvement proves a reachable negative cycle.',
  why: 'Every finite shortest simple path has at most V−1 edges. A further improvement requires a reachable improving cycle.',
  fails: 'Relaxing from infinity invents routes. A disconnected negative cycle does not invalidate this source. This example rejects the whole result when any reachable negative cycle exists rather than returning pair-specific affected flags.',
  costs: 'O(VE) worst-case time and O(V) distances. Same input bounds; checked long addition rejects arithmetic overflow instead of wrapping.',
  example: example({
    title: 'A negative edge is not itself a negative cycle',
    input: '0→1 cost 4, 0→2 cost 5, 1→2 cost -3. Source 0.',
    values: [0, 1, 2],
    columns: ['Route', 'Cost'],
    steps: [step(['0→2', '5'], [0, 2], 'Direct candidate.'), step(['0→1→2', '4 - 3 = 1'], [1, 2], 'No route returns to create a cycle.')],
    expected: '[0, 4, 1]',
    code: `static long[] bellmanDistances(int n, int[][] edges, int source) {
    long[] distance = new long[n]; Arrays.fill(distance,FAR); distance[source] = 0;
    for (int pass = 1; pass < n; pass++) {
        boolean changed = false;
        for (int[] edge : edges) if (distance[edge[0]] != FAR) {
            long next = Math.addExact(distance[edge[0]],edge[2]);
            if (next < distance[edge[1]]) { distance[edge[1]] = next; changed = true; }
        }
        if (!changed) break;
    }
    for (int[] edge : edges) if (distance[edge[0]] != FAR && Math.addExact(distance[edge[0]],edge[2]) < distance[edge[1]])
        throw new IllegalArgumentException("reachable negative cycle");
    return distance;
}`
  })
}, {
  id: 'all-pairs-intermediate',
  title: 'Let each outer phase allow one more intermediate vertex',
  when: 'Need all-pairs distances on a small directed graph; n ≤ 200 in this worked contract.',
  think: 'Initialize zero diagonals and minimum parallel-edge costs. Put allowed intermediate k outside the source/destination loops.',
  why: 'A route using intermediates up to k either avoids k or splits into two earlier subroutes through k.',
  fails: 'Adding infinity invents paths. Negative cycles make affected pair minima unbounded. This example rejects any negative cycle globally; it does not return unaffected pairs separately.',
  costs: 'O(V³) time and O(V²) space. Negative edges allowed; |weight| ≤ 10⁶. Checked addition and phase-wise negative-diagonal rejection avoid silent overflow.',
  example: example({
    title: 'Permit vertex 1 as an intermediate',
    input: '0→1 cost 4, 1→2 cost -1, 0→2 cost 8. Return all-pairs distances; INF means unreachable.',
    values: [0, 1, 2],
    columns: ['Phase', 'd(0,2)'],
    steps: [step(['Before k=1', '8'], [0, 2], 'Only the direct route is known.'), step(['After k=1', '4 - 1 = 3'], [1], 'Combine two reachable subroutes.')],
    expected: '[[0, 4, 3], [INF, 0, -1], [INF, INF, 0]]',
    code: `static long[][] allPairs(int n, int[][] edges) {
    long[][] distance = new long[n][n];
    for (int i = 0; i < n; i++) { Arrays.fill(distance[i],FAR); distance[i][i] = 0; }
    for (int[] edge : edges) distance[edge[0]][edge[1]] = Math.min(distance[edge[0]][edge[1]],edge[2]);
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) for (int j = 0; j < n; j++)
            if (distance[i][k] != FAR && distance[k][j] != FAR)
                distance[i][j] = Math.min(distance[i][j],Math.addExact(distance[i][k],distance[k][j]));
        for (int v = 0; v < n; v++) if (distance[v][v] < 0) throw new IllegalArgumentException("negative cycle");
    }
    return distance;
}`
  })
}];
export default makeGuide({
  patternId: 'shortest-paths',
  goal: 'Choose using edge weights, source count and state meaning, rather than the word shortest.',
  supportCode: [distanceLimit, weightedType],
  overview: {
    when: 'You need minimum move count or minimum total route cost in a graph of complete states.',
    think: 'Check equal weights, zero/one weights, general nonnegative weights, negative edges, cycles and single-source versus all-pairs needs.',
    why: 'Each method has a different distance invariant: BFS levels, deque relaxation, heap minima, bounded edge passes or allowed intermediates.',
    fails: 'A shortest-path tree is not an MST. A reachable negative cycle can remove finite minima, and an unreachable state is not distance zero.'
  },
  baseline: 'Small path enumeration or an independently written all-pairs reference checks fixtures. These examples return distances only; actual route reconstruction also needs predecessor storage and cycle-aware handling.',
  terms: [{
    term: 'Relaxation',
    meaning: 'Replace a known distance when a cheaper route is found.'
  }, {
    term: 'Negative cycle',
    meaning: 'A cycle whose total cost is negative; repeating it can make reachable affected routes arbitrarily cheap.'
  }],
  subpatterns,
  partial: {
    question: 'A graph has a negative edge. Can the usual Dijkstra finalization proof be reused unchanged?',
    options: ['Yes', 'No; choose a method whose conditions allow it'],
    answer: 1,
    explanation: 'A later route through a negative edge can invalidate an earlier finalized distance.'
  },
  practice: [practice('neetcode-150', 'advanced-graphs', 'network-delay-time', 'Network Delay — nonnegative distances'), practice('neetcode-150', 'advanced-graphs', 'cheapest-flights-within-k-stops', 'Flights — a stop budget changes state/passes')],
  sources: [sources.bfs, sources.dijkstra, sources.zeroOne, sources.bellman, sources.floyd, sources.heap],
  tasks: [{
    prompt: 'Assumption: 0→1 costs 9, 0→2 costs 2, and 2→1 costs 1. What is the cheapest cost from 0 to 1?',
    constraints: ['All costs nonnegative.', 'Minimize cost, not edge count.'],
    hints: ['Compare direct and two-edge routes.', 'An early discovery can improve.'],
    answer: {
      explanation: '3 via 0 → 2 → 1. The one-edge route costs 9; ordinary BFS edge count answers another objective.',
      rubric: ['I used weighted cost.', 'I allowed improvements.', 'I handled obsolete heap entries.'],
      next: 'Check zero-cost transitions.'
    }
  }, {
    prompt: 'Assumption: 0→1 costs 1, 0→2 costs 0 and 2→1 costs 0. Is the first discovered distance 1 to vertex 1 final?',
    constraints: ['All weights are zero or one.', 'Relaxation remains allowed.'],
    hints: ['There is a zero-cost route through 2.', 'First discovery differs from final distance.'],
    answer: {
      explanation: 'No. The minimum is 0 via vertex 2. A proper 0–1 deque or nonnegative heap solver can find it.',
      rubric: ['I respected zero-cost moves.', 'I did not freeze first discovery.', 'I chose a valid method.'],
      next: 'Check which negative cycles affect a source.'
    }
  }, {
    prompt: 'Assumption: source 0 reaches vertex 1 at cost 3. Separate vertices 2 and 3 form a negative cycle, unreachable from 0. Is distance 0→1 still 3?',
    constraints: ['No edges connect the two components.', 'Ask only about source 0.'],
    hints: ['A route cannot use an unreachable cycle.', 'Infinity must not be relaxed as a real distance.'],
    answer: {
      explanation: 'Yes. The disconnected cycle does not change this source’s finite distance 3. Reachable cycles need separate affected-route handling.',
      rubric: ['I checked reachability.', 'I guarded infinity.', 'I did not reject every source for an unrelated cycle.'],
      next: 'Distinguish route cost from total network cost.'
    }
  }]
});

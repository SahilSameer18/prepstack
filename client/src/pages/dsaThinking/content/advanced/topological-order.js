import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'unmet-dependency-queue',
  title: 'Release work only after all incoming requirements clear',
  when: 'Directed edges mean prerequisite → dependent; find a valid complete order.',
  think: 'Count incoming edges. Enqueue zero-indegree vertices, remove their outgoing requirements, then enqueue newly ready vertices.',
  why: 'Every emitted vertex has no remaining prerequisite. Removing it preserves the rule for later choices.',
  fails: 'A queue becoming empty before all vertices are emitted signals a cycle. A partial list is not a complete order. Multiple valid orders may exist.',
  costs: 'O(V + E) time and O(V) extra space for an adjacency list. Duplicate edges must be counted and removed consistently.',
  example: example({
    title: 'Two prerequisites must both finish',
    input: 'Edges 0→2 and 1→2, vertices 0..2; ready vertices scanned in numeric order.',
    values: [0, 1, 2],
    columns: ['Emitted', 'Indegree of 2'],
    steps: [step(['0', '1'], [0], 'One unmet prerequisite remains.'), step(['1', '0'], [1], '2 is now ready.'), step(['2', '0'], [2], 'A complete order is [0,1,2].')],
    expected: '[0, 1, 2]',
    code: `static int[] dependencyOrder(int[][] graph) {
    int[] indegree = new int[graph.length];
    for (int[] edges : graph) for (int next : edges) indegree[next]++;
    Deque<Integer> ready = new ArrayDeque<>();
    for (int i = 0; i < graph.length; i++) if (indegree[i] == 0) ready.add(i);
    int[] order = new int[graph.length]; int count = 0;
    while (!ready.isEmpty()) {
        int node = ready.remove(); order[count++] = node;
        for (int next : graph[node]) if (--indegree[next] == 0) ready.add(next);
    }
    return count == graph.length ? order : new int[0];
}`
  })
}, {
  id: 'active-finished-dfs',
  title: 'Distinguish active calls from finished vertices',
  when: 'Detect a directed cycle with DFS state.',
  think: 'Use unseen, active and finished colours. An edge to an active ancestor closes a directed cycle; an edge to a finished vertex does not.',
  why: 'Active vertices lie on the current directed call path. A return edge creates a route back along that path.',
  fails: 'Treating any previously visited target as a cycle falsely rejects a DAG with shared dependents. Deep graphs can exhaust recursion.',
  costs: 'O(V + E) time, O(V) colour and stack space. Traverse all components.',
  example: example({
    title: 'A shared dependency is not a return edge',
    input: 'DAG edges 0→1, 0→2, 1→2.',
    values: [0, 1, 2],
    columns: ['Edge', 'State'],
    steps: [step(['1→2', 'Finish 2, then 1'], [1, 2], 'Those calls complete before returning to 0.'), step(['0→2', 'Finished, not active'], [0, 2], 'No cycle is formed.')],
    expected: 'false',
    code: `static boolean directedCycle(int[][] graph) {
    int[] colour = new int[graph.length];
    for (int v = 0; v < graph.length; v++) if (colour[v] == 0 && cycleVisit(graph,v,colour)) return true;
    return false;
}
static boolean cycleVisit(int[][] graph, int v, int[] colour) {
    colour[v] = 1;
    for (int next : graph[v]) {
        if (colour[next] == 1) return true;
        if (colour[next] == 0 && cycleVisit(graph,next,colour)) return true;
    }
    colour[v] = 2; return false;
}`
  })
}];
export default makeGuide({
  patternId: 'topological-order',
  goal: 'Turn prerequisites into a valid order, or explain why no complete order exists.',
  overview: {
    when: 'Directed requirements constrain what may come before other work.',
    think: 'Confirm edge direction, include isolated work and choose an indegree or active-call invariant.',
    why: 'A DAG has a compatible order. A directed cycle makes each cycle member wait for another, preventing a complete order.',
    fails: 'Undirected cycle rules and simple visited flags do not establish directed dependency correctness. Valid orders need not be unique.'
  },
  baseline: 'Enumerating all vertex orders is a tiny reference. The linear traversal avoids this factorial search while still checking every prerequisite edge.',
  terms: [{
    term: 'DAG',
    meaning: 'Directed acyclic graph: directed edges with no directed cycle.'
  }, {
    term: 'Indegree',
    meaning: 'The number of incoming edges, here representing unmet requirements.'
  }],
  subpatterns,
  partial: {
    question: 'An edge points to a finished DFS vertex. Does that alone prove a directed cycle?',
    options: ['Yes', 'No; an active-path return is different'],
    answer: 1,
    explanation: 'A finished vertex may be shared downstream work with no route back.'
  },
  practice: [practice('neetcode-150', 'graph', 'course-schedule', 'Course Schedule — detect a cycle'), practice('neetcode-150', 'graph', 'course-schedule-ii', 'Course Schedule II — return any valid order')],
  sources: [sources.topo, sources.dfs],
  tasks: [{
    prompt: 'Assumption: prerequisites 0→2 and 1→2. Give a valid order of vertices 0,1,2.',
    constraints: ['Each vertex appears once.', 'Either ready vertex may go first.'],
    hints: ['2 waits for both others.', '0 and 1 are independent.'],
    answer: {
      explanation: '[0,1,2] and [1,0,2] are both valid. A rubric must accept either, not just one sample order.',
      rubric: ['I checked every edge.', 'I included all vertices once.', 'I accepted alternative valid orders.'],
      next: 'Add a cycle.'
    }
  }, {
    prompt: 'Assumption: directed requirements 0→1 and 1→0. Is there a complete valid order?',
    constraints: ['Both requirements must hold.', 'Partial output is not success.'],
    hints: ['Each vertex waits for the other.', 'Neither can be first.'],
    answer: {
      explanation: 'No. The directed cycle prevents a complete topological order.',
      rubric: ['I identified the cycle.', 'I did not return a partial success.', 'I stated edge direction.'],
      next: 'Check shared downstream work.'
    }
  }, {
    prompt: 'Assumption: edges 0→1, 0→2 and 1→2. Does revisiting finished vertex 2 from 0 prove a cycle?',
    constraints: ['DFS explores 1 before 2 from 0.', 'Finished and active states differ.'],
    hints: ['A return route to 0 or 1 is absent.', '[0,1,2] satisfies all requirements.'],
    answer: {
      explanation: 'No. The graph is acyclic; [0,1,2] is valid. An active/finished distinction avoids this false alarm.',
      rubric: ['I tracked active state.', 'I checked direction.', 'I verified a complete order.'],
      next: 'Compare dependency order with shortest distance.'
    }
  }]
});

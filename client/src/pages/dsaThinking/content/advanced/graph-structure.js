import { example, step, makeGuide, practice, sources, unionType } from './authoring.js';
const subpatterns = [{
  id: 'lowlink-bridge-identity',
  title: 'A bridge needs a strict low-link comparison',
  when: 'Find undirected edges whose individual removal increases the component count, including parallel edges.',
  think: 'Give every edge an ID. DFS records entry time tin and the earliest ancestor time reachable from a subtree, low. Skip only the parent edge ID.',
  why: 'A child subtree is cut off by its parent edge exactly when low[child] > tin[parent]. Equality means an alternative route reaches the parent.',
  fails: 'Skipping every edge to the parent hides a parallel return edge. Directed graphs need other structure. Run DFS in every component.',
  costs: 'O(V+E) time and space. Recursive depth can reach V; small graphs here. Output original edge IDs in increasing order.',
  example: example({
    title: 'A second edge prevents the first from being a bridge',
    input: 'Edges with IDs: 0=(0,1), 1=(0,1), 2=(1,2). Undirected.',
    values: [0, 1, 2],
    columns: ['Edge', 'Bridge?'],
    steps: [step(['0 and 1', 'No'], [0, 1], 'The other parallel edge returns to the parent.'), step(['2', 'Yes'], [2], 'Removing it isolates vertex 2.')],
    expected: '[2]',
    code: `static int[] bridgeIds(int n, int[][] edges) {
    return lowlink(n,edges).bridges;
}
static LinkCuts lowlink(int n, int[][] edges) {
    List<List<int[]>> graph = new ArrayList<>();
    for (int v = 0; v < n; v++) graph.add(new ArrayList<>());
    for (int id = 0; id < edges.length; id++) {
        graph.get(edges[id][0]).add(new int[]{edges[id][1],id});
        graph.get(edges[id][1]).add(new int[]{edges[id][0],id});
    }
    int[] tin = new int[n], low = new int[n], clock = {0}; Arrays.fill(tin,-1);
    boolean[] cuts = new boolean[n]; List<Integer> bridges = new ArrayList<>();
    for (int v = 0; v < n; v++) if (tin[v] == -1) lowlinkVisit(v,-1,graph,tin,low,clock,bridges,cuts);
    return new LinkCuts(bridges.stream().mapToInt(Integer::intValue).sorted().toArray(),cuts);
}
static void lowlinkVisit(int v, int parentEdge, List<List<int[]>> graph, int[] tin, int[] low, int[] clock, List<Integer> bridges, boolean[] cuts) {
    tin[v] = low[v] = clock[0]++; int children = 0;
    for (int[] edge : graph.get(v)) {
        if (edge[1] == parentEdge) continue;
        int next = edge[0];
        if (tin[next] != -1) low[v] = Math.min(low[v],tin[next]);
        else {
            children++; lowlinkVisit(next,edge[1],graph,tin,low,clock,bridges,cuts);
            low[v] = Math.min(low[v],low[next]);
            if (low[next] > tin[v]) bridges.add(edge[1]);
            if (parentEdge != -1 && low[next] >= tin[v]) cuts[v] = true;
        }
    }
    if (parentEdge == -1 && children > 1) cuts[v] = true;
}`
  })
}, {
  id: 'lowlink-cut-root',
  title: 'An articulation point has a different equality and root rule',
  when: 'Find undirected vertices whose removal, including incident edges, increases component count.',
  think: 'For a nonroot, test low[child] ≥ tin[node]. A DFS root needs more than one DFS child.',
  why: 'Reaching the node itself cannot bypass removal of that node. A root splits components only when it owns separate DFS child branches.',
  fails: 'The bridge’s strict > test misses equality cases for vertex removal. Counting neighbours is not counting DFS children.',
  costs: 'O(V+E) with the same low-link pass; O(V) result flags avoid duplicate vertex outputs.',
  example: example({
    title: 'One DFS child does not make the root a cut vertex',
    input: 'Undirected path 0–1–2, DFS starts at 0.',
    values: [0, 1, 2],
    columns: ['Vertex', 'Cut?'],
    steps: [step(['0', 'No: one DFS child'], [0], 'Removing the endpoint does not split its remaining component.'), step(['1', 'Yes'], [1], 'Its removal separates 0 from 2.')],
    expected: '[1]',
    code: `static int[] articulationVertices(int n, int[][] edges) {
    boolean[] cuts = lowlink(n,edges).cuts;
    return java.util.stream.IntStream.range(0,n).filter(v -> cuts[v]).toArray();
}`
  })
}, {
  id: 'mutual-reachability-reference',
  title: 'Reference: strong components require travel both ways',
  depth: 'reference',
  when: 'Directed reachability must be grouped into mutually reachable components.',
  think: 'Ask whether a reaches b and b reaches a. Use this small all-starts reference to understand the relation; scalable SCC algorithms use DFS ordering/low-link structure.',
  why: 'Mutual reachability forms an equivalence relation. Grouping by the smallest mutually reachable vertex gives stable illustrative labels.',
  fails: 'One-way reachability and weak connectivity can merge distinct SCCs. These labels are not the arbitrary discovery IDs of every SCC implementation.',
  costs: 'This teaching reference is O(V(V+E)+V²) time and O(V²) space, not the linear SCC algorithm. Small graphs only.',
  example: example({
    title: 'A one-way bridge between groups does not merge them',
    input: '0↔1, 1→2, 2↔3. Return canonical minimum-vertex labels.',
    values: [0, 1, 2, 3],
    columns: ['Mutual group', 'Label'],
    steps: [step(['0 and 1', '0'], [0, 1], 'They can return to each other.'), step(['2 and 3', '2'], [2, 3], 'There is no route back to the first group.')],
    expected: '[0, 0, 2, 2]',
    code: `static int[] strongGroupReference(int[][] graph) {
    int n = graph.length; boolean[][] reach = new boolean[n][n];
    for (int start = 0; start < n; start++) {
        Deque<Integer> queue = new ArrayDeque<>(); queue.add(start); reach[start][start] = true;
        while (!queue.isEmpty()) for (int next : graph[queue.remove()]) if (!reach[start][next]) { reach[start][next] = true; queue.add(next); }
    }
    int[] labels = new int[n];
    for (int v = 0; v < n; v++) {
        labels[v] = v;
        for (int u = 0; u < v; u++) if (reach[v][u] && reach[u][v]) { labels[v] = u; break; }
    }
    return labels;
}`
  })
}, {
  id: 'euler-edge-contract',
  title: 'Reference: edge visits differ from vertex visits',
  depth: 'reference',
  when: 'Decide whether an undirected multigraph has a walk using every edge exactly once.',
  think: 'Require all non-isolated vertices in one connected component. Zero odd-degree vertices allow a circuit; two allow an open trail.',
  why: 'Each internal arrival pairs with a departure. Only the two endpoints may have unpaired incident edges. Connectivity joins the edge-bearing parts.',
  fails: 'Degree counts alone miss disconnected cycles. Directed graphs need different conditions. This checks existence, not the actual edge-identity sequence.',
  costs: 'O(V + E α(V)) using DSU and degrees, O(V) space. Empty edge set is a circuit by this explicit empty-walk convention.',
  example: example({
    title: 'Two odd endpoints allow an open trail',
    input: 'Undirected path 0–1–2.',
    values: [0, 1, 2],
    columns: ['Degrees', 'Type'],
    steps: [step(['1,2,1', 'trail'], [0, 2], 'The two odd vertices are the endpoints.')],
    expected: 'trail',
    code: `static String eulerKind(int n, int[][] edges) {
    int[] degree = new int[n]; UnionGroups groups = new UnionGroups(n);
    for (int[] edge : edges) { degree[edge[0]]++; degree[edge[1]]++; groups.join(edge[0],edge[1]); }
    int root = -1, odd = 0;
    for (int v = 0; v < n; v++) if (degree[v] > 0) {
        if (root == -1) root = groups.find(v);
        if (groups.find(v) != root) return "none";
        odd += degree[v] % 2;
    }
    return odd == 0 ? "circuit" : odd == 2 ? "trail" : "none";
}`
  })
}];
export default makeGuide({
  patternId: 'graph-structure',
  goal: 'Choose the structural question first: mutual reachability, edge failure, vertex failure or edge visits.',
  supportCode: [unionType, 'static record LinkCuts(int[] bridges, boolean[] cuts) {}'],
  overview: {
    when: 'Basic reachability does not answer which removals split a graph or which walk can use every edge.',
    think: 'State directedness, edge identity, removal type and visit requirement. Compare the conditions instead of borrowing one graph template.',
    why: 'Bridges, articulation points, SCCs and Euler walks preserve different properties. Their equality, root and connectivity rules follow those properties.',
    fails: 'Do not substitute a bridge test for vertex removal or an undirected degree test for directed Euler walks. SCC/Euler here are reference branches, not full advanced algorithm courses.'
  },
  baseline: 'Removing each edge/vertex and recounting components is a valid small reference for low-link code. Exact vertex cover, Chinese Postman and spanning-tree counts remain existing specialized sheet questions with later full-teaching scope; these introductions do not solve them.',
  terms: [{
    term: 'Low-link',
    meaning: 'The earliest DFS entry time reachable from a subtree using its tree paths and an allowed return edge.'
  }, {
    term: 'SCC',
    meaning: 'Strongly connected component: a maximal directed group where every pair can reach each other.'
  }],
  subpatterns,
  partial: {
    question: 'Two parallel undirected edges join a child to its parent. Should DFS skip both as the parent edge?',
    options: ['Yes', 'No; skip only the actual incoming edge ID'],
    answer: 1,
    explanation: 'The other edge is a valid alternative return route and can prevent a bridge.'
  },
  practice: [practice('neetcode-150', 'graph', 'number-of-islands', 'Connected components — prerequisite comparison')],
  sources: [sources.bridges, sources.cuts, sources.scc, sources.euler],
  tasks: [{
    prompt: 'Assumption: undirected path 0–1–2. Which vertex is an articulation point?',
    constraints: ['Remove the vertex and its incident edges.', 'Count remaining connected components.'],
    hints: ['Removing an endpoint leaves the rest connected.', 'Removing the middle separates the endpoints.'],
    answer: {
      explanation: 'Vertex 1. A root needs the special DFS-child rule; endpoints here are not cut vertices.',
      rubric: ['I used vertex removal.', 'I checked the root separately.', 'I avoided duplicate reports.'],
      next: 'Add a parallel edge.'
    }
  }, {
    prompt: 'Assumption: two distinct undirected edges both join 0 and 1. Is either individual edge a bridge?',
    constraints: ['Remove only one edge.', 'The other remains.'],
    hints: ['The other edge still connects both vertices.', 'Parent vertex and parent edge are different identities.'],
    answer: {
      explanation: 'No. Removing either one preserves connectivity through the other.',
      rubric: ['I tracked edge IDs.', 'I used strict bridge comparison.', 'I preserved parallel edges.'],
      next: 'Check directed mutual reachability.'
    }
  }, {
    prompt: 'Assumption: directed edges 0→1 and 1→2, with no return edges. How many strongly connected components exist?',
    constraints: ['Each vertex reaches itself.', 'One-way travel is insufficient.'],
    hints: ['No distinct pair can travel both ways.', 'Each singleton forms a maximal mutual group.'],
    answer: {
      explanation: '3 singleton SCCs. The underlying undirected graph being connected does not merge them.',
      rubric: ['I required mutual reachability.', 'I distinguished weak connectivity.', 'I preserved directed edges.'],
      next: 'For Euler tasks, ask about every edge rather than every vertex.'
    }
  }]
});

import { example, step, makeGuide, practice, sources, unionType } from './authoring.js';
const subpatterns = [{
  id: 'union-connectivity',
  title: 'Merge current representatives, not old root labels',
  when: 'Undirected connections are added and connectivity groups are queried.',
  think: 'Find each endpoint’s current representative. Join different roots, using size to keep trees shallow and path compression to shorten later finds.',
  why: 'Joining two groups reduces the component count once. Parent roots encode the partition; compression changes the representation without changing membership.',
  fails: 'A cached representative can become stale after a union. Basic DSU does not reconstruct a route or directly handle arbitrary edge deletions.',
  costs: 'O(V) initialization and near-constant amortized O(α(V)) operations with size/compression; O(V) space. This is not a worst-case O(1) promise.',
  example: example({
    title: 'A redundant connection does not reduce count',
    input: 'Four vertices; insert edges [0,1], [1,2], [0,2].',
    values: [0, 1, 2, 3],
    columns: ['Edge', 'Groups remaining'],
    steps: [step(['0–1', '3'], [0, 1], 'Two groups merge.'), step(['1–2', '2'], [1, 2], 'Find current roots first.'), step(['0–2', '2'], [0, 2], 'Already connected; no second reduction.')],
    expected: '2',
    code: `static int joinedComponents(int n, int[][] edges) {
    UnionGroups groups = new UnionGroups(n);
    for (int[] edge : edges) groups.join(edge[0],edge[1]);
    return groups.count;
}`
  })
}, {
  id: 'union-cycle-edge',
  title: 'Detect an edge whose endpoints are already connected',
  when: 'Count inserted undirected multigraph edges that close a cycle in the current prefix.',
  think: 'Try to join endpoints. A failed join means an existing path already connects them.',
  why: 'The new edge plus that path closes a cycle. A successful join connects separate components without a cycle.',
  fails: 'This does not detect directed cycles. In a multigraph a self-loop closes a cycle and a second parallel edge closes a two-edge cycle under this contract.',
  costs: 'O(V + E α(V)) amortized time and O(V) space. Input endpoints are valid IDs in [0,n).',
  example: example({
    title: 'Parallel edges are still separate edges',
    input: 'Two vertices; insert [0,1] twice as two undirected edges.',
    values: [0, 1],
    columns: ['Insertion', 'Join result'],
    steps: [step(['First edge', 'Merged'], [0, 1], 'No old route exists.'), step(['Second edge', 'Already connected'], [0, 1], 'The second distinct edge closes a cycle.')],
    expected: '1',
    code: `static int cycleClosingEdges(int n, int[][] edges) {
    UnionGroups groups = new UnionGroups(n); int count = 0;
    for (int[] edge : edges) if (!groups.join(edge[0],edge[1])) count++;
    return count;
}`
  })
}];
export default makeGuide({
  patternId: 'dsu',
  goal: 'Maintain a partition under joins, and state what that partition cannot answer.',
  supportCode: unionType,
  overview: {
    when: 'Groups are repeatedly joined and you need current undirected connectivity.',
    think: 'Model each item’s group representative, merge only distinct roots and keep component size/count separate from root identity.',
    why: 'A successful union combines exactly two equivalence classes. Compression speeds later lookups without changing which items belong together.',
    fails: 'Basic DSU does not encode directed reachability, path reconstruction or arbitrary undo/deletion. A representative is an implementation choice, not a permanent group label.'
  },
  baseline: 'Recomputing components after each insertion is a valid small reference. DSU avoids repeating a whole graph traversal for every join.',
  terms: [{
    term: 'Representative',
    meaning: 'The current root used to identify a group.'
  }, {
    term: 'Amortized cost',
    meaning: 'A bound over a sequence of operations, rather than the same bound for every individual operation.'
  }],
  subpatterns,
  partial: {
    question: 'Do two endpoints already in the same group reduce the component count again?',
    options: ['Yes', 'No; the partition has not changed'],
    answer: 1,
    explanation: 'Only joining two different groups decreases the count.'
  },
  practice: [practice('neetcode-150', 'graph', 'redundant-connection', 'Redundant Connection — current connectivity')],
  sources: [sources.dsu],
  tasks: [{
    prompt: 'Assumption: four isolated vertices. Add undirected edges 0–1 and 1–2. How many components remain?',
    constraints: ['Include vertex 3.', 'Only successful joins reduce count.'],
    hints: ['Each edge joins two different current groups.', 'Vertex 3 remains alone.'],
    answer: {
      explanation: '2: {0,1,2} and {3}. Start at four and reduce twice.',
      rubric: ['I found current representatives.', 'I counted isolated vertices.', 'I reduced once per successful join.'],
      next: 'Change the update type.'
    }
  }, {
    prompt: 'Assumption: DSU joined 0–1 and 1–2. The edge 1–2 is then deleted. Does a basic find call rebuild the split?',
    constraints: ['Only standard union/find state is stored.', 'No rollback or dynamic-connectivity structure exists.'],
    hints: ['Parent pointers encode merged groups.', 'They do not store enough edge history for every deletion.'],
    answer: {
      explanation: 'No. Basic DSU does not support arbitrary edge deletion. Recompute from remaining edges or choose a suitably scoped dynamic/offline method.',
      rubric: ['I checked supported operations.', 'I did not reuse a stale partition as truth.', 'I offered a valid baseline.'],
      next: 'Check redundant insertions.'
    }
  }, {
    prompt: 'Assumption: insert undirected edges 0–1, 1–2, then 2–0. How many insertions close a cycle?',
    constraints: ['Three vertices initially isolated.', 'Process in that order.'],
    hints: ['The third edge already has an alternate path.', 'The first two joins succeed.'],
    answer: {
      explanation: '1, the third insertion. DSU detects existing connectivity, not the actual route itself.',
      rubric: ['I processed prefixes in order.', 'I distinguished detection from route reconstruction.', 'I stated undirectedness.'],
      next: 'Use the same join test to reject cycle edges in Kruskal.'
    }
  }]
});

import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'component-outer-loop',
  title: 'Start a traversal in every undiscovered component',
  when: 'Count connected components in an undirected adjacency list.',
  think: 'Loop over all vertices. A new unvisited start adds one component; mark vertices when adding them to the worklist.',
  why: 'One traversal reaches exactly the start’s component. The outer loop covers components unreachable from earlier starts.',
  fails: 'A single start misses disconnected components. Directed reachability is not undirected connectivity or strong connectivity.',
  costs: 'O(V + E) time, O(V) extra space. Isolated vertices count as components; an empty graph has zero.',
  example: example({
    title: 'One start cannot cover disconnected vertices',
    input: 'Undirected vertices 0..3, only edge 0–1.',
    values: [0, 1, 2, 3],
    columns: ['Start', 'Component count'],
    steps: [step(['0 reaches 1', '1'], [0, 1], 'Mark on insertion.'), step(['2, then 3', '3'], [2, 3], 'Each isolated vertex starts a component.')],
    expected: '3',
    code: `static int components(int[][] graph) {
    boolean[] seen = new boolean[graph.length]; int count = 0;
    Deque<Integer> work = new ArrayDeque<>();
    for (int start = 0; start < graph.length; start++) if (!seen[start]) {
        count++; seen[start] = true; work.add(start);
        while (!work.isEmpty()) {
            int node = work.remove();
            for (int next : graph[node]) if (!seen[next]) { seen[next] = true; work.add(next); }
        }
    }
    return count;
}`
  })
}, {
  id: 'multi-source-grid',
  title: 'Start all equal-cost sources together',
  when: 'Find each traversable grid cell’s distance to its nearest source using four-neighbour unit moves.',
  think: 'Enqueue every source at distance 0 before processing. Walls are -1, sources 1 and other cells 0.',
  why: 'All sources share the earliest queue level. The first arrival at a cell is its smallest move count from any source.',
  fails: 'Running only one source changes the objective. Different initial source costs or weighted moves need a different ordering rule.',
  costs: 'O(rows × columns) time and space; rectangular input, -1 for walls/unreachable cells. Does not mutate the grid.',
  example: example({
    title: 'The nearest wave wins',
    input: 'One-row grid [[1,0,0,1]]. Both end cells are sources.',
    values: [1, 0, 0, 1],
    columns: ['Distance 0', 'Distance 1'],
    steps: [step(['positions 0, 3', 'positions 1, 2'], [0, 3], 'Seed both sources before traversal.')],
    expected: '[[0, 1, 1, 0]]',
    code: `static int[][] nearestSources(int[][] grid) {
    int rows = grid.length, columns = rows == 0 ? 0 : grid[0].length;
    int[][] distance = new int[rows][columns]; Deque<int[]> queue = new ArrayDeque<>();
    for (int r = 0; r < rows; r++) { Arrays.fill(distance[r],-1);
        for (int c = 0; c < columns; c++) if (grid[r][c] == 1) { distance[r][c] = 0; queue.add(new int[]{r,c}); }
    }
    int[][] moves = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!queue.isEmpty()) {
        int[] cell = queue.remove();
        for (int[] move : moves) {
            int r = cell[0]+move[0], c = cell[1]+move[1];
            if (r < 0 || c < 0 || r >= rows || c >= columns || grid[r][c] == -1 || distance[r][c] != -1) continue;
            distance[r][c] = distance[cell[0]][cell[1]]+1; queue.add(new int[]{r,c});
        }
    }
    return distance;
}`
  })
}, {
  id: 'bipartite-colouring',
  title: 'Carry a constraint across every edge',
  when: 'Decide whether an undirected graph can be split into two groups so every edge crosses groups.',
  think: 'Give each uncoloured component a start colour. Neighbours require the opposite colour; reject a conflict.',
  why: 'An assigned colour fixes the required parity along traversed edges. A conflicting edge makes the two-group requirement impossible.',
  fails: 'Checking only a spanning tree misses a conflicting extra edge. Self-loops conflict; disconnected components still need starts.',
  costs: 'O(V + E) time and O(V) space. Empty and edgeless graphs are bipartite.',
  example: example({
    title: 'The closing edge matters',
    input: 'Undirected triangle 0–1–2–0.',
    values: [0, 1, 2],
    columns: ['Assignment', 'Conflict'],
    steps: [step(['0=A; 1=B; 2=B', 'Edge 1–2'], [1, 2], 'The extra edge joins equal colours.')],
    expected: 'false',
    code: `static boolean bipartite(int[][] graph) {
    int[] colour = new int[graph.length]; Arrays.fill(colour,-1);
    Deque<Integer> queue = new ArrayDeque<>();
    for (int start = 0; start < graph.length; start++) if (colour[start] == -1) {
        colour[start] = 0; queue.add(start);
        while (!queue.isEmpty()) {
            int node = queue.remove();
            for (int next : graph[node]) {
                if (colour[next] == -1) { colour[next] = 1-colour[node]; queue.add(next); }
                else if (colour[next] == colour[node]) return false;
            }
        }
    }
    return true;
}`
  })
}, {
  id: 'state-key-inventory',
  title: 'A room with a key is a different state',
  when: 'Unit-cost directed room transitions include a reusable key and a locked room.',
  think: 'Visit pairs (room, hasKey), not just room. Entering keyRoom permanently sets the key bit; doorRoom needs that bit.',
  why: 'Arriving with a key may permit a move unavailable on an earlier visit. BFS over the expanded states preserves shortest move counts.',
  fails: 'A room-only visited set can discard a necessary return after collecting the key. This models one permanent key, not consumable inventory.',
  costs: 'O(V + E) time and O(V) space up to a factor of two. Valid vertex IDs, keyRoom != doorRoom, start != doorRoom. Return -1 if unreachable.',
  example: example({
    title: 'Revisit a room with new information',
    input: 'Rooms: 0→[1,2], 1→[0], 2→[]. Start 0, target/door 2, key at 1.',
    values: [0, 1, 2],
    columns: ['State', 'Distance'],
    steps: [step(['(0, no key)', '0'], [0], 'Door 2 is blocked.'), step(['(1, key), then (0, key)', '1, then 2'], [1, 0], 'Returning to 0 is useful.'), step(['(2, key)', '3'], [2], 'Now the door can be entered.')],
    expected: '3',
    code: `static int movesWithKey(int[][] graph, int start, int target, int keyRoom, int doorRoom) {
    boolean[][] seen = new boolean[graph.length][2];
    int initial = start == keyRoom ? 1 : 0;
    Deque<int[]> queue = new ArrayDeque<>(); queue.add(new int[]{start,initial,0}); seen[start][initial] = true;
    while (!queue.isEmpty()) {
        int[] state = queue.remove();
        if (state[0] == target) return state[2];
        for (int next : graph[state[0]]) {
            if (next == doorRoom && state[1] == 0) continue;
            int key = state[1] == 1 || next == keyRoom ? 1 : 0;
            if (!seen[next][key]) { seen[next][key] = true; queue.add(new int[]{next,key,state[2]+1}); }
        }
    }
    return -1;
}`
  })
}];
export default makeGuide({
  patternId: 'graph-traversal',
  goal: 'Define vertices, edges and the complete visited-state key before choosing DFS or BFS.',
  overview: {
    when: 'You need reachability, components, unweighted distances or exploration under local constraints.',
    think: 'Translate the problem into states and legal transitions. Decide directedness, starting states, visit timing and the objective.',
    why: 'A traversal covers reachable states while the visited key prevents redundant processing without merging different futures.',
    fails: 'Wrong state identity silently removes valid routes. DFS is not a general shortest-path algorithm; BFS distances require equal-cost moves.'
  },
  baseline: 'Small direct state enumeration supplies a useful reference. Iterative traversal avoids dependence on a deep Java call stack.',
  terms: [{
    term: 'Component',
    meaning: 'A maximal connected group in an undirected graph.'
  }, {
    term: 'State-space graph',
    meaning: 'A graph whose vertices represent complete situations, including needed inventory or mode.'
  }],
  subpatterns,
  partial: {
    question: 'Can room alone be the visited key when carrying a key changes legal moves?',
    options: ['Yes', 'No; include the relevant key state'],
    answer: 1,
    explanation: 'Those arrivals have different possible futures and must not be merged.'
  },
  practice: [practice('neetcode-150', 'graph', 'number-of-islands', 'Islands — define connectivity'), practice('neetcode-150', 'graph', 'rotting-oranges', 'Rotting Oranges — multi-source waves')],
  sources: [sources.bfs, sources.dfs],
  tasks: [{
    prompt: 'Assumption: undirected vertices 0..3 with edges 0–1 and 2–3. Count components.',
    constraints: ['Include all vertices.', 'One traversal starts at 0.'],
    hints: ['The first traversal cannot reach 2.', 'Start again at an unvisited vertex.'],
    answer: {
      explanation: '2 components: {0,1} and {2,3}. The outer loop is part of the solution.',
      rubric: ['I covered disconnected starts.', 'I defined undirected connectivity.', 'I marked discoveries before requeueing.'],
      next: 'Expand the state key.'
    }
  }, {
    prompt: 'Assumption: 0→[1,2], 1→[0], 2→[]. A key is at 1; room 2 is locked. Start 0 and reach 2. What is the shortest move count?',
    constraints: ['The key remains available once collected.', 'Returning to room 0 is allowed.'],
    hints: ['Visit 1 to get the key.', 'The second arrival at 0 has different inventory.'],
    answer: {
      explanation: '3 moves: 0 → 1 → 0 → 2. A room-only visited set would wrongly discard the return.',
      rubric: ['I included inventory in state.', 'I counted moves.', 'I respected the lock.'],
      next: 'Start more than one wave.'
    }
  }, {
    prompt: 'Assumption: row [source, open, open, source] with unit moves. Return nearest-source distances.',
    constraints: ['Both ends start at distance 0.', 'No walls.'],
    hints: ['Seed both sources.', 'Each inner cell is adjacent to a source.'],
    answer: {
      explanation: '[0,1,1,0]. Multi-source BFS compares both waves without adding their distances.',
      rubric: ['I seeded every source.', 'I used minimum arrival distance.', 'I kept input unchanged.'],
      next: 'Compare weighted routes before reusing BFS.'
    }
  }]
});

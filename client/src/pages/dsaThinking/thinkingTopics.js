// Presentation references only. Explanations, examples and tasks stay in their existing guides.
export const TOPIC_GROUPS = {
  pointers: {
    title: 'Two pointers', description: 'Use two positions to keep track of your work.',
    links: [
      { guide: 'inward-pointers', label: 'Opposite-end pointers', description: 'Move towards the centre.' },
      { guide: 'read-write-pointers', label: 'Read and write pointers', description: 'Keep or rearrange selected values.' },
    ],
  },
  windows: {
    title: 'Sliding window', description: 'Keep track of a consecutive part of the input.',
    links: [
      { guide: 'fixed-window', label: 'Fixed-size window', description: 'The number of items stays the same.' },
      { guide: 'variable-window', label: 'Variable-size window', description: 'The number of items can change.' },
    ],
  },
  hashing: {
    title: 'Hash maps & frequency counts', description: 'Look up values, count repeats and group matching items.',
    links: [{ guide: 'hashing', label: 'Hash maps and frequency counts' }],
  },
  prefixes: {
    title: 'Prefix sums & difference arrays', description: 'Reuse earlier totals and record changes at boundaries.',
    links: [{ guide: 'prefix-difference', label: 'Prefix sums and difference arrays' }],
  },
  running: {
    title: 'Running state', description: 'Keep the information needed as you scan the input.',
    links: [{ guide: 'running-state', label: 'Best segments and majority candidates' }],
  },
  sorting: {
    title: 'Sorting, merging & selection', description: 'Use order to compare, combine or select values.',
    links: [{ guide: 'sorting-selection', label: 'Sorting, merging and selection' }],
  },
  searching: {
    title: 'Binary search', description: 'Narrow the search when an ordering or decision rule allows it.',
    links: [{ guide: 'binary-search', label: 'Search positions and possible answers' }],
  },
  'string-pointers': {
    title: 'Two pointers', description: 'Compare characters from opposite ends or keep selected characters.',
    links: [
      { guide: 'inward-pointers', variation: 'symmetric-ends', label: 'Compare symmetric positions' },
      { guide: 'read-write-pointers', variation: 'stable-filter', label: 'Read and write pointers' },
    ],
  },
  'string-windows': {
    title: 'Sliding window', description: 'Track consecutive characters and their counts.',
    links: [
      { guide: 'fixed-window', variation: 'fixed-anagram', label: 'Fixed-size window: matching character counts' },
      { guide: 'variable-window', label: 'Variable-size window' },
    ],
  },
  matrices: {
    title: 'Rows, columns & coordinates', description: 'Visit or change cells while keeping track of their positions.',
    links: [{ guide: 'matrix-traversal', label: 'Matrix traversal and coordinate changes' }],
  },
  'grid-prefixes': {
    title: 'Rectangle sums', description: 'Combine stored totals without counting the overlap twice.',
    links: [{ guide: 'prefix-difference', variation: 'rectangle-prefix', label: 'Two-dimensional prefix sums' }],
  },
  'matrix-search': {
    title: 'Searching a sorted matrix', description: 'Choose a search that matches the matrix ordering.',
    links: [
      { guide: 'matrix-traversal', variation: 'staircase-search', label: 'Search from a sorted corner' },
      { guide: 'binary-search', variation: 'row-major-search', label: 'Binary search in flattened sorted order' },
    ],
  },
  'linked-pointers': {
    title: 'Two pointers', description: 'Use a fixed gap or different speeds to reason about nodes.',
    links: [
      { guide: 'linked-pointers', variation: 'dummy-gap-removal', label: 'Fixed-gap pointers' },
      { guide: 'linked-pointers', variation: 'slow-fast-entry', label: 'Fast and slow pointers' },
    ],
  },
  'linked-changes': {
    title: 'Reversal & merging', description: 'Change links without losing the unread part of a list.',
    links: [
      { guide: 'linked-pointers', variation: 'save-next-reverse', label: 'Reverse a linked list' },
      { guide: 'linked-pointers', variation: 'merge-linked-frontiers', label: 'Merge sorted linked lists' },
    ],
  },
  stacks: {
    title: 'Stacks, queues & simulation', description: 'Process unfinished work in the order the problem needs.',
    links: [{ guide: 'stack-queue', label: 'Stacks, queues and simulation' }],
  },
  monotonic: {
    title: 'Monotonic stacks & deques', description: 'Keep useful candidates in order and remove weaker ones.',
    links: [{ guide: 'monotonic-stack-deque', label: 'Monotonic stacks and deques' }],
  },
  recursion: {
    title: 'Recursion', description: 'Give each call a clear job and a smaller problem.',
    links: [{ guide: 'recursion', label: 'Calls, return values and the call stack' }],
  },
  backtracking: {
    title: 'Backtracking', description: 'Choose, explore and undo a choice before trying another.',
    links: [{ guide: 'backtracking', label: 'Subsets, permutations and constrained choices' }],
  },
  trees: {
    title: 'Tree traversal', description: 'Explore branches or process one level at a time.',
    links: [
      { guide: 'tree-dfs', label: 'Depth-first search (DFS) and subtree summaries' },
      { guide: 'tree-bfs', label: 'Breadth-first search (BFS) and levels' },
    ],
  },
  bst: {
    title: 'Binary search trees', description: 'Use the tree ordering and keep inherited bounds correct.',
    links: [{ guide: 'bst', label: 'BST navigation, validation and rank' }],
  },
  heaps: {
    title: 'Heaps & priority queues', description: 'Keep the next useful candidate close at hand.',
    links: [{ guide: 'heaps', label: 'Top-K, merging and two heaps' }],
  },
  tries: {
    title: 'Tries & prefix queries', description: 'Follow shared prefixes and distinguish complete words.',
    links: [{ guide: 'trie', label: 'Prefix lookup and wildcard branching' }],
  },
  matching: {
    title: 'String matching', description: 'Reuse earlier comparisons while checking text matches.',
    links: [{ guide: 'string-matching', label: 'KMP, Z and rolling hash' }],
  },
  graphs: {
    title: 'Graph & grid traversal', description: 'Explore connections and keep the right visited state.',
    links: [{ guide: 'graph-traversal', label: 'Graph and grid DFS/BFS' }],
  },
  dependencies: {
    title: 'Dependency order', description: 'Find an order that respects the work required first.',
    links: [{ guide: 'topological-order', label: 'Topological ordering' }],
  },
  connectivity: {
    title: 'Connected components', description: 'Track which nodes belong to the same connected group.',
    links: [{ guide: 'dsu', label: 'Disjoint set union (DSU)' }],
  },
  paths: {
    title: 'Shortest paths', description: 'Choose a method that fits the edge costs.',
    links: [{ guide: 'shortest-paths', label: 'Choosing a shortest-path method' }],
  },
  mst: {
    title: 'Minimum spanning trees', description: 'Connect an undirected graph with a minimum-weight tree.',
    links: [{ guide: 'mst', label: 'Kruskal and Prim: conditions and choices' }],
  },
  structure: {
    title: 'Graph structure', description: 'Reason about components, important connections and edge visits.',
    links: [{ guide: 'graph-structure', label: 'Bridges, articulation points and scoped references' }],
  },
  greedy: {
    title: 'Greedy choices', description: 'Choose a next step only when you can justify it.',
    links: [{ guide: 'greedy', label: 'Greedy choices and why they work' }],
  },
  intervals: {
    title: 'Intervals & events', description: 'Compare overlaps and process boundaries in the right order.',
    links: [{ guide: 'intervals-sweep', label: 'Merging intervals and sweep-line events' }],
  },
  dp: {
    title: 'Dynamic programming', description: 'Define smaller answers and the information each answer needs.',
    links: [
      { guide: 'dp-state', label: 'DP state and transitions' },
      { guide: 'dp-variants', label: 'DP variations and reconstruction' },
    ],
  },
  'tree-dp': {
    title: 'Dynamic programming on trees', description: 'Keep the information a parent decision changes.',
    links: [{ guide: 'dp-variants', variation: 'tree-selected-state', label: 'Parent and child choices' }],
  },
  'grid-dp': {
    title: 'Dynamic programming on grids', description: 'Build each answer after the answers it depends on.',
    links: [{ guide: 'dp-state', variation: 'grid-dependency-order', label: 'Grid dependency order' }],
  },
  bits: {
    title: 'Bits & XOR', description: 'Represent choices with bits and check the rules behind cancellation.',
    links: [{ guide: 'bits', label: 'Bit masks and XOR reasoning' }],
  },
  maths: {
    title: 'Counting, GCD & geometry', description: 'Reason about counts, divisors and exact turns.',
    links: [{ guide: 'math', label: 'Basic mathematical reasoning' }],
  },
  ranges: {
    title: 'Range queries with updates', description: 'Compare data structures by both their queries and updates.',
    links: [{ guide: 'range-structures', label: 'Fenwick, segment-tree and lazy-update references' }],
  },
};

// Order is for discovery, not a new completion requirement or prerequisite graph.
export const THINKING_TOPICS = [
  { id: 'arrays', title: 'Arrays', description: 'Work with values and positions.', groups: ['pointers', 'windows', 'hashing', 'prefixes', 'running', 'sorting', 'searching', 'monotonic', 'heaps', 'greedy', 'dp', 'bits'] },
  { id: 'strings', title: 'Strings', description: 'Work with characters and words.', groups: ['string-pointers', 'string-windows', 'hashing', 'stacks', 'matching', 'tries', 'backtracking', 'dp'] },
  { id: 'sorting-searching', title: 'Sorting & Searching', description: 'Put data in order and find answers.', groups: ['sorting', 'searching'] },
  { id: 'linked-lists', title: 'Linked Lists', description: 'Work with connected nodes.', groups: ['linked-pointers', 'linked-changes'] },
  { id: 'stacks-queues', title: 'Stacks & Queues', description: 'Keep track of waiting work.', groups: ['stacks', 'monotonic'] },
  { id: 'matrices-grids', title: 'Matrices & Grids', description: 'Work with rows and columns.', groups: ['matrices', 'grid-prefixes', 'matrix-search', 'graphs', 'backtracking', 'grid-dp'] },
  { id: 'recursion-backtracking', title: 'Recursion & Backtracking', description: 'Solve smaller problems and explore choices.', groups: ['recursion', 'backtracking'] },
  { id: 'trees-bst', title: 'Trees & BSTs', description: 'Explore branches, levels and ordered trees.', groups: ['trees', 'bst', 'tree-dp'] },
  { id: 'heaps', title: 'Heaps & Priority Queues', description: 'Keep useful candidates in priority order.', groups: ['heaps', 'paths', 'mst'] },
  { id: 'graphs', title: 'Graphs', description: 'Explore connections, routes and dependencies.', groups: ['graphs', 'dependencies', 'connectivity', 'paths', 'mst', 'structure'] },
  { id: 'greedy-intervals', title: 'Greedy & Intervals', description: 'Justify choices and reason about overlaps.', groups: ['greedy', 'intervals'] },
  { id: 'dynamic-programming', title: 'Dynamic Programming', description: 'Build answers from smaller answers.', groups: ['dp'] },
  { id: 'tries-matching', title: 'Tries & String Matching', description: 'Find prefixes and reuse text comparisons.', groups: ['tries', 'matching'] },
  { id: 'bits-maths', title: 'Bits & Maths', description: 'Use bits, counting and mathematical rules.', groups: ['bits', 'maths'] },
  { id: 'range-queries', title: 'Range Queries & Updates', description: 'Answer range questions as data changes.', groups: ['prefixes', 'ranges'] },
];

// Exact legacy section IDs, reviewed against all 87 sections. Never infer from a title.
// Empty means the directory's Start here entry is the appropriate bridge.
export const LEGACY_TOPIC_AREAS = {
  'beginner-problem': [],
  'arrays-hashing': ['arrays'], arrays: ['arrays'], array: ['arrays'], hashing: ['arrays', 'strings'],
  'two-pointers': ['arrays', 'strings'], 'sliding-window': ['arrays', 'strings'],
  'sliding-window-and-two-pointers': ['arrays', 'strings'], 'sliding-window-and-2-pointer': ['arrays', 'strings'],
  strings: ['strings'], string: ['strings'], 'strings-basic-and-medium': ['strings'], 'strings-advanced-algo': ['tries-matching'],
  matrix: ['matrices-grids'], sorting: ['sorting-searching'], 'binary-search': ['sorting-searching'], 'searching-sorting': ['sorting-searching'],
  'linked-list': ['linked-lists'], stack: ['stacks-queues'], 'stack-and-queues': ['stacks-queues'], 'stacks-queues': ['stacks-queues'],
  recursion: ['recursion-backtracking'], backtracking: ['recursion-backtracking'], 'recursion-and-backtracking': ['recursion-backtracking'],
  trees: ['trees-bst'], 'binary-trees': ['trees-bst'], 'binary-tree': ['trees-bst'], 'binary-search-trees': ['trees-bst'], 'binary-search-tree': ['trees-bst'],
  heaps: ['heaps'], heap: ['heaps'], 'heap-priority-queue': ['heaps'],
  graph: ['graphs'], graphs: ['graphs'], 'advanced-graphs': ['graphs'],
  'dynamic-programming': ['dynamic-programming'], '2-d-dynamic-programming': ['dynamic-programming'],
  '1d-dynamic-programming': ['dynamic-programming'], '2d-dynamic-programming': ['dynamic-programming'],
  greedy: ['greedy-intervals'], 'greedy-algorithms': ['greedy-intervals'], intervals: ['greedy-intervals'],
  trie: ['tries-matching'], tries: ['tries-matching'],
  'math-geometry': ['bits-maths'], mathematics: ['bits-maths'], maths: ['bits-maths'], 'bit-manipulation': ['bits-maths'],
};

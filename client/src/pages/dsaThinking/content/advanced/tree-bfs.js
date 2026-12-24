import { example, step, makeGuide, practice, sources, treeType } from './authoring.js';
const subpatterns = [{
  id: 'snapshot-level-size',
  title: 'Freeze the current level size',
  when: 'Return tree values grouped by distance from the root.',
  think: 'At each outer iteration record queue.size. Remove exactly that many nodes while adding their children for the next iteration.',
  why: 'All queued current-level nodes precede their children. The frozen count keeps two adjacent levels from mixing.',
  fails: 'Using a growing queue size as the current-level bound mixes levels. ArrayDeque does not allow null entries.',
  costs: 'O(n) time, O(maximum width) queue space plus output. Empty tree returns no levels.',
  example: example({
    title: 'New children belong to the next round',
    input: 'Root 1 with leaf children 2 and 3.',
    values: [1, 2, 3],
    columns: ['Frozen size', 'Output level'],
    steps: [step(['1', '[1]'], [0], 'The two children join the queue after this level starts.'), step(['2', '[2, 3]'], [1, 2], 'Consume the next frozen group.')],
    expected: '[[1], [2, 3]]',
    code: `static List<List<Integer>> treeLevels(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Deque<TreeNode> queue = new ArrayDeque<>(); queue.add(root);
    while (!queue.isEmpty()) {
        int count = queue.size(); List<Integer> level = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            TreeNode node = queue.remove(); level.add(node.value);
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
        result.add(level);
    }
    return result;
}`
  })
}, {
  id: 'first-real-leaf',
  title: 'Stop at the first real leaf',
  when: 'Find the smallest number of nodes on a root-to-leaf path.',
  think: 'Process shallowest levels first. A node ends a valid path only when both child references are null.',
  why: 'Every later dequeued level is at least as deep. The first leaf therefore has minimum depth.',
  fails: 'A missing child is not a leaf. For a root with one child, taking min(0, childDepth) incorrectly returns 1.',
  costs: 'O(n) worst-case time, O(width) queue space. Empty depth is 0; a single root has depth 1.',
  example: example({
    title: 'A null side is not a shortcut',
    input: 'Root 7 with only one leaf child 8.',
    values: [7, 8],
    columns: ['Depth', 'Decision'],
    steps: [step(['1', 'Root is not a leaf'], [0], 'One missing child does not end the path.'), step(['2', 'Leaf reached'], [1], 'Return the level count.')],
    expected: '2',
    code: `static int minimumLeafDepth(TreeNode root) {
    if (root == null) return 0;
    Deque<TreeNode> queue = new ArrayDeque<>(); queue.add(root);
    for (int depth = 1; !queue.isEmpty(); depth++) {
        int count = queue.size();
        for (int i = 0; i < count; i++) {
            TreeNode node = queue.remove();
            if (node.left == null && node.right == null) return depth;
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
    }
    throw new IllegalStateException();
}`
  })
}];
export default makeGuide({
  patternId: 'tree-bfs',
  goal: 'Make one queue round mean exactly one tree level.',
  supportCode: treeType,
  overview: {
    when: 'Use BFS for level grouping, shallowest valid leaves and distance measured in unweighted tree edges.',
    think: 'Define the root depth convention and freeze each level’s size before enqueuing children.',
    why: 'A FIFO queue visits shallower nodes before deeper ones. The tree has one root path per node.',
    fails: 'A weighted route objective needs more than level order. Null children, cyclic input and a changing level bound break common shortcuts.'
  },
  baseline: 'DFS with a depth field is a valid grouping alternative. Compare height-based stack memory with width-based queue memory.',
  terms: [{
    term: 'FIFO',
    meaning: 'First in, first out: remove the oldest queued item.'
  }, {
    term: 'Width',
    meaning: 'The number of nodes on a level; the widest level controls queue growth up to a constant factor.'
  }],
  subpatterns,
  partial: {
    question: 'When should the current level size be read?',
    options: ['Once before processing that level', 'After adding every new child'],
    answer: 0,
    explanation: 'Children belong to a later level; the current bound must not grow with them.'
  },
  practice: [practice('neetcode-150', 'trees', 'binary-tree-level-order-traversal', 'Level Order — freeze each round')],
  sources: [sources.bfs, sources.trees],
  tasks: [{
    prompt: 'Assumption: root 5 has leaf children 2 and 8. Return level groups.',
    constraints: ['Left child before right child.', 'Empty input has no levels.'],
    hints: ['The root forms its own group.', 'Its two children share the next distance.'],
    answer: {
      explanation: '[[5], [2, 8]]. Children added while processing the root wait for the next group.',
      rubric: ['I froze a level size.', 'I kept FIFO order.', 'I avoided null queue entries.'],
      next: 'Check one-child boundaries.'
    }
  }, {
    prompt: 'Assumption: a root has only one leaf child. Is minimum root-to-leaf depth 1 or 2 nodes?',
    constraints: ['Count nodes.', 'A leaf has no children.'],
    hints: ['The root is not a leaf.', 'The path must reach its child.'],
    answer: {
      explanation: '2 nodes. A missing side is not an eligible leaf path.',
      rubric: ['I used the node-count convention.', 'I required a real leaf.', 'I distinguished absent child from empty tree.'],
      next: 'Compare node depth with travel cost.'
    }
  }, {
    prompt: 'Assumption: a root connects to a leaf with edge cost 100. Does its two-node depth prove a travel cost of 2?',
    constraints: ['The question now asks weighted cost.', 'There is one edge.'],
    hints: ['Depth counts nodes here.', 'Add the given edge cost for travel.'],
    answer: {
      explanation: 'No. The travel cost is 100; its node depth is 2. BFS level count and weighted cost answer different questions.',
      rubric: ['I named the objective.', 'I preserved edge weights.', 'I did not use depth as cost.'],
      next: 'Use shortest-path method selection when weights matter.'
    }
  }]
});

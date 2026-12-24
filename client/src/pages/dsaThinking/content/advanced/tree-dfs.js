import { example, step, makeGuide, practice, sources, treeType } from './authoring.js';
const subpatterns = [{
  id: 'subtree-height-diameter',
  title: 'Return a subtree summary; keep the global objective separate',
  when: 'Find the longest path in an acyclic binary tree. Length counts edges, not nodes.',
  think: 'Postorder means children before parent. Return height in nodes and best diameter in edges.',
  why: 'A longest path either lies inside a child or crosses the current node with leftHeight + rightHeight edges.',
  fails: 'Returning the whole diameter as an extendable height combines incompatible paths. Cyclic or shared-child graphs are not trees.',
  costs: 'O(n) time, O(height) stack. Empty tree has height and diameter 0; deep trees may require an explicit stack.',
  example: example({
    title: 'Only a downward height can extend upward',
    input: 'Root 2 with leaf children 1 and 3. Return [height in nodes, diameter in edges].',
    values: [2, 1, 3],
    columns: ['Node', 'Summary'],
    steps: [step(['Leaves', '[1, 0]'], [1, 2], 'A leaf has no path edge.'), step(['Root', '[2, 2]'], [0], 'The crossing path is 1 → 2 → 3.')],
    expected: '[2, 2]',
    code: `static int[] treeSummary(TreeNode node) {
    if (node == null) return new int[]{0,0};
    int[] left = treeSummary(node.left), right = treeSummary(node.right);
    return new int[]{1 + Math.max(left[0],right[0]),
        Math.max(left[0]+right[0],Math.max(left[1],right[1]))};
}`
  })
}, {
  id: 'root-leaf-carried-state',
  title: 'Carry path state down to a real leaf',
  when: 'Decide whether some root-to-leaf path has a target sum.',
  think: 'Pass the remaining target to each child. Accept only at a node with no children.',
  why: 'Subtracting each visited value makes remaining represent exactly what the rest of that path must supply.',
  fails: 'A null child is not a leaf answer. A prefix that reaches the target cannot stop early when a leaf is required. Values may be negative.',
  costs: 'O(n) time, O(height) stack. int-valued trees and targets must keep remaining arithmetic within long; the authored fixtures are small.',
  example: example({
    title: 'A matching prefix may still be incomplete',
    input: 'Root 2 with only left child 3, target 2.',
    values: [2, 3],
    columns: ['Node', 'Remaining'],
    steps: [step(['Root 2', '0'], [0], 'This is not a leaf, so do not accept yet.'), step(['Leaf 3', '-3'], [1], 'No root-to-leaf path totals 2.')],
    expected: 'false',
    code: `static boolean rootLeafSum(TreeNode node, long target) {
    if (node == null) return false;
    long remaining = Math.subtractExact(target,node.value);
    if (node.left == null && node.right == null) return remaining == 0;
    return rootLeafSum(node.left,remaining) || rootLeafSum(node.right,remaining);
}`
  })
}, {
  id: 'tree-path-gain',
  title: 'Return one branch; compare a path using both',
  when: 'Find a maximum-sum non-empty simple path in an int-valued tree.',
  think: 'A parent can extend only one downward child gain. The best complete path at this node may use both positive child gains.',
  why: 'A simple path cannot fork when extended upward. Splitting returned gain from complete answer preserves that constraint.',
  fails: 'Returning both child gains to a parent creates a branching object, not a path. An all-negative tree still needs a real node.',
  costs: 'O(n) time and O(height) stack. Empty input is rejected; long additions are checked for overflow.',
  example: example({
    title: 'Two children make a complete path here',
    input: 'Root -2 with leaf children 4 and 5. Require at least one node.',
    values: [-2, 4, 5],
    columns: ['State', 'Value'],
    steps: [step(['Extendable gain', '-2 + max(4,5) = 3'], [0, 2], 'Only one branch can go upward.'), step(['Complete crossing path', '4 - 2 + 5 = 7'], [1, 0, 2], 'The best complete answer may use both.')],
    expected: '7',
    code: `static long maximumTreePath(TreeNode root) {
    if (root == null) throw new IllegalArgumentException();
    long[] best = {Long.MIN_VALUE}; pathGain(root,best); return best[0];
}
static long pathGain(TreeNode node, long[] best) {
    if (node == null) return 0;
    long left = Math.max(0,pathGain(node.left,best));
    long right = Math.max(0,pathGain(node.right,best));
    long crossing = Math.addExact(Math.addExact(node.value,left),right);
    best[0] = Math.max(best[0],crossing);
    return Math.addExact(node.value,Math.max(left,right));
}`
  })
}, {
  id: 'lowest-common-identity',
  title: 'Find the lowest common ancestor and verify membership',
  when: 'Find the lowest node containing two given node identities in its subtree.',
  think: 'First verify both identities are present. Then combine left/right results, treating a requested node as a match.',
  why: 'Matches in both child subtrees meet here; a match in only one side stays below. Membership checks distinguish absent targets from ancestors.',
  fails: 'Repeated values cannot identify targets. Without membership checks a missing target can make the other target look like a valid answer.',
  costs: 'O(n) time across a constant number of traversals, O(height) stack. Same-node targets are allowed if that node is present.',
  example: example({
    title: 'Values are labels, identities are targets',
    input: 'Root node 6 with leaf identities a(value 2) and b(value 2). Find their LCA; display its value.',
    values: [6, 2, 2],
    columns: ['Left result', 'Right result', 'LCA'],
    steps: [step(['identity a', 'identity b', 'root 6'], [1, 2, 0], 'Equal leaf values remain different nodes.')],
    expected: '6',
    code: `static boolean containsNode(TreeNode root, TreeNode target) {
    return root != null && (root == target || containsNode(root.left,target) || containsNode(root.right,target));
}
static TreeNode commonAncestor(TreeNode root, TreeNode a, TreeNode b) {
    if (!containsNode(root,a) || !containsNode(root,b)) return null;
    return ancestorWithin(root,a,b);
}
static TreeNode ancestorWithin(TreeNode root, TreeNode a, TreeNode b) {
    if (root == null || root == a || root == b) return root;
    TreeNode left = ancestorWithin(root.left,a,b), right = ancestorWithin(root.right,a,b);
    if (left != null && right != null) return root;
    return left != null ? left : right;
}`
  })
}];
export default makeGuide({
  patternId: 'tree-dfs',
  goal: 'Separate what travels down a path, what returns from a child and what answers the whole tree.',
  supportCode: treeType,
  overview: {
    when: 'Use tree DFS when a node depends on child summaries or on its root-to-node path.',
    think: 'Name one return value. Decide whether information travels down, comes back up or updates a whole-tree answer.',
    why: 'Disjoint child subtrees can be combined under the tree contract. A path has stricter shape rules than an arbitrary set of nodes.',
    fails: 'Graphs with cycles/shared children require a different visit contract. Deep recursion, node-versus-edge counts and missing target identities are separate boundaries.'
  },
  baseline: 'Repeatedly scanning each subtree is a useful tiny reference but can be quadratic. One postorder summary often avoids repeated work.',
  terms: [{
    term: 'Postorder',
    meaning: 'Process children before combining their parent.'
  }, {
    term: 'Leaf',
    meaning: 'A node with no children.'
  }],
  subpatterns,
  partial: {
    question: 'Can a downward gain returned to a parent include two child branches?',
    options: ['Yes, larger is always better', 'No; extending both would fork a simple path'],
    answer: 1,
    explanation: 'A completed path through this node may use both children, but its upward extension can use only one.'
  },
  practice: [practice('neetcode-150', 'trees', 'diameter-of-binary-tree', 'Diameter — distinguish edges and heights'), practice('neetcode-150', 'trees', 'binary-tree-maximum-path-sum', 'Maximum Path Sum — one returned branch')],
  sources: [sources.recursion, sources.dfs, sources.trees],
  tasks: [{
    prompt: 'Assumption: root 3 has leaf children 1 and 5. Find its diameter measured in edges.',
    constraints: ['The tree has three nodes.', 'A path cannot branch.'],
    hints: ['Use the route from one leaf to the other.', 'Count links, not visited nodes.'],
    answer: {
      explanation: '2 edges along 1 → 3 → 5. Its height in nodes is also 2 here, but these are different definitions.',
      rubric: ['I counted edges.', 'I defined the child summary.', 'I handled an empty tree.'],
      next: 'Change a path endpoint condition.'
    }
  }, {
    prompt: 'Assumption: root 4 has one leaf child -1. Does target 4 match a root-to-leaf path?',
    constraints: ['The root is not a leaf.', 'Negative values are allowed.'],
    hints: ['Stopping at the root is not allowed.', 'The only complete path sums to 3.'],
    answer: {
      explanation: 'False. The only root-to-leaf path totals 4 + (-1) = 3. A matching prefix alone is insufficient.',
      rubric: ['I required a leaf.', 'I kept path state separate.', 'I handled one missing child.'],
      next: 'Check non-empty all-negative objectives.'
    }
  }, {
    prompt: 'Assumption: root -5 has leaf children -2 and -7. Find the maximum non-empty path sum.',
    constraints: ['A one-node path is allowed.', 'Empty sum 0 is not allowed.'],
    hints: ['Extending a negative branch can make an answer worse.', 'Compare each real node.'],
    answer: {
      explanation: '-2, from that leaf alone. Zero is not an eligible non-empty answer.',
      rubric: ['I kept a real-node answer.', 'I separated gain from complete best.', 'I did not combine a forked path.'],
      next: 'Compare depth-first summaries with level-order processing.'
    }
  }]
});

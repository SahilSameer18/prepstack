import { example, step, makeGuide, practice, sources, treeType } from './authoring.js';
const subpatterns = [{
  id: 'bst-safe-subtree',
  title: 'Discard a subtree using the full ordering rule',
  when: 'Search a strict BST: every left descendant is smaller and every right descendant is larger.',
  think: 'Compare the target with the current key. Follow only the side that can still contain it.',
  why: 'The subtree-wide ordering rules out all values on the other side, not merely the immediate child.',
  fails: 'An arbitrary binary tree has no safe discard rule. A skewed BST may require visiting every node; duplicate policies must be specified.',
  costs: 'O(height) time and O(1) extra space. Height may be n, not automatically log n.',
  example: example({
    title: 'Compare keys, then eliminate',
    input: 'Strict BST root 4, children 2 and 6; target 6.',
    values: [4, 2, 6],
    columns: ['Current', 'Decision'],
    steps: [step(['4', 'Go right'], [0], 'Every left descendant is below 4.'), step(['6', 'Found'], [2], 'Return a match.')],
    expected: 'true',
    code: `static boolean bstContains(TreeNode node, int target) {
    while (node != null) {
        if (node.value == target) return true;
        node = target < node.value ? node.left : node.right;
    }
    return false;
}`
  })
}, {
  id: 'ancestor-bounds',
  title: 'Validate inherited bounds, not just parent-child pairs',
  when: 'Check whether an arbitrary binary tree satisfies strict BST order.',
  think: 'Carry the open interval allowed by every ancestor. Narrow the upper bound on a left edge and lower bound on a right edge.',
  why: 'Each node must satisfy all ancestor constraints. Passing their intersection checks the full subtree rule.',
  fails: 'A node can be correctly placed relative to its parent but violate a higher ancestor. int extrema are valid keys, so use wider bounds rather than excluding them.',
  costs: 'O(n) time, O(height) stack. Empty tree is valid; duplicate keys are rejected under this strict contract.',
  example: example({
    title: 'A local comparison can miss a global violation',
    input: 'Root 5; right child 8 has left child 4. Other links are null.',
    values: [5, 8, 4],
    columns: ['Node', 'Required bounds'],
    steps: [step(['8', '(5, +infinity)'], [1], 'Being right of 5 imposes a lower bound.'), step(['4', '(5, 8): fails'], [2], '4 is below its ancestor 5.')],
    expected: 'false',
    code: `static boolean strictBst(TreeNode root) {
    return withinBst(root,Long.MIN_VALUE,Long.MAX_VALUE);
}
static boolean withinBst(TreeNode node, long low, long high) {
    if (node == null) return true;
    if (node.value <= low || node.value >= high) return false;
    return withinBst(node.left,low,node.value) && withinBst(node.right,node.value,high);
}`
  })
}, {
  id: 'inorder-rank',
  title: 'Use inorder for a rank, with a missing-rank result',
  when: 'Find the kth smallest key of a valid strict BST, with k counted from 1.',
  think: 'Use an explicit stack for left-node-right traversal. Decrease k only when visiting a real node.',
  why: 'Inorder visits a strict BST in increasing order; the kth visit supplies the requested rank.',
  fails: 'This does not give sorted order in an arbitrary tree. Without stored subtree sizes, a rank query may still visit many nodes.',
  costs: 'O(height + k) until a match, O(n) when missing, O(height) extra space. k ≤ 0 or too large returns empty.',
  example: example({
    title: 'Count visits, not recursive entries',
    input: 'BST root 4, children 2 and 6. k = 2.',
    values: [4, 2, 6],
    columns: ['Visit', 'Remaining k'],
    steps: [step(['2', '1'], [1], 'First inorder visit.'), step(['4', '0'], [0], 'Second smallest is the root here.')],
    expected: '4',
    code: `static OptionalInt bstRank(TreeNode root, int k) {
    if (k <= 0) return OptionalInt.empty();
    Deque<TreeNode> stack = new ArrayDeque<>(); TreeNode node = root;
    while (node != null || !stack.isEmpty()) {
        while (node != null) { stack.push(node); node = node.left; }
        node = stack.pop();
        if (--k == 0) return OptionalInt.of(node.value);
        node = node.right;
    }
    return OptionalInt.empty();
}`
  })
}];
export default makeGuide({
  patternId: 'bst',
  goal: 'Use ordering only when it is guaranteed, and carry every ancestor constraint.',
  supportCode: treeType,
  overview: {
    when: 'A tree’s subtree-wide ordering supports directed search or ordered visits.',
    think: 'State the duplicate rule and height assumption. Distinguish searching a valid BST from validating an arbitrary tree.',
    why: 'Every key lies within an interval inherited from its ancestors. That interval justifies elimination and sorted inorder traversal.',
    fails: 'A binary tree is not necessarily a BST, and a BST is not necessarily balanced. Local parent checks cannot establish global validity.'
  },
  baseline: 'A full scan is valid without ordering. Balanced structures can improve worst-case height, but these snippets do not rebalance trees.',
  terms: [{
    term: 'Strict BST',
    meaning: 'Every left descendant has a smaller key and every right descendant a larger key; duplicates are excluded.'
  }, {
    term: 'Inorder',
    meaning: 'Visit the left subtree, then the node, then the right subtree.'
  }],
  subpatterns,
  partial: {
    question: 'Must a node in the root’s right subtree exceed the root even if it is a left child lower down?',
    options: ['Yes; ancestor bounds still apply', 'No; only its direct parent matters'],
    answer: 0,
    explanation: 'Subtree ordering applies to every descendant, not just one edge.'
  },
  practice: [practice('neetcode-150', 'trees', 'validate-binary-search-tree', 'Validate BST — inherited bounds'), practice('neetcode-150', 'trees', 'kth-smallest-element-in-a-bst', 'Kth Smallest — inorder rank')],
  sources: [sources.trees],
  tasks: [{
    prompt: 'Assumption: strict BST root 6 with leaf children 2 and 9. What is the second smallest key?',
    constraints: ['k starts at 1.', 'The tree is known valid.'],
    hints: ['Visit in increasing order.', 'The inorder sequence is 2, 6, 9.'],
    answer: {
      explanation: '6. An inorder traversal or a sorted collected list can establish it, with different storage costs.',
      rubric: ['I used the given ordering.', 'I counted ranks from 1.', 'I handled a missing rank.'],
      next: 'Remove the validity guarantee.'
    }
  }, {
    prompt: 'Assumption: root 6 has right child 9, whose left child is 4. Is this a strict BST?',
    constraints: ['Other children are null.', 'All descendants must obey ancestor bounds.'],
    hints: ['4 is in the right subtree of 6.', 'Checking 4 < 9 alone is insufficient.'],
    answer: {
      explanation: 'False. 4 is smaller than the ancestor 6 while lying in its right subtree.',
      rubric: ['I carried ancestor bounds.', 'I stated the strict duplicate rule.', 'I tested more than parent-child pairs.'],
      next: 'Check a height assumption.'
    }
  }, {
    prompt: 'Assumption: a valid BST is a chain of four nodes with increasing keys. Can searching for the final key visit all four nodes?',
    constraints: ['No balancing guarantee.', 'Start at the root.'],
    hints: ['Each comparison moves one edge.', 'Height controls this cost.'],
    answer: {
      explanation: 'Yes: four node visits. Valid ordering alone does not guarantee logarithmic height.',
      rubric: ['I used O(height).', 'I separated balance from validity.', 'I compared the scan baseline.'],
      next: 'Choose a structure using its actual guarantees.'
    }
  }]
});

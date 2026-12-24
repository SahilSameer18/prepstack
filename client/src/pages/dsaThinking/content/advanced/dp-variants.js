import { example, step, makeGuide, practice, sources, treeType, distanceLimit } from './authoring.js';
const subpatterns = [{
  id: 'zero-one-capacity',
  title: 'Descending capacity prevents using an item twice',
  when: 'Each positive-weight item may be selected at most once; maximize value within capacity.',
  think: 'After one item, best[c] describes only items processed so far. Update capacities downward to read the previous item layer.',
  why: 'Descending updates prevent the current item’s new lower-capacity result from feeding itself during the same pass.',
  fails: 'Ascending capacity silently allows reuse. Zero/negative weights need another contract. Space compression does not preserve a reconstruction path automatically.',
  costs: 'O(items × capacity) time, O(capacity) space. Same-length arrays, positive weights, capacity ≤ 10000; long values are checked on addition. Choosing no item is allowed.',
  example: example({
    title: 'One item cannot fill two slots',
    input: 'One item: weight 2, value 3. Capacity 4; item available once.',
    values: [2, 3, 4],
    columns: ['Meaning', 'Best'],
    steps: [step(['At capacity 4', '3'], [2], 'Use the one item at most once.'), step(['Ascending update would reuse it', '6: wrong for this contract'], [0], 'That is an unbounded transition.')],
    expected: '3',
    code: `static long zeroOneValue(int[] weights, int[] values, int capacity) {
    if (capacity < 0 || capacity > 10000 || weights.length != values.length) throw new IllegalArgumentException();
    long[] best = new long[capacity+1];
    for (int i = 0; i < weights.length; i++) {
        if (weights[i] <= 0) throw new IllegalArgumentException();
        for (int c = capacity; c >= weights[i]; c--)
            best[c] = Math.max(best[c],Math.addExact(best[c-weights[i]],values[i]));
    }
    return best[capacity];
}`
  })
}, {
  id: 'unbounded-capacity',
  title: 'Ascending capacity deliberately allows reuse',
  when: 'Positive-weight item types may be selected repeatedly; maximize value within capacity.',
  think: 'Process capacities upward so the current item may extend its own earlier result.',
  why: 'The transition’s lower-capacity state may already contain this item, which is legal under unlimited reuse.',
  fails: 'Using this loop for 0/1 items changes the problem. Counting sequences versus combinations also needs a separately derived loop order.',
  costs: 'O(types × capacity) time, O(capacity) space; same positive-weight and bounded-capacity contract, checked long arithmetic.',
  example: example({
    title: 'The same update order is now intentional',
    input: 'Reusable type weight 2, value 3. Capacity 4.',
    values: [2, 3, 4],
    columns: ['Capacity', 'Value'],
    steps: [step(['2', '3'], [0], 'One copy.'), step(['4', '6'], [2], 'Read the new capacity-2 result to use a second copy.')],
    expected: '6',
    code: `static long unlimitedValue(int[] weights, int[] values, int capacity) {
    if (capacity < 0 || capacity > 10000 || weights.length != values.length) throw new IllegalArgumentException();
    long[] best = new long[capacity+1];
    for (int i = 0; i < weights.length; i++) {
        if (weights[i] <= 0) throw new IllegalArgumentException();
        for (int c = weights[i]; c <= capacity; c++)
            best[c] = Math.max(best[c],Math.addExact(best[c-weights[i]],values[i]));
    }
    return best[capacity];
}`
  })
}, {
  id: 'sequence-reconstruction',
  title: 'Trace a valid answer through the DP table',
  when: 'Return one longest common subsequence of two strings, not just its length.',
  think: 'Let length[i][j] describe suffixes. Equal characters can be taken; otherwise follow a neighbour retaining the optimum. Choose a documented tie rule.',
  why: 'Each reconstruction step preserves the optimal remaining length, and a taken match advances both strings.',
  fails: 'A subsequence need not be contiguous. Multiple optimal answers can exist. A compressed length-only array does not directly retain this reconstruction table.',
  costs: 'O(a×b) time and space, plus returned string. Java UTF-16 code units are compared; this is not grapheme-aware text matching.',
  example: example({
    title: 'An answer, not only its score',
    input: 'Strings abc and ac.',
    values: ['a', 'b', 'c'],
    columns: ['Decision', 'Answer so far'],
    steps: [step(['Match a', 'a'], [0], 'Advance both strings.'), step(['Skip b; match c', 'ac'], [2], 'The result preserves order but skips a position.')],
    expected: 'ac',
    code: `static String commonSubsequence(String a, String b) {
    int[][] length = new int[a.length()+1][b.length()+1];
    for (int i = a.length()-1; i >= 0; i--) for (int j = b.length()-1; j >= 0; j--)
        length[i][j] = a.charAt(i) == b.charAt(j) ? 1+length[i+1][j+1] : Math.max(length[i+1][j],length[i][j+1]);
    StringBuilder result = new StringBuilder(); int i = 0, j = 0;
    while (i < a.length() && j < b.length()) {
        if (a.charAt(i) == b.charAt(j)) { result.append(a.charAt(i)); i++; j++; }
        else if (length[i+1][j] >= length[i][j+1]) i++; else j++;
    }
    return result.toString();
}`
  })
}, {
  id: 'strict-increasing-tails',
  title: 'A tails summary is not the reconstructed subsequence',
  when: 'Find the length of a strictly increasing subsequence.',
  think: 'tails[k] is the smallest possible ending value for a length k+1 subsequence. Replace its first value at least as large as the current value.',
  why: 'A smaller ending value preserves more extension options at the same length. Lower-bound replacement keeps equal values from extending a strict sequence.',
  fails: 'The final tails array need not be one actual subsequence. Non-decreasing subsequences use a different equality boundary.',
  costs: 'O(n log(n+1)) time and O(n) space. Return 0 for empty input; reconstruction needs predecessor data.',
  example: example({
    title: 'Replace a boundary without growing length',
    input: '[3, 1, 2, 2], strictly increasing.',
    values: [3, 1, 2, 2],
    columns: ['Value', 'Tails summary'],
    steps: [step(['3 then 1', '[1]'], [0, 1], '1 is a better ending value for length 1.'), step(['2 then 2', '[1,2]'], [2, 3], 'The equal second 2 replaces rather than extends.')],
    expected: '2',
    code: `static int increasingLength(int[] values) {
    int[] tails = new int[values.length]; int size = 0;
    for (int value : values) {
        int low = 0, high = size;
        while (low < high) { int middle = low+(high-low)/2; if (tails[middle] < value) low = middle+1; else high = middle; }
        tails[low] = value; if (low == size) size++;
    }
    return size;
}`
  })
}, {
  id: 'tree-selected-state',
  title: 'Worked branch: a parent decision changes child choices',
  when: 'Choose weighted tree nodes with no selected parent-child pair; empty selection is allowed.',
  think: 'Return [skip, take]. Taking a node forces children skipped; skipping allows each child’s better state.',
  why: 'Child subtrees are independent only after the current node’s selection state is fixed.',
  fails: 'Adding each child’s unrestricted best while taking the parent violates the edge restriction. General graphs with cross edges need other state.',
  costs: 'O(n) time, O(height) stack. Checked long sums; tree is acyclic with disjoint child subtrees.',
  example: example({
    title: 'A selected parent forbids selected children',
    input: 'Root weight 4 with leaf children weights 3 and 3. Return the best value.',
    values: [4, 3, 3],
    columns: ['Root decision', 'Value'],
    steps: [step(['Take root', '4'], [0], 'Both children must be skipped.'), step(['Skip root', '3 + 3 = 6'], [1, 2], 'The children can both be selected.')],
    expected: '6',
    code: `static long independentTree(TreeNode root) {
    long[] state = independentStates(root); return Math.max(state[0],state[1]);
}
static long[] independentStates(TreeNode node) {
    if (node == null) return new long[]{0,0};
    long[] left = independentStates(node.left), right = independentStates(node.right);
    long skip = Math.addExact(Math.max(left[0],left[1]),Math.max(right[0],right[1]));
    long take = Math.addExact(node.value,Math.addExact(left[0],right[0]));
    return new long[]{skip,take};
}`
  })
}, {
  id: 'interval-split-order',
  title: 'Worked branch: choose the final split of an interval',
  when: 'Minimize scalar multiplications for a chain of compatible matrices.',
  think: 'cost[left][right] is the best cost for that matrix interval. Try every final split and process shorter intervals first.',
  why: 'Every parenthesization has a final split into two independent subchains. Their optimal costs plus the final product cover that choice.',
  fails: 'Choosing the locally cheapest adjacent multiplication need not be globally optimal. Dimensions describe matrix boundaries, so n matrices require n+1 dimensions.',
  costs: 'O(n³) time, O(n²) space. At most 12 matrices and dimensions 1..1000 in this contract; zero or one matrix costs 0.',
  example: example({
    title: 'The split changes the multiplication sizes',
    input: 'Dimensions [2,3,4,2]: matrices 2×3, 3×4, 4×2.',
    values: [2, 3, 4, 2],
    columns: ['Grouping', 'Cost'],
    steps: [step(['(AB)C', '24 + 16 = 40'], [0, 1, 2], 'Intermediate result is 2×4.'), step(['A(BC)', '24 + 12 = 36'], [1, 2, 3], 'Intermediate result is 3×2.')],
    expected: '36',
    code: `static long matrixChain(int[] dimensions) {
    int n = Math.max(0,dimensions.length-1);
    if (n > 12) throw new IllegalArgumentException();
    for (int d : dimensions) if (d <= 0 || d > 1000) throw new IllegalArgumentException();
    if (n <= 1) return 0;
    long[][] cost = new long[n][n];
    for (int length = 2; length <= n; length++) for (int left = 0; left+length <= n; left++) {
        int right = left+length-1; cost[left][right] = Long.MAX_VALUE;
        for (int split = left; split < right; split++) {
            long candidate = cost[left][split]+cost[split+1][right]+(long) dimensions[left]*dimensions[split+1]*dimensions[right+1];
            cost[left][right] = Math.min(cost[left][right],candidate);
        }
    }
    return cost[0][n-1];
}`
  })
}, {
  id: 'subset-assignment-state',
  title: 'Worked branch: a mask records exactly which choices are used',
  when: 'Assign n jobs to n workers, one job each, minimizing a small square int cost matrix.',
  think: 'A mask records assigned jobs; its bit count identifies the next worker. Try each still-unassigned job.',
  why: 'Workers are processed in fixed order, so mask plus that implied worker contains all remaining-choice information.',
  fails: 'For route problems the current endpoint also matters; a visited subset alone is generally insufficient. Masks do not make exponential states cheap.',
  costs: 'O(n×2ⁿ) time and O(2ⁿ) space. n ≤ 18; |cost| ≤ 10⁶. Empty assignment costs 0.',
  example: example({
    title: 'A state key must match its transition',
    input: 'Costs [[4,1],[2,5]], rows are worker order and columns are jobs.',
    values: [4, 1, 2, 5],
    columns: ['Assignment', 'Total'],
    steps: [step(['worker0→job0; worker1→job1', '9'], [0, 3], 'One complete assignment.'), step(['worker0→job1; worker1→job0', '3'], [1, 2], 'The better complete assignment.')],
    expected: '3',
    code: `static long assignmentCost(int[][] cost) {
    int n = cost.length; if (n > 18) throw new IllegalArgumentException();
    for (int[] row : cost) if (row.length != n) throw new IllegalArgumentException();
    int states = 1 << n; long[] best = new long[states]; Arrays.fill(best,FAR); best[0] = 0;
    for (int mask = 0; mask < states; mask++) {
        int worker = Integer.bitCount(mask);
        for (int job = 0; job < n; job++) if ((mask & (1 << job)) == 0)
            best[mask | (1 << job)] = Math.min(best[mask | (1 << job)],best[mask]+cost[worker][job]);
    }
    return best[states-1];
}`
  })
}, {
  id: 'digit-state-reference',
  title: 'Reference: digit position needs tight and started meanings',
  depth: 'reference',
  when: 'Count integers satisfying a digit property over ranges too large to enumerate.',
  think: 'A digit-DP state may include position, accumulated property, whether the prefix is still tight to the bound, and whether the number has started.',
  why: 'Future allowed digits depend on those state fields. A small direct enumeration is a useful oracle before implementing the large-range recurrence.',
  fails: 'Leading zeros and the integer zero need explicit rules. Dropping tight can count numbers above the bound. The example below is a bounded reference, not a digit-DP implementation.',
  costs: 'This direct reference is O(bound × digits) time and O(1) extra numeric state, bound ≤ 10000. Full digit-DP teaching/practice remains outside this reference branch.',
  example: example({
    title: 'Clarify whether zero counts',
    input: 'Count integers 0..20 inclusive whose decimal digit sum is 2. Leading zeros do not create distinct integers.',
    values: [0, 2, 11, 20],
    columns: ['Qualifying integers', 'Count'],
    steps: [step(['2, 11, 20', '3'], [1, 2, 3], 'Zero has digit sum 0, so it does not qualify here.')],
    expected: '3',
    code: `static int digitSumReference(int bound, int target) {
    if (bound < 0 || bound > 10000) throw new IllegalArgumentException();
    int count = 0;
    for (int value = 0; value <= bound; value++) {
        int sum = 0, remaining = value;
        do { sum += remaining % 10; remaining /= 10; } while (remaining != 0);
        if (sum == target) count++;
    }
    return count;
}`
  })
}];
export default makeGuide({
  patternId: 'dp-variants',
  goal: 'Change state and loop order when the choices, dependencies or required output change.',
  supportCode: [treeType, distanceLimit],
  overview: {
    when: 'A DP may describe positions, capacities, string pairs, subtrees, intervals or subsets.',
    think: 'Define the full state and legal choices before compressing storage. Record how an actual answer can be reconstructed when required.',
    why: 'Each family’s recurrence follows its own partition of valid solutions. Dependency order ensures transitions read the intended earlier state.',
    fails: 'A copied table shape or loop direction can solve a different problem. An optimal score does not automatically retain an optimal reconstruction.'
  },
  baseline: 'Use exhaustive subsets, permutations or split trees on tiny cases. Advanced tree/interval/subset worked branches illustrate state reasoning; they are not full advanced problem sets. Digit DP remains reference-only.',
  terms: [{
    term: 'Reconstruction',
    meaning: 'Recover one valid chosen answer, rather than only its score.'
  }, {
    term: 'Space compression',
    meaning: 'Reuse storage after proving old states are no longer needed in their original form.'
  }],
  subpatterns,
  partial: {
    question: 'With each item usable once, why update one-dimensional capacities downward?',
    options: ['To avoid reading the current item’s freshly updated lower state', 'Because descending loops are always faster'],
    answer: 0,
    explanation: 'Loop order enforces item reuse semantics; it is part of correctness.'
  },
  practice: [practice('neetcode-150', '2d-dynamic-programming', 'longest-common-subsequence', 'LCS — state and reconstruction'), practice('neetcode-150', '1d-dynamic-programming', 'longest-increasing-subsequence', 'LIS — strictness and state meaning')],
  sources: [sources.dp, sources.knapsack, sources.lis, sources.treeDP, sources.intervalDP, sources.subsetDP, sources.digitDP],
  tasks: [{
    prompt: 'Assumption: one item weighs 2 and is worth 3; capacity 4. Item usable at most once. Find maximum value.',
    constraints: ['Choosing nothing is allowed.', 'The item cannot be duplicated.'],
    hints: ['There is only one physical item.', 'Capacity left over need not be filled.'],
    answer: {
      explanation: '3. Value 6 would reuse the item and solve an unlimited-reuse variant.',
      rubric: ['I stated reuse rules.', 'I justified capacity order.', 'I distinguished at-most capacity from exact filling.'],
      next: 'Change the reuse contract.'
    }
  }, {
    prompt: 'Assumption: reusable item type weighs 2 and is worth 3; capacity 4. Find maximum value.',
    constraints: ['Unlimited copies are now allowed.', 'Weights are positive.'],
    hints: ['Two copies fit.', 'The lower-capacity result may include the same type.'],
    answer: {
      explanation: '6. Ascending capacity can intentionally use the current type again; descending 0/1 updates would undercount this contract.',
      rubric: ['I noticed changed assumptions.', 'I derived the new transition.', 'I rejected zero-weight unbounded progress.'],
      next: 'Return an actual sequence.'
    }
  }, {
    prompt: 'Assumption: strings abc and ac. Return one longest common subsequence, not just its length.',
    constraints: ['Order preserved.', 'Skipping characters is allowed.'],
    hints: ['Both a and c occur in order.', 'They need not be adjacent in the first string.'],
    answer: {
      explanation: 'ac, with length 2. Reconstruction follows transitions preserving the optimum; other problems may have multiple equally valid reconstructed answers.',
      rubric: ['I returned a valid sequence.', 'I checked order and optimal length.', 'I did not confuse subsequence with substring.'],
      next: 'For every new DP, derive state before dimensions.'
    }
  }]
});

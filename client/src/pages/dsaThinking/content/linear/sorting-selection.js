import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'sort-and-scan',
  title: 'Make related values adjacent',
  when: 'Ordering can turn repeated global comparisons into a neighbour check or grouped scan.',
  think: 'Ask whether original order matters. Sort a copy when the input must stay unchanged.',
  why: 'All equal values are adjacent in sorted order, so a duplicate must appear at a neighbouring pair.',
  fails: 'Sorting raw values loses their original positions. A subtraction comparator can overflow; use Integer.compare for int keys.',
  costs: 'O(n log n) time and O(n) copied storage in this example.',
  example: example({
    title: 'Find a duplicate after ordering',
    input: '[4, 1, 4]. Return whether a duplicate exists without changing input.',
    values: [4, 1, 4],
    expected: 'true',
    columns: ['Sorted copy', 'Comparison'],
    steps: [step(['[1, 4, 4]', '1 differs from 4'], [1, 0], 'Ordering brings related values together.'), step(['[1, 4, 4]', '4 equals 4'], [0, 2], 'A neighbouring match establishes a duplicate.')],
    code: `static boolean sortedDuplicate(int[] input) {
    int[] values = input.clone();
    Arrays.sort(values);
    for (int i = 1; i < values.length; i++) {
        if (values[i] == values[i - 1]) return true;
    }
    return false;
}`
  })
}, {
  id: 'merge-sorted-streams',
  title: 'Merge two already-sorted sequences',
  when: 'Both inputs are sorted and their combined order is needed.',
  think: 'Compare the first unconsumed values. Move only the sequence whose value you emit.',
  why: 'The smaller head cannot be preceded by any later value in either sorted input.',
  fails: 'If either input is unsorted, comparing only heads can emit the wrong order. Handle the remaining tail when one input ends.',
  costs: 'O(n + m) time; O(n + m) result storage. Prefer the left item on equal keys when stable cross-input order is required.',
  example: example({
    title: 'Merge without re-sorting everything',
    input: 'left [1, 4], right [2, 4].',
    values: [1, 4, 2, 4],
    expected: '[1, 2, 4, 4]',
    columns: ['Heads', 'Emit'],
    steps: [step(['1 and 2', '1'], [0, 2], 'The smaller head is safe.'), step(['4 and 2', '2'], [1, 2], 'Advance only the right input.'), step(['4 and 4', 'left 4, then right 4'], [1, 3], 'Tie policy is explicit; then copy the tail.')],
    code: `static int[] mergeOrdered(int[] left, int[] right) {
    int[] result = new int[left.length + right.length];
    int i = 0, j = 0, write = 0;
    while (i < left.length && j < right.length) {
        result[write++] = left[i] <= right[j] ? left[i++] : right[j++];
    }
    while (i < left.length) result[write++] = left[i++];
    while (j < right.length) result[write++] = right[j++];
    return result;
}`
  })
}, {
  id: 'partition-selection',
  title: 'Select a rank without fully sorting',
  when: 'Only the value at one sorted rank is needed.',
  think: 'Partition around a pivot. Continue only on the side containing the requested zero-based rank.',
  why: 'The pivot lands after all values assigned to its lower side. Its rank determines which part can still contain the answer.',
  fails: 'The result does not mean the whole array is sorted. This deterministic last-pivot version can take quadratic time on ordered or equal-valued input.',
  costs: 'O(n²) worst-case time, O(1) extra space, mutates input. Randomized pivots give expected linear time under the usual randomization assumptions; this code does not claim that bound.',
  example: example({
    title: 'Select a ranked value',
    input: '[7, 1, 5], rank k = 1. The input may be reordered.',
    values: [7, 1, 5],
    expected: '5',
    columns: ['Pivot', 'After partition', 'Rank'],
    steps: [step(['5', '[1, 5, 7]', '1'], [0, 1, 2], 'The pivot reaches the requested rank, so stop without sorting other sides.')],
    code: `static int selectRank(int[] values, int k) {
    if (k < 0 || k >= values.length) throw new IllegalArgumentException();
    int left = 0, right = values.length - 1;
    while (left <= right) {
        int pivot = values[right], store = left;
        for (int i = left; i < right; i++) {
            if (values[i] <= pivot) {
                int temporary = values[store]; values[store++] = values[i]; values[i] = temporary;
            }
        }
        int temporary = values[store]; values[store] = values[right]; values[right] = temporary;
        if (store == k) return values[store];
        if (store < k) left = store + 1; else right = store - 1;
    }
    throw new IllegalStateException();
}`
  })
}, {
  id: 'merge-inversions',
  title: 'Count crossing inversions during merging',
  when: 'Count pairs i < j whose values satisfy values[i] > values[j].',
  think: 'Merge sorted blocks. When a right value beats the left head, it beats every remaining value in that left block.',
  why: 'Pairs inside blocks are handled at earlier widths; a pair crossing the two blocks is counted at their merge.',
  fails: 'Equal values are not inversions. Preserve the original-position relation; sorting first and then counting adjacent changes loses it.',
  costs: 'O(n log n) time and O(n) space. This bottom-up merge avoids requiring recursion before Phase 4.3.',
  example: example({
    title: 'Count inversions by merge boundaries',
    input: '[3, 1, 2]. Keep input unchanged.',
    values: [3, 1, 2],
    expected: '2',
    columns: ['Merge', 'New inversions', 'Total'],
    steps: [step(['[3] with [1]', '1', '1'], [0, 1], 'The pair (3, 1) is inverted.'), step(['[1, 3] with [2]', '1', '2'], [0, 2], 'The remaining pair is (3, 2).')],
    code: `static long inversions(int[] input) {
    int n = input.length;
    int[] values = input.clone(), buffer = new int[n];
    long answer = 0;
    for (long width = 1; width < n; width *= 2) {
        for (long start = 0; start < n; start += 2 * width) {
            int left = (int) start, middle = (int) Math.min(start + width, n);
            int end = (int) Math.min(start + 2 * width, n);
            int i = left, j = middle, write = left;
            while (i < middle && j < end) {
                if (values[i] <= values[j]) buffer[write++] = values[i++];
                else { buffer[write++] = values[j++]; answer += middle - i; }
            }
            while (i < middle) buffer[write++] = values[i++];
            while (j < end) buffer[write++] = values[j++];
        }
        int[] swap = values; values = buffer; buffer = swap;
    }
    return answer;
}`
  })
}];
export default makeGuide({
  patternId: 'sorting-selection',
  goal: 'Decide whether you need full order, a merge, one rank or information revealed by partitioning.',
  overview: {
    when: 'Sorting helps when order exposes neighbours, monotone comparisons or safe merge decisions. Selection may suffice when only one rank matters.',
    think: 'State the output order, tie policy, mutation permission and whether original positions must survive.',
    why: 'Order reduces comparisons only when a specific invariant justifies it. A merge chooses the least remaining head; partitioning locates a rank.',
    fails: 'Sorting can destroy useful order. A rank-selected array is not fully sorted. Distinguish worst-case, expected and output-storage costs.',
    baseline: 'A full sort is a clear O(n log n) baseline for many rank queries, but it may do more work than needed. Avoid a custom sorter unless its behavior actually helps.'
  },
  terms: [{
    term: 'Rank',
    meaning: 'A value’s position in sorted order; duplicates occupy separate positions.'
  }, {
    term: 'Stable merge',
    meaning: 'Equal-key items retain their required relative order.'
  }],
  subpatterns,
  partial: {
    question: 'After selecting the value at rank k, what is guaranteed?',
    options: ['Every position is sorted', 'The selected value has the requested rank; other parts may be unsorted'],
    answer: 1,
    explanation: 'Selection answers one rank question. It does not promise a fully sorted result.'
  },
  practice: [practice('neetcode-150', 'heap-priority-queue', 'kth-largest-element-in-an-array', 'Kth Largest Element — compare sorting, selection and later heap methods')],
  sources: [sources.arrays, sources.selection, sources.pointers],
  tasks: [{
    prompt: 'Assumption: [6, 1, 4, 4], zero-based sorted rank 2. Return the value at that rank.',
    constraints: ['Duplicates occupy separate ranks.', 'Explain whether full order is required.'],
    hints: ['Sorted order is [1, 4, 4, 6].', 'The answer can be found without promising every position is sorted.'],
    answer: {
      explanation: 'Return 4. Sorting or a correct selection method works; explain mutation and worst-case versus expected cost.',
      rubric: ['I counted duplicate ranks.', 'I distinguished selection from sorting.', 'I stated mutation and complexity.'],
      next: 'Change the output to original positions.'
    }
  }, {
    prompt: 'Assumption: [6, 1, 4], target pair sum 7. A proposed method sorts values and returns sorted positions [0, 2]. Are these original positions?',
    constraints: ['The output must refer to original input.', 'Do not silently change the contract.'],
    hints: ['The sorted pair is 1 and 6.', 'Their original positions are different from their sorted positions.'],
    answer: {
      explanation: 'The original positions are [1, 0], in either order. Sorting must retain value/position pairs, or another method must keep original positions.',
      rubric: ['I distinguished the two coordinate systems.', 'I preserved original identity.', 'I proposed a compatible alternative.'],
      next: 'Use a merge for already-ordered inputs.'
    }
  }, {
    prompt: 'Assumption: two ordered event lists [1, 5] and [2, 3, 5]. Combine them in order.',
    constraints: ['Keep both copies of 5.', 'Do not change the inputs.'],
    hints: ['Compare unconsumed heads.', 'After one list ends, the other tail is already ordered.'],
    answer: {
      explanation: '[1, 2, 3, 5, 5]. A two-head merge takes linear time in the combined lengths; concatenating and sorting is also valid but does more ordering work.',
      rubric: ['I kept duplicates.', 'I handled the remaining tail.', 'I separated result storage from other space.'],
      next: 'Ordering is a tool; state which later decisions it makes safe.'
    }
  }]
});

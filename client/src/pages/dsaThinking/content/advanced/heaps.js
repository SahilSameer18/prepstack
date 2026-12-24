import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'bounded-top-k',
  title: 'Keep the best k values behind a boundary',
  when: 'Find the kth largest occurrence in a stream or array; equal values count separately.',
  think: 'Keep a min-heap of at most k values. Remove its smallest value whenever it grows too large.',
  why: 'Discarding the smallest of k+1 candidates retains the k largest occurrences seen so far. Their smallest is the kth largest boundary.',
  fails: 'A set loses duplicate occurrences. Heap iteration is not sorted. k must be between 1 and the number of items for a final answer.',
  costs: 'O(n log(k+1)) time and O(k) space. The example returns empty for an invalid rank.',
  example: example({
    title: 'The root is a rank boundary',
    input: '[5, 1, 5, 3], k = 2; count repeated values separately.',
    values: [5, 1, 5, 3],
    columns: ['After value', 'Retained largest two'],
    steps: [step(['Second 5', '[5, 5]'], [2], 'Remove 1, not a duplicate 5.'), step(['3', '[5, 5]'], [3], 'The kth largest value is 5.')],
    expected: '5',
    code: `static OptionalInt kthLargest(int[] values, int k) {
    if (k <= 0 || k > values.length) return OptionalInt.empty();
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int value : values) { heap.add(value); if (heap.size() > k) heap.remove(); }
    return OptionalInt.of(heap.element());
}`
  })
}, {
  id: 'heap-merge-frontiers',
  title: 'Store one frontier per sorted run',
  when: 'Merge several already sorted runs.',
  think: 'Put each nonempty run’s first item into a heap with its run and offset. Replace a removed entry with its own successor.',
  why: 'Each run’s smallest unread item is its frontier. The smallest frontier is the smallest unread value globally.',
  fails: 'An unsorted run may hide a smaller item behind its frontier. Ties need not preserve run order unless the comparator explicitly defines it.',
  costs: 'O(N log(k+1)) time, O(k) heap space plus output for N items in k runs. Empty runs are allowed.',
  example: example({
    title: 'Remember where a heap value came from',
    input: 'Sorted runs [[1,6], [2,4], []].',
    values: [1, 6, 2, 4],
    columns: ['Removed', 'Replacement'],
    steps: [step(['1 from run 0', '6 from run 0'], [0, 1], 'Only run 0 advances.'), step(['2 from run 1', '4 from run 1'], [2, 3], 'The next global candidate is 4.')],
    expected: '[1, 2, 4, 6]',
    code: `static List<Integer> mergeRuns(int[][] runs) {
    PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(item -> item[0]));
    for (int r = 0; r < runs.length; r++) if (runs[r].length > 0) heap.add(new int[]{runs[r][0],r,0});
    List<Integer> result = new ArrayList<>();
    while (!heap.isEmpty()) {
        int[] item = heap.remove(); result.add(item[0]);
        int next = item[2]+1;
        if (next < runs[item[1]].length) heap.add(new int[]{runs[item[1]][next],item[1],next});
    }
    return result;
}`
  })
}, {
  id: 'two-heap-median',
  title: 'Keep ordered halves as well as balanced sizes',
  when: 'Report the median after each insertion; even-sized medians average the two middle values.',
  think: 'Use a max-heap for the lower half and a min-heap for the upper. Keep lower the same size as upper or one larger.',
  why: 'Partition order puts every lower value at or below every upper value. Size balance places the median at one or both roots.',
  fails: 'Balanced sizes alone do not prove partition order. Average after widening, or adding two int roots can overflow. Deletions need additional handling not supplied here.',
  costs: 'O(log n) per insertion, O(1) median lookup, O(n) retained values.',
  example: example({
    title: 'Two invariants are required',
    input: 'Insert [2, 8, 4]. Return all prefix medians.',
    values: [2, 8, 4],
    columns: ['Prefix', 'Median'],
    steps: [step(['[2]', '2.0'], [0], 'Lower half owns the extra item.'), step(['[2,8]', '(2 + 8) / 2 = 5.0'], [0, 1], 'Use both roots.'), step(['[2,8,4]', '4.0'], [2], 'Rebalance while preserving partition order.')],
    expected: '[2.0, 5.0, 4.0]',
    code: `static List<Double> prefixMedians(int[] values) {
    PriorityQueue<Integer> lower = new PriorityQueue<>(Comparator.reverseOrder());
    PriorityQueue<Integer> upper = new PriorityQueue<>();
    List<Double> result = new ArrayList<>();
    for (int value : values) {
        if (lower.isEmpty() || value <= lower.element()) lower.add(value); else upper.add(value);
        if (lower.size() > upper.size()+1) upper.add(lower.remove());
        if (upper.size() > lower.size()) lower.add(upper.remove());
        result.add(lower.size() > upper.size() ? (double) lower.element() : ((long) lower.element()+upper.element())/2.0);
    }
    return result;
}`
  })
}];
export default makeGuide({
  patternId: 'heaps',
  goal: 'Define why the root is useful; a heap is not a sorted sequence.',
  overview: {
    when: 'You repeatedly need an extreme, a bounded rank boundary or the best among several frontiers.',
    think: 'State what one entry means, how ordering is defined, and how stale or replaced entries are handled.',
    why: 'The heap keeps its least element under the comparator available after insertions and removals. The problem-specific invariant makes that root useful.',
    fails: 'Iteration is unordered, ties are not automatically FIFO, and mutable comparator keys do not reorder themselves. remove(Object) is linear in Java PriorityQueue.'
  },
  baseline: 'Sorting a batch is valid. A heap helps when answers or candidates change incrementally; compare the full workload rather than choosing by keyword.',
  terms: [{
    term: 'Frontier',
    meaning: 'The next eligible candidate from a source.'
  }, {
    term: 'Median',
    meaning: 'The middle sorted value, or the average of the two middle values under this contract.'
  }],
  subpatterns,
  partial: {
    question: 'Does iterating over PriorityQueue produce sorted output?',
    options: ['Yes', 'No; poll/remove roots repeatedly or sort a copy'],
    answer: 1,
    explanation: 'Only the root ordering is guaranteed. Iteration order is not sorted order.'
  },
  practice: [practice('neetcode-150', 'heap-priority-queue', 'kth-largest-element-in-a-stream', 'Kth Largest Stream — bounded boundary'), practice('neetcode-150', 'heap-priority-queue', 'find-median-from-data-stream', 'Median Stream — two invariants')],
  sources: [sources.heap],
  tasks: [{
    prompt: 'Assumption: values [7, 2, 7, 4]. Find the second largest occurrence.',
    constraints: ['Equal occurrences count separately.', 'Rank starts at 1.'],
    hints: ['Sorted values end with two 7s.', 'A set would change the contract.'],
    answer: {
      explanation: '7. A size-two min-heap or sorting can answer it; do not discard the repeated occurrence.',
      rubric: ['I preserved multiplicity.', 'I defined the heap boundary.', 'I handled invalid k.'],
      next: 'Check a sorted-output assumption.'
    }
  }, {
    prompt: 'Assumption: a min-heap contains 1, 2 and 3. Does seeing 1 at the root prove a for-each loop visits 1, 2, 3 in order?',
    constraints: ['Use Java PriorityQueue guarantees.', 'The current storage order is not specified.'],
    hints: ['A root guarantee is weaker than full sorting.', 'Iteration has a separate API contract.'],
    answer: {
      explanation: 'No. Only repeated root removals guarantee priority order; iteration is not guaranteed sorted.',
      rubric: ['I distinguished iteration from removal.', 'I did not rely on one observed layout.', 'I preserved the queue if the caller needs it.'],
      next: 'Combine two boundaries safely.'
    }
  }, {
    prompt: 'Assumption: insert two prices 2147483647 and 2147483647. Report their median as a double.',
    constraints: ['Average the two middle values.', 'Avoid int addition overflow.'],
    hints: ['Widen before adding.', 'Equal middle values keep the same median.'],
    answer: {
      explanation: '2147483647.0. Cast an operand to long before addition, then divide by 2.0.',
      rubric: ['I widened before arithmetic.', 'I kept halves balanced and ordered.', 'I stated the even-size convention.'],
      next: 'For graph queues, also check obsolete entries.'
    }
  }]
});

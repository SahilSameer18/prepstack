import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'stable-filter',
  title: 'Keep a stable output prefix',
  when: 'Filter an array in place while preserving the kept items in their original order.',
  think: 'Read each original item once. Write kept items at the next output position, which never passes the reader.',
  why: 'The written prefix contains exactly the kept items from the processed input.',
  fails: 'On [0, 4, 0, 2], writing zeros immediately across unread values can destroy the 2. The unused suffix is not automatically meaningful.',
  costs: 'O(n) time, O(1) extra space; return the length of the valid prefix.',
  example: example({
    title: 'Keep nonzero values',
    input: '[0, 4, 0, 2]. Return kept length; only that prefix is output.',
    values: [0, 4, 0, 2],
    expected: '2',
    columns: ['Read position', 'Write length', 'Kept prefix'],
    steps: [step(['0', '0', '[]'], [0], 'Skip zero.'), step(['1', '1', '[4]'], [1], 'Copy the kept value into the prefix.'), step(['3', '2', '[4, 2]'], [3], 'Skip the other zero, then keep 2.')],
    code: `static int keepNonzero(int[] values) {
    int write = 0;
    for (int read = 0; read < values.length; read++) {
        if (values[read] != 0) values[write++] = values[read];
    }
    return write;
}`
  })
}, {
  id: 'sorted-deduplication',
  title: 'Remove adjacent duplicates from sorted input',
  when: 'Keep one copy of each value in a sorted array.',
  think: 'Compare the current value with the last kept value, not with an overwritten neighbour.',
  why: 'Sorted order places equal values together, so a change marks the next distinct value.',
  fails: 'For unsorted [2, 1, 2], adjacent-change logic keeps both 2s. It does not provide global deduplication.',
  costs: 'O(n) time and O(1) extra space; only the returned prefix is valid output.',
  example: example({
    title: 'Keep unique sorted values',
    input: '[1, 1, 3, 3, 5]. Return valid prefix length.',
    values: [1, 1, 3, 3, 5],
    expected: '3',
    columns: ['Value read', 'Kept prefix'],
    steps: [step(['1, 1', '[1]'], [0, 1], 'The second 1 is already represented.'), step(['3, 3', '[1, 3]'], [2, 3], 'Keep the first 3 only.'), step(['5', '[1, 3, 5]'], [4], 'There are three distinct values.')],
    code: `static int uniqueSorted(int[] values) {
    int write = 0;
    for (int value : values) {
        if (write == 0 || value != values[write - 1]) values[write++] = value;
    }
    return write;
}`
  })
}, {
  id: 'three-way-partition',
  title: 'Track classified and unknown regions',
  when: 'Partition values from the known set {0, 1, 2} in place.',
  think: 'Keep a zero region, a one region, an unknown region and a two region. Inspect the value swapped in from the right before advancing.',
  why: 'Each operation reduces the unknown region while keeping the classified regions valid.',
  fails: 'Advancing after swapping a 2 to the right can skip the unclassified value moved in. [1, 2, 0] exposes this mistake.',
  costs: 'O(n) time, O(1) extra space. Three-way partition uses three positions; it is not stable sorting.',
  example: example({
    title: 'Classify without skipping unknown values',
    input: '[1, 2, 0]. Values are only 0, 1 or 2.',
    values: [1, 2, 0],
    expected: '[0, 1, 2]',
    columns: ['Decision', 'Array'],
    steps: [step(['Pass 1', '[1, 2, 0]'], [0], 'A 1 extends the middle region.'), step(['Swap right', '[1, 0, 2]'], [1, 2], 'Recheck the 0 moved into the scan position.'), step(['Swap left', '[0, 1, 2]'], [0, 1], 'All regions are now classified.')],
    code: `static int[] threeWay(int[] values) {
    int low = 0, scan = 0, high = values.length - 1;
    while (scan <= high) {
        if (values[scan] == 0) {
            int temporary = values[low]; values[low++] = values[scan]; values[scan++] = temporary;
        } else if (values[scan] == 1) scan++;
        else if (values[scan] == 2) {
            int temporary = values[high]; values[high--] = values[scan]; values[scan] = temporary;
        } else throw new IllegalArgumentException();
    }
    return values;
}`
  })
}];
export default makeGuide({
  patternId: 'read-write-pointers',
  goal: 'Keep a valid processed region without destroying unread input.',
  overview: {
    when: 'Use read/write reasoning for in-place filtering, compaction and partitioning.',
    think: 'Name every region. State which prefix is meaningful and whether order must be preserved.',
    why: 'A region invariant explains why each write is safe and what remains to be processed.',
    fails: 'Returned length and entire-array contents are not interchangeable. Stable filtering, sorted deduplication and three-way partition have different guarantees.',
    baseline: 'Copying kept values into a new list is a valid baseline using O(n) space. Safe in-place writes can reduce extra space to O(1) while still reading O(n) values.'
  },
  terms: [{
    term: 'Stable',
    meaning: 'Kept items retain their relative order.'
  }, {
    term: 'In place',
    meaning: 'Reuse the input storage; say which part is valid output.'
  }],
  subpatterns,
  partial: {
    question: 'After swapping an unknown value in from the right, should the scan always advance?',
    options: ['Yes, a swap finishes that position', 'No, the incoming value still needs classification'],
    answer: 1,
    explanation: 'A swap moves data; it does not prove that the new value belongs in the middle region.'
  },
  practice: [{
    sheet: 'striver-a2z',
    topic: 'arrays',
    label: 'Remove duplicates from sorted array — valid output prefix',
    ref: {
      kind: 'problem',
      id: 'https://takeuforward.org/practice/dsa/remove-duplicates-from-sorted-array'
    }
  }, practice('neetcode-150', 'two-pointers', '3sum', '3Sum — compare duplicate handling; this is not the same deduplication contract')],
  sources: [sources.arrays, sources.pointers],
  tasks: [{
    prompt: 'Assumption: [0, 6, 0, 1]. Keep nonzero values in original order in the same array.',
    constraints: ['Return the valid prefix length.', 'The suffix is unspecified.'],
    hints: ['Track the next kept position.', 'A kept value never needs to overwrite unread input.'],
    answer: {
      explanation: 'Length 2 with prefix [6, 1]. Values after that prefix are not part of this output contract.',
      rubric: ['I preserved order.', 'I did not rely on the unused suffix.', 'I justified safe writes.'],
      next: 'Remove the sorted-input guarantee from a different task.'
    }
  }, {
    prompt: 'Assumption: [2, 1, 2]. Keep one occurrence of each distinct value while preserving first-seen order.',
    constraints: ['Input is unsorted.', 'Explain whether comparing only neighbouring values is sufficient.'],
    hints: ['The two 2s are separated.', 'Earlier membership may need additional storage.'],
    answer: {
      explanation: 'The output is [2, 1]. Adjacent-change logic is insufficient. A seen set plus stable output is valid; a quadratic earlier-prefix scan uses less extra storage.',
      rubric: ['I detected the changed assumption.', 'I preserved first-seen order.', 'I compared time/space alternatives.'],
      next: 'Use region reasoning in a classification task.'
    }
  }, {
    prompt: 'Assumption: tokens [2, 0, 1, 2, 0]. Rearrange into 0s, then 1s, then 2s.',
    constraints: ['Only those three token values occur.', 'Original order among equal tokens need not be tracked.'],
    hints: ['Name classified regions and the unknown interval.', 'A swap from the right may need another inspection.'],
    answer: {
      explanation: 'One result is [0, 0, 1, 2, 2]. Three-way partition, counting then rewriting, or a comparison sort can work with different guarantees.',
      rubric: ['I classified every incoming value.', 'I kept a terminating unknown region.', 'I explained whether my method is stable.'],
      next: 'Do not reuse a partition guarantee as a stable-filter guarantee.'
    }
  }]
});

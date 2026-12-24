import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'lower-upper-bound',
  title: 'Find boundaries, not an arbitrary match',
  when: 'Find the first value ≥ target or the first value > target in sorted input.',
  think: 'Use [left, right) as the unresolved interval and allow the answer to equal n.',
  why: 'Each comparison rules out a prefix or suffix while preserving the required boundary.',
  fails: 'Returning immediately on equality cannot locate the first or last occurrence among duplicates. A missing boundary is a sentinel, not a readable array position.',
  costs: 'O(log n) comparisons and O(1) extra space on already-sorted input.',
  example: example({
    title: 'Locate a duplicate range',
    input: '[1, 3, 3, 5], target 3. Return lower and upper bounds.',
    values: [1, 3, 3, 5],
    expected: '[1, 3]',
    columns: ['Boundary', 'Position', 'Meaning'],
    steps: [step(['Lower', '1', 'First value ≥ 3'], [1], 'Earlier positions are below the target.'), step(['Upper', '3', 'First value > 3'], [3], 'The matching range is [1, 3).')],
    code: `static int lowerBound(int[] values, int target) {
    int left = 0, right = values.length;
    while (left < right) {
        int middle = left + (right - left) / 2;
        if (values[middle] < target) left = middle + 1; else right = middle;
    }
    return left;
}
static int upperBound(int[] values, int target) {
    int left = 0, right = values.length;
    while (left < right) {
        int middle = left + (right - left) / 2;
        if (values[middle] <= target) left = middle + 1; else right = middle;
    }
    return left;
}
static int[] equalRange(int[] values, int target) {
    return new int[] {lowerBound(values, target), upperBound(values, target)};
}`
  })
}, {
  id: 'monotone-predicate',
  title: 'Find the first true decision',
  when: 'A yes/no predicate changes from false to true at most once.',
  think: 'Define the predicate and both boundary meanings before choosing updates. Prove that the unresolved interval shrinks.',
  why: 'A false result excludes all earlier candidates; a true result keeps the candidate and excludes later ones for a first-true search.',
  fails: 'On [true, false, true], the transition is not monotone, so this search cannot be trusted to find the first true.',
  costs: 'O(log n) predicate evaluations and O(1) extra space; include the cost of evaluating the predicate.',
  example: example({
    title: 'Locate the first feasible decision',
    input: 'Decisions [false, false, true, true]; return n if none are true.',
    values: ['false', 'false', 'true', 'true'],
    expected: '2',
    columns: ['Middle', 'Decision', 'New interval'],
    steps: [step(['2', 'true', '[0, 2)'], [2], 'The first true cannot be later than this candidate.'), step(['1', 'false', '[2, 2)'], [1], 'The first true is now located at 2.')],
    code: `static int firstTrue(boolean[] decisions) {
    int left = 0, right = decisions.length;
    while (left < right) {
        int middle = left + (right - left) / 2;
        if (decisions[middle]) right = middle; else left = middle + 1;
    }
    return left;
}`
  })
}, {
  id: 'rotated-order',
  title: 'Identify the ordered half',
  when: 'Search a rotated, strictly increasing array with distinct values.',
  think: 'Determine which half is ordered, then check whether the target lies inside its value range.',
  why: 'With distinct values, at least one half has an unambiguous ordering that supports safe elimination.',
  fails: 'Duplicates can hide the ordered half. On [3, 1, 3, 3, 3], target 1, the distinct-value version can miss the answer.',
  costs: 'O(log n) time, O(1) space under the distinct-value contract. Duplicate-aware search can degrade to O(n).',
  example: example({
    title: 'Search across a rotation',
    input: '[5, 7, 1, 3], target 1; values are distinct.',
    values: [5, 7, 1, 3],
    expected: '2',
    columns: ['Middle', 'Ordered side', 'Decision'],
    steps: [step(['1 (value 7)', 'Left [5, 7]', 'Search right'], [0, 1], 'The target is outside the ordered left range.'), step(['2 (value 1)', 'Match', 'Return 2'], [2], 'The remaining search finds the target.')],
    code: `static int rotatedIndex(int[] values, int target) {
    int left = 0, right = values.length - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (values[middle] == target) return middle;
        if (values[left] <= values[middle]) {
            if (values[left] <= target && target < values[middle]) right = middle - 1;
            else left = middle + 1;
        } else {
            if (values[middle] < target && target <= values[right]) left = middle + 1;
            else right = middle - 1;
        }
    }
    return -1;
}`
  })
}, {
  id: 'search-answer-space',
  title: 'Search an answer with a feasibility check',
  when: 'A numeric answer is hard to construct directly but a proposed limit can be checked monotonically.',
  think: 'For ordered nonnegative loads, ask whether a capacity permits at most the allowed days. Bound the answer by the largest load and total load.',
  why: 'A capacity that works keeps working when increased. Packing the longest fitting prefix each day uses the fewest days for that capacity.',
  fails: 'Do not search an unproved predicate. Reordering loads or allowing negative loads changes this packing argument.',
  costs: 'O(n log(S - M + 1)) time, O(1) extra space, where S is total load and M its maximum. Sum and capacity use long.',
  example: example({
    title: 'Find a smallest feasible capacity',
    input: 'Ordered loads [2, 3, 2], at most 2 days.',
    values: [2, 3, 2],
    expected: '5',
    columns: ['Capacity', 'Days needed', 'Feasible?'],
    steps: [step(['4', '3', 'No'], [0, 1, 2], 'Each load needs its own day.'), step(['5', '2', 'Yes'], [0, 1, 2], 'Pack [2, 3] then [2]. Capacity 5 is the first feasible value.')],
    code: `static long shippingCapacity(int[] loads, int days) {
    if (days <= 0) throw new IllegalArgumentException();
    long low = 0, high = 0;
    for (int load : loads) { low = Math.max(low, load); high += load; }
    while (low < high) {
        long capacity = low + (high - low) / 2;
        int usedDays = 1;
        long current = 0;
        for (int load : loads) {
            if (current + load > capacity) { usedDays++; current = 0; }
            current += load;
        }
        if (usedDays <= days) high = capacity; else low = capacity + 1;
    }
    return low;
}`
  })
}, {
  id: 'row-major-search',
  title: 'Search a matrix only when flattened order is sorted',
  when: 'Every row is sorted and each row starts above the previous row’s last value. The rectangular matrix is globally sorted in row-major order.',
  think: 'Treat flat position p as row p / columns and column p % columns. Search the half-open flat range without copying the matrix.',
  why: 'The global order makes the virtual one-dimensional sequence sorted. Every comparison can therefore discard a half just as in a sorted array.',
  fails: 'Sorted rows and columns alone are weaker. In [[1, 4], [2, 5]], the flattened sequence is not sorted; use staircase search instead. A ragged matrix also violates this example’s contract.',
  costs: 'O(log(rows × columns)) time for non-empty input and O(1) extra space. Use long for the flat position count; an empty dimension returns false.',
  example: example({
    title: 'Map the flat midpoint back to coordinates',
    input: '[[1, 3, 5], [7, 9, 11]], target 9. Global row-major ordering is guaranteed.',
    values: [1, 3, 5, 7, 9, 11],
    expected: 'true',
    columns: ['Flat midpoint', 'Cell', 'Decision'],
    steps: [step(['3', '[1][0] = 7', 'Search after 3'], [3], 'The first four values are smaller than 9.'), step(['5', '[1][2] = 11', 'Search before 5'], [5], '11 is too large.'), step(['4', '[1][1] = 9', 'Found'], [4], 'Map back with division and remainder.')],
    code: `static boolean rowMajorContains(int[][] matrix, int target) {
    if (matrix.length == 0 || matrix[0].length == 0) return false;
    int columns = matrix[0].length;
    long low = 0, high = (long) matrix.length * columns;
    while (low < high) {
        long middle = low + (high - low) / 2;
        int value = matrix[(int) (middle / columns)][(int) (middle % columns)];
        if (value == target) return true;
        if (value < target) low = middle + 1;
        else high = middle;
    }
    return false;
}`
  })
}];
export default makeGuide({
  patternId: 'binary-search',
  goal: 'Define a monotone boundary and prove each discarded half cannot contain the answer.',
  overview: {
    when: 'Use binary search on sorted data or on a proved monotone yes/no decision. A large answer range alone is not enough.',
    think: 'Write the boundary meaning, valid sentinels and progress rule. First/last matches need boundary search rather than arbitrary equality search.',
    why: 'Each comparison eliminates only candidates ruled out by order. Consistent bounds ensure termination.',
    fails: 'Mixed interval conventions, unproved monotonicity and integer overflow can break a short-looking template. The absence of a result is part of the contract.',
    baseline: 'A scan checks all positions or candidate answers. Binary search reduces checks logarithmically only when safe elimination is justified; a costly predicate still contributes to total time.'
  },
  terms: [{
    term: 'Predicate',
    meaning: 'A yes/no test on a candidate.'
  }, {
    term: 'Sentinel',
    meaning: 'A special boundary value such as n meaning no real array position qualifies.'
  }],
  subpatterns,
  partial: {
    question: 'What must be true before using first-true binary search?',
    options: ['There is a large input', 'The predicate never changes back from true to false'],
    answer: 1,
    explanation: 'The monotone decision, not the input size or a familiar template, justifies removing half the candidates.'
  },
  practice: [practice('neetcode-150', 'binary-search', 'binary-search', 'Binary Search — exact and missing results'), practice('neetcode-150', 'binary-search', 'search-in-rotated-sorted-array', 'Rotated Search — read the distinct-value condition'), practice('neetcode-150', 'binary-search', 'koko-eating-bananas', 'Koko — derive the feasibility predicate')],
  sources: [sources.rowMajor, sources.search, sources.arrays, sources.numeric],
  tasks: [{
    prompt: 'Assumption: [1, 2, 2, 2, 6], target 2. Return the first qualifying and first-greater positions.',
    constraints: ['Input is sorted.', 'Positions start at 0; n is allowed as a boundary.'],
    hints: ['The matching range starts at 1.', 'The first greater value appears after the three 2s.'],
    answer: {
      explanation: 'Return [1, 4], representing the half-open matching range [1, 4). A scan or consistent boundary searches work.',
      rubric: ['I distinguished a boundary from an arbitrary match.', 'I handled duplicates.', 'I included an all-missing sentinel case.'],
      next: 'Remove the monotonicity guarantee.'
    }
  }, {
    prompt: 'Assumption: decisions [true, false, true]. Find the first true position.',
    constraints: ['No monotonicity guarantee is given.', 'Explain whether halving is justified.'],
    hints: ['A true result is followed by false.', 'A direct scan does not need a monotone predicate.'],
    answer: {
      explanation: 'The answer is 0, but this first-true search returns 2. A generic first-true binary search is not justified. Scanning is valid without extra structure.',
      rubric: ['I identified the missing guarantee.', 'I did not use sample success as a proof.', 'I proposed a valid method and cost.'],
      next: 'Try a feasibility problem with a derived predicate.'
    }
  }, {
    prompt: 'Assumption: loads [3, 1, 4], keep order, at most 2 batches. Minimize the largest batch sum.',
    constraints: ['Every load belongs to one batch.', 'All loads are nonnegative.'],
    hints: ['Capacity 4 allows [3, 1] and [4].', 'Capacity 3 cannot hold the item 4.'],
    answer: {
      explanation: 'The answer is 4. A feasibility check or enumerating the single cut works. Prove monotonicity before searching capacities.',
      rubric: ['I used valid answer bounds.', 'I kept the order and whole loads.', 'I accounted for predicate cost.'],
      next: 'Re-derive the predicate if ordering or allowed values change.'
    }
  }]
});

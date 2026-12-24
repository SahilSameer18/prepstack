import { example, makeGuide, practice, sources, step } from "./authoring.js";
const subpatterns = [{
  id: "static-range-sums",
  title: "Subtract two prefixes for a static range",
  when: "Many sum queries use the same unchanged array.",
  think: "Let prefix[i] sum the first i values. Use half-open ranges [left, right): include left, exclude right.",
  why: "prefix[right] - prefix[left] cancels exactly the values before left.",
  fails: "After changing a value, old prefixes become stale. For [2, 3], changing 2 to 9 changes the full sum from 5 to 12.",
  costs: "O(n) preprocessing and storage; O(1) per query. For a single query, a direct scan may be simpler.",
  example: example({
    title: "Sum one half-open range",
    input: "[3, -2, 6, 1], range [1, 3).",
    values: [3, -2, 6, 1],
    expected: "4",
    columns: ["Prefix", "Meaning", "Value"],
    steps: [step(["prefix[1]", "Before the range", "3"], [0], "The excluded prefix contains only 3."), step(["prefix[3]", "Before right boundary", "7"], [0, 1, 2], "3 - 2 + 6 = 7."), step(["Difference", "7 - 3", "4"], [1, 2], "The range contains -2 and 6.")],
    code: `static long rangeSum(int[] values, int left, int right) {
    if (left < 0 || left > right || right > values.length) throw new IllegalArgumentException();
    long[] prefix = new long[values.length + 1];
    for (int i = 0; i < values.length; i++) prefix[i + 1] = prefix[i] + values[i];
    return prefix[right] - prefix[left];
}`,
    note: "This compact method builds prefixes for one demonstration query. Reuse one prefix array across real repeated queries; rebuilding it per query would still cost O(n) per call."
  })
}, {
  id: "prefix-frequency",
  title: "Count target sums using earlier prefix frequencies",
  when: "Count contiguous ranges with an exact sum, including negative values.",
  think: "At current prefix p, count earlier prefixes p - target. Seed the empty prefix with frequency 1.",
  why: "Each earlier matching prefix identifies one range ending here. Querying before insertion excludes empty ranges.",
  fails: "A plain set loses repeated prefixes. For [0, 0], target 0, the three non-empty ranges all count.",
  costs: "O(n) expected time and O(n) space; use long for sums and the number of ranges.",
  example: example({
    title: "Keep repeated prefixes",
    input: "[0, 0], target 0. Count non-empty ranges.",
    values: [0, 0],
    expected: "3",
    columns: ["Position", "Earlier zero prefixes", "Count"],
    steps: [step(["0", "1", "1"], [0], "The empty prefix makes the first one-item range."), step(["1", "2", "3"], [1], "Two ranges end here; total 1 + 2 = 3.")],
    code: `static long targetRanges(int[] values, long target) {
    Map<Long, Long> frequency = new HashMap<>();
    frequency.put(0L, 1L);
    long prefix = 0;
    long answer = 0;
    for (int value : values) {
        prefix += value;
        answer += frequency.getOrDefault(prefix - target, 0L);
        frequency.merge(prefix, 1L, Long::sum);
    }
    return answer;
}`
  })
}, {
  id: "offline-difference",
  title: "Record range additions at their boundaries",
  when: "Apply many additions, then read the final array; no intermediate online queries are needed.",
  think: "For [left, right), add delta at left and subtract it at right. Reconstruct with a cumulative sum.",
  why: "An update becomes active at left and stops contributing at right.",
  fails: "This does not answer arbitrary interleaved reads without reconstruction. A zero-width [2, 2) update changes nothing.",
  costs: "O(n + q) time and O(n) storage for q updates. Assume all accumulated long values fit long.",
  example: example({
    title: "Apply a boundary update",
    input: "Length 4 initially zero; add 5 to [1, 3).",
    values: [0, 0, 0, 0],
    expected: "[0, 5, 5, 0]",
    columns: ["Boundary", "Change", "Effect"],
    steps: [step(["1", "+5", "Start update"], [1], "Values at positions 1 and later gain 5."), step(["3", "-5", "Stop update"], [3], "Position 3 and later must not retain the addition.")],
    code: `static long[] rangeAdd(int n, int[][] updates) {
    long[] difference = new long[n + 1];
    for (int[] update : updates) {
        int left = update[0], right = update[1];
        if (left < 0 || left > right || right > n) throw new IllegalArgumentException();
        difference[left] += update[2];
        difference[right] -= update[2];
    }
    long[] result = new long[n];
    long active = 0;
    for (int i = 0; i < n; i++) result[i] = active += difference[i];
    return result;
}`
  })
}, {
  id: "rectangle-prefix",
  title: "Cancel overlapping two-dimensional prefixes",
  when: "Repeated rectangle-sum queries use an unchanged rectangular matrix.",
  think: "Use an extra zero row and column. Add a whole prefix, subtract top and left, then add their overlap back.",
  why: "The top-left overlap was removed twice and needs one restoration.",
  fails: "Subtracting top and left without adding the overlap gives a wrong answer. Rectangle boundaries must use one consistent convention.",
  costs: "O(rows × columns) preprocessing and storage; O(1) query after preprocessing. Use dynamic structures only when updates require them.",
  example: example({
    title: "Query a rectangle",
    input: "Matrix [[1, 2], [3, 4]], query rows [0, 2), columns [1, 2).",
    values: [1, 2, 3, 4],
    expected: "6",
    columns: ["Term", "Value"],
    steps: [step(["Whole rectangle", "10"], [0, 1, 2, 3], "1 + 2 + 3 + 4 = 10."), step(["Remove first column", "10 - 4 = 6"], [1, 3], "The selected column contains 2 + 4 = 6.")],
    code: `static long rectangleSum(int[][] matrix, int top, int left, int bottom, int right) {
    int rows = matrix.length;
    int columns = rows == 0 ? 0 : matrix[0].length;
    if (top < 0 || top > bottom || bottom > rows || left < 0 || left > right || right > columns) throw new IllegalArgumentException();
    long[][] prefix = new long[rows + 1][columns + 1];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < columns; c++) {
            prefix[r + 1][c + 1] = matrix[r][c] + prefix[r][c + 1] + prefix[r + 1][c] - prefix[r][c];
        }
    }
    return prefix[bottom][right] - prefix[top][right] - prefix[bottom][left] + prefix[top][left];
}`,
    note: "Rectangular input; all prefix arithmetic must fit long. This demonstration rebuilds the prefix table. Store it once when serving repeated queries."
  })
}, {
  id: 'prefix-suffix-product',
  title: 'Combine everything before and after a position',
  when: 'Return the product of all other positions for every position, without division.',
  think: 'Store the product strictly before each position. Scan backwards with a product strictly after it, then multiply the two.',
  why: 'Those disjoint sides contain every required factor exactly once and exclude the current position. The empty product is 1.',
  fails: 'Dividing the total by the current value fails at zero. Two zeros make every answer zero. BigInteger avoids overflow, but its arithmetic is not constant time for arbitrarily large products.',
  costs: 'O(n) multiplication operations and O(n) output entries, with O(1) extra references beyond output. BigInteger values grow with product bit length; total time and stored bits depend on that length.',
  example: example({
    title: 'Exclude the current zero without division',
    input: '[2, 0, 3]. Return exact products as BigInteger values.',
    values: [2, 0, 3],
    expected: '[0, 6, 0]',
    columns: ['Position', 'Before × after', 'Answer'],
    steps: [step(['0', '1 × 0', '0'], [0], 'The other two positions include zero.'), step(['1', '2 × 3', '6'], [1], 'Exclude the zero at the current position.'), step(['2', '0 × 1', '0'], [2], 'The empty suffix has product 1.')],
    code: `static BigInteger[] productsExcept(int[] values) {
    BigInteger[] answer = new BigInteger[values.length];
    BigInteger product = BigInteger.ONE;
    for (int i = 0; i < values.length; i++) {
        answer[i] = product;
        product = product.multiply(BigInteger.valueOf(values[i]));
    }
    product = BigInteger.ONE;
    for (int i = values.length - 1; i >= 0; i--) {
        answer[i] = answer[i].multiply(product);
        product = product.multiply(BigInteger.valueOf(values[i]));
    }
    return answer;
}`
  })
}];
export default makeGuide({
  patternId: "prefix-difference",
  goal: "Replace repeated range work with cumulative state, while keeping boundaries and updates explicit.",
  overview: {
    when: "Consider prefixes for repeated range queries, or differences for batched range additions.",
    think: "Define precisely what prefix[i] contains. Choose inclusive or half-open ranges and write the cancellation on a tiny example.",
    why: "Shared contributions cancel. Prefix frequencies additionally count how many earlier boundaries can produce the requested range.",
    fails: "Prefix subtraction does not directly give a range minimum. Static prefixes become stale after updates, and online updates need another strategy.",
    baseline: "A direct query scans its range. Prefix preprocessing moves that repeated work into one pass. Difference arrays postpone reconstruction until all updates are recorded. Prefix XOR and dynamic Fenwick/segment-tree reasoning remain in 4.4, after their prerequisites."
  },
  terms: [{
    term: "Half-open range [l, r)",
    meaning: "Include l and stop before r. The range is empty when l equals r."
  }, {
    term: "Offline updates",
    meaning: "All updates are known before the final values are requested."
  }],
  subpatterns,
  partial: {
    question: "If prefix[i] sums the first i values, what is the sum of [l, r)?",
    options: ["prefix[r] - prefix[l]", "prefix[r] + prefix[l]"],
    answer: 0,
    explanation: "Subtract the contribution before l. Do not mix this convention with an inclusive right boundary."
  },
  practice: [practice("neetcode-150", "arrays-hashing", "product-of-array-except-self", "Product of Array Except Self — compare prefix/suffix state, not subtraction")],
  sources: [sources.except, sources.bigInteger, sources.prefix, sources.ranges, sources.maps, sources.numeric],
  tasks: [{
    prompt: "Assumption: [4, -1, 3, 2]. Find the sum of zero-based positions [1, 4).",
    constraints: ["Right boundary is excluded.", "The array is unchanged."],
    hints: ["The selected values are -1, 3 and 2.", "Compare the prefix before each boundary."],
    answer: {
      explanation: "-1 + 3 + 2 = 4. Prefixes at 1 and 4 are 4 and 8, so 8 - 4 = 4.",
      rubric: ["I used one boundary convention.", "I handled negative values.", "I separated preprocessing from query cost."],
      next: "Change a static query into an update problem."
    }
  }, {
    prompt: "Assumption: start with [2, 3]. Read the total, set the first value to 9, then read the total again.",
    constraints: ["Updates and queries are interleaved.", "Explain whether an old precomputed summary stays valid."],
    hints: ["The first total is 5.", "The changed value contributes 7 more."],
    answer: {
      explanation: "Totals are 5 and 12. Old static prefixes are stale. Rebuilding, a direct scan, or a suitable dynamic structure can work; deferred batched reconstruction alone does not answer every online read.",
      rubric: ["I detected the stale summary.", "I explained the update cost.", "I did not claim static O(1) queries remain correct without maintenance."],
      next: "Now count ranges rather than asking for one range sum."
    }
  }, {
    prompt: "Assumption: [1, -1, 1], target 1. Count non-empty contiguous ranges with that sum.",
    constraints: ["Repeated prefix values are possible.", "Negative values are allowed."],
    hints: ["List all ranges as a baseline.", "Earlier equal prefix values can represent different starting boundaries."],
    answer: {
      explanation: "There are 3: positions [0, 1), [2, 3) and [0, 3). Prefix frequencies work; a set can lose multiplicity.",
      rubric: ["I counted every starting boundary.", "I excluded empty ranges.", "I justified the frequency lookup order."],
      next: "Compare exact-sum counting with window validity before choosing either."
    }
  }]
});

import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'kadane-ending-here',
  title: 'Separate best-ending-here from best-overall',
  when: 'Find the maximum sum of a non-empty contiguous range.',
  think: 'At each value, either start here or extend the best range ending at the previous value.',
  why: 'Every non-empty range ending here has exactly one of those two forms. Keep the best of them, then update the global answer.',
  fails: 'Initializing the answer to 0 admits an empty range. On [-5, -2], the required non-empty answer is -2.',
  costs: 'O(n) time and O(1) extra space; a long stores sums of int-array values.',
  example: example({
    title: 'Know what ends here',
    input: '[-3, 4, -1, 2]. Require a non-empty range.',
    values: [-3, 4, -1, 2],
    expected: '5',
    columns: ['Value', 'Best ending here', 'Best overall'],
    steps: [step(['-3', '-3', '-3'], [0], 'Initialize from a real item.'), step(['4', '4', '4'], [1], 'Starting here is better than extending -3.'), step(['-1', '3', '4'], [2], 'The best ending here differs from the best overall.'), step(['2', '5', '5'], [3], '4 - 1 + 2 = 5.')],
    code: `static long maximumSum(int[] values) {
    if (values.length == 0) throw new IllegalArgumentException();
    long ending = values[0], best = values[0];
    for (int i = 1; i < values.length; i++) {
        ending = Math.max(values[i], ending + values[i]);
        best = Math.max(best, ending);
    }
    return best;
}`
  })
}, {
  id: 'product-extremes',
  title: 'Keep both product extremes',
  when: 'Find a maximum non-empty contiguous product with possible negative values and zeros.',
  think: 'For each position, consider starting here, extending the prior maximum, and extending the prior minimum.',
  why: 'A negative multiplier can turn the smallest previous product into the largest new one. Save old states before replacing either.',
  fails: 'Keeping only a maximum loses the answer on [-2, 3, -4], where the whole product is 24. Reusing an already-updated state also changes the recurrence.',
  costs: 'O(n) state updates; BigInteger arithmetic cost and storage grow with bit length. This is not an O(1)-bit-space claim.',
  example: example({
    title: 'A negative value swaps the useful extreme',
    input: '[-2, 3, -4]. Return the exact maximum product.',
    values: [-2, 3, -4],
    expected: '24',
    columns: ['Value', 'Largest ending here', 'Smallest ending here'],
    steps: [step(['-2', '-2', '-2'], [0], 'Both states begin with the first item.'), step(['3', '3', '-6'], [1], 'Starting again beats the negative extension for the maximum.'), step(['-4', '24', '-12'], [2], 'The old minimum -6 times -4 creates the new maximum.')],
    code: `static BigInteger maximumProduct(int[] values) {
    if (values.length == 0) throw new IllegalArgumentException();
    BigInteger high = BigInteger.valueOf(values[0]), low = high, best = high;
    for (int i = 1; i < values.length; i++) {
        BigInteger value = BigInteger.valueOf(values[i]);
        BigInteger fromHigh = high.multiply(value), fromLow = low.multiply(value);
        high = value.max(fromHigh).max(fromLow);
        low = value.min(fromHigh).min(fromLow);
        best = best.max(high);
    }
    return best;
}`,
    note: 'Add import java.math.BigInteger. Exact arithmetic avoids overflow; its bit cost is not constant. Bounded interview inputs may permit int or long only after checking the stated bounds.'
  })
}, {
  id: 'majority-candidate',
  title: 'A candidate still needs verification',
  when: 'Find a value occurring more than n/2 times, without assuming one exists.',
  think: 'Cancel different values in pairs. Then count the remaining candidate in the original input.',
  why: 'Removing unlike pairs cannot eliminate a strict majority. Cancellation identifies a possible answer, not its true frequency.',
  fails: '[1, 2, 3] leaves a candidate but has no strict majority. Do not report a winner without verification unless the problem guarantees one.',
  costs: 'O(n) time over two passes and O(1) extra space. Return an empty OptionalInt if no majority exists.',
  example: example({
    title: 'Verify after cancellation',
    input: '[3, 1, 3]. Find a strict majority if present.',
    values: [3, 1, 3],
    expected: '3',
    columns: ['Value', 'Candidate', 'Balance'],
    steps: [step(['3', '3', '1'], [0], 'Select a candidate when the balance is zero.'), step(['1', '3', '0'], [1], 'Different values cancel.'), step(['3', '3', '1'], [2], 'Verify: 3 occurs twice, more than 3/2.')],
    code: `static OptionalInt majority(int[] values) {
    int candidate = 0, balance = 0;
    for (int value : values) {
        if (balance == 0) candidate = value;
        balance += value == candidate ? 1 : -1;
    }
    int occurrences = 0;
    for (int value : values) if (value == candidate) occurrences++;
    return occurrences > values.length / 2 ? OptionalInt.of(candidate) : OptionalInt.empty();
}`
  })
}, {
  id: 'two-majority-candidates',
  title: 'Generalize cancellation to the n/3 threshold',
  when: 'Find every value occurring more than n/3 times.',
  think: 'Keep two candidates. A third distinct value can cancel one occurrence from each candidate and itself. Verify both candidates afterward.',
  why: 'There can be at most two values above this threshold. Removing triples of distinct values cannot erase every occurrence of a qualifying value.',
  fails: 'One candidate is insufficient: [2, 2, 3, 3, 1] has two qualifying values. Candidate slots must not produce duplicate outputs.',
  costs: 'O(n) time, O(1) candidate space and at most two outputs. The same threshold argument does not make unverified candidates answers.',
  example: example({
    title: 'Keep room for two possible answers',
    input: '[2, 2, 3, 3, 1]. Return values occurring more than n/3 times.',
    values: [2, 2, 3, 3, 1],
    expected: '[2, 3]',
    columns: ['Stage', 'Candidates', 'Decision'],
    steps: [step(['Cancellation', '2 and 3', 'Retain possible answers'], [0, 2], 'Different triples may cancel, but both frequent values survive as candidates.'), step(['Verification', 'Counts 2 and 2', 'Return [2, 3]'], [0, 1, 2, 3], 'Both exceed 5/3; value 1 does not.')],
    code: `static List<Integer> frequentThirds(int[] values) {
    int first = 0, second = 1, firstCount = 0, secondCount = 0;
    for (int value : values) {
        if (firstCount > 0 && value == first) firstCount++;
        else if (secondCount > 0 && value == second) secondCount++;
        else if (firstCount == 0) { first = value; firstCount = 1; }
        else if (secondCount == 0) { second = value; secondCount = 1; }
        else { firstCount--; secondCount--; }
    }
    firstCount = 0; secondCount = 0;
    for (int value : values) {
        if (value == first) firstCount++;
        if (value == second) secondCount++;
    }
    List<Integer> result = new ArrayList<>();
    if (firstCount > values.length / 3) result.add(first);
    if (second != first && secondCount > values.length / 3) result.add(second);
    result.sort(Integer::compare);
    return result;
}`
  })
}, {
  id: 'earlier-minimum',
  title: 'Keep the minimum from earlier positions',
  when: 'Choose at most one buy followed by one later sale. Maximize the nonnegative price difference.',
  think: 'Before evaluating a sale, keep the smallest earlier price. Compare today’s difference with the best answer, then update the minimum.',
  why: 'For a fixed sale position, the cheapest earlier buy gives its best legal difference. Checking every sale covers every legal pair.',
  fails: 'Global maximum minus global minimum can sell before buying. Sorting destroys time order. Multiple transactions, fees and cooldowns require different state.',
  costs: 'O(n) time and O(1) extra space. Use long for subtraction. Empty, single-price and falling inputs return 0 because choosing no trade is allowed.',
  example: example({
    title: 'A later cheap price cannot fund an earlier sale',
    input: '[8, 2, 6, 1, 4], nonnegative prices in time order. At most one trade.',
    values: [8, 2, 6, 1, 4],
    expected: '4',
    columns: ['Sale price', 'Earlier minimum', 'Best profit'],
    steps: [step(['6', '2', '4'], [1, 2], 'Buy at 2 before selling at 6.'), step(['1', '2', '4'], [3], 'A new minimum helps future sales only.'), step(['4', '1', '4'], [3, 4], 'Profit 3 does not beat the earlier 4.')],
    code: `static long oneTradeProfit(int[] prices) {
    if (prices.length == 0) return 0;
    int minimum = prices[0];
    long best = 0;
    for (int i = 1; i < prices.length; i++) {
        best = Math.max(best, (long) prices[i] - minimum);
        minimum = Math.min(minimum, prices[i]);
    }
    return best;
}`
  })
}];
export default makeGuide({
  patternId: 'running-state',
  goal: 'Retain exactly the information the next step needs, and distinguish a possible answer from a proved one.',
  overview: {
    when: 'A scan can summarize earlier items using a small, precisely defined state.',
    think: 'Ask what the next update needs: a best ending value, both extremes, or cancellation candidates. Write each meaning separately.',
    why: 'A state transition is justified by the forms every possible next answer can take. Candidate generation additionally needs a verification argument.',
    fails: 'Similar-looking scans can have different state requirements. A maximum alone is insufficient for signed products; a vote balance is not an occurrence count.',
    baseline: 'Enumerating ranges or counting all frequencies can provide small reference answers. State compression is valid only if no needed distinction is lost.'
  },
  terms: [{
    term: 'Recurrence',
    meaning: 'A rule computing the next state from earlier states and the current input.'
  }, {
    term: 'Candidate',
    meaning: 'A possible answer that may still require verification.'
  }],
  subpatterns,
  partial: {
    question: 'After majority cancellation, what is known without a frequency guarantee?',
    options: ['The candidate is definitely a majority', 'The candidate must still be counted and checked'],
    answer: 1,
    explanation: 'Cancellation preserves a majority if one exists; it does not create a guarantee that the input has one.'
  },
  practice: [practice('neetcode-150', 'greedy', 'maximum-subarray', 'Maximum Subarray — ending state'), practice('neetcode-150', '1d-dynamic-programming', 'maximum-product-subarray', 'Maximum Product Subarray — retain both extremes')],
  sources: [sources.price, sources.kadane, sources.majority, sources.product, sources.bigInteger],
  tasks: [{
    prompt: 'Assumption: [-6, -1, -4]. Find the maximum sum of a non-empty contiguous range.',
    constraints: ['An empty range is not allowed.', 'Explain your initial state.'],
    hints: ['Starting the answer at 0 would admit an empty range.', 'A single item may be the best range.'],
    answer: {
      explanation: 'The answer is -1. Initialize from a real item; do not let a zero empty sum beat all negative candidates.',
      rubric: ['I obeyed the non-empty contract.', 'I separated ending-here from global best.', 'I justified initialization.'],
      next: 'Change the required state for multiplication.'
    }
  }, {
    prompt: 'Assumption: [-2, 3, -4]. Find the maximum non-empty contiguous product.',
    constraints: ['Negative values can reverse ordering.', 'Consider intermediate numeric range.'],
    hints: ['The whole product is positive.', 'The smallest earlier product can become the largest after a negative multiplier.'],
    answer: {
      explanation: '24 from the whole range. Keep both prior extremes before updating either; use a representation justified by the bounds.',
      rubric: ['I preserved both old states.', 'I handled sign changes and zero.', 'I stated arithmetic assumptions.'],
      next: 'Try a candidate-generation question without a promised winner.'
    }
  }, {
    prompt: 'Assumption: votes [4, 5, 6]. Report a value with more than half the votes, if any.',
    constraints: ['A majority is not guaranteed.', 'A cancellation survivor alone is insufficient.'],
    hints: ['Each value occurs once.', 'Compare the actual count with the threshold.'],
    answer: {
      explanation: 'There is no majority. A frequency map, sorted count or verified cancellation method can establish that.',
      rubric: ['I verified the threshold.', 'I represented no answer explicitly.', 'I did not confuse balance with frequency.'],
      next: 'When the threshold changes, re-derive how many candidates can matter.'
    }
  }]
});

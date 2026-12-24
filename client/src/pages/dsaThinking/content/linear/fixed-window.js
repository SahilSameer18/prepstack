import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'fixed-sum',
  title: 'Update a fixed-size aggregate',
  when: 'Every candidate is a consecutive block of exactly k values.',
  think: 'Add the entering value and remove the leaving value. Define the first complete window before comparing answers.',
  why: 'After each update, the running sum contains exactly the current k items.',
  fails: 'Initializing the maximum to 0 gives a wrong answer on all-negative windows. Negative values themselves do not invalidate fixed-size sum windows.',
  costs: 'O(n) time, O(1) extra space; require 1 ≤ k ≤ n.',
  example: example({
    title: 'Slide a sum with negative values',
    input: '[-4, 2, -1, 3], k = 2. Find the maximum window sum.',
    values: [-4, 2, -1, 3],
    expected: '2',
    columns: ['Window', 'Sum', 'Best'],
    steps: [step(['[0, 2)', '-4 + 2 = -2', '-2'], [0, 1], 'Initialize from a real window.'), step(['[1, 3)', '-2 - (-4) + (-1) = 1', '1'], [1, 2], 'Remove one item and add one.'), step(['[2, 4)', '1 - 2 + 3 = 2', '2'], [2, 3], 'All fixed-size candidates were considered.')],
    code: `static long maxWindowSum(int[] values, int k) {
    if (k <= 0 || k > values.length) throw new IllegalArgumentException();
    long sum = 0;
    for (int i = 0; i < k; i++) sum += values[i];
    long best = sum;
    for (int right = k; right < values.length; right++) {
        sum += (long) values[right] - values[right - k];
        best = Math.max(best, sum);
    }
    return best;
}`
  })
}, {
  id: 'fixed-frequency',
  title: 'Maintain distinct-value counts in a fixed block',
  when: 'You need the distinct count for every k-item block.',
  think: 'Track frequencies, removing a key only when its count reaches zero.',
  why: 'The map contains exactly the values still present in the current block.',
  fails: 'Removing a key on every departure loses duplicates still in the window. [2, 2, 3] with k = 2 has counts [1, 2].',
  costs: 'O(n) expected time, O(k) map storage plus the result.',
  example: example({
    title: 'Keep duplicate counts on departure',
    input: '[2, 2, 3], k = 2. Return distinct counts.',
    values: [2, 2, 3],
    expected: '[1, 2]',
    columns: ['Window', 'Frequencies', 'Distinct'],
    steps: [step(['[2, 2]', '{2: 2}', '1'], [0, 1], 'Two positions share one value.'), step(['[2, 3]', '{2: 1, 3: 1}', '2'], [1, 2], 'One 2 leaves, but another remains.')],
    code: `static int[] fixedDistinct(int[] values, int k) {
    if (k <= 0 || k > values.length) throw new IllegalArgumentException();
    Map<Integer, Integer> count = new HashMap<>();
    int[] result = new int[values.length - k + 1];
    for (int right = 0; right < values.length; right++) {
        count.merge(values[right], 1, Integer::sum);
        if (right >= k) {
            int leaving = values[right - k];
            int remaining = count.get(leaving) - 1;
            if (remaining == 0) count.remove(leaving);
            else count.put(leaving, remaining);
        }
        if (right >= k - 1) result[right - k + 1] = count.size();
    }
    return result;
}`
  })
}, {
  id: 'fixed-anagram',
  title: 'Match complete window frequencies',
  when: 'Check whether a consecutive substring has the same character multiplicities as a pattern.',
  think: 'The required length fixes the window size. Compare complete counts, not just distinct characters.',
  why: 'Equal length and equal per-character counts establish a permutation match.',
  fails: 'A window containing a and b is not necessarily a permutation of aab: multiplicity and length matter.',
  costs: 'For lowercase English letters, O(26n + m) time and O(26) extra space with this simple full-count comparison. An empty pattern matches an empty substring.',
  example: example({
    title: 'Find a reordered character block',
    input: 'text = cbab, pattern = ab. Lowercase English letters only.',
    values: ['c', 'b', 'a', 'b'],
    expected: 'true',
    columns: ['Window', 'Decision'],
    steps: [step(['cb', 'Not a match'], [0, 1], 'The counts include c rather than a.'), step(['ba', 'Match'], [1, 2], 'Both a and b occur exactly once.')],
    code: `static boolean containsPermutation(String text, String pattern) {
    if (pattern.isEmpty()) return true;
    if (pattern.length() > text.length()) return false;
    int[] wanted = new int[26], current = new int[26];
    for (int i = 0; i < pattern.length(); i++) wanted[pattern.charAt(i) - 'a']++;
    for (int right = 0; right < text.length(); right++) {
        current[text.charAt(right) - 'a']++;
        if (right >= pattern.length()) current[text.charAt(right - pattern.length()) - 'a']--;
        if (right >= pattern.length() - 1 && Arrays.equals(wanted, current)) return true;
    }
    return false;
}`
  })
}];
export default makeGuide({
  patternId: 'fixed-window',
  goal: 'Maintain exactly one fixed-size consecutive block and update only what changes.',
  overview: {
    when: 'Use a fixed window when the task requires exactly k consecutive items.',
    think: 'Choose the summary, initialize one complete block, then remove the departure and add the arrival.',
    why: 'Each k-item block appears once. The summary must continue to describe exactly that block.',
    fails: 'A running sum cannot directly maintain a median or maximum under deletion. A monotonic deque can support extrema; it is a separate subpattern. Negative values do not ban fixed windows.',
    baseline: 'Recomputing each window costs O(nk). Incremental sums or counts avoid repeated work; include any per-window comparison cost.'
  },
  terms: [{
    term: 'Consecutive',
    meaning: 'No input positions are skipped inside the block.'
  }, {
    term: 'Aggregate',
    meaning: 'A summary such as sum, counts or an extreme value.'
  }],
  subpatterns,
  partial: {
    question: 'When one copy leaves a window, when may its frequency-map key be removed?',
    options: ['Immediately', 'Only when its remaining count is zero'],
    answer: 1,
    explanation: 'Other copies may remain. The map must describe the current block, not just the latest arrival.'
  },
  practice: [practice('neetcode-150', 'sliding-window', 'permutation-in-string', 'Permutation in String — fixed frequency blocks'), practice('neetcode-150', 'sliding-window', 'sliding-window-maximum', 'Sliding Window Maximum — compare the deque summary')],
  sources: [sources.pointers, sources.maps, sources.arrays, sources.windowQueue],
  tasks: [{
    prompt: 'Assumption: [-5, -2, -4], block length 2. Find the greatest sum of a consecutive block of that length.',
    constraints: ['Values can be negative.', 'Use a real block; an empty block is not allowed.'],
    hints: ['The two sums are -7 and -6.', 'Initialize from a valid block rather than 0.'],
    answer: {
      explanation: 'The answer is -6 from [-2, -4]. Updating sums or recomputing both blocks are valid.',
      rubric: ['I considered only length 2.', 'I did not admit an empty answer.', 'I described the entering/leaving update.'],
      next: 'Now change a sum summary into a count summary.'
    }
  }, {
    prompt: 'Assumption: [8, 8, 1], block length 2. Return the number of distinct values in each block.',
    constraints: ['Count values, not positions.', 'Repeated values are allowed.'],
    hints: ['The first block has one distinct value.', 'Removing one 8 does not remove all 8s.'],
    answer: {
      explanation: 'Return [1, 2]. A frequency map must keep 8 after the first departure.',
      rubric: ['I tracked multiplicities.', 'I removed only zero-count keys.', 'I included result storage in the cost.'],
      next: 'Compare frequency equality in a different input type.'
    }
  }, {
    prompt: 'Assumption: text cab, requested letters ba. Does any consecutive block contain exactly those letters?',
    constraints: ['Lowercase English letters.', 'Letter multiplicities matter; order inside the block does not.'],
    hints: ['The candidate block length is 2.', 'Compare ca and ab.'],
    answer: {
      explanation: 'Yes: ab has one a and one b. Full counts or sorting each candidate can work with different costs.',
      rubric: ['I fixed the correct block size.', 'I compared complete counts.', 'I did not require the same character order.'],
      next: 'For an unknown block length, derive a validity rule rather than guessing one.'
    }
  }]
});

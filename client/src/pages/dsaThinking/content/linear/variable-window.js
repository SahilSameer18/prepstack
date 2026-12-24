import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'longest-at-most',
  title: 'Keep the longest valid window',
  when: 'A window may contain at most k distinct values, or another condition preserved by removing items.',
  think: 'Expand right, then remove left items until valid. Measure after restoring validity.',
  why: 'Removing items cannot increase the distinct count. The earliest valid left boundary gives the longest valid window ending here.',
  fails: 'This distinct-count rule works for negative values too. Do not replace it with an unrelated sum rule, or forget to remove zero-count keys.',
  costs: 'O(n) expected time and O(d) map space. k = 0 allows only an empty window.',
  example: example({
    title: 'Keep at most two distinct values',
    input: '[1, 2, 1, 3], k = 2. Return the longest valid length.',
    values: [1, 2, 1, 3],
    expected: '3',
    columns: ['Right', 'Valid window', 'Best length'],
    steps: [step(['2', '[1, 2, 1]', '3'], [0, 1, 2], 'Only two values occur.'), step(['3', '[1, 3]', '3'], [2, 3], 'Remove both earlier positions needed to eliminate value 2.')],
    code: `static int longestAtMost(int[] values, int k) {
    if (k < 0) return 0;
    Map<Integer, Integer> count = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < values.length; right++) {
        count.merge(values[right], 1, Integer::sum);
        while (count.size() > k) {
            int value = values[left++];
            int remaining = count.get(value) - 1;
            if (remaining == 0) count.remove(value); else count.put(value, remaining);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`
  })
}, {
  id: 'shortest-nonnegative-sum',
  title: 'Shrink a valid window for the shortest length',
  when: 'Values are nonnegative and the target sum is positive.',
  think: 'Expand until the sum qualifies. Record the length before each left removal, while the sum still qualifies.',
  why: 'With nonnegative values, removing from the left cannot increase the sum. Each valid start is checked before being discarded.',
  fails: 'Negatives break this sum argument. On [1, -1, 5], target 5, ordinary shrinking can miss the one-item [5] answer. See the prefix/deque subpattern.',
  costs: 'O(n) time, O(1) extra space. Return 0 when no non-empty range qualifies.',
  example: example({
    title: 'Shorten while the sum still qualifies',
    input: '[2, 1, 4], target 5; values are nonnegative.',
    values: [2, 1, 4],
    expected: '2',
    columns: ['Window', 'Sum', 'Decision'],
    steps: [step(['[2, 1, 4]', '7', 'Record length 3'], [0, 1, 2], '7 reaches the target.'), step(['[1, 4]', '5', 'Record length 2'], [1, 2], 'Removing 2 preserves validity.'), step(['[4]', '4', 'Stop shrinking'], [2], 'A further removal broke validity.')],
    code: `static int shortestNonnegative(int[] values, long target) {
    if (target <= 0) throw new IllegalArgumentException();
    int left = 0, best = values.length + 1;
    long sum = 0;
    for (int right = 0; right < values.length; right++) {
        sum += values[right];
        while (left <= right && sum >= target) {
            best = Math.min(best, right - left + 1);
            sum -= values[left++];
        }
    }
    return best <= values.length ? best : 0;
}`
  })
}, {
  id: 'minimum-cover',
  title: 'Cover required multiplicities',
  when: 'Find the shortest substring containing all required characters with their required counts.',
  think: 'Track missing occurrences, not just missing distinct characters. Shrink only while every required occurrence is covered.',
  why: 'The deficit counters describe exactly what is still missing as characters enter and leave.',
  fails: 'For required aa, a single a is insufficient. Character presence alone does not establish coverage.',
  costs: 'O(n + m) time for text/pattern lengths under an ASCII contract; O(128) state plus returned substring storage.',
  example: example({
    title: 'Keep both copies of a required character',
    input: 'ASCII text baca, required aa. Return the shortest covering substring.',
    values: ['b', 'a', 'c', 'a'],
    expected: 'aca',
    columns: ['Window', 'Missing a occurrences', 'Decision'],
    steps: [step(['ba', '1', 'Keep expanding'], [0, 1], 'One a is still missing.'), step(['baca', '0', 'Try shrinking'], [0, 1, 2, 3], 'Both a occurrences are covered.'), step(['aca', '0', 'Best cover'], [1, 2, 3], 'Removing the next a would break coverage.')],
    code: `static String minimumCover(String text, String required) {
    if (required.isEmpty()) return "";
    int[] need = new int[128];
    for (int i = 0; i < required.length(); i++) need[required.charAt(i)]++;
    int missing = required.length(), left = 0, bestStart = 0, bestLength = Integer.MAX_VALUE;
    for (int right = 0; right < text.length(); right++) {
        char entering = text.charAt(right);
        if (need[entering] > 0) missing--;
        need[entering]--;
        while (missing == 0) {
            if (right - left + 1 < bestLength) {
                bestLength = right - left + 1;
                bestStart = left;
            }
            char leaving = text.charAt(left++);
            if (++need[leaving] > 0) missing++;
        }
    }
    return bestLength == Integer.MAX_VALUE ? "" : text.substring(bestStart, bestStart + bestLength);
}`,
    note: 'ASCII input only; Java char is not a general Unicode character abstraction. Empty requirements or impossible coverage return an empty string. Ties keep the earliest shortest cover.'
  })
}, {
  id: 'exactly-k-via-at-most',
  title: 'Count exactly k through two at-most counts',
  when: 'Count ranges with exactly k distinct values and at-most counting has a monotone removal rule.',
  think: 'Count all valid starts for each right boundary. Subtract atMost(k - 1) from atMost(k).',
  why: 'The smaller set removes exactly the ranges with fewer than k distinct values.',
  fails: 'Do not apply this subtraction blindly to a different measure. Counting exact sums with negative values needs another valid at-most method or prefix frequencies.',
  costs: 'O(n) expected time over two scans, O(d) map space; use long for counts.',
  example: example({
    title: 'Count exactly two distinct values',
    input: '[1, 2, 1], k = 2.',
    values: [1, 2, 1],
    expected: '3',
    columns: ['Count', 'Value'],
    steps: [step(['At most 2 distinct', '6'], [0, 1, 2], 'All 3 + 2 + 1 non-empty ranges qualify.'), step(['At most 1 distinct', '3'], [0, 1, 2], 'Only the three singleton ranges qualify.'), step(['Difference', '6 - 3 = 3'], [0, 1, 2], 'Exactly-two ranges remain.')],
    code: `static long atMostDistinctRanges(int[] values, int k) {
    if (k < 0) return 0;
    Map<Integer, Integer> count = new HashMap<>();
    long answer = 0;
    int left = 0;
    for (int right = 0; right < values.length; right++) {
        count.merge(values[right], 1, Integer::sum);
        while (count.size() > k) {
            int leaving = values[left++];
            int remaining = count.get(leaving) - 1;
            if (remaining == 0) count.remove(leaving); else count.put(leaving, remaining);
        }
        answer += right - left + 1;
    }
    return answer;
}
static long exactlyDistinct(int[] values, int k) {
    if (k < 0) return 0;
    return atMostDistinctRanges(values, k) - atMostDistinctRanges(values, k - 1);
}`
  })
}, {
  id: 'last-seen-jump',
  title: 'Jump beyond a repeat without moving left backwards',
  when: 'Find the longest contiguous ASCII text range with no repeated character.',
  think: 'Remember each character’s last position. Move left to the larger of its current position and one after that occurrence.',
  why: 'Any range containing both copies is invalid. Jumping past the earlier copy removes exactly that conflict; keeping left monotone preserves earlier exclusions.',
  fails: 'On abba, setting left directly from the final a moves it backwards and admits bb. This tracks repeated characters, not at most K distinct characters. Full Unicode needs a deliberate code-point or grapheme contract.',
  costs: 'O(n) time and O(128) fixed ASCII storage. Empty text returns 0.',
  example: example({
    title: 'An old repeat must not reopen a removed range',
    input: 'ASCII text abba. Return the length, not a subsequence.',
    values: ['a', 'b', 'b', 'a'],
    expected: '2',
    columns: ['Right', 'Left', 'Current range'],
    steps: [step(['0', '0', 'a'], [0], 'No earlier a.'), step(['2', '2', 'b'], [2], 'Jump past the earlier b at 1.'), step(['3', '2', 'ba'], [2, 3], 'The old a at 0 must not move left back to 1.')],
    code: `static int longestUnique(String text) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int left = 0, best = 0;
    for (int right = 0; right < text.length(); right++) {
        char value = text.charAt(right);
        left = Math.max(left, last[value] + 1);
        last[value] = right;
        best = Math.max(best, right - left + 1);
    }
    return best;
}`
  })
}];
export default makeGuide({
  patternId: 'variable-window',
  goal: 'Derive a validity rule and safe boundary moves before using a changing-length window.',
  overview: {
    when: 'Use a variable window when the required consecutive range has no fixed length and validity supports safe boundary moves.',
    think: 'Define validity, decide whether to measure while valid or after restoring validity, and explain every discarded start.',
    why: 'The useful property is monotonicity: a boundary move changes validity in a predictable direction. Longest, shortest and counting tasks use that property differently.',
    fails: 'Words such as subarray or longest do not guarantee a window solution. Negative values can break sum monotonicity, but do not break fixed windows or distinct-count windows.',
    baseline: 'Enumerating all ranges is a useful O(n²) baseline when their state can be updated incrementally. A valid window often reduces this to one pass. Repeated rescanning inside it can lose that gain.'
  },
  terms: [{
    term: 'Monotone validity',
    meaning: 'The relevant validity condition changes predictably as a boundary moves, rather than switching back unexpectedly.'
  }, {
    term: 'Deficit',
    meaning: 'How many required occurrences are still missing.'
  }],
  subpatterns,
  partial: {
    question: 'Does allowing negative values invalidate every sliding-window method?',
    options: ['Yes', 'No; check the particular validity rule'],
    answer: 1,
    explanation: 'Certain sum-based shrinking rules fail, while fixed-size sums and distinct-count windows still work. Prove the rule you actually use.'
  },
  practice: [practice('neetcode-150', 'sliding-window', 'longest-substring-without-repeating-characters', 'Longest Substring Without Repeating Characters — derive validity'), practice('neetcode-150', 'sliding-window', 'minimum-window-substring', 'Minimum Window Substring — multiplicity matters')],
  sources: [sources.unique, sources.pointers, sources.maps, sources.cover],
  tasks: [{
    prompt: 'Assumption: [2, 2, 5, 2, 7], at most 2 distinct values. Find the longest valid consecutive length.',
    constraints: ['Values need not be positive.', 'Do not skip positions.'],
    hints: ['Track counts for the current range.', 'Restore validity before measuring a longest candidate.'],
    answer: {
      explanation: 'Length 4 from [2, 2, 5, 2]. The final 7 forces the left boundary forward until 5 disappears.',
      rubric: ['I used a consecutive range.', 'I kept duplicate frequencies.', 'I justified each boundary move.'],
      next: 'Remove the sign assumption from a sum problem.'
    }
  }, {
    prompt: 'Assumption: [1, -1, 5], target sum at least 5. Find the shortest non-empty qualifying range.',
    constraints: ['Negative values are allowed.', 'Explain whether ordinary sum shrinking is safe.'],
    hints: ['The final value alone qualifies.', 'Removing a positive value can hide the benefit of removing the following negative value.'],
    answer: {
      explanation: 'Length 1 from [5]. Ordinary nonnegative-sum shrinking can stop too early and return 3. Prefix sums with a monotonic deque, or full enumeration, can handle this changed condition.',
      rubric: ['I found the one-item answer.', 'I identified the broken monotonicity.', 'I did not claim all window methods fail on negative values.'],
      next: 'Try a coverage problem with repeated requirements.'
    }
  }, {
    prompt: 'Assumption: badges in order are baac, required badges aa. Return the shortest consecutive covering block.',
    constraints: ['ASCII labels; every required occurrence matters.', 'Keep the earliest shortest answer on a tie.'],
    hints: ['One a is not enough.', 'After covering both, remove only unnecessary leading badges.'],
    answer: {
      explanation: 'aa is the shortest cover. A presence set alone cannot check the two required a occurrences.',
      rubric: ['I tracked multiplicity.', 'I shortened only while coverage remained valid.', 'I explained impossible and empty-requirement cases.'],
      next: 'For exact-count tasks, compare at-most subtraction with prefix-frequency counting.'
    }
  }]
});

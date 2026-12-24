import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'next-greater',
  title: 'Discard dominated candidates for next greater',
  when: 'For each position, find the first later value that is strictly greater.',
  think: 'Scan right to left. Remove candidates no larger than the current value, then use the remaining top.',
  why: 'A removed value is no greater and farther away than the current one, so it cannot be the best future candidate to the left.',
  fails: 'Greater and greater-or-equal need different tie rules. For [2, 2, 3], the next strictly greater indices are [2, 2, -1].',
  costs: 'O(n) total time, not O(n²): each index enters and leaves once. O(n) space.',
  example: example({
    title: 'Keep strict comparison explicit',
    input: '[2, 2, 3]. Return next strictly greater indices.',
    values: [2, 2, 3],
    expected: '[2, 2, -1]',
    columns: ['Position', 'Candidate indices', 'Answer'],
    steps: [step(['2', 'empty', '-1'], [2], 'No later value exists.'), step(['1', '[2]', '2'], [1, 2], 'Value 3 is greater than 2.'), step(['0', 'Discard equal value at 1', '2'], [0, 1, 2], 'An equal value cannot answer a strict comparison.')],
    code: `static int[] nextGreaterIndices(int[] values) {
    int[] result = new int[values.length];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = values.length - 1; i >= 0; i--) {
        while (!stack.isEmpty() && values[stack.peek()] <= values[i]) stack.pop();
        if (!stack.isEmpty()) result[i] = stack.peek();
        stack.push(i);
    }
    return result;
}`
  })
}, {
  id: 'histogram-boundaries',
  title: 'Close a bar when its right boundary is known',
  when: 'Find the largest rectangle under nonnegative histogram heights.',
  think: 'Keep indices in nondecreasing height order. A smaller incoming bar closes taller bars and determines their usable widths.',
  why: 'After popping a bar, the remaining top is its left blocker and the current index is its right blocker.',
  fails: 'Width is not simply the number of stack entries. Equal heights need a consistent policy; zero bars and the final flush must be handled.',
  costs: 'O(n) time, O(n) stack space. Compute area in long before multiplication can overflow int.',
  example: example({
    title: 'Use the full width',
    input: 'Heights [2, 1, 2].',
    values: [2, 1, 2],
    expected: '3',
    columns: ['Closed height', 'Width', 'Area'],
    steps: [step(['2', '1', '2'], [0], 'The middle bar blocks the first height-2 bar.'), step(['1', '3', '3'], [0, 1, 2], 'Height 1 spans all three bars; it is the best rectangle.')],
    code: `static long histogramArea(int[] heights) {
    Deque<Integer> stack = new ArrayDeque<>();
    long best = 0;
    for (int i = 0; i <= heights.length; i++) {
        int current = i == heights.length ? 0 : heights[i];
        while (!stack.isEmpty() && heights[stack.peek()] > current) {
            int height = heights[stack.pop()];
            int left = stack.isEmpty() ? -1 : stack.peek();
            best = Math.max(best, (long) height * (i - left - 1));
        }
        if (i < heights.length) stack.push(i);
    }
    return best;
}`
  })
}, {
  id: 'window-extreme',
  title: 'Expire old indices and remove weaker values',
  when: 'Find a maximum for each fixed-size consecutive window.',
  think: 'Keep useful indices in decreasing value order. Remove expired indices at the front and dominated values at the back.',
  why: 'A later value at least as large stays eligible longer, so the older weaker candidate is never needed again.',
  fails: 'Storing only values makes expiration ambiguous with duplicates. A maximum that has left the window is no longer eligible.',
  costs: 'O(n) total time, O(k) deque space plus output. Require 1 ≤ k ≤ n.',
  example: example({
    title: 'Keep only useful window candidates',
    input: '[4, 1, 3], k = 2.',
    values: [4, 1, 3],
    expected: '[4, 3]',
    columns: ['Window', 'Maximum', 'Reason'],
    steps: [step(['[4, 1]', '4', 'Index 0 is eligible'], [0, 1], 'The first maximum is 4.'), step(['[1, 3]', '3', 'Index 0 expired'], [1, 2], 'The old maximum cannot remain in the answer.')],
    code: `static int[] windowMaxima(int[] values, int k) {
    if (k <= 0 || k > values.length) throw new IllegalArgumentException();
    int[] result = new int[values.length - k + 1];
    Deque<Integer> candidates = new ArrayDeque<>();
    for (int right = 0; right < values.length; right++) {
        while (!candidates.isEmpty() && candidates.peekFirst() <= right - k) candidates.removeFirst();
        while (!candidates.isEmpty() && values[candidates.peekLast()] <= values[right]) candidates.removeLast();
        candidates.addLast(right);
        if (right >= k - 1) result[right - k + 1] = values[candidates.peekFirst()];
    }
    return result;
}`
  })
}, {
  id: 'negative-sum-shortest',
  title: 'Compare prefix boundaries when values can be negative',
  when: 'Find a shortest non-empty range with sum at least a positive target, allowing negative values.',
  think: 'Build long prefix sums. A deque retains promising starting boundaries in increasing prefix-value order.',
  why: 'A later boundary with a no-larger prefix gives at least as much future sum with a shorter length. Once a start qualifies at the current end, later ends cannot improve that start’s length.',
  fails: 'Ordinary sum shrinking fails on [1, -1, 5], target 5: removing the first 1 appears harmful, but removing the following -1 reveals the best range.',
  costs: 'O(n) time and O(n) prefix/deque storage. This is a separate condition-driven method, not a claim that ordinary windows handle negatives.',
  example: example({
    title: 'Retain a better starting boundary',
    input: '[1, -1, 5], target 5.',
    values: [1, -1, 5],
    expected: '1',
    columns: ['Boundary', 'Prefix', 'Decision'],
    steps: [step(['0', '0', 'Candidate start'], [], 'The empty prefix is a possible boundary.'), step(['2', '0', 'Replace older no-better starts'], [0, 1], 'Starting at boundary 2 is shorter than starting at boundary 0 for any later end.'), step(['3', '5', 'Length 1 qualifies'], [2], 'The final value alone reaches the target.')],
    code: `static int shortestSigned(int[] values, long target) {
    if (target <= 0) throw new IllegalArgumentException();
    long[] prefix = new long[values.length + 1];
    for (int i = 0; i < values.length; i++) prefix[i + 1] = prefix[i] + values[i];
    Deque<Integer> starts = new ArrayDeque<>();
    int best = values.length + 1;
    for (int end = 0; end < prefix.length; end++) {
        while (!starts.isEmpty() && prefix[end] - prefix[starts.peekFirst()] >= target) {
            best = Math.min(best, end - starts.removeFirst());
        }
        while (!starts.isEmpty() && prefix[end] <= prefix[starts.peekLast()]) starts.removeLast();
        starts.addLast(end);
    }
    return best <= values.length ? best : 0;
}`
  })
}];
export default makeGuide({
  patternId: 'monotonic-stack-deque',
  goal: 'Discard a candidate only after proving another candidate makes it unnecessary.',
  overview: {
    when: 'Use monotonic candidates for nearest greater/smaller relationships, moving extrema or certain prefix-boundary problems.',
    think: 'Define eligibility, dominance, strictness and expiration separately. Explain what each end of the deque means.',
    why: 'An amortized argument counts each candidate’s insertion and removal once, even when one iteration pops many items.',
    fails: 'A monotonic structure is not a generic replacement for every stack or window. Duplicate values, expired indices and changed objectives require their own rules.',
    baseline: 'Scanning for each answer can take O(n²) or O(nk). Safe dominance removal avoids repeating comparisons; it must not discard a still-useful candidate.'
  },
  terms: [{
    term: 'Dominated candidate',
    meaning: 'A candidate that another eligible candidate makes unnecessary for all relevant future answers.'
  }, {
    term: 'Amortized analysis',
    meaning: 'Bound total work across the sequence, rather than calling every individual iteration constant time.'
  }],
  subpatterns,
  partial: {
    question: 'Why may an older weaker window-maximum candidate be removed?',
    options: ['It is old', 'A later no-smaller value is at least as useful and expires no earlier'],
    answer: 1,
    explanation: 'Age alone is insufficient. Both value dominance and future eligibility justify the removal.'
  },
  practice: [practice('neetcode-150', 'stack', 'daily-temperatures', 'Daily Temperatures — nearest greater'), practice('neetcode-150', 'stack', 'largest-rectangle-in-histogram', 'Histogram — boundary widths'), practice('neetcode-150', 'sliding-window', 'sliding-window-maximum', 'Window Maximum — expiration')],
  sources: [sources.monotonic, sources.windowQueue, sources.histogram, sources.negativeWindow],
  tasks: [{
    prompt: 'Assumption: [3, 3, 5]. For each position return the first later strictly greater position, or -1.',
    constraints: ['Equal is not greater.', 'Return positions, not values.'],
    hints: ['The two 3s do not answer each other.', 'A later equal candidate can replace an older one for future comparisons.'],
    answer: {
      explanation: '[2, 2, -1]. A monotonic scan or a direct rightward scan works, with different total costs.',
      rubric: ['I used strict comparison.', 'I returned indices.', 'I justified any removed candidate.'],
      next: 'Change eligibility by moving a window boundary.'
    }
  }, {
    prompt: 'Assumption: [9, 2, 4], consecutive block length 2. Return each maximum.',
    constraints: ['Only current-window positions are eligible.', 'Values may repeat in other inputs.'],
    hints: ['The first maximum is 9.', 'The 9 is absent from the second block.'],
    answer: {
      explanation: '[9, 4]. A data structure must expire the old index; keeping the largest value ever seen is incorrect.',
      rubric: ['I expired old positions.', 'I handled ties explicitly.', 'I bounded total deque work.'],
      next: 'Try a signed-sum condition where ordinary shrinking fails.'
    }
  }, {
    prompt: 'Assumption: [1, -1, 6], target sum at least 6. Return the shortest non-empty range length.',
    constraints: ['Negative values are allowed.', 'Explain a valid method, not just a pattern name.'],
    hints: ['The final item alone qualifies.', 'Compare cumulative-sum boundaries and whether an older start can still beat a later one.'],
    answer: {
      explanation: 'Length 1. Full enumeration or correctly maintained prefix/deque candidates work. The standard nonnegative sum-window rule is unsafe here.',
      rubric: ['I found the one-item answer.', 'I justified boundary dominance.', 'I separated this method from ordinary sum shrinking.'],
      next: 'Use monotonic candidates only after defining the objective and eligibility.'
    }
  }]
});

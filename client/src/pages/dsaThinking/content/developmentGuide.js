// Original development example for the shared format, not released curriculum.
// Loaded only by development routes. Java and all example arithmetic are checked
// by docs/content/checks/dsa-guide-check.cjs before this fixture is used.
const guide = {
  id: 'dsa-guide-inward-pointers',
  patternId: 'inward-pointers',
  version: 'development-dsa-pair-v1',
  status: 'development',
  title: 'Two pointers moving towards each other',
  goal: 'Use the order in a sorted array to rule out pairs safely.',
  prerequisites: ['foundations', 'sorting-selection'],
  terms: [
    { term: 'Pointer', meaning: 'Here, an index that marks a position in the array.' },
    { term: 'Invariant', meaning: 'A statement that stays true before and after each step.' },
    { term: 'Non-decreasing order', meaning: 'Each value is at least as large as the one before it. Equal neighbours are allowed.' },
    { term: 'Zero-based position', meaning: 'Count positions from 0, so the first value is at position 0.' },
  ],
  reasoning: [
    { title: 'When to use it', text: 'Consider this approach when the array is sorted in non-decreasing order and you need two distinct positions with a target sum. Equal values are allowed. A problem mentioning a pair is not enough: check the ordering and other rules first.' },
    { title: 'How to think', text: 'Start with the smallest and largest remaining values. If their sum is too small, ask whether keeping the smaller value could help. If the sum is too large, ask the same question about the larger value.' },
    { title: 'Why it works', text: 'If the sum is too small, pairing the left value with any earlier right position gives no larger sum. We can discard that left position. If the sum is too large, pairing the right value with any later left position gives no smaller sum. We can discard that right position. Invariant: every pair not yet ruled out is inside the remaining interval.' },
    { title: 'When it fails', text: 'These pair-sum moves rely on sorted order. On an unsorted array, removing one end may discard the answer. Sorting is an option, but if the task asks for original positions, you must preserve those positions. A hash map or checking every pair may also be valid, depending on the constraints.' },
  ],
  baseline: 'A direct approach checks every distinct pair. Its worst-case time complexity is O(n²): the number of checks grows with the square of the array length. The ordered approach below takes O(n), or linear time, because each move reduces the remaining interval. Both use O(1), or constant extra space. Here, n is the array length. The input must already be sorted; sorting it first has its own cost.',
  example: {
    title: 'Find two positions with a sum of 11',
    prompt: 'Assumption: values = [1, 3, 5, 8, 12], target = 11. Return zero-based positions. Use two different positions, or return an empty array if no pair exists. The input is non-null and sorted in non-decreasing order.',
    values: [1, 3, 5, 8, 12],
    target: 11,
    trace: {
      columns: ['Left position', 'Right position', 'Sum', 'Decision'],
      steps: [
        { cells: ['0', '4', '1 + 12 = 13', 'Move right leftwards'], focus: [0, 4], explanation: '13 is greater than 11. Even the smallest remaining value is too large a partner for 12, so discard position 4.' },
        { cells: ['0', '3', '1 + 8 = 9', 'Move left rightwards'], focus: [0, 3], explanation: '9 is less than 11. Even the largest remaining value is too small a partner for 1, so discard position 0.' },
        { cells: ['1', '3', '3 + 8 = 11', 'Return [1, 3]'], focus: [1, 3], explanation: 'The sum equals the target. Positions 1 and 3 are different, so this pair is valid.' },
      ],
    },
    code: `static int[] findPair(int[] values, long target) {
    int left = 0;
    int right = values.length - 1;

    while (left < right) {
        // Widen before adding, so two int values cannot overflow the sum.
        long sum = (long) values[left] + values[right];
        if (sum == target) {
            return new int[] { left, right };
        }
        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    return new int[0];
}`,
    codeNote: 'Java 21. Cast before addition: assigning an already-overflowed int sum to long would be too late. The method does not sort or change the input. Empty or single-item arrays return no pair.',
  },
  partial: {
    question: 'After comparing 1 + 12 = 13 with target 11, which move is justified?',
    options: ['Move left rightwards', 'Move right leftwards', 'Move both pointers without checking', 'Return the same position twice'],
    answer: 1,
    explanation: 'Move right leftwards. Every other remaining partner for 12 is at least 1, so every such sum is at least 13. This is a reasoning-choice check, not a test of your Java implementation.',
  },
  practice: [
    { sheet: 'neetcode-150', topic: 'two-pointers', ref: { kind: 'problem', id: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' }, label: 'Two Sum II — read its own index and output rules' },
    { sheet: 'blind-75', topic: 'two-pointers', ref: { kind: 'problem', id: 'https://leetcode.com/problems/valid-palindrome/' }, label: 'Valid Palindrome — compare a different use of inward movement' },
  ],
  sources: [
    { title: 'USACO Guide: Two Pointers', url: 'https://usaco.guide/silver/two-pointers' },
    { title: 'Java 21: numeric promotion', url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6' },
  ],
  tasks: [
    {
      id: 'dev-dsa-check-001', version: '1', title: 'Find two positions',
      prompt: 'Assumption: values = [0, 2, 2, 6, 9] and target = 4. Return two distinct zero-based positions whose values add to the target, or no pair if none exists. Zero-based means the first position is 0.',
      constraints: ['The array is non-null and sorted in non-decreasing order: values never get smaller from left to right.', 'Repeated values are allowed, but you cannot use the same position twice.', 'Explain why your approach works and give its time and extra-space costs.'],
      hints: [
        { title: 'Clarify the output', text: 'Positions and values are different. Two equal values can still come from different positions.' },
        { title: 'Notice a useful condition', text: 'The values are already in order. Ask how that order could rule out some pairs.' },
        { title: 'Choose what to track', text: 'Try marking the smallest and largest positions still under consideration.' },
        { title: 'Choose a safe move', text: 'If the marked sum is too large, can keeping the larger value help? Explain before moving.' },
        { title: 'Trace a move', text: '0 + 9 = 9 is too large for target 4. Removing the position containing 9 is safe in this sorted input.' },
      ],
      answer: {
        explanation: 'One valid answer is positions [1, 2]: 2 + 2 = 4. A sorted inward scan works. Checking every pair or using a hash map can also be correct; state their costs rather than treating a different method as wrong.',
        rubric: ['I used two different positions and returned positions, not values.', 'My reasoning handles repeated values and the no-pair case.', 'I can explain why every discarded candidate is safe to discard.', 'My time and extra-space costs match the method I actually used.'],
        next: 'Try the changed-condition task. Do not assume the same movement rule still applies.',
      },
    },
    {
      id: 'dev-dsa-check-002', version: '1', title: 'Check a changed condition',
      prompt: 'Assumption: values = [5, 1, 4, 7] and target = 8. Return two distinct original zero-based positions whose values add to the target, or no pair if none exists. Zero-based means the first position is 0.',
      constraints: ['The array is non-null. It is not sorted.', 'The output must refer to original positions.', 'Explain your approach and one tempting rule that would be unsafe here.'],
      hints: [
        { title: 'Clarify the condition', text: 'The order guarantee has changed. Original positions still matter.' },
        { title: 'Test a proposal', text: 'Trace your proposed rule on this exact input before trusting it.' },
        { title: 'Keep the needed information', text: 'Checking all pairs is a valid baseline. A map of earlier values can retain their original positions.' },
      ],
      answer: {
        explanation: 'Positions [1, 3] give 1 + 7 = 8. Blindly comparing the two ends misses that pair: 5 + 7 = 12, then 5 + 4 = 9, then 5 + 1 = 6, and the positions meet. Valid alternatives include checking every pair, a hash map with earlier positions, or sorting value/position pairs while preserving the original positions.',
        rubric: ['My output uses the original positions [1, 3], in either order.', 'I did not assume the array was sorted.', 'I can show why an unsafe discard rule misses the answer.', 'I explained the correctness and costs of my chosen valid alternative.'],
        next: 'Compare which assumption changed. Reuse reasoning only after checking its conditions.',
      },
    },
  ],
};

export default guide;

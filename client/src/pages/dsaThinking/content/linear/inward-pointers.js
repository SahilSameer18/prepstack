import original from '../developmentGuide.js';
import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'sorted-pair',
  title: 'Eliminate impossible partners in sorted order',
  when: 'Find two distinct positions with a target sum in a sorted array.',
  think: 'Compare the smallest and largest remaining values, then justify discarding one entire position.',
  why: 'A sum that is too small rules out the left value with every remaining partner; a sum too large similarly rules out the right value.',
  fails: 'Unsorted [5, 1, 4, 7], target 8, breaks these discard rules even though positions [1, 3] give an answer.',
  costs: 'O(n) time and O(1) extra space for already-sorted input. Sorting changes both cost and original-position handling.',
  example: {
    ...original.example,
    expected: '[1, 3]'
  }
}, {
  id: 'symmetric-ends',
  title: 'Compare symmetric positions',
  when: 'A condition directly relates the first and last remaining items, as in an exact palindrome check.',
  think: 'Compare the two ends. A mismatch decides failure; a match leaves a smaller interval.',
  why: 'All outer pairs already checked match. Shrinking the interval eventually checks every required pair.',
  fails: 'This example compares exact characters: Aa is not a palindrome under that contract. Ignoring case or punctuation requires explicit preprocessing rules.',
  costs: 'O(n) time, O(1) space. These palindrome moves do not require sorted characters.',
  example: example({
    title: 'Check mirrored characters',
    input: 'ASCII string abba; compare exact characters.',
    values: ['a', 'b', 'b', 'a'],
    expected: 'true',
    columns: ['Ends', 'Comparison'],
    steps: [step(['0 and 3', 'a equals a'], [0, 3], 'The outer pair matches.'), step(['1 and 2', 'b equals b'], [1, 2], 'The remaining pair matches too.')],
    code: `static boolean exactPalindrome(String text) {
    int left = 0, right = text.length() - 1;
    while (left < right) {
        if (text.charAt(left) != text.charAt(right)) return false;
        left++;
        right--;
    }
    return true;
}`,
    note: 'Exact ASCII-character contract. Java char indexes UTF-16 code units; Unicode code points or grapheme clusters need a different representation and explicit normalization rules.'
  })
}, {
  id: 'anchor-and-pair',
  title: 'Fix one value, then solve the remaining pair',
  when: 'Find distinct value triples with a target sum; a sorted pair scan can handle the remaining two choices.',
  think: 'Sort a copy. Fix each first value, scan the suffix and skip duplicate values after a successful triple.',
  why: 'Every sorted triple has a first position. The suffix scan covers its remaining pair, while duplicate skipping prevents repeated value triples.',
  fails: 'This returns value triples, not original positions. Repeated values may be needed: [-2, 1, 1] is valid and must not be removed by converting input to a set.',
  costs: 'O(n²) time after sorting; O(n) copied input plus output storage. Sum in long to avoid int overflow.',
  example: example({
    title: 'Find unique zero-sum triples',
    input: '[-2, 0, 1, 1, 2]. Return unique sorted value triples summing to zero.',
    values: [-2, 0, 1, 1, 2],
    expected: '[[-2, 0, 2], [-2, 1, 1]]',
    columns: ['Anchor', 'Pair', 'Result'],
    steps: [step(['-2', '0 + 2', '[-2, 0, 2]'], [0, 1, 4], 'The pair supplies the needed 2.'), step(['-2', '1 + 1', '[-2, 1, 1]'], [0, 2, 3], 'Two distinct positions may have equal values.')],
    code: `static List<List<Integer>> zeroTriples(int[] input) {
    int[] values = input.clone();
    Arrays.sort(values);
    List<List<Integer>> result = new ArrayList<>();
    for (int anchor = 0; anchor + 2 < values.length; anchor++) {
        if (anchor > 0 && values[anchor] == values[anchor - 1]) continue;
        int left = anchor + 1, right = values.length - 1;
        while (left < right) {
            long sum = (long) values[anchor] + values[left] + values[right];
            if (sum < 0) left++;
            else if (sum > 0) right--;
            else {
                result.add(List.of(values[anchor], values[left], values[right]));
                int oldLeft = values[left], oldRight = values[right];
                while (left < right && values[left] == oldLeft) left++;
                while (left < right && values[right] == oldRight) right--;
            }
        }
    }
    return result;
}`
  })
}, {
  id: 'limiting-wall',
  title: 'Move the wall that limits the area',
  when: 'Choose two nonnegative vertical heights. Area is their distance times the shorter height.',
  think: 'Start with the widest pair. Record its area, then move a shorter endpoint inward.',
  why: 'Keeping that shorter wall while reducing width cannot improve its current area. Every pair removed by this move is therefore safe to discard.',
  fails: 'Moving the taller wall has no such proof. This is a container between two positions, not the total water trapped above all positions. Sorting changes distances.',
  costs: 'O(n) time and O(1) extra space. Multiply in long. Empty or single-height input has area 0.',
  example: example({
    title: 'The shorter wall limits the pair',
    input: '[2, 5, 1, 4], nonnegative heights at unit-spaced positions.',
    values: [2, 5, 1, 4],
    expected: '8',
    columns: ['Pair', 'Area', 'Safe move'],
    steps: [step(['0, 3', '3 × 2 = 6', 'Move left'], [0, 3], 'No narrower pair keeping height 2 can beat 6.'), step(['1, 3', '2 × 4 = 8', 'Move right'], [1, 3], 'Height 4 now limits the area.')],
    code: `static long containerArea(int[] heights) {
    int left = 0, right = heights.length - 1;
    long best = 0;
    while (left < right) {
        best = Math.max(best, (long) (right - left) * Math.min(heights[left], heights[right]));
        if (heights[left] <= heights[right]) left++;
        else right--;
    }
    return best;
}`
  })
}, {
  id: 'side-bounded-water',
  title: 'Settle water from the smaller known boundary',
  when: 'Find total trapped water above nonnegative unit-width heights.',
  think: 'Keep the highest processed wall on each side. Settle the side with the smaller known maximum, then move inward.',
  why: 'If leftMax is no larger than rightMax, a right wall already reaches leftMax. The current left position can hold max(0, leftMax - height) regardless of unseen inner walls. The right case is symmetric.',
  fails: 'Using just the next neighbour misses distant walls. Adding container areas double-counts water. Negative heights and unequal widths need a different contract.',
  costs: 'O(n) time and O(1) extra space. Use long for total water; empty input returns 0.',
  example: example({
    title: 'A known opposite wall is enough',
    input: '[3, 0, 2, 0, 4], nonnegative unit-width heights.',
    values: [3, 0, 2, 0, 4],
    expected: '7',
    columns: ['Position', 'Left bound', 'Water'],
    steps: [step(['1', '3', '3 - 0 = 3'], [0, 1, 4], 'The right wall is at least 3 high.'), step(['2', '3', '3 - 2 = 1'], [0, 2, 4], 'The same bound settles this position.'), step(['3', '3', '3 - 0 = 3'], [0, 3, 4], 'Total water is 3 + 1 + 3 = 7.')],
    code: `static long trappedWater(int[] heights) {
    int left = 0, right = heights.length - 1;
    int leftMax = 0, rightMax = 0;
    long water = 0;
    while (left <= right) {
        if (leftMax <= rightMax) {
            leftMax = Math.max(leftMax, heights[left]);
            water += leftMax - heights[left++];
        } else {
            rightMax = Math.max(rightMax, heights[right]);
            water += rightMax - heights[right--];
        }
    }
    return water;
}`
  })
}];
export default makeGuide({
  patternId: 'inward-pointers',
  goal: original.goal,
  overview: {
    when: original.reasoning[0].text,
    think: original.reasoning[1].text,
    why: original.reasoning[2].text,
    fails: original.reasoning[3].text,
    baseline: original.baseline
  },
  terms: original.terms,
  subpatterns,
  partial: original.partial,
  practice: [...original.practice, practice('neetcode-150', 'two-pointers', '3sum', '3Sum — anchor and suffix scan')],
  sources: [sources.container, sources.water, sources.pointers, sources.arrays, sources.numeric],
  tasks: [...original.tasks, {
    prompt: 'Assumption: ordered parcel weights [-4, -1, 3, 6], target 2. Return two different zero-based positions.',
    constraints: ['Negative values are allowed; order is non-decreasing.', 'Explain whether negativity itself invalidates your method.'],
    hints: ['The values at the ends add to 2.', 'The relevant condition is sorted order, not positivity.'],
    answer: {
      explanation: '[0, 3] gives -4 + 6 = 2. Sorted pair elimination still works with negative values. Checking pairs or earlier-value lookup are valid alternatives.',
      rubric: ['I used two distinct positions.', 'I distinguished ordering from positivity.', 'I justified costs and safe moves.'],
      next: 'For symmetry tasks, derive the moves again rather than copying a sum rule.'
    }
  }]
});

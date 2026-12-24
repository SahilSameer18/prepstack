import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'xor-paired-counts',
  title: 'Cancel pairs only under the exact multiplicity contract',
  when: 'Exactly one int occurs once and every other value occurs exactly twice.',
  think: 'XOR every value. Equal values cancel and zero leaves a value unchanged.',
  why: 'XOR is associative and commutative; pair cancellation leaves the single unmatched bit pattern.',
  fails: 'Two unmatched values produce their XOR, not both values. This does not identify a majority or validate the promised frequencies.',
  costs: 'O(n) fixed-width operations and O(1) space. Nonempty input with the stated frequency promise; no mutation.',
  example: example({
    title: 'Cancellation depends on counts',
    input: '[4, -2, 4]. Exactly one value is unpaired.',
    values: [4, -2, 4],
    columns: ['Processed', 'XOR meaning'],
    steps: [step(['All values', '4 XOR 4 XOR -2'], [0, 2], 'Order can be regrouped.'), step(['Pairs cancel', '-2'], [1], 'The remaining int bit pattern is -2.')],
    expected: '-2',
    code: `static int unpairedValue(int[] values) {
    int result = 0;
    for (int value : values) result ^= value;
    return result;
}`
  })
}, {
  id: 'fixed-width-one-bits',
  title: 'Count set bits under Java’s fixed width',
  when: 'Count one bits in an int’s 32-bit two’s-complement representation.',
  think: 'Clear the lowest remaining one bit with value & (value - 1). Stop when the pattern becomes zero.',
  why: 'Subtracting one flips the lowest one to zero and lower zeros to ones; AND removes exactly that one bit.',
  fails: 'A loop while value > 0 misses negative int patterns. Java shifts mask their distance: 1 << 32 is the same int shift as 1 << 0.',
  costs: 'O(number of one bits), at most 32 iterations, and O(1) space. Wrapping int subtraction here follows the deliberate bit-pattern operation.',
  example: example({
    title: 'Signed value and bit count are different meanings',
    input: 'int value -1, represented by 32 one bits.',
    values: ['111…111 (32 bits)'],
    columns: ['Pattern', 'One bits'],
    steps: [step(['-1 as int', '32'], [0], 'Negative numeric sign does not mean no one bits.')],
    expected: '32',
    code: `static int oneBits(int value) {
    int count = 0;
    while (value != 0) { value &= value-1; count++; }
    return count;
}`
  })
}, {
  id: 'bounded-subset-masks',
  title: 'Map each flag to one input position',
  when: 'Enumerate subsets of a small array; each bit records one selected position.',
  think: 'For n positions, enumerate masks 0 through 2ⁿ−1. Test bit i to decide whether position i appears.',
  why: 'Every include/exclude decision vector has exactly one bit pattern. Mask zero represents the empty selection.',
  fails: 'n beyond the supported width wraps Java shifts. Even a valid width can create impractical exponential output; repeated values still represent different positions.',
  costs: 'O(n×2ⁿ) time/output and O(n) working output per subset. Explicit cap n ≤ 20; practical output limits may need a smaller cap.',
  example: example({
    title: 'Flags name positions, not values',
    input: 'Values [6,9], mask order 0,1,2,3.',
    values: [6, 9],
    columns: ['Mask', 'Selected values'],
    steps: [step(['00', '[]'], [], 'The empty subset.'), step(['01', '[6]'], [0], 'Bit 0 selects original position 0.'), step(['11', '[6,9]'], [0, 1], 'Both positions selected.')],
    expected: '[[], [6], [9], [6, 9]]',
    code: `static List<List<Integer>> maskSubsets(int[] values) {
    if (values.length > 20) throw new IllegalArgumentException();
    List<List<Integer>> result = new ArrayList<>();
    for (int mask = 0; mask < (1 << values.length); mask++) {
        List<Integer> subset = new ArrayList<>();
        for (int i = 0; i < values.length; i++) if ((mask & (1 << i)) != 0) subset.add(values[i]);
        result.add(subset);
    }
    return result;
}`
  })
}];
export default makeGuide({
  patternId: 'bits',
  goal: 'Define every bit’s meaning and Java’s width before using a bit trick.',
  overview: {
    when: 'A bounded flag set or exact bitwise counting property fits the input contract.',
    think: 'Specify position-to-bit mapping, signed representation, shift operand type and feasible state count.',
    why: 'Each operation preserves an explicit set representation or algebraic identity under its assumptions.',
    fails: 'XOR cannot replace an arbitrary frequency map. A long assignment does not widen an earlier int shift; 1L << k changes the left operand, but shift distance still wraps modulo 64.'
  },
  baseline: 'Sets, boolean arrays and frequency maps are valid readable alternatives. Use bit operations where their constraints and benefits are clear.',
  terms: [{
    term: 'Bit mask',
    meaning: 'A fixed-width pattern where chosen bits represent flags or positions.'
  }, {
    term: 'XOR',
    meaning: 'Exclusive OR: each output bit is one when its two input bits differ.'
  }],
  subpatterns,
  partial: {
    question: 'Does assigning 1 << 40 to long make the shift a 64-bit operation?',
    options: ['Yes', 'No; the left operand was still an int'],
    answer: 1,
    explanation: 'Use a long left operand when required and validate the shift range; assignment happens after the shift.'
  },
  practice: [practice('neetcode-150', 'bit-manipulation', 'single-number', 'Single Number — exact counts'), practice('neetcode-150', 'bit-manipulation', 'number-of-1-bits', 'One Bits — signed width')],
  sources: [sources.bits, sources.integers],
  tasks: [{
    prompt: 'Assumption: [8, 3, 8], exactly one singleton and all other values occur twice. Find the singleton.',
    constraints: ['Use int bit patterns.', 'The frequency promise is given.'],
    hints: ['The equal 8s cancel under XOR.', 'A frequency map is also valid.'],
    answer: {
      explanation: '3. The result relies on the exact pair-count promise.',
      rubric: ['I stated the frequency assumption.', 'I explained cancellation.', 'I accepted a map alternative.'],
      next: 'Remove the uniqueness promise.'
    }
  }, {
    prompt: 'Assumption: values [2, 5] both occur once. Does XOR recover both values separately?',
    constraints: ['No other values exist.', 'Ask what the simple all-values XOR returns.'],
    hints: ['The output is one int.', '2 XOR 5 equals 7.'],
    answer: {
      explanation: 'No. It returns 7, which is neither a list of both values nor evidence that 7 occurred. A different method/contract is needed.',
      rubric: ['I detected the changed counts.', 'I distinguished a bit result from observed input.', 'I did not reuse a singleton proof.'],
      next: 'Check signed representation.'
    }
  }, {
    prompt: 'Assumption: Java int value -1. How many one bits does its 32-bit representation contain?',
    constraints: ['Count bits, not decimal digits.', 'Use Java int width.'],
    hints: ['Two’s complement -1 has every bit set.', 'There are 32 positions.'],
    answer: {
      explanation: '32. Integer.bitCount(-1) or clearing one set bit at a time confirms it.',
      rubric: ['I named the width.', 'I handled a negative numeric value.', 'I avoided a value > 0 stopping condition.'],
      next: 'Keep exponential subset counts separate from bit-operation cost.'
    }
  }]
});

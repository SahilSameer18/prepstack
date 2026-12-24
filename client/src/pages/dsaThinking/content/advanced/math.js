import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'remainder-gcd',
  title: 'Preserve common divisors while shrinking the remainder',
  when: 'Find the nonnegative greatest common divisor of two int values.',
  think: 'Widen before absolute value, then replace (a,b) by (b,a mod b) until b is zero.',
  why: 'A number divides both a and b exactly when it divides b and the remainder. The nonnegative second argument decreases.',
  fails: 'Math.abs(Integer.MIN_VALUE) still overflows as int. This contract defines gcd(0,0)=0; domain conventions must be stated.',
  costs: 'O(log(max(|a|,|b|)+1)) remainder operations and O(1) space for fixed-width inputs.',
  example: example({
    title: 'The invariant is the divisor set',
    input: 'Values 18 and 12.',
    values: [18, 12],
    columns: ['a,b', 'Remainder'],
    steps: [step(['18,12', '6'], [0, 1], 'Replace with 12,6.'), step(['12,6', '0'], [1], 'Return 6.')],
    expected: '6',
    code: `static long intGcd(int x, int y) {
    long a = Math.abs((long) x), b = Math.abs((long) y);
    while (b != 0) { long remainder = a%b; a = b; b = remainder; }
    return a;
}`
  })
}, {
  id: 'exact-choice-count',
  title: 'Count choices without counting their orders',
  when: 'Choose k distinct positions from n, where selection order does not matter.',
  think: 'Use C(n,k)=C(n,n−k). Build the exact multiplicative count with BigInteger, dividing at each justified integer step.',
  why: 'The product counts ordered selections and divides out the permutations of the chosen positions; the recurrence remains integral at every step.',
  fails: 'nᵏ counts ordered choices with reuse, a different contract. Fixed-width intermediate products can overflow even when a final result seems manageable.',
  costs: 'O(min(k,n−k)) BigInteger multiplication/division operations; bit costs depend on result size. n ≥ 0, 0 ≤ k ≤ n; empty choice count is 1.',
  example: example({
    title: 'Order changes the answer',
    input: 'Choose 2 positions from 4, without replacement and without order.',
    values: [0, 1, 2, 3],
    columns: ['Calculation', 'Count'],
    steps: [step(['4 × 3 / 2', '6'], [0, 1, 2, 3], 'Each unordered pair had two orderings.')],
    expected: '6',
    code: `static BigInteger chooseCount(int n, int k) {
    if (n < 0 || k < 0 || k > n) throw new IllegalArgumentException();
    k = Math.min(k,n-k); BigInteger result = BigInteger.ONE;
    for (int i = 1; i <= k; i++) result = result.multiply(BigInteger.valueOf((long) n-k+i)).divide(BigInteger.valueOf(i));
    return result;
}`
  })
}, {
  id: 'exact-turn-orientation',
  title: 'Use an exact cross-product sign for a turn',
  when: 'Classify the orientation of three points with int coordinates.',
  think: 'Subtract after widening. Compute (B−A)x(C−A) exactly; its sign distinguishes counterclockwise, clockwise and collinear.',
  why: 'The signed doubled area is positive for one turn direction and negative for the other under ordinary Cartesian coordinates.',
  fails: 'Large int-coordinate differences can overflow even a long cross-product subtraction. Screen coordinates with downward y reverse visual clockwise intuition. Collinear does not alone prove a point lies on a segment.',
  costs: 'A constant number of BigInteger operations for these fixed-width coordinates; O(1) bounded-size auxiliary storage. Returns -1,0,1.',
  example: example({
    title: 'Direction comes from the sign, not floating rounding',
    input: 'Cartesian A=(0,0), B=(2,0), C=(1,3).',
    values: ['(0,0)', '(2,0)', '(1,3)'],
    columns: ['Cross product', 'Sign'],
    steps: [step(['2 × 3 - 0 × 1 = 6', '1: counterclockwise'], [0, 1, 2], 'A positive exact area gives the turn.')],
    expected: '1',
    code: `static int turnSign(int ax, int ay, int bx, int by, int cx, int cy) {
    BigInteger abx = BigInteger.valueOf((long) bx-ax), aby = BigInteger.valueOf((long) by-ay);
    BigInteger acx = BigInteger.valueOf((long) cx-ax), acy = BigInteger.valueOf((long) cy-ay);
    return abx.multiply(acy).subtract(aby.multiply(acx)).signum();
}`
  })
}];
export default makeGuide({
  patternId: 'math',
  goal: 'Derive the relationship and numeric bounds before replacing a loop with a formula.',
  overview: {
    when: 'A problem depends on divisibility, exact counts or geometric relationships.',
    think: 'Define what is counted, whether order/reuse matters, coordinate conventions, zero cases and intermediate numeric size.',
    why: 'A justified identity preserves the original question while reducing repeated work. Small enumerations help check its conditions.',
    fails: 'A formula for a nearby contract is still wrong. Overflow, division rounding and degenerate inputs can invalidate otherwise sound reasoning.'
  },
  baseline: 'Enumerate small counts or inspect exact coordinate arithmetic. Use standard libraries and simple references to verify results; do not infer a general proof from a few examples.',
  terms: [{
    term: 'GCD',
    meaning: 'Greatest common divisor: the largest positive common divisor, with zero conventions stated separately.'
  }, {
    term: 'Combination',
    meaning: 'A selection where order does not distinguish answers.'
  }],
  subpatterns,
  partial: {
    question: 'Does 4² count unordered pairs of distinct positions among four?',
    options: ['Yes', 'No; it includes order and repeated positions'],
    answer: 1,
    explanation: 'The required count is C(4,2)=6, not 16 ordered pairs with reuse.'
  },
  practice: [practice('neetcode-150', 'math-geometry', 'rotate-image', 'Rotate Image — coordinate reasoning')],
  sources: [sources.gcd, sources.counting, sources.geometry, sources.bits],
  tasks: [{
    prompt: 'Assumption: find the nonnegative GCD of 24 and 18.',
    constraints: ['Use common divisors.', 'Return a numeric value, not the number of divisors.'],
    hints: ['24 mod 18 is 6.', '18 mod 6 is 0.'],
    answer: {
      explanation: '6. Replacing a pair by divisor and remainder preserves its common divisors.',
      rubric: ['I justified the remainder step.', 'I stated zero conventions.', 'I widened before absolute value.'],
      next: 'Check ordered versus unordered counts.'
    }
  }, {
    prompt: 'Assumption: choose two distinct students from five. Selection order does not matter. How many pairs exist?',
    constraints: ['No student selected twice.', 'A,B and B,A are the same pair.'],
    hints: ['Ordered distinct choices give 5×4.', 'Each unordered pair was counted twice.'],
    answer: {
      explanation: '10, because 5×4/2 = 10. Counting 25 would also allow repeated selection and keep order.',
      rubric: ['I excluded reuse.', 'I removed order duplicates.', 'I chose an adequate numeric representation.'],
      next: 'Check a geometric degenerate case.'
    }
  }, {
    prompt: 'Assumption: Cartesian points A=(0,0), B=(1,1), C=(2,2). What is their turn sign?',
    constraints: ['Return -1,0,1 from exact cross product.', 'Do not infer segment membership from this alone.'],
    hints: ['Both direction vectors lie on one line.', '1×2 - 1×2 equals zero.'],
    answer: {
      explanation: '0: collinear. An additional coordinate-range check would be needed for a point-on-segment question.',
      rubric: ['I handled collinearity.', 'I used exact arithmetic.', 'I separated line and segment conditions.'],
      next: 'Keep each identity tied to its exact contract.'
    }
  }]
});

import { example, step, makeGuide, practice, sources } from "./authoring.js";
const subpatterns = [{
  id: "recursive-contract",
  title: "Give one call a precise return meaning",
  when: "A suffix answer can solve the current problem.",
  think: "Define sumFrom(i) as the sum from i to the end. The empty suffix returns zero.",
  why: "The current value plus the smaller suffix covers every remaining value once. The index strictly increases.",
  fails: "A base case without progress can still recurse forever. Java does not guarantee tail-call elimination; a long list of calls can exhaust its stack.",
  costs: "O(n) time and O(n) call-stack space. Use a loop for deep arrays.",
  example: example({
    title: "Return through the waiting calls",
    input: "[2, -1, 4], start at position 0; a small call depth is assumed.",
    values: [2, -1, 4],
    columns: ["Call", "Returned sum"],
    steps: [step(["sumFrom(3)", "0"], [], "The empty suffix is the base case."), step(["sumFrom(2)", "4 + 0 = 4"], [2], "Return to the waiting caller."), step(["sumFrom(0)", "2 + (-1 + 4) = 5"], [0, 1, 2], "Each value contributes once.")],
    expected: "5",
    code: `static long sumFrom(int[] values, int i) {
    if (i == values.length) return 0;
    return values[i] + sumFrom(values, i + 1);
}`
  })
}, {
  id: "divide-shrinking-region",
  title: "Split a non-empty region into smaller regions",
  when: "Independent halves can supply a summary, such as a maximum.",
  think: "Use a half-open non-empty interval. Stop at one value; combine the two smaller maxima.",
  why: "Both halves partition the original region and are strictly smaller. Their larger maximum is the original maximum.",
  fails: "Passing an empty interval into a one-item base case never reaches that base. Division alone does not make total work logarithmic: both halves are explored.",
  costs: "O(n) time and O(log n) stack depth for balanced splitting. Requires 0 ≤ low < high ≤ length.",
  example: example({
    title: "Count work as well as depth",
    input: "[3, 8, 1, 6], region [0, 4).",
    values: [3, 8, 1, 6],
    columns: ["Region", "Maximum"],
    steps: [step(["[0, 2)", "8"], [0, 1], "The left half returns a value, not an index."), step(["[2, 4)", "6"], [2, 3], "The right half is also explored."), step(["[0, 4)", "max(8, 6) = 8"], [1], "Combine the summaries.")],
    expected: "8",
    code: `static int rangeMaximum(int[] values, int low, int high) {
    if (high - low == 1) return values[low];
    int middle = low + (high - low) / 2;
    return Math.max(rangeMaximum(values, low, middle), rangeMaximum(values, middle, high));
}`
  })
}, {
  id: "reuse-one-half-result",
  title: "Reuse a returned half result",
  when: "An exact integer power has a nonnegative exponent and manageable output size.",
  think: "Compute the half power once, square it, then multiply by the base only for an odd exponent.",
  why: "For exponent 2k the result is half²; for 2k+1 it is half² times the base. Integer halving reaches zero.",
  fails: "Calling the same half twice repeats work. Negative exponents need a different result type. Exact large integers have nonconstant multiplication costs.",
  costs: "O(log exponent) BigInteger multiplication operations and call depth; time and stored bits depend on output size. This contract defines exponent 0, including 0⁰, as 1.",
  example: example({
    title: "An odd exponent has one extra factor",
    input: "base 3, exponent 5. Exact result; exponents are nonnegative.",
    values: [3, 5],
    columns: ["Call", "Return"],
    steps: [step(["power(3, 2)", "9"], [0], "Reuse power(3, 1)."), step(["power(3, 5)", "9 × 9 × 3 = 243"], [1], "Compute the half only once.")],
    expected: "243",
    code: `static BigInteger exactPower(int base, int exponent) {
    if (exponent < 0) throw new IllegalArgumentException();
    if (exponent == 0) return BigInteger.ONE;
    BigInteger half = exactPower(base, exponent / 2);
    BigInteger squared = half.multiply(half);
    return exponent % 2 == 0 ? squared : squared.multiply(BigInteger.valueOf(base));
}`
  })
}];
export default makeGuide({
  patternId: "recursion",
  goal: "Explain one call, its base case and its progress before following the whole call tree.",
  overview: {
    when: "A smaller instance has the same meaning and can help solve the current instance.",
    think: "Write the return contract, base case, smaller argument and combination step. Trace what waits in each call frame.",
    why: "If smaller calls meet their contract and terminate, the current combination can be justified from them.",
    fails: "Recursion is a control-flow tool, not automatic efficiency. Repeated states, deep stacks, shared mutations and invalid domains need separate decisions."
  },
  baseline: "Loops or an explicit stack are valid alternatives. Compare total calls and maximum simultaneous depth; they measure different costs.",
  terms: [{
    term: "Call frame",
    meaning: "The local variables and return point kept for one active function call."
  }, {
    term: "Base case",
    meaning: "An input answered without another recursive call."
  }],
  subpatterns,
  partial: {
    question: "A base case exists, but the argument never changes. Is termination proved?",
    options: ["Yes", "No; each recursive path must progress toward a base case"],
    answer: 1,
    explanation: "A stopping condition helps only if every recursive chain can reach it."
  },
  practice: [practice("neetcode-150", "trees", "maximum-depth-of-binary-tree", "Maximum Depth — define the recursive return")],
  sources: [sources.recursion, sources.dp],
  tasks: [{
    prompt: "Assumption: [4, -2, 3]. A call returns the sum of the suffix starting at i. What does the call at i = 1 return?",
    constraints: ["The empty suffix returns 0.", "Use the stated suffix meaning."],
    hints: ["Start at -2.", "Include the following 3."],
    answer: {
      explanation: "1, because -2 + 3 = 1. The call at i = 0 would return 5; do not mix their contracts.",
      rubric: ["I used the correct suffix.", "I stated a base case.", "I identified a smaller argument."],
      next: "Check a nonprogressing call."
    }
  }, {
    prompt: "Assumption: f(n) returns 0 at n = 0; otherwise it calls f(n). Starting with n = 2, does it terminate normally?",
    constraints: ["No other exit exists.", "Ignore external interruption."],
    hints: ["The argument stays 2.", "A written base case need not be reached."],
    answer: {
      explanation: "No. It repeats the same argument until the runtime fails or execution is interrupted. Calling f(n - 1) would be a different program.",
      rubric: ["I checked progress.", "I did not invent a return value.", "I mentioned stack exhaustion."],
      next: "Compare total work with depth."
    }
  }, {
    prompt: "Assumption: an exact-power method computes the half result once, squares it and handles an odd factor. Find 2 to exponent 6.",
    constraints: ["Exponent is nonnegative.", "Distinguish multiplication count from large-integer bit cost."],
    hints: ["The half exponent is 3.", "Square 8."],
    answer: {
      explanation: "64. Reusing the half gives logarithmically many multiplication operations; BigInteger operations still depend on operand size.",
      rubric: ["I reused one half.", "I handled exponent 0.", "I qualified arithmetic cost."],
      next: "Backtracking adds controlled changes and undo to recursive calls."
    }
  }]
});

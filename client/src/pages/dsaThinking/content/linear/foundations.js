import { example, makeGuide, practice, sources, step } from "./authoring.js";
const subpatterns = [{
  id: "output-contract",
  title: "Restate the output before choosing a method",
  when: "Check whether the output is a position, value, count or yes/no answer. These are different contracts.",
  think: "Write one legal output for a tiny input. Decide what happens when an answer is missing and whether positions start at 0.",
  why: "The output contract tells you when you may stop. A correct loop can still solve the wrong problem.",
  fails: "For [7, 7, 1], the first position of 7 is 0, but its count is 2. One does not answer the other.",
  costs: "O(n) worst-case time, O(1) extra space. An early return does not make the worst case constant.",
  example: example({
    title: "Find the first position",
    input: "values = [7, 7, 1], target = 7. Return the first matching position, or -1.",
    values: [7, 7, 1],
    expected: "0",
    columns: ["Position", "Question", "Decision"],
    steps: [step(["0", "Does 7 equal 7?", "Return 0"], [0], "The first value matches. Later matches do not change the first position.")],
    code: `static int firstMatch(int[] values, int target) {
    for (int position = 0; position < values.length; position++) {
        if (values[position] == target) return position;
    }
    return -1;
}`
  })
}, {
  id: "trace-state",
  title: "Trace what the state means",
  when: "Use a trace when the goal is clear but you are unsure how updates behave.",
  think: "Define count as the number of matches in the processed prefix: the part already visited.",
  why: "The count starts correct for an empty prefix. Each match adds one; a non-match leaves it unchanged.",
  fails: "Resetting count on a non-match loses earlier matches. For [7, 1, 7], the count must be 2, not 1.",
  costs: "O(n) time, O(1) extra space. Counting all matches requires visiting every position.",
  example: example({
    title: "Count every match",
    input: "values = [7, 1, 7], target = 7. Return the count.",
    values: [7, 1, 7],
    expected: "2",
    columns: ["Position", "Count"],
    steps: [step(["0", "1"], [0], "One match processed."), step(["1", "1"], [1], "The non-match does not erase it."), step(["2", "2"], [2], "Both matching positions are now counted.")],
    code: `static int countMatches(int[] values, int target) {
    int count = 0;
    for (int value : values) {
        if (value == target) count++;
    }
    return count;
}`
  })
}, {
  id: "boundaries-and-cost",
  title: "Check boundaries, numeric range and cost",
  when: "Check empty input, repeated values, missing answers and arithmetic limits before trusting a method.",
  think: "Predict results before running code. Choose the numeric type from the largest possible intermediate value, not just the sample.",
  why: "Overflow can make a program store a different value even when the mathematical reasoning is sound.",
  fails: "Java int addition 2147483647 + 1 wraps around. A long accumulator avoids that int overflow. Passing samples still do not prove correctness.",
  costs: "O(n) time, O(1) extra space. A long can hold the total of all elements of a Java int array.",
  example: example({
    title: "Keep the sum wide enough",
    input: "values = [2147483647, 1]. Return their mathematical total.",
    values: [2147483647, 1],
    expected: "2147483648",
    columns: ["Position", "Total"],
    steps: [step(["0", "2147483647"], [0], "The accumulator is long before addition."), step(["1", "2147483648"], [1], "The mathematical total remains exact.")],
    code: `static long totalAsLong(int[] values) {
    long total = 0;
    for (int value : values) total += value;
    return total;
}`
  })
}];
export default makeGuide({
  patternId: "foundations",
  goal: "Understand the question, explain your state and test assumptions before reaching for a pattern.",
  overview: {
    when: "Use this short bridge when the output or limits are unclear. It assumes basic Java arrays, loops and functions; it is not a Java course.",
    think: "Restate the task, try a small input, propose a direct method, name its state and check boundaries. These are tools, not a rigid interview script.",
    why: "An invariant connects updates to the output. A shrinking amount of work explains termination. Tests can find a mistake; they do not replace the reasoning.",
    fails: "A pattern name does not establish applicability. Do not silently assume sorted, positive or unique values, or a guaranteed answer.",
    baseline: "State worst-case time and extra space. Explain what repeated work an improvement removes. A simple scan does not need a pretend optimization."
  },
  terms: [{
    term: "Contract",
    meaning: "The input conditions and exact output the method promises."
  }, {
    term: "Complexity",
    meaning: "How work or storage grows with input size."
  }],
  subpatterns,
  partial: {
    question: "What is the first zero-based position of 7 in [7, 7, 1]?",
    options: ["0", "2", "7"],
    answer: 0,
    explanation: "Return position 0. The count is 2 and the value is 7; neither answers this contract."
  },
  practice: [practice("neetcode-150", "arrays-hashing", "two-sum", "Two Sum — distinguish positions from values"), practice("neetcode-150", "arrays-hashing", "contains-duplicate", "Contains Duplicate — read the boolean contract")],
  sources: [sources.arrays, sources.numeric],
  tasks: [{
    prompt: "Assumption: [4, 9, 4], target 4. Return the first zero-based position, or -1.",
    constraints: ["Empty input is allowed.", "Explain when the scan may stop."],
    hints: ["A position differs from a count.", "Check the first value before considering later matches."],
    answer: {
      explanation: "Return 0. A left-to-right scan can stop at its first match. Empty input or a missing target gives -1.",
      rubric: ["I returned a position.", "I handled empty and missing cases.", "I explained the O(n) worst case."],
      next: "Change the output and reconsider when to stop."
    }
  }, {
    prompt: "Assumption: [4, 9, 4], target 4. Now return every matching zero-based position.",
    constraints: ["Keep the input unchanged.", "Describe the no-match output."],
    hints: ["The output changed even though the input did not.", "Stopping at the first match loses a needed position."],
    answer: {
      explanation: "Return [0, 2]. Record every match; output storage grows with their count.",
      rubric: ["I did not stop early.", "I distinguished output storage from other space.", "I returned an empty list for no matches."],
      next: "Try a different story with a count output."
    }
  }, {
    prompt: "Assumption: sensor readings are [5, -2, 5]. Count readings equal to 5.",
    constraints: ["Count occurrences, not distinct values.", "Explain the state after each reading."],
    hints: ["Repeated readings count separately.", "A non-match leaves the count unchanged."],
    answer: {
      explanation: "The answer is 2. Running counts are 1, 1, 2. A set alone loses multiplicity.",
      rubric: ["I counted both occurrences.", "I explained every update.", "I did not assume positive or sorted input."],
      next: "Reuse the contract/state/testing habits in other guides."
    }
  }]
});

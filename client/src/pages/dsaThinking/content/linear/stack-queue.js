import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'nested-delimiters',
  title: 'Resolve the most recent unfinished opening',
  when: 'Nested items must close in reverse opening order.',
  think: 'Push openings. Each closing symbol must match the top unfinished opening.',
  why: 'The stack contains exactly the unmatched openings in nesting order.',
  fails: 'Equal opening/closing counts do not prove nesting: ([)] has balanced counts but invalid order.',
  costs: 'O(n) time and O(n) worst-case stack space; the empty sequence is valid.',
  example: example({
    title: 'Match nesting order',
    input: 'Bracket sequence ([]). Only ()[]{} are accepted.',
    values: ['(', '[', ']', ')'],
    expected: 'true',
    columns: ['Symbol', 'Unfinished openings'],
    steps: [step(['(', '('], [0], 'Remember the opening.'), step(['[', '( ['], [1], 'The newer opening must close first.'), step([']', '('], [2], 'Close the matching top.'), step([')', 'empty'], [3], 'No unfinished opening remains.')],
    code: `static boolean balancedBrackets(String text) {
    Deque<Character> stack = new ArrayDeque<>();
    for (int i = 0; i < text.length(); i++) {
        char symbol = text.charAt(i);
        if (symbol == '(' || symbol == '[' || symbol == '{') stack.push(symbol);
        else {
            if (symbol != ')' && symbol != ']' && symbol != '}') return false;
            if (stack.isEmpty()) return false;
            char opening = stack.pop();
            if ((symbol == ')' && opening != '(') || (symbol == ']' && opening != '[')
                    || (symbol == '}' && opening != '{')) return false;
        }
    }
    return stack.isEmpty();
}`
  })
}, {
  id: 'postfix-evaluation',
  title: 'Keep operands in the correct order',
  when: 'An expression gives an operator after its operands, as in reverse Polish notation.',
  think: 'Pop the right operand first, then the left. Push the result for later operators.',
  why: 'Each stack value is the evaluated result of a complete subexpression still waiting to be used.',
  fails: 'Subtraction and division are not commutative: 8 2 / means 8 divided by 2, not 2 divided by 8.',
  costs: 'O(t) arithmetic steps and O(t) space for t tokens. Assume well-formed input, nonzero divisors and all intermediate results within long.',
  example: example({
    title: 'Preserve operand direction',
    input: 'Tokens [8, 2, /, 3, -]. Integer division truncates toward zero.',
    values: ['8', '2', '/', '3', '-'],
    expected: '1',
    columns: ['Operation', 'Result'],
    steps: [step(['8 / 2', '4'], [0, 1, 2], 'Pop right = 2, left = 8.'), step(['4 - 3', '1'], [3, 4], 'The earlier result remains the left operand.')],
    code: `static long evaluatePostfix(String[] tokens) {
    Deque<Long> stack = new ArrayDeque<>();
    for (String token : tokens) {
        if (token.equals("+") || token.equals("-") || token.equals("*") || token.equals("/")) {
            long right = stack.pop(), left = stack.pop();
            long result = switch (token) {
                case "+" -> Math.addExact(left, right);
                case "-" -> Math.subtractExact(left, right);
                case "*" -> Math.multiplyExact(left, right);
                default -> left / right;
            };
            stack.push(result);
        } else stack.push(Long.parseLong(token));
    }
    if (stack.size() != 1) throw new IllegalArgumentException();
    return stack.pop();
}`
  })
}, {
  id: 'fifo-simulation',
  title: 'Process waiting work in queue order',
  when: 'The rules say the oldest waiting job gets the next turn.',
  think: 'Remove the head, process one unit, and append unfinished work at the tail.',
  why: 'The queue lists exactly the pending jobs in their next service order.',
  fails: 'A stack changes the policy. Huge work counts can make a literal per-unit simulation too slow even though it is correct.',
  costs: 'O(S) time for S units processed, O(n) extra space. No fake optimization claim: simulate when the input limits permit it.',
  example: example({
    title: 'Follow one-unit turns',
    input: 'Remaining work [1, 2, 1], target job at position 1. Find its finish time.',
    values: [1, 2, 1],
    expected: '4',
    columns: ['Tick', 'Job served', 'Queue after service'],
    steps: [step(['1', '0', '[1, 2]'], [0], 'Job 0 finishes.'), step(['2', '1', '[2, 1]'], [1], 'Job 1 needs another turn.'), step(['3', '2', '[1]'], [2], 'Job 2 finishes.'), step(['4', '1', 'empty'], [1], 'The target now finishes.')],
    code: `static long queueFinish(int[] units, int target) {
    if (target < 0 || target >= units.length) throw new IllegalArgumentException();
    if (units[target] == 0) return 0;
    int[] remaining = units.clone();
    Deque<Integer> queue = new ArrayDeque<>();
    for (int i = 0; i < units.length; i++) if (units[i] > 0) queue.addLast(i);
    long elapsed = 0;
    while (!queue.isEmpty()) {
        int job = queue.removeFirst();
        remaining[job]--;
        elapsed++;
        if (remaining[job] == 0 && job == target) return elapsed;
        if (remaining[job] > 0) queue.addLast(job);
    }
    throw new IllegalStateException();
}`,
    note: 'Nonnegative work counts. A target with no work is already finished at time 0. Large counts call for a more direct count-based analysis rather than billions of simulation steps.'
  })
}];
export default makeGuide({
  patternId: 'stack-queue',
  goal: 'Choose the processing order from the problem rules, not from a favourite container.',
  overview: {
    when: 'A stack fits the most recent unfinished work; a queue fits the oldest waiting work.',
    think: 'Say what waits, which end is removed and when an item is complete or reinserted.',
    why: 'The data structure preserves the processing policy. Correct values in the wrong order can still give a wrong answer.',
    fails: 'Counts alone do not establish nested order. Operand order matters. Simulations must be checked against input limits.',
    baseline: 'ArrayDeque supports stack and queue operations without another library. Most end operations are amortized constant time; contains or removing a particular value can be linear.'
  },
  terms: [{
    term: 'LIFO',
    meaning: 'Last in, first out: most recent work is handled first.'
  }, {
    term: 'FIFO',
    meaning: 'First in, first out: oldest waiting work is handled first.'
  }],
  subpatterns,
  partial: {
    question: 'For tokens 8 2 /, which popped value is the right operand?',
    options: ['2, the first popped value', '8, the second popped value'],
    answer: 0,
    explanation: 'The stack pops the most recent operand first. The expression is left / right = 8 / 2.'
  },
  practice: [practice('neetcode-150', 'stack', 'valid-parentheses', 'Valid Parentheses — nesting'), practice('neetcode-150', 'stack', 'evaluate-reverse-polish-notation', 'Reverse Polish Notation — operand order')],
  sources: [sources.deque, sources.monotonic, sources.numeric],
  tasks: [{
    prompt: 'Assumption: bracket symbols ([)]. Is the nesting valid?',
    constraints: ['Use exact matching pairs.', 'Explain why counts alone are insufficient.'],
    hints: ['The most recent opening before ) is [.', 'A closing symbol must match that unfinished opening.'],
    answer: {
      explanation: 'No. ) tries to close ( while [ is still unfinished. Equal symbol counts do not fix the order.',
      rubric: ['I checked nesting, not only counts.', 'I handled an empty or unmatched stack.', 'I described the processing order.'],
      next: 'Now preserve operand order in arithmetic.'
    }
  }, {
    prompt: 'Assumption: tokens [9, 3, -, 2, /]. Evaluate the integer expression.',
    constraints: ['Operator tokens use the two most recent operands.', 'Division truncates toward zero.'],
    hints: ['First evaluate 9 - 3.', 'The earlier result is the left operand of division.'],
    answer: {
      explanation: '(9 - 3) / 2 = 3. Reversing either pair of operands changes the meaning.',
      rubric: ['I preserved left/right operands.', 'I used the stated integer division rule.', 'I considered numeric range and valid input.'],
      next: 'Change the processing policy to oldest-first service.'
    }
  }, {
    prompt: 'Assumption: jobs need [2, 1] units. The oldest waiting job gets one unit, then rejoins the tail if unfinished. When does job 0 finish?',
    constraints: ['Positions start at 0.', 'Time counts units of service.'],
    hints: ['The service sequence starts 0, 1.', 'Job 0 still needs its second unit.'],
    answer: {
      explanation: 'Job 0 finishes at time 3; the sequence is 0, 1, 0. A queue follows these rules; a stack would change them.',
      rubric: ['I kept the stated service order.', 'I requeued only unfinished work.', 'I compared the simulation cost with the limits.'],
      next: 'A monotonic structure adds another invariant on top of stack/queue order.'
    }
  }]
});

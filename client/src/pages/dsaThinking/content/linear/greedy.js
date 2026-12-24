import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'earliest-finish',
  title: 'Exchange the first choice for an earlier finish',
  when: 'Maximize the number of non-overlapping positive-duration half-open intervals; all choices have equal value.',
  think: 'Sort by finish time. Select the earliest-finishing compatible interval.',
  why: 'Replace the first interval of an optimal schedule with an earlier-finishing one; this leaves at least as much room for the rest. Repeat on the remainder.',
  fails: 'Weighted value changes the objective. [0, 2) worth 1 and [0, 3) worth 100 show why maximizing count does not maximize value.',
  costs: 'O(n log n) time and O(n) copied references; no dynamic programming is needed for this equal-value objective.',
  example: example({
    title: 'Leave room for later work',
    input: 'Half-open intervals [[0, 4], [1, 2], [2, 3]]. Maximize count.',
    values: ['[0,4)', '[1,2)', '[2,3)'],
    expected: '2',
    columns: ['Choice', 'Finish', 'Count'],
    steps: [step(['[1, 2)', '2', '1'], [1], 'The earliest start would have blocked both shorter intervals.'), step(['[2, 3)', '3', '2'], [2], 'The shared endpoint is compatible under half-open semantics.')],
    code: `static int mostCompatible(int[][] input) {
    int[][] ordered = input.clone();
    Arrays.sort(ordered, (a, b) -> Integer.compare(a[1], b[1]));
    int count = 0, lastEnd = 0;
    boolean selected = false;
    for (int[] interval : ordered) {
        if (!selected || interval[0] >= lastEnd) {
            count++;
            lastEnd = interval[1];
            selected = true;
        }
    }
    return count;
}`
  })
}, {
  id: 'farthest-reachable',
  title: 'Keep the reachable frontier',
  when: 'From each index, any forward jump up to a nonnegative maximum is permitted. Ask only whether the last position is reachable.',
  think: 'Scan only reachable indices and keep the farthest reachable endpoint.',
  why: 'With all shorter jumps allowed, reachable positions form a continuous prefix. Each reachable index can extend that prefix.',
  fails: 'If each value is an exact jump length rather than a maximum, the continuous-prefix argument fails. [2, 2, 0, 0] is not reachable under exact jumps, though maximum-jump reasoning says yes.',
  costs: 'O(n) time and O(1) space; use long for index + jump. This example defines an empty input as unreachable.',
  example: example({
    title: 'Extend a reachable prefix',
    input: 'Maximum jumps [2, 0, 1, 0].',
    values: [2, 0, 1, 0],
    expected: 'true',
    columns: ['Index', 'Reach after processing'],
    steps: [step(['0', '2'], [0], 'Positions 1 and 2 are reachable.'), step(['2', '3'], [2], 'The jump from 2 reaches the last position.')],
    code: `static boolean canReach(int[] jumps) {
    if (jumps.length == 0) return false;
    long farthest = 0;
    for (int i = 0; i < jumps.length && i <= farthest; i++) {
        farthest = Math.max(farthest, (long) i + jumps[i]);
        if (farthest >= jumps.length - 1) return true;
    }
    return false;
}`
  })
}, {
  id: 'minimum-jump-layers',
  title: 'Finish a whole reachability layer before committing a jump',
  when: 'Minimize jumps under the same maximum-forward-jump contract.',
  think: 'Track the end reachable with the current jump count and the farthest endpoint from all positions in that layer.',
  why: 'After the entire current layer is scanned, the next frontier represents all positions reachable with one more jump.',
  fails: 'Choosing the locally largest landing value alone is not the proof. Detect an unextendable frontier: [1, 0, 2] is unreachable.',
  costs: 'O(n) time, O(1) space. Return -1 for unreachable or empty input; a single position needs zero jumps.',
  example: example({
    title: 'Count frontier expansions',
    input: 'Maximum jumps [2, 3, 0, 1, 0].',
    values: [2, 3, 0, 1, 0],
    expected: '2',
    columns: ['Layer', 'Reachable frontier', 'Jumps'],
    steps: [step(['Start', '2', '1'], [0], 'One jump reaches positions through 2.'), step(['Scan positions 1 and 2', '4', '2'], [1, 2], 'The second layer reaches the final position.')],
    code: `static int minimumJumps(int[] jumps) {
    if (jumps.length == 0) return -1;
    int steps = 0;
    long layerEnd = 0, farthest = 0;
    for (int i = 0; i < jumps.length - 1; i++) {
        if (i > farthest) return -1;
        farthest = Math.max(farthest, (long) i + jumps[i]);
        if (i == layerEnd) {
            if (farthest == layerEnd) return -1;
            steps++;
            layerEnd = farthest;
            if (layerEnd >= jumps.length - 1) return steps;
        }
    }
    return steps;
}`
  })
}];
export default makeGuide({
  patternId: 'greedy',
  goal: 'Justify a local choice, and actively search for a changed condition that breaks it.',
  overview: {
    when: 'Consider greedy reasoning when one choice can safely leave a smaller problem without losing an optimum.',
    think: 'Name the objective, propose the local rule, and compare it with an optimal answer or a reachable frontier.',
    why: 'An exchange argument or frontier proof explains why the chosen step preserves a best possible result. Sample success does not.',
    fails: 'For coins [1, 3, 4] and amount 6, largest-first uses 4 + 1 + 1, while 3 + 3 uses fewer coins. A plausible rule is not a proof.',
    baseline: 'Enumerating choices can establish a small reference answer. Greedy avoids that search only when its safety argument holds; weighted objectives may need DP in 4.4.'
  },
  terms: [{
    term: 'Exchange argument',
    meaning: 'Show an optimal answer can adopt your choice without becoming worse.'
  }, {
    term: 'Frontier',
    meaning: 'The boundary of what is known to be reachable so far.'
  }],
  subpatterns,
  partial: {
    question: 'Why can earliest finish be chosen for equal-value interval count?',
    options: ['It always looks shortest', 'An optimal first choice can be replaced without reducing room for later choices'],
    answer: 1,
    explanation: 'The exchange argument proves the count objective. It does not automatically prove a different weighted objective.'
  },
  practice: [practice('neetcode-150', 'intervals', 'non-overlapping-intervals', 'Non-overlapping Intervals — count objective'), practice('neetcode-150', 'greedy', 'jump-game', 'Jump Game — reachability'), practice('neetcode-150', 'greedy', 'jump-game-ii', 'Jump Game II — layers')],
  sources: [sources.greedy, sources.jumps, sources.numeric],
  tasks: [{
    prompt: 'Assumption: half-open events [0, 5), [1, 2), [2, 4). Attend as many as possible.',
    constraints: ['All events have equal value and positive duration.', 'Attend whole events without overlap.'],
    hints: ['The earliest start blocks two compatible events.', 'Compare the room left by the earliest finish.'],
    answer: {
      explanation: 'Attend [1, 2) and [2, 4), for count 2. Earliest finish has an exchange argument; earliest start does not.',
      rubric: ['I stated the equal-value objective.', 'I handled touching endpoints.', 'I explained the exchange, not only the answer.'],
      next: 'Change values and check the proof again.'
    }
  }, {
    prompt: 'Assumption: events [0, 2) worth 1 and [0, 3) worth 100. Maximize total value.',
    constraints: ['The events overlap.', 'The objective is value rather than count.'],
    hints: ['Finishing first does not mean earning more.', 'Compare both possible selections.'],
    answer: {
      explanation: 'Choose value 100. The equal-value earliest-finish proof does not cover this changed objective; weighted scheduling belongs with suitable later DP reasoning.',
      rubric: ['I detected the changed objective.', 'I gave a counterexample to the borrowed rule.', 'I did not call greedy universally invalid.'],
      next: 'Apply frontier reasoning in a different setting.'
    }
  }, {
    prompt: 'Assumption: maximum forward steps [1, 0, 3]. Can a traveller reach the final position?',
    constraints: ['Each value is a maximum, not an exact step.', 'Start at position 0.'],
    hints: ['The first move can reach only position 1.', 'A large value at an unreachable position cannot help.'],
    answer: {
      explanation: 'No. The frontier gets stuck at position 1. Do not use position 2’s value before proving it is reachable.',
      rubric: ['I processed only reachable positions.', 'I recognized the blocked frontier.', 'I stated how maximum steps differ from exact steps.'],
      next: 'Require a proof whenever a local rule discards a choice.'
    }
  }]
});

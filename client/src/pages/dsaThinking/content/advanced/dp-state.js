import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'memo-complete-state',
  title: 'Cache a result only under a complete state key',
  when: 'The same recursive subproblem repeats and its answer depends only on the cached arguments.',
  think: 'Define F(n), its bases and dependencies. Use a separate uncomputed marker rather than assuming zero means missing.',
  why: 'Every result is computed once and reused for later identical states. The recurrence still needs a correctness argument.',
  fails: 'Omitting remaining capacity, position or another relevant choice from the key mixes different subproblems. Memoization does not remove recursive stack depth.',
  costs: 'Fibonacci here uses O(n) states/additions and stack depth. BigInteger addition/storage depend on bit length. Use small n for recursive demonstrations.',
  example: example({
    title: 'Reuse a repeated state',
    input: 'F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2). Find F(6).',
    values: [0, 1, 2, 3, 4, 5, 6],
    columns: ['State', 'Value'],
    steps: [step(['F(4)', '3'], [4], 'A later call reuses it.'), step(['F(5)', '5'], [5], 'Combine cached earlier states.'), step(['F(6)', '8'], [6], 'Memoization changes repeated work, not the recurrence.')],
    expected: '8',
    code: `static BigInteger memoFibonacci(int n) {
    if (n < 0) {
        throw new IllegalArgumentException();
    }
    return fibonacciVisit(n, new BigInteger[n + 1]);
}

static BigInteger fibonacciVisit(int n, BigInteger[] memo) {
    if (n < 2) {
        return BigInteger.valueOf(n);
    }
    if (memo[n] == null) {
        memo[n] = fibonacciVisit(n - 1, memo)
            .add(fibonacciVisit(n - 2, memo));
    }
    return memo[n];
}`
  })
}, {
  id: 'grid-dependency-order',
  title: 'Build states after their dependencies',
  when: 'Count paths from top-left to bottom-right with only right/down moves and blocked cells.',
  think: 'ways[r][c] means the number of valid paths ending at that cell. Add the top and left states; a blocked cell has zero.',
  why: 'Every arriving path has exactly one final move, from top or left. Those alternatives are disjoint. Row-major order computes both first.',
  fails: 'An empty or blocked start has no path. Allowing upward/leftward moves changes the dependency graph and may create cycles.',
  costs: 'O(rows × columns) BigInteger additions and state entries; bit costs depend on path counts. Rectangular grid, 0=open, 1=blocked.',
  example: example({
    title: 'The blocked state contributes zero',
    input: 'Grid [[0,0,0],[0,1,0]], right/down moves only.',
    values: ['(0,0)', '(0,1)', '(0,2)', '(1,0)', '(1,1)', '(1,2)'],
    columns: ['Row', 'Ways'],
    steps: [step(['0', '[1,1,1]'], [0, 1, 2], 'Only rightward paths along the top.'), step(['1', '[1,0,1]'], [3, 4, 5], 'The final cell receives only the path from above.')],
    expected: '1',
    code: `static BigInteger gridPaths(int[][] blocked) {
    if (blocked.length == 0 || blocked[0].length == 0) {
        return BigInteger.ZERO;
    }
    int rows = blocked.length;
    int columns = blocked[0].length;
    BigInteger[][] ways = new BigInteger[rows][columns];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < columns; c++) {
            if (blocked[r][c] == 1) {
                ways[r][c] = BigInteger.ZERO;
            } else if (r == 0 && c == 0) {
                ways[r][c] = BigInteger.ONE;
            } else {
                BigInteger above = r == 0 ? BigInteger.ZERO : ways[r - 1][c];
                BigInteger left = c == 0 ? BigInteger.ZERO : ways[r][c - 1];
                ways[r][c] = above.add(left);
            }
        }
    }
    return ways[rows - 1][columns - 1];
}`
  })
}, {
  id: 'minimum-unreachable-state',
  title: 'Choose base and impossible states for the objective',
  when: 'Minimize the number of reusable positive coin values needed for an exact small amount.',
  think: 'best[s] is the minimum count for exact sum s. Set best[0]=0 and other states to an unreachable sentinel; try a final coin.',
  why: 'Every nonempty solution ends with one coin, leaving a smaller exact amount. Minimizing over valid final choices covers all solutions.',
  fails: 'Zero initial values for impossible amounts invent free solutions. Greedy largest-first fails for some coin systems. Zero/negative coin values violate progress.',
  costs: 'O(amount × coin count) time and O(amount) space; amount ≤ 10000, positive int coins. Return -1 when impossible; amount zero needs zero coins.',
  example: example({
    title: 'The largest coin is not always the best first choice',
    input: 'Coins [1,3,4], amount 6.',
    values: [1, 3, 4],
    columns: ['Choice', 'Count'],
    steps: [step(['4 + 1 + 1', '3'], [2, 0], 'A greedy candidate.'), step(['3 + 3', '2'], [1], 'The exact-state recurrence finds a better one.')],
    expected: '2',
    code: `static int minimumCoins(int[] coins, int amount) {
    if (amount < 0 || amount > 10000) {
        throw new IllegalArgumentException();
    }
    for (int coin : coins) {
        if (coin <= 0) {
            throw new IllegalArgumentException();
        }
    }
    int[] best = new int[amount + 1];
    Arrays.fill(best, amount + 1);
    best[0] = 0;

    for (int sum = 1; sum <= amount; sum++) {
        for (int coin : coins) {
            if (coin <= sum) {
                best[sum] = Math.min(best[sum], best[sum - coin] + 1);
            }
        }
    }
    return best[amount] > amount ? -1 : best[amount];
}`
  })
}];
export default makeGuide({
  patternId: 'dp-state',
  goal: 'Write the state meaning before dimensions, loops or a copied DP template.',
  overview: {
    when: 'Subproblems repeat and their answers can be combined under a complete state definition.',
    think: 'State what one cell means, its choices, transition, base, impossible value and dependency order. Then choose memoization or a table.',
    why: 'A justified recurrence covers every valid last or next choice without mixing states. Reusing results avoids repeated computation.',
    fails: 'A table does not establish correctness. Missing state, cycles without a valid solution method, wrong sentinels or unsafe compression can invalidate the result.'
  },
  baseline: 'A small recursive enumeration is a useful independent reference. Compare number of states times transition work, including numeric and output costs.',
  terms: [{
    term: 'Memoization',
    meaning: 'Cache the answer to a complete recursive subproblem.'
  }, {
    term: 'Transition',
    meaning: 'A rule connecting a state to the smaller states or choices that determine it.'
  }],
  subpatterns,
  partial: {
    question: 'For an exact-sum minimum, what does an initially unreachable state mean?',
    options: ['A valid solution with zero items', 'No valid solution established yet'],
    answer: 1,
    explanation: 'Zero is the base answer for amount zero, not every amount.'
  },
  practice: [practice('neetcode-150', '1d-dynamic-programming', 'coin-change', 'Coin Change — exact minimum state'), practice('neetcode-150', '2d-dynamic-programming', 'unique-paths', 'Unique Paths — dependencies')],
  sources: [sources.dp, sources.knapsack],
  tasks: [{
    prompt: 'Assumption: coins [1,3,4], amount 6. Find the minimum number of coins with unlimited reuse.',
    constraints: ['Coins are positive.', 'Reach the amount exactly.'],
    hints: ['Compare greedy 4+1+1 with another combination.', 'Two 3s fit.'],
    answer: {
      explanation: '2, using 3+3. A valid exact-state recurrence or exhaustive small reference finds it.',
      rubric: ['I defined exact sum.', 'I separated impossible from zero.', 'I justified every last-coin choice.'],
      next: 'Check an impossible state.'
    }
  }, {
    prompt: 'Assumption: only coin 4 is available, amount 6. Is the answer 0 because no table transition succeeds?',
    constraints: ['Use positive whole coins.', 'Reach exactly 6.'],
    hints: ['0 coins make amount 0.', 'No multiple of 4 equals 6.'],
    answer: {
      explanation: 'No. The result is impossible, represented here as -1. Zero would falsely claim a valid solution.',
      rubric: ['I preserved the unreachable sentinel.', 'I used the exact objective.', 'I checked the zero-amount base.'],
      next: 'Derive another dependency graph.'
    }
  }, {
    prompt: 'Assumption: an open 2×3 grid, move only right or down. How many top-left to bottom-right paths exist?',
    constraints: ['One down move and two right moves are required.', 'Paths are distinguished by move order.'],
    hints: ['Choose where the down move occurs.', 'There are three move positions.'],
    answer: {
      explanation: '3 paths: DRR, RDR, RRD. The top/left recurrence counts the same disjoint choices.',
      rubric: ['I stated legal moves.', 'I handled start and empty boundaries.', 'I chose a count-safe representation.'],
      next: 'For variants, derive loop order from item reuse and dependencies.'
    }
  }]
});

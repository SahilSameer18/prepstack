import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'dynamic-sum-reference',
  title: 'Reference: choose by updates as well as queries',
  depth: 'reference',
  when: 'Point values change between range-sum queries; static prefixes would become stale.',
  think: 'A sum Fenwick tree supports point-add and prefix sum in O(log n); an assignment first needs the difference from the old value. Compare with rebuilds or direct scans.',
  why: 'Fenwick summaries cover prefix blocks; range subtraction works because sums have an inverse. The small code below is the direct baseline for checking outputs.',
  fails: 'A plain static prefix cannot answer updated values unchanged. A basic sum Fenwick tree is not an arbitrary range-min or range-assignment structure.',
  costs: 'Displayed baseline: O(1) assignment, O(range length) query and O(n) copied storage. A Fenwick implementation is not supplied or claimed here; full independent practice is later scope.',
  example: example({
    title: 'The operation changes the required result',
    input: '[2,3,4]; assign position 1 to 8, then sum [0,3).',
    values: [2, 3, 4],
    columns: ['Version', 'Total'],
    steps: [step(['Before assignment', '9'], [0, 1, 2], 'A static prefix describes this version.'), step(['After assignment', '2 + 8 + 4 = 14'], [1], 'Use current values for the query.')],
    expected: '14',
    code: `static long assignedRangeReference(int[] input, int position, int value, int left, int right) {
    int[] current = input.clone(); current[position] = value;
    long sum = 0; for (int i = left; i < right; i++) sum += current[i];
    return sum;
}`
  })
}, {
  id: 'associative-summary-reference',
  title: 'Reference: a segment summary needs an associative combine',
  depth: 'reference',
  when: 'Point updates and range queries require a summary such as sum, minimum or maximum.',
  think: 'Specify each interval summary, how two adjacent summaries combine and the empty-range identity. A segment tree stores these summaries over a hierarchy.',
  why: 'Associative combination makes different valid interval decompositions agree. A minimum identity above all input values leaves a real minimum unchanged.',
  fails: 'Prefix minima cannot be subtracted to recover a general range minimum. Combining averages without their counts loses needed information.',
  costs: 'A standard segment tree has O(log n) point updates/queries and O(n) storage. The displayed baseline scans O(range length); Integer.MAX_VALUE is its explicit empty-range identity.',
  example: example({
    title: 'Minimum has no prefix-subtraction shortcut',
    input: '[1,7,4], query minimum of half-open range [1,3).',
    values: [1, 7, 4],
    columns: ['Queried values', 'Minimum'],
    steps: [step(['7 and 4', '4'], [1, 2], 'The earlier 1 lies outside the query.')],
    expected: '4',
    code: `static int rangeMinimumReference(int[] values, int left, int right) {
    int result = Integer.MAX_VALUE;
    for (int i = left; i < right; i++) result = Math.min(result,values[i]);
    return result;
}`
  })
}, {
  id: 'range-update-contract-reference',
  title: 'Reference: lazy updates must compose under a clear rule',
  depth: 'reference',
  when: 'Whole intervals change and queries arrive between updates.',
  think: 'Separate add from assignment. For range-add plus sum, an interval’s sum changes by delta × length; pending additions compose by addition.',
  why: 'A summary can be updated without visiting every leaf only when the update action and composition rule preserve its meaning.',
  fails: 'Set-then-add differs from add-then-set. A point-update tree is not automatically a correct lazy tree. Offline differences cannot answer every intervening query without reconstruction.',
  costs: 'A suitable lazy segment tree can support these scoped operations in O(log n). The displayed direct baseline is O(n) time/copy for one update/query; no lazy implementation or full advanced practice is claimed.',
  example: example({
    title: 'State the exact update operation',
    input: '[1,2,3], add 4 to half-open [0,2), then query total.',
    values: [1, 2, 3],
    columns: ['New values', 'Sum'],
    steps: [step(['[5,6,3]', '14'], [0, 1], 'Two affected positions add 4×2 to the old total 6.')],
    expected: '14',
    code: `static long addedTotalReference(int[] values, int left, int right, int delta) {
    long sum = 0;
    for (int i = 0; i < values.length; i++) sum += values[i]+(i >= left && i < right ? (long) delta : 0L);
    return sum;
}`
  })
}];
export default makeGuide({
  patternId: 'range-structures',
  scope: 'Reference branch: structure selection and checked baseline outputs. Full Fenwick/segment-tree implementations and independent advanced sets are outside this slice.',
  goal: 'Choose a range structure from its exact query, update and combine operations.',
  overview: {
    when: 'Queries over ranges continue after values change, making static summaries insufficient.',
    think: 'List point versus range changes, add versus assign, query summary, empty-range identity and whether queries are online.',
    why: 'A structure works only when its stored summaries and update rules support all required operations.',
    fails: 'There is no universal range-query template. Prefix subtraction needs an inverse; lazy updates need correct composition. This is an optional reference branch after prefix/difference, recursion and bits.'
  },
  baseline: 'Direct scans and rebuilds are often adequate for small workloads and serve as independent oracles. The examples intentionally show those baselines rather than quietly claiming full advanced implementations.',
  terms: [{
    term: 'Associative',
    meaning: 'Grouping adjacent combines differently does not change the result.'
  }, {
    term: 'Identity',
    meaning: 'A neutral empty summary that leaves a combined real summary unchanged.'
  }, {
    term: 'Online query',
    meaning: 'A query that must be answered before later operations are known or completed.'
  }],
  subpatterns,
  partial: {
    question: 'Can two prefix minima be subtracted to obtain every range minimum?',
    options: ['Yes, like sums', 'No; minimum has no such subtraction inverse'],
    answer: 1,
    explanation: 'The summary lost which later value supplied the minimum; subtraction cannot recover that information.'
  },
  practice: [practice('neetcode-150', 'arrays-hashing', 'product-of-array-except-self', 'Product Except Self — compare prefix/suffix state')],
  sources: [sources.fenwick, sources.segment],
  tasks: [{
    prompt: 'Assumption: [2,3,4], assign position 1 to 8, then query the full sum.',
    constraints: ['The assignment replaces 3.', 'The query must use the current version.'],
    hints: ['The new values are 2,8,4.', 'A previous static prefix total is stale.'],
    answer: {
      explanation: '14. A scan is valid; repeated point updates and sums may justify a Fenwick or segment-tree structure.',
      rubric: ['I applied assignment, not addition.', 'I used current data.', 'I compared workload costs.'],
      next: 'Change the summary operation.'
    }
  }, {
    prompt: 'Assumption: [1,7,4]. Query minimum over [1,3). Can subtracting two prefix minima give the answer?',
    constraints: ['Half-open positions.', 'Return the actual minimum.'],
    hints: ['The queried values are 7 and 4.', 'Both relevant prefix minima may be 1.'],
    answer: {
      explanation: 'The minimum is 4, but prefix-minimum subtraction cannot derive it. Use a scan or a structure supporting this range summary.',
      rubric: ['I detected the missing inverse.', 'I used the correct range.', 'I did not overgeneralize prefix sums.'],
      next: 'Check update composition.'
    }
  }, {
    prompt: 'Assumption: a cell initially holds 1. Compare set to 5 then add 2, against add 2 then set to 5.',
    constraints: ['Apply operations in the stated order.', 'These are different update types.'],
    hints: ['Assignment replaces previous state.', 'Addition changes current state.'],
    answer: {
      explanation: 'The first order gives 7; the second gives 5. Lazy tags must preserve composition order, not treat both operations as interchangeable additions.',
      rubric: ['I preserved operation order.', 'I distinguished add from assign.', 'I did not claim a basic point-update tree handles this automatically.'],
      next: 'Keep advanced structures optional until their full contracts are needed.'
    }
  }]
});

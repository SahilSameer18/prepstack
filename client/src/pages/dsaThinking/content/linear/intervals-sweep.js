import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'merge-closed',
  title: 'Merge overlapping closed intervals',
  when: 'Return union components for closed intervals [start, end], with start ≤ end.',
  think: 'Sort by start. Keep the current merged component and extend its end while the next start is no greater than that end.',
  why: 'Once the next start is beyond the current end, no later start can connect that finished component.',
  fails: 'Closed [1, 3] and [3, 5] share a point and merge. Do not carry a different endpoint convention into this comparison.',
  costs: 'O(n log n) time; O(n) copied references and output storage. Original input rows stay unchanged.',
  example: example({
    title: 'Merge at a shared endpoint',
    input: 'Closed intervals [[1, 3], [3, 5], [8, 9]].',
    values: ['[1,3]', '[3,5]', '[8,9]'],
    expected: '[[1, 5], [8, 9]]',
    columns: ['Next interval', 'Current component'],
    steps: [step(['[3, 5]', '[1, 5]'], [0, 1], 'The shared closed endpoint connects the intervals.'), step(['[8, 9]', 'Finish [1, 5]'], [2], 'A gap starts a new component.')],
    code: `static int[][] mergeClosed(int[][] input) {
    if (input.length == 0) return new int[0][];
    int[][] ordered = input.clone();
    Arrays.sort(ordered, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> result = new ArrayList<>();
    int[] current = ordered[0].clone();
    for (int i = 1; i < ordered.length; i++) {
        if (ordered[i][0] <= current[1]) current[1] = Math.max(current[1], ordered[i][1]);
        else { result.add(current); current = ordered[i].clone(); }
    }
    result.add(current);
    return result.toArray(int[][]::new);
}`
  })
}, {
  id: 'half-open-peak',
  title: 'Process endpoint events in the right order',
  when: 'Count the maximum simultaneous non-empty half-open intervals [start, end).',
  think: 'Create +1 start events and -1 end events. At a tie, process ends first; ignore empty intervals.',
  why: 'The active counter follows exactly which intervals contain the current instant.',
  fails: 'For [1, 3) and [3, 5), starts-first ordering invents an overlap. Zero-length [2, 2) must contribute no occupancy.',
  costs: 'O(n log n) time and O(n) event storage. This computes peak concurrency, not which intervals form an optimal schedule.',
  example: example({
    title: 'Allow a resource to be reused at the endpoint',
    input: 'Half-open intervals [[1, 3], [3, 5]].',
    values: ['[1,3)', '[3,5)'],
    expected: '1',
    columns: ['Time', 'Events', 'Peak'],
    steps: [step(['1', '+1', '1'], [0], 'The first interval starts.'), step(['3', '-1 before +1', '1'], [0, 1], 'One ends before the next becomes active.'), step(['5', '-1', '1'], [1], 'No intervals remain active.')],
    code: `static int peakConcurrent(int[][] intervals) {
    List<int[]> events = new ArrayList<>();
    for (int[] interval : intervals) {
        if (interval[0] == interval[1]) continue;
        events.add(new int[] {interval[0], 1});
        events.add(new int[] {interval[1], -1});
    }
    events.sort((a, b) -> a[0] == b[0] ? Integer.compare(a[1], b[1]) : Integer.compare(a[0], b[0]));
    int active = 0, best = 0;
    for (int[] event : events) { active += event[1]; best = Math.max(best, active); }
    return best;
}`
  })
}, {
  id: 'union-length',
  title: 'Measure covered length without double counting',
  when: 'Find total length covered by valid half-open intervals, rather than peak occupancy or number of components.',
  think: 'Merge the covered stretches conceptually, then add end - start for each finished stretch.',
  why: 'Disjoint finished stretches do not overlap, so their lengths can be added once each.',
  fails: 'Adding raw interval lengths double-counts overlap. Counting interval components or integer endpoints answers a different question.',
  costs: 'O(n log n) time and O(n) copied references. Widen before subtracting far-apart int endpoints.',
  example: example({
    title: 'Measure the union',
    input: 'Half-open [[1, 4], [3, 6], [8, 9]].',
    values: ['[1,4)', '[3,6)', '[8,9)'],
    expected: '6',
    columns: ['Covered stretch', 'Length'],
    steps: [step(['[1, 6)', '5'], [0, 1], 'The overlap is included only once.'), step(['[8, 9)', '1'], [2], 'Total covered length is 5 + 1 = 6.')],
    code: `static long coveredLength(int[][] input) {
    int[][] ordered = input.clone();
    Arrays.sort(ordered, (a, b) -> Integer.compare(a[0], b[0]));
    long answer = 0;
    int start = 0, end = 0;
    boolean active = false;
    for (int[] interval : ordered) {
        if (interval[0] == interval[1]) continue;
        if (!active) { start = interval[0]; end = interval[1]; active = true; }
        else if (interval[0] <= end) end = Math.max(end, interval[1]);
        else { answer += (long) end - start; start = interval[0]; end = interval[1]; }
    }
    return active ? answer + (long) end - start : answer;
}`
  })
}];
export default makeGuide({
  patternId: 'intervals-sweep',
  goal: 'Separate endpoint semantics, overlap, concurrency and covered length.',
  overview: {
    when: 'Use interval reasoning when objects occupy ranges in time or position. Choose the exact output before sorting.',
    think: 'Draw a tiny overlap and an endpoint tie. Decide whether the endpoints are included and whether an empty interval contributes anything.',
    why: 'Sorting exposes when a component is finished; event order exposes changes in active state. These are related but different invariants.',
    fails: 'Merging intervals, measuring their union and choosing a maximum compatible subset are different tasks. A tie rule valid for one convention can be wrong for another.',
    baseline: 'Pairwise overlap checks can take O(n²). Sorting or a sweep can organize the same relationships, but only with the correct endpoint policy.'
  },
  terms: [{
    term: 'Closed interval [a, b]',
    meaning: 'Includes both a and b.'
  }, {
    term: 'Half-open interval [a, b)',
    meaning: 'Includes a but excludes b; [a, a) is empty.'
  }, {
    term: 'Sweep line',
    meaning: 'Process boundary events in order while maintaining active state.'
  }],
  subpatterns,
  partial: {
    question: 'For half-open intervals, which event comes first at the same endpoint?',
    options: ['The end, before the start', 'The start, before the end'],
    answer: 0,
    explanation: 'An interval ending at t no longer occupies t. Another beginning at t can reuse its resource.'
  },
  practice: [practice('neetcode-150', 'intervals', 'merge-intervals', 'Merge Intervals — read endpoint semantics'), practice('neetcode-150', 'intervals', 'non-overlapping-intervals', 'Non-overlapping Intervals — compare selection with merging')],
  sources: [sources.greedy, sources.arrays, sources.numeric],
  tasks: [{
    prompt: 'Assumption: closed intervals [2, 4], [4, 7], [9, 10]. Return merged components.',
    constraints: ['Endpoints are included.', 'Do not change the original intervals.'],
    hints: ['The first two share endpoint 4.', 'The gap before 9 starts a new component.'],
    answer: {
      explanation: '[[2, 7], [9, 10]]. A sorted scan can close a component once later starts are beyond it.',
      rubric: ['I used closed endpoints.', 'I did not confuse merging with selecting intervals.', 'I preserved input or declared mutation.'],
      next: 'Change the endpoint convention and requested quantity.'
    }
  }, {
    prompt: 'Assumption: bookings [2, 4) and [4, 7). How many resources are needed at peak?',
    constraints: ['End excludes its endpoint.', 'A resource can be reused immediately at the boundary.'],
    hints: ['At time 4 the first booking is finished.', 'Process ends before tied starts.'],
    answer: {
      explanation: 'One resource is enough. Treating the boundary as simultaneous occupancy would incorrectly return 2.',
      rubric: ['I read the endpoint convention.', 'I used the right tied-event order.', 'I ignored empty bookings if present.'],
      next: 'Now measure coverage instead of counting resources.'
    }
  }, {
    prompt: 'Assumption: active ranges [0, 3), [2, 5), [7, 9). Find total covered length.',
    constraints: ['Count overlap only once.', 'This is length, not the number of ranges.'],
    hints: ['The first two cover [0, 5).', 'The last stretch contributes 2.'],
    answer: {
      explanation: '5 + 2 = 7. Summing the raw lengths gives 8 and double-counts the [2, 3) overlap.',
      rubric: ['I measured union length.', 'I handled a gap.', 'I used a wide enough difference type.'],
      next: 'For choosing intervals, derive a separate optimality argument.'
    }
  }]
});

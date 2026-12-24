import { example, step, makeGuide, practice, sources } from './authoring.js';
const subpatterns = [{
  id: 'kmp-border-fallback',
  title: 'Reuse a shorter border after mismatch',
  when: 'Find every occurrence of an exact pattern, including overlaps.',
  think: 'A prefix-function value is the longest proper prefix that is also a suffix ending here. On mismatch, follow shorter border lengths rather than restarting all work.',
  why: 'A surviving border is exactly the already-matched suffix that can start another candidate. The fallback chain preserves the longest still-possible match.',
  fails: 'Prefix-function lengths are not prefix sums or text positions. Resetting to zero after every full match loses overlaps. Define the empty-pattern rule explicitly.',
  costs: 'O(text length + pattern length) time and O(pattern length) auxiliary space plus outputs. Java UTF-16 code-unit matching; empty pattern matches every boundary.',
  example: example({
    title: 'Overlaps survive a full match',
    input: 'Text aaaa, pattern aa. Return starting positions.',
    values: ['a', 'a', 'a', 'a'],
    columns: ['Match end', 'Start'],
    steps: [step(['1', '0'], [0, 1], 'Fall back to border length 1.'), step(['2, then 3', '1, then 2'], [1, 2, 3], 'Do not throw away the shared suffix.')],
    expected: '[0, 1, 2]',
    code: `static int[] prefixFunction(String pattern) {
    int[] prefix = new int[pattern.length()];
    for (int i = 1; i < pattern.length(); i++) {
        int j = prefix[i-1];
        while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) j = prefix[j-1];
        if (pattern.charAt(i) == pattern.charAt(j)) j++;
        prefix[i] = j;
    }
    return prefix;
}
static List<Integer> exactMatches(String text, String pattern) {
    List<Integer> result = new ArrayList<>();
    if (pattern.isEmpty()) { for (int i = 0; i <= text.length(); i++) result.add(i); return result; }
    int[] prefix = prefixFunction(pattern); int matched = 0;
    for (int i = 0; i < text.length(); i++) {
        while (matched > 0 && text.charAt(i) != pattern.charAt(matched)) matched = prefix[matched-1];
        if (text.charAt(i) == pattern.charAt(matched)) matched++;
        if (matched == pattern.length()) { result.add(i+1-matched); matched = prefix[matched-1]; }
    }
    return result;
}`
  })
}, {
  id: 'z-prefix-window',
  title: 'A Z value matches the prefix starting at this position',
  when: 'Repeated prefix comparisons can reuse a known matching interval.',
  think: 'Keep a half-open [left,right) match window. Inside it, reuse the bounded earlier Z value; extend only beyond known coverage.',
  why: 'Characters already inside the window agree with corresponding prefix characters. Clipping the reused length avoids claiming knowledge beyond the window.',
  fails: 'Z[i] and prefixFunction[i] describe different directions. Concatenated pattern search needs a separator absent from both inputs, or a separator-safe representation.',
  costs: 'O(n) time and O(n) output array; this contract sets Z[0]=0. Code-unit matching.',
  example: example({
    title: 'Starting here is different from ending here',
    input: 'Text ababa. Return the Z array with Z[0]=0.',
    values: ['a', 'b', 'a', 'b', 'a'],
    columns: ['Position', 'Prefix match length'],
    steps: [step(['2', '3: aba'], [2, 3, 4], 'The matching prefix starts at position 2.'), step(['4', '1: a'], [4], 'The last character matches only the first prefix character.')],
    expected: '[0, 0, 3, 0, 1]',
    code: `static int[] zValues(String text) {
    int[] z = new int[text.length()]; int left = 0, right = 0;
    for (int i = 1; i < text.length(); i++) {
        if (i < right) z[i] = Math.min(right-i,z[i-left]);
        while (i+z[i] < text.length() && text.charAt(z[i]) == text.charAt(i+z[i])) z[i]++;
        if (i+z[i] > right) { left = i; right = i+z[i]; }
    }
    return z;
}`
  })
}, {
  id: 'hash-filter-exact-check',
  title: 'A rolling hash is a candidate filter, not equality proof',
  depth: 'reference',
  when: 'A compact rolling fingerprint can filter exact substring candidates.',
  think: 'Update the window hash by removing the outgoing character and adding the incoming one. Compare actual characters whenever fingerprints match.',
  why: 'Equal strings have equal fingerprints under one fixed calculation. The reverse implication is not guaranteed, so exact verification preserves correctness.',
  fails: 'A fixed small modulus admits collisions. Double hashing alone is still not an exact equality proof. This is a functional string-search filter, with no security claim.',
  costs: 'This reference uses a deliberately tiny modulus to expose collisions. Worst-case O(n×m) due to exact verification; O(1) auxiliary state plus output. Empty pattern matches every boundary.',
  example: example({
    title: 'Check an overlapping candidate exactly',
    input: 'Text ababa, pattern aba; deliberately small hash modulus 101, base 31.',
    values: ['a', 'b', 'a', 'b', 'a'],
    columns: ['Window', 'Exact start'],
    steps: [step(['aba at 0', '0'], [0, 1, 2], 'Hash match is checked against characters.'), step(['aba at 2', '2'], [2, 3, 4], 'Overlapping candidates remain eligible.')],
    expected: '[0, 2]',
    code: `static List<Integer> filteredMatches(String text, String pattern) {
    int n = text.length(), m = pattern.length(); List<Integer> result = new ArrayList<>();
    if (m == 0) { for (int i = 0; i <= n; i++) result.add(i); return result; }
    if (m > n) return result;
    long power = 1, wanted = 0, window = 0;
    for (int i = 0; i < m; i++) {
        if (i > 0) power = power*31%101;
        wanted = (wanted*31+pattern.charAt(i))%101;
        window = (window*31+text.charAt(i))%101;
    }
    for (int start = 0; start+m <= n; start++) {
        if (window == wanted && text.regionMatches(start,pattern,0,m)) result.add(start);
        if (start+m < n) {
            window = (window-text.charAt(start)*power%101+101)%101;
            window = (window*31+text.charAt(start+m))%101;
        }
    }
    return result;
}`
  })
}];
export default makeGuide({
  patternId: 'string-matching',
  goal: 'Reuse matched information while keeping positions, lengths and exact equality distinct.',
  overview: {
    when: 'Repeated pattern-prefix comparisons dominate a string workload.',
    think: 'Define what matched information means, how mismatch fallback works, whether overlaps count and how empty patterns behave.',
    why: 'KMP borders and Z windows reuse justified character comparisons. A hash only filters candidates unless actual equality is checked.',
    fails: 'Do not mix prefix lengths with sums or array positions. Alphabet, UTF-16 versus code-point boundaries, separators and collisions are real contract choices.'
  },
  baseline: 'Directly compare every candidate start for a small O(n×m) reference. KMP/Z here are compact worked comparisons, not a full string-algorithm course.',
  terms: [{
    term: 'Border',
    meaning: 'A proper prefix that is also a suffix of a string.'
  }, {
    term: 'Fingerprint',
    meaning: 'A compact value used to filter candidates; equality of values need not imply equality of strings.'
  }],
  subpatterns,
  partial: {
    question: 'Equal rolling fingerprints prove exact substring equality?',
    options: ['Yes', 'No; compare the candidate when exact correctness is required'],
    answer: 1,
    explanation: 'Different strings can share a fingerprint. The exact check preserves correctness.'
  },
  practice: [practice('neetcode-150', 'sliding-window', 'permutation-in-string', 'Permutation in String — contrast counts with exact order')],
  sources: [sources.kmp, sources.z, sources.rolling],
  tasks: [{
    prompt: 'Assumption: text aaaa, pattern aa. Return every start, including overlaps.',
    constraints: ['Positions start at 0.', 'Exact character order matters.'],
    hints: ['Move the start by one, not by pattern length.', 'The final eligible start is 2.'],
    answer: {
      explanation: '[0,1,2]. After a full match, retaining a valid border allows the next overlapping match.',
      rubric: ['I included overlaps.', 'I returned starts, not ends.', 'I stated the empty-pattern convention.'],
      next: 'Check a probabilistic shortcut.'
    }
  }, {
    prompt: 'Assumption: two different substrings happen to have the same rolling fingerprint. Can an exact matcher accept without checking characters?',
    constraints: ['Exact correctness is required.', 'A collision is explicitly given.'],
    hints: ['The fingerprint lost information.', 'The real strings still differ.'],
    answer: {
      explanation: 'No. Compare actual characters or use a deterministic exact method. A candidate fingerprint is not an equality proof.',
      rubric: ['I handled the given collision.', 'I preserved exact correctness.', 'I did not claim a second hash makes collisions impossible.'],
      next: 'Compare prefix-array meanings.'
    }
  }, {
    prompt: 'Assumption: text ababa and convention Z[0]=0. What is Z[2]?',
    constraints: ['Z measures the prefix match starting at that position.', 'Do not use a prefix-sum interpretation.'],
    hints: ['The suffix from 2 is aba.', 'Compare it with the beginning aba.'],
    answer: {
      explanation: '3. The prefix aba matches the three characters starting at position 2.',
      rubric: ['I used a starting-position meaning.', 'I bounded the suffix.', 'I distinguished Z from the prefix function.'],
      next: 'Choose exact matching versus count-based matching from the question.'
    }
  }]
});

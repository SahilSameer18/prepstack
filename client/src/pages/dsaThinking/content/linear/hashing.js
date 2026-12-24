import { example, makeGuide, practice, sources, step } from "./authoring.js";
const subpatterns = [{
  id: "complement-lookup",
  title: "Look up the missing partner",
  when: "A current value needs an earlier partner and its original position.",
  think: "Compute the value needed to reach the target. Query before inserting the current value.",
  why: "The map contains only earlier positions, so a found partner is a different position.",
  fails: "Inserting first can reuse one position: [3] has no distinct pair summing to 6.",
  costs: "O(n) expected time with suitably dispersed hashes; O(n) space. HashMap lookup is not an unconditional worst-case O(1) guarantee.",
  example: example({
    title: "Remember earlier positions",
    input: "[6, 2, 5], target 7. Return two positions or an empty array.",
    values: [6, 2, 5],
    expected: "[1, 2]",
    columns: ["Value", "Needed", "Decision"],
    steps: [step(["6", "1", "Remember 6 at 0"], [0], "No earlier partner."), step(["2", "5", "Remember 2 at 1"], [1], "No earlier partner."), step(["5", "2", "Return [1, 2]"], [2], "The earlier 2 is at position 1.")],
    code: `static int[] hashPair(int[] values, long target) {
    Map<Long, Integer> earlier = new HashMap<>();
    for (int i = 0; i < values.length; i++) {
        Integer partner = earlier.get(target - values[i]);
        if (partner != null) return new int[] {partner, i};
        earlier.put((long) values[i], i);
    }
    return new int[0];
}`
  })
}, {
  id: "frequency-counts",
  title: "Count multiplicity, not just membership",
  when: "You need occurrence counts or the number of earlier equal partners.",
  think: "Add the earlier frequency to the answer before increasing that frequency.",
  why: "Each pair is counted once, when its later position is processed.",
  fails: "A set cannot distinguish [2] from [2, 2, 2] for pair counting. The latter has 3 pairs.",
  costs: "O(n) expected time; O(d) space for d distinct values. Use long for pair counts.",
  example: example({
    title: "Count equal-position pairs",
    input: "[2, 2, 2]. Count equal pairs i < j.",
    values: [2, 2, 2],
    expected: "3",
    columns: ["Position", "Earlier equals", "Pairs"],
    steps: [step(["0", "0", "0"], [0], "No earlier partner."), step(["1", "1", "1"], [1], "One new pair."), step(["2", "2", "3"], [2], "Two more pairs: 1 + 2 = 3.")],
    code: `static long equalPairs(int[] values) {
    Map<Integer, Long> frequency = new HashMap<>();
    long pairs = 0;
    for (int value : values) {
        long earlier = frequency.getOrDefault(value, 0L);
        pairs += earlier;
        frequency.put(value, earlier + 1);
    }
    return pairs;
}`
  })
}, {
  id: "canonical-grouping",
  title: "Group by a complete key",
  when: "Items belong together when all relevant features match, such as letter counts.",
  think: "For lowercase English words, store all 26 counts with separators, or sort the characters.",
  why: "Equal count vectors mean equal letter multiplicities, independent of character order.",
  fails: "A set of letters wrongly groups ab and aab. Decimal counts without separators can also be ambiguous.",
  costs: "O(L + 26w) expected time for w words and L total characters; keys and groups need storage. Other alphabets need another representation.",
  example: example({
    title: "Build complete signatures",
    input: "Lowercase words [ab, ba, aab]. Group anagrams.",
    values: ["ab", "ba", "aab"],
    expected: "[[ab, ba], [aab]]",
    columns: ["Word", "Counts", "Group"],
    steps: [step(["ab", "a:1, b:1", "first"], [0], "Record both counts."), step(["ba", "a:1, b:1", "first"], [1], "Same key despite different order."), step(["aab", "a:2, b:1", "second"], [2], "The extra a changes the key.")],
    code: `static List<List<String>> groupWords(String[] words) {
    Map<String, List<String>> groups = new LinkedHashMap<>();
    for (String word : words) {
        int[] counts = new int[26];
        for (int i = 0; i < word.length(); i++) counts[word.charAt(i) - 'a']++;
        StringBuilder key = new StringBuilder();
        for (int count : counts) key.append('#').append(count);
        groups.computeIfAbsent(key.toString(), ignored -> new ArrayList<>()).add(word);
    }
    return new ArrayList<>(groups.values());
}`
  })
}, {
  id: "set-runs",
  title: "Recognize the start of a value-run",
  when: "Find consecutive integer values regardless of original positions.",
  think: "Store distinct values. Extend only from a value with no predecessor.",
  why: "Each run has one start, so extensions do not repeat the entire run from every member.",
  fails: "Starting everywhere can repeat quadratic work. Guard MIN_VALUE - 1 and MAX_VALUE + 1 against int wraparound.",
  costs: "O(n) expected time and O(d) space. Consecutive values need not form a consecutive subarray.",
  example: example({
    title: "Extend each run once",
    input: "[8, 3, 2, 4, 3]. Return the longest consecutive-value run length.",
    values: [8, 3, 2, 4, 3],
    expected: "3",
    columns: ["Candidate", "Decision", "Run"],
    steps: [step(["2", "No predecessor 1", "2, 3, 4"], [2, 1, 3], "This run has length 3; duplicate 3 adds no new value."), step(["3", "Predecessor exists", "Skip extension"], [1], "Extending again would repeat work.")],
    code: `static int longestRun(int[] values) {
    Set<Integer> seen = new HashSet<>();
    for (int value : values) seen.add(value);
    int best = 0;
    for (int start : seen) {
        if (start != Integer.MIN_VALUE && seen.contains(start - 1)) continue;
        int end = start;
        int length = 1;
        while (end != Integer.MAX_VALUE && seen.contains(end + 1)) {
            end++;
            length++;
        }
        best = Math.max(best, length);
    }
    return best;
}`
  })
}];
export default makeGuide({
  patternId: "hashing",
  goal: "Choose what the lookup must remember: a position, count, complete key or membership.",
  overview: {
    when: "Consider hashing when repeated searches or grouping dominate a direct method.",
    think: "Define both key and value before writing get or put. Distinguish the same value from the same position.",
    why: "The map summarizes processed input; update order controls which items are eligible.",
    fails: "A map neither automatically sorts keys nor preserves every duplicate. An incomplete key solves a different problem.",
    baseline: "Repeated linear lookup can take O(n²). A map often reduces this to expected O(n), using extra storage. Include key-building costs."
  },
  terms: [{
    term: "Multiplicity",
    meaning: "How many times a value occurs."
  }, {
    term: "Canonical key",
    meaning: "One representation shared by items that belong together."
  }],
  subpatterns,
  partial: {
    question: "When should the current value enter an earlier-position pair map?",
    options: ["Before the partner query", "After the partner query"],
    answer: 1,
    explanation: "Query first so the current position cannot become its own partner. Equal values at different positions remain valid."
  },
  practice: [practice("neetcode-150", "arrays-hashing", "two-sum", "Two Sum — positions"), practice("neetcode-150", "arrays-hashing", "group-anagrams", "Group Anagrams — complete keys"), practice("neetcode-150", "arrays-hashing", "longest-consecutive-sequence", "Longest Consecutive Sequence — run starts")],
  sources: [sources.maps, sources.arrays, sources.numeric],
  tasks: [{
    prompt: "Assumption: [9, 4, 6], target 10. Return two original zero-based positions.",
    constraints: ["Positions must differ.", "Input is unsorted."],
    hints: ["What partner does each value need?", "Remember earlier positions."],
    answer: {
      explanation: "[1, 2] gives 4 + 6 = 10. Lookup or checking all pairs can work; explain their different costs.",
      rubric: ["I kept original positions.", "I did not reuse a position.", "I justified update order and cost."],
      next: "Change membership into counting."
    }
  }, {
    prompt: "Assumption: [5, 5, 5, 5]. Count equal-value position pairs i < j.",
    constraints: ["Count every pair once.", "A boolean duplicate answer is insufficient."],
    hints: ["Later positions have 0, 1, 2 and 3 earlier partners.", "A set loses these counts."],
    answer: {
      explanation: "0 + 1 + 2 + 3 = 6 pairs. Frequencies or pair enumeration work.",
      rubric: ["I counted positions.", "I avoided double counting.", "I used a wide enough counter."],
      next: "Choose a complete grouping key."
    }
  }, {
    prompt: "Assumption: labels [abb, bab, ab, bba]. Group equal letter multiplicities.",
    constraints: ["Lowercase English letters.", "Group order does not matter."],
    hints: ["abb and ab have the same distinct letters.", "Compare full counts or sorted characters."],
    answer: {
      explanation: "[[abb, bab, bba], [ab]] is valid. Distinct-letter sets are insufficient.",
      rubric: ["My key includes counts.", "I justified equality of keys.", "I counted key-construction cost."],
      next: "Reuse the right information, rather than a map template."
    }
  }]
});

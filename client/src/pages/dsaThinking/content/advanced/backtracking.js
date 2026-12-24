import { example, step, makeGuide, practice, sources } from "./authoring.js";
const subpatterns = [{
  id: "subset-choose-skip",
  title: "Choose or skip each position",
  when: "Enumerate subsets of distinct input values; output size fits the limits.",
  think: "A call handles the next position. Skip it, or append it, explore, then undo. Copy the path at a leaf.",
  why: "Every subset has exactly one include/exclude decision sequence. Undo restores the parent state for its next branch.",
  fails: "Saving the same mutable path object makes outputs alias. Repeated input values need a separate duplicate-output rule.",
  costs: "O(n × 2ⁿ) output time/space, O(n) auxiliary path/stack. The empty input has one subset: empty.",
  example: example({
    title: "A leaf needs a snapshot",
    input: "Distinct values [1, 2], skip branch before choose branch.",
    values: [1, 2],
    columns: ["Decisions", "Copied output"],
    steps: [step(["skip, skip", "[]"], [], "The empty subset is a real output."), step(["skip, choose", "[2]"], [1], "Copy before undo."), step(["choose, choose", "[1, 2]"], [0, 1], "Other branches keep their own snapshots.")],
    expected: "[[], [2], [1], [1, 2]]",
    code: `static List<List<Integer>> allSubsets(int[] values) {
    List<List<Integer>> result = new ArrayList<>();
    subsetVisit(values, 0, new ArrayList<>(), result);
    return result;
}
static void subsetVisit(int[] values, int i, List<Integer> path, List<List<Integer>> result) {
    if (i == values.length) { result.add(new ArrayList<>(path)); return; }
    subsetVisit(values, i + 1, path, result);
    path.add(values[i]);
    subsetVisit(values, i + 1, path, result);
    path.remove(path.size() - 1);
}`
  })
}, {
  id: "permutation-used-choices",
  title: "Separate used positions from duplicate values",
  when: "Enumerate distinct arrangements of a small multiset.",
  think: "Sort a copy. Track used positions. At one depth, skip a repeated value while its equal predecessor is still unused.",
  why: "The used array prevents position reuse. The same-depth duplicate rule chooses one representative order for indistinguishable equal copies.",
  fails: "Skipping every repeated value loses arrangements requiring both copies. Forgetting undo prevents later branches from using a position.",
  costs: "O(n × n!) time as a loose upper bound, O(n) auxiliary state plus output. Sorting does not mutate input.",
  example: example({
    title: "Equal values still occupy two positions",
    input: "[1, 1, 2]. Return distinct permutations.",
    values: [1, 1, 2],
    columns: ["First value", "Completions"],
    steps: [step(["1", "[1,1,2], [1,2,1]"], [0], "Do not branch again on the second unused 1 at the same depth."), step(["2", "[2,1,1]"], [2], "Both 1 positions remain available at deeper levels.")],
    expected: "[[1, 1, 2], [1, 2, 1], [2, 1, 1]]",
    code: `static List<List<Integer>> uniquePermutations(int[] input) {
    int[] values = input.clone(); Arrays.sort(values);
    List<List<Integer>> result = new ArrayList<>();
    permutationVisit(values, new boolean[values.length], new ArrayList<>(), result);
    return result;
}
static void permutationVisit(int[] values, boolean[] used, List<Integer> path, List<List<Integer>> result) {
    if (path.size() == values.length) { result.add(new ArrayList<>(path)); return; }
    for (int i = 0; i < values.length; i++) {
        if (used[i] || (i > 0 && values[i] == values[i-1] && !used[i-1])) continue;
        used[i] = true; path.add(values[i]);
        permutationVisit(values, used, path, result);
        path.remove(path.size()-1); used[i] = false;
    }
}`
  })
}, {
  id: "positive-combination-pruning",
  title: "Prune only after proving remaining choices cannot fit",
  when: "Small positive candidate values may be reused to reach a small nonnegative target.",
  think: "Sort a copy. Keep a starting index so combinations stay ordered. Break when the next positive value exceeds the remaining target.",
  why: "Larger sorted choices also exceed the remaining target. Reusing the same index allows another copy; moving the start avoids reordered duplicates.",
  fails: "Zero can cause nontermination; negatives invalidate this pruning. Ordered sequences are a different output contract.",
  costs: "Output-sensitive exponential search in target/minimum value; depth at most that ratio. Copying each answer costs its length. Small targets only.",
  example: example({
    title: "Reuse without reordering",
    input: "Candidates [2, 3], target 6. Candidates are positive; combinations are unordered.",
    values: [2, 3],
    columns: ["Path", "Remaining"],
    steps: [step(["[2,2,2]", "0"], [0], "Record a copy."), step(["[2,3]", "1"], [0, 1], "No positive candidate can complete this branch."), step(["[3,3]", "0"], [1], "No reordered duplicate is generated.")],
    expected: "[[2, 2, 2], [3, 3]]",
    code: `static List<List<Integer>> combinations(int[] input, int target) {
    if (target < 0) throw new IllegalArgumentException();
    int[] values = input.clone(); Arrays.sort(values);
    for (int value : values) if (value <= 0) throw new IllegalArgumentException();
    List<List<Integer>> result = new ArrayList<>();
    combinationVisit(values, 0, target, new ArrayList<>(), result);
    return result;
}
static void combinationVisit(int[] values, int start, int remaining, List<Integer> path, List<List<Integer>> result) {
    if (remaining == 0) { result.add(new ArrayList<>(path)); return; }
    for (int i = start; i < values.length; i++) {
        if (i > start && values[i] == values[i-1]) continue;
        if (values[i] > remaining) break;
        path.add(values[i]);
        combinationVisit(values, i, remaining-values[i], path, result);
        path.remove(path.size()-1);
    }
}`
  })
}, {
  id: "grid-path-undo",
  title: "Use path-local visits, then undo",
  when: "Find a short word through four-neighbour cells without reusing a cell in one path.",
  think: "Track the word position and path-local used cells. Clear the mark after exploring the current cell.",
  why: "The mark forbids reuse in this path; undo leaves the cell available to a different path.",
  fails: "One permanent visited set for the whole search can discard valid later paths. Diagonal moves are outside this contract.",
  costs: "Loose O(rows × columns × 4ᴸ) time for length L, O(rows × columns + L) extra space. Rectangular board; word length and call depth must be small.",
  example: example({
    title: "A cell can help another branch",
    input: "Board [[a,b],[c,d]], word abdc; move horizontally or vertically.",
    values: ["a", "b", "c", "d"],
    columns: ["Path", "Next"],
    steps: [step(["a → b", "d"], [0, 1], "Do not revisit a."), step(["a → b → d → c", "complete"], [3, 2], "The path uses four different cells.")],
    expected: "true",
    code: `static boolean boardWord(char[][] board, String word) {
    if (word.isEmpty()) return true;
    if (board.length == 0 || board[0].length == 0) return false;
    boolean[][] used = new boolean[board.length][board[0].length];
    for (int r = 0; r < board.length; r++) for (int c = 0; c < board[0].length; c++)
        if (wordVisit(board, word, 0, r, c, used)) return true;
    return false;
}
static boolean wordVisit(char[][] board, String word, int i, int r, int c, boolean[][] used) {
    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length || used[r][c] || board[r][c] != word.charAt(i)) return false;
    if (i + 1 == word.length()) return true;
    used[r][c] = true;
    boolean found = wordVisit(board,word,i+1,r+1,c,used) || wordVisit(board,word,i+1,r-1,c,used)
        || wordVisit(board,word,i+1,r,c+1,used) || wordVisit(board,word,i+1,r,c-1,used);
    used[r][c] = false;
    return found;
}`
  })
}];
export default makeGuide({
  patternId: "backtracking",
  goal: "Make each branch independent: choose, explore and undo exactly what you changed.",
  overview: {
    when: "You need to explore a manageable set of combinations, arrangements or constrained paths.",
    think: "Name one call’s partial answer, remaining choices, success condition and undo step. Justify every pruned branch.",
    why: "Complete branching covers the intended choices; safe pruning removes only impossible or duplicate outputs.",
    fails: "Shared path aliases, missing undo, zero-cost recursive choices and unsafe pruning can silently lose answers or never terminate."
  },
  baseline: "Enumerating every candidate and filtering is a valid small-input reference. Backtracking narrows exploration but does not remove exponential output costs.",
  terms: [{
    term: "Backtracking",
    meaning: "Explore a temporary choice, then restore state before trying another."
  }, {
    term: "Pruning",
    meaning: "Skip a branch after showing it cannot produce a required answer."
  }],
  subpatterns,
  partial: {
    question: "Why copy a path when saving an answer?",
    options: ["Later undo changes the same mutable path", "Copying makes exponential output constant time"],
    answer: 0,
    explanation: "The result needs a snapshot. Copying protects it from later additions and removals."
  },
  practice: [practice("neetcode-150", "backtracking", "subsets", "Subsets — include/exclude choices"), practice("neetcode-150", "backtracking", "word-search", "Word Search — path-local state")],
  sources: [sources.recursion],
  tasks: [{
    prompt: "Assumption: distinct values [3, 5]. How many subsets exist, including empty?",
    constraints: ["Order within a subset follows input.", "Each position is chosen at most once."],
    hints: ["Each position has two decisions.", "Include the empty subset."],
    answer: {
      explanation: "4: [], [3], [5], [3,5]. Copy each output rather than sharing one mutable path.",
      rubric: ["I included empty.", "I avoided repeated positions.", "I separated saved answers from working state."],
      next: "Remove a positivity assumption."
    }
  }, {
    prompt: "Assumption: reusable candidates [0, 2], target 2. Is endlessly choosing the zero a terminating search?",
    constraints: ["A choice recurses with remaining minus chosen value.", "No extra depth bound exists."],
    hints: ["Subtracting zero leaves remaining unchanged.", "A base case at zero remaining is not reached on that branch."],
    answer: {
      explanation: "No. That branch makes no progress. The positive-candidate method rejects zero; allowing zero needs a different finite-output contract.",
      rubric: ["I detected no progress.", "I checked the output domain.", "I did not reuse positive-only pruning blindly."],
      next: "Think about path-local visits."
    }
  }, {
    prompt: "Assumption: one-row board [[a,b]], requested word aba. A path cannot reuse a cell.",
    constraints: ["Only horizontal/vertical neighbours.", "Each original cell may appear once per path."],
    hints: ["There are only two cells.", "The last a would reuse the first cell."],
    answer: {
      explanation: "False. Two cells cannot supply this three-step word without reuse. A different start may reuse a cell only in a separate attempted path.",
      rubric: ["I kept path-local identity.", "I restored failed branches.", "I preserved the board."],
      next: "State the exponential search and output limits honestly."
    }
  }]
});

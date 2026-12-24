import catalog from "../../../../data/dsaThinkingCatalog.json" with { type: "json" };
import manifest from "./manifest.json" with { type: "json" };
export const sources = {
  container: {
    title: 'Walkccc: container reference',
    url: 'https://walkccc.me/LeetCode/problems/11/'
  },
  water: {
    title: 'Walkccc: trapped-water reference',
    url: 'https://walkccc.me/LeetCode/problems/42/'
  },
  unique: {
    title: 'Walkccc: last-seen reference',
    url: 'https://walkccc.me/LeetCode/problems/3/'
  },
  except: {
    title: 'Walkccc: prefix/suffix product reference',
    url: 'https://walkccc.me/LeetCode/problems/238/'
  },
  rowMajor: {
    title: 'Walkccc: row-major search reference (complexity corrected in this guide)',
    url: 'https://walkccc.me/LeetCode/problems/74/'
  },
  price: {
    title: 'Walkccc: one-transaction reference',
    url: 'https://walkccc.me/LeetCode/problems/121/'
  },
  arrays: {
    title: "Java 21: Arrays",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html"
  },
  numeric: {
    title: "Java 21: numeric promotion",
    url: "https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6"
  },
  maps: {
    title: "Java 21: HashMap",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html"
  },
  deque: {
    title: "Java 21: ArrayDeque",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html"
  },
  pointers: {
    title: "USACO Guide: two pointers",
    url: "https://usaco.guide/silver/two-pointers"
  },
  prefix: {
    title: "USACO Guide: prefix sums",
    url: "https://usaco.guide/silver/prefix-sums"
  },
  ranges: {
    title: "USACO Guide: more prefix sums and difference arrays",
    url: "https://usaco.guide/silver/more-prefix-sums"
  },
  search: {
    title: "CP Algorithms: binary search and predicates",
    url: "https://cp-algorithms.com/num_methods/binary_search.html"
  },
  selection: {
    title: "CP Algorithms: selection conditions",
    url: "https://cp-algorithms.com/sequences/k-th.html"
  },
  monotonic: {
    title: "USACO Guide: monotonic stacks",
    url: "https://usaco.guide/gold/stacks"
  },
  windowQueue: {
    title: "CP Algorithms: minimum stack and queue",
    url: "https://cp-algorithms.com/data_structures/stack_queue_modification.html"
  },
  greedy: {
    title: "USACO Guide: greedy choices and counterexamples",
    url: "https://usaco.guide/silver/greedy-sorting"
  },
  kadane: {
    title: "CP Algorithms: maximum-sum subarray",
    url: "https://cp-algorithms.com/others/maximum_average_segment.html"
  },
  majority: {
    title: "Boyer and Moore: majority vote",
    url: "https://www.cs.utexas.edu/~moore/best-ideas/mjrty/"
  },
  bigInteger: {
    title: "Java 21: BigInteger arithmetic",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigInteger.html"
  },
  negativeWindow: {
    title: "Walkccc: prefix/deque solution reference",
    url: "https://walkccc.me/LeetCode/problems/862/"
  },
  histogram: {
    title: "Walkccc: histogram boundary reference",
    url: "https://walkccc.me/LeetCode/problems/84/"
  },
  cover: {
    title: "Walkccc: minimum-cover state reference",
    url: "https://walkccc.me/LeetCode/problems/76/"
  },
  jumps: {
    title: "Walkccc: jump-layer reference",
    url: "https://walkccc.me/LeetCode/problems/45/"
  },
  product: {
    title: "Walkccc: product-state reference",
    url: "https://walkccc.me/LeetCode/problems/152/"
  },
  zeroes: {
    title: "Walkccc: matrix marker reference",
    url: "https://walkccc.me/LeetCode/problems/73/"
  },
  matrixSearch: {
    title: "Walkccc: ordered matrix reference",
    url: "https://walkccc.me/LeetCode/problems/240/"
  }
};
export const step = (cells, focus, explanation) => ({
  cells,
  focus,
  explanation
});
export function example({
  title,
  input,
  values,
  columns,
  steps,
  code,
  expected,
  note
}) {
  return {
    title,
    prompt: `Assumption: ${input} Inputs are non-null. Positions start at 0.`,
    values,
    trace: {
      columns,
      steps
    },
    code,
    expected,
    codeNote: note || "Java 21 method inside a class. Collection examples use java.util imports; BigInteger examples also import java.math.BigInteger. Check the stated input conditions before reusing the code."
  };
}
export const practice = (sheet, topic, slug, label) => ({
  sheet,
  topic,
  label,
  ref: {
    kind: "problem",
    id: `https://leetcode.com/problems/${slug}/`
  }
});

// Only common structure is filled here. Reasoning, examples, traps and task
// feedback remain authored in the family file, rather than a generic template.
export function makeGuide({
  patternId,
  goal,
  overview,
  terms,
  subpatterns,
  partial,
  tasks,
  practice: references,
  sources: referencesRead
}) {
  const pattern = catalog.patterns.find(entry => entry.id === patternId);
  const taskIds = manifest.find(entry => entry.patternId === patternId)?.taskIds;
  if (!pattern || taskIds?.length !== tasks.length) throw new Error(`Reconcile guide manifest: ${patternId}`);
  const headings = ["When to use it", "How to think", "Why it works", "When it fails"];
  return {
    id: pattern.guide,
    patternId,
    title: pattern.title,
    status: "development",
    version: `development-dsa-${patternId}-v1`,
    goal,
    prerequisites: pattern.prerequisites,
    terms: [...new Map([{
      term: "State",
      meaning: "The information kept at a particular step."
    }, {
      term: "Invariant",
      meaning: "A statement that stays true before and after each step."
    }, ...terms].map(entry => [entry.term, entry])).values()],
    reasoning: ["when", "think", "why", "fails"].map((key, index) => ({
      title: headings[index],
      text: overview[key]
    })),
    baseline: overview.baseline,
    example: subpatterns[0].example,
    partial,
    subpatterns,
    practice: references,
    sources: referencesRead,
    tasks: tasks.map((task, index) => ({
      ...task,
      id: taskIds[index],
      version: task.version || "1",
      title: task.title || ["Try a new input", "Check a changed condition", "Apply the idea in another setting"][index],
      hints: task.hints.map((hint, hintIndex) => typeof hint === "string" ? {
        title: `Hint ${hintIndex + 1}`,
        text: hint
      } : hint)
    }))
  };
}

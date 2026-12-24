import catalog from "../../../../data/dsaThinkingCatalog.json" with { type: "json" };
import manifest from "./manifest.json" with { type: "json" };
export { example, step, practice } from "../linear/authoring.js";
const cp = "https://cp-algorithms.com/";
export const sources = {
  lists: {
    title: "Open Data Structures: singly linked lists",
    url: "https://opendatastructures.org/ods-java/3_1_SLList_Singly_Linked_Li.html"
  },
  recursion: {
    title: "USACO: recursive search",
    url: "https://usaco.guide/bronze/complete-rec"
  },
  trees: {
    title: "Princeton: binary search trees",
    url: "https://www.cs.princeton.edu/courses/archive/spring21/cos226/lectures/32BinarySearchTrees.pdf"
  },
  trie: {
    title: "Princeton: tries",
    url: "https://www.cs.princeton.edu/courses/archive/spring21/cos226/lectures/52Tries.pdf"
  },
  bfs: {
    title: "CP Algorithms: BFS",
    url: cp + "graph/breadth-first-search.html"
  },
  dfs: {
    title: "CP Algorithms: DFS",
    url: cp + "graph/depth-first-search.html"
  },
  topo: {
    title: "CP Algorithms: topological order",
    url: cp + "graph/topological-sort.html"
  },
  dsu: {
    title: "CP Algorithms: disjoint sets",
    url: cp + "data_structures/disjoint_set_union.html"
  },
  dijkstra: {
    title: "CP Algorithms: sparse Dijkstra",
    url: cp + "graph/dijkstra_sparse.html"
  },
  zeroOne: {
    title: "CP Algorithms: 0–1 BFS",
    url: cp + "graph/01_bfs.html"
  },
  bellman: {
    title: "CP Algorithms: Bellman–Ford",
    url: cp + "graph/bellman_ford.html"
  },
  floyd: {
    title: "CP Algorithms: Floyd–Warshall",
    url: cp + "graph/all-pair-shortest-path-floyd-warshall.html"
  },
  kruskal: {
    title: "CP Algorithms: Kruskal with DSU",
    url: cp + "graph/mst_kruskal_with_dsu.html"
  },
  prim: {
    title: "CP Algorithms: Prim",
    url: cp + "graph/mst_prim.html"
  },
  bridges: {
    title: "CP Algorithms: bridges",
    url: cp + "graph/bridge-searching.html"
  },
  cuts: {
    title: "CP Algorithms: articulation points",
    url: cp + "graph/cutpoints.html"
  },
  scc: {
    title: "CP Algorithms: strong components",
    url: cp + "graph/strongly-connected-components.html"
  },
  euler: {
    title: "CP Algorithms: Euler paths",
    url: cp + "graph/euler_path.html"
  },
  heap: {
    title: "Java 21: PriorityQueue",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html"
  },
  dp: {
    title: "CP Algorithms: DP introduction",
    url: cp + "dynamic_programming/intro-to-dp.html"
  },
  knapsack: {
    title: "CP Algorithms: knapsack",
    url: cp + "dynamic_programming/knapsack.html"
  },
  lis: {
    title: "CP Algorithms: increasing subsequence",
    url: cp + "dynamic_programming/longest_increasing_subsequence.html"
  },
  treeDP: {
    title: "USACO: tree DP",
    url: "https://usaco.guide/gold/dp-trees"
  },
  intervalDP: {
    title: "USACO: interval DP",
    url: "https://usaco.guide/gold/dp-ranges"
  },
  subsetDP: {
    title: "USACO: subset DP",
    url: "https://usaco.guide/gold/dp-bitmasks"
  },
  digitDP: {
    title: "USACO: digit DP",
    url: "https://usaco.guide/gold/digit-dp"
  },
  bits: {
    title: "Java 21: shift operators",
    url: "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19"
  },
  integers: {
    title: "Java 21: Integer",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html"
  },
  gcd: {
    title: "CP Algorithms: Euclidean algorithm",
    url: cp + "algebra/euclid-algorithm.html"
  },
  counting: {
    title: "CP Algorithms: binomial coefficients",
    url: cp + "combinatorics/binomial-coefficients.html"
  },
  geometry: {
    title: "CP Algorithms: oriented area",
    url: cp + "geometry/oriented-triangle-area.html"
  },
  kmp: {
    title: "CP Algorithms: prefix function",
    url: cp + "string/prefix-function.html"
  },
  z: {
    title: "CP Algorithms: Z function",
    url: cp + "string/z-function.html"
  },
  rolling: {
    title: "CP Algorithms: string hashing",
    url: cp + "string/string-hashing.html"
  },
  fenwick: {
    title: "CP Algorithms: Fenwick tree",
    url: cp + "data_structures/fenwick.html"
  },
  segment: {
    title: "CP Algorithms: segment tree",
    url: cp + "data_structures/segment_tree.html"
  }
};
export const listType = `static class ListNode {
    int value;
    ListNode next;
    ListNode(int value) { this.value = value; }
}`;
export const treeType = `static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value; this.left = left; this.right = right;
    }
}`;

// This batch has its own permanent task namespace. Leave the checked 4.2
// factory/manifest intact so earlier content and verification remain stable.
export function makeGuide({
  patternId,
  overview,
  terms,
  subpatterns,
  partial,
  tasks,
  ...details
}) {
  const pattern = catalog.patterns.find(entry => entry.id === patternId);
  const entry = manifest.find(entry => entry.patternId === patternId);
  if (!pattern || entry?.taskIds.length !== tasks.length) throw new Error("Reconcile advanced task manifest");
  return {
    ...details,
    id: pattern.guide,
    patternId,
    title: pattern.title,
    status: "development",
    version: `development-dsa-${patternId}-v1`,
    prerequisites: pattern.prerequisites,
    terms: [{
      term: "State",
      meaning: "The information kept at a particular step."
    }, {
      term: "Invariant",
      meaning: "A statement kept true by each step."
    }, ...terms],
    reasoning: ["when", "think", "why", "fails"].map((key, index) => ({
      title: ["When to use it", "How to think", "Why it works", "When it fails"][index],
      text: overview[key]
    })),
    example: subpatterns[0].example,
    subpatterns,
    partial,
    tasks: tasks.map((task, index) => ({
      ...task,
      id: entry.taskIds[index],
      version: "1",
      title: ["Try a new input", "Check a changed condition", "Apply the idea in another setting"][index],
      hints: task.hints.map((text, index) => ({
        title: `Hint ${index + 1}`,
        text
      }))
    }))
  };
}
export { unionType, weightedType, distanceLimit } from './javaTypes.js';

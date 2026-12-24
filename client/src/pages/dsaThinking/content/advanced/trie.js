import { example, step, makeGuide, practice, sources } from './authoring.js';
const supportCode = `static class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean terminal;
}
static TrieNode buildTrie(String[] words) {
    TrieNode root = new TrieNode();
    for (String word : words) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int index = c-'a';
            if (node.children[index] == null) node.children[index] = new TrieNode();
            node = node.children[index];
        }
        node.terminal = true;
    }
    return root;
}`;
const subpatterns = [{
  id: 'trie-terminal-prefix',
  title: 'Separate a prefix path from a complete key',
  when: 'Many queries share prefixes; dictionary and query use lowercase a–z.',
  think: 'Follow one edge per character. Reaching a node proves a prefix path, while its terminal flag proves a stored complete word.',
  why: 'Words with the same prefix share the same initial route; a separate terminal marker distinguishes a word from its longer extensions.',
  fails: 'A path for car does not imply car was inserted when only cart was inserted. A 26-way node does not support arbitrary Unicode.',
  costs: 'Build O(total input characters) time and O(26 × created nodes) references. Query O(length) time. Empty prefix matches the root; empty word needs an inserted terminal root.',
  example: example({
    title: 'A path can exist without a terminal word',
    input: 'Dictionary [cart], query car. Return [prefix exists, exact word exists].',
    values: ['c', 'a', 'r', 't'],
    columns: ['Query end', 'Flags'],
    steps: [step(['r', 'path yes, terminal no'], [2], 'The inserted word continues to t.'), step(['t', 'terminal yes'], [3], 'cart, not car, was inserted.')],
    expected: '[true, false]',
    code: `static boolean[] trieQuery(String[] words, String query) {
    TrieNode node = buildTrie(words);
    for (char c : query.toCharArray()) {
        node = node.children[c-'a'];
        if (node == null) return new boolean[]{false,false};
    }
    return new boolean[]{true,node.terminal};
}`
  })
}, {
  id: 'trie-wildcard-branching',
  title: 'Branch only at a wildcard',
  when: 'Match a whole lowercase dictionary word; dot represents exactly one character.',
  think: 'For a normal letter follow one edge. For dot, try existing children. Accept only when the pattern ends at a terminal node.',
  why: 'Each branch represents one allowed character at that position. Terminal checking preserves the whole-word requirement.',
  fails: 'Dot is not a zero-or-more wildcard. A prefix match is insufficient. Many wildcards can create a large search, unlike an exact single-path query.',
  costs: 'Build cost plus search up to O(26ᴸ) as a loose bound, bounded by explored trie paths; O(L) recursion depth. Small patterns only.',
  example: example({
    title: 'A wildcard consumes one edge',
    input: 'Dictionary [cat, cup], pattern c.t.',
    values: ['c', '.', 't'],
    columns: ['Pattern', 'Decision'],
    steps: [step(['c', 'Follow c'], [0], 'Only one edge is possible.'), step(['.', 'Try existing children'], [1], 'a leads to terminal cat after t.')],
    expected: 'true',
    code: `static boolean wildcardWord(String[] words, String pattern) {
    return wildcardVisit(buildTrie(words),pattern,0);
}
static boolean wildcardVisit(TrieNode node, String pattern, int i) {
    if (node == null) return false;
    if (i == pattern.length()) return node.terminal;
    char c = pattern.charAt(i);
    if (c != '.') return wildcardVisit(node.children[c-'a'],pattern,i+1);
    for (TrieNode child : node.children) if (wildcardVisit(child,pattern,i+1)) return true;
    return false;
}`
  })
}];
export default makeGuide({
  patternId: 'trie',
  goal: 'Choose a trie for shared-prefix work, and keep complete-word meaning explicit.',
  supportCode,
  overview: {
    when: 'Prefix queries or character-by-character branching dominate a dictionary workload.',
    think: 'Specify the alphabet, end-of-word marker, query type and memory budget. Compare a map or sorted dictionary first.',
    why: 'Shared prefix routes reuse character decisions. Terminal markers preserve which complete keys were inserted.',
    fails: 'A trie is not automatically smaller or faster for every workload. Large alphabets, long keys and wildcard branching change its costs.'
  },
  baseline: 'Scanning words is a valid small reference. A hash set often fits exact membership; a sorted list can support prefix ranges. The example query rebuilds for clarity; repeated queries should reuse the constructed root.',
  terms: [{
    term: 'Trie',
    meaning: 'A prefix tree whose edge choices follow characters.'
  }, {
    term: 'Terminal marker',
    meaning: 'A flag showing that a stored word ends at this node.'
  }],
  subpatterns,
  partial: {
    question: 'Only cart was inserted. Does reaching the car node prove exact membership?',
    options: ['Yes', 'No; check the terminal marker'],
    answer: 1,
    explanation: 'The path proves a prefix. Complete-key membership requires a stored ending.'
  },
  practice: [practice('neetcode-150', 'trie', 'implement-trie-prefix-tree', 'Implement Trie — distinguish query types'), practice('neetcode-150', 'trie', 'design-add-and-search-words-data-structure', 'Word Search Structure — wildcard branching')],
  sources: [sources.trie],
  tasks: [{
    prompt: 'Assumption: dictionary [lamp]. Query lam. Return prefix membership and exact membership.',
    constraints: ['Lowercase letters.', 'No other words inserted.'],
    hints: ['lam starts lamp.', 'No word ends after m.'],
    answer: {
      explanation: '[true, false]. A path exists, but its terminal marker is not set.',
      rubric: ['I separated prefix from whole key.', 'I defined the alphabet.', 'I checked empty queries.'],
      next: 'Change the wildcard meaning.'
    }
  }, {
    prompt: 'Assumption: dictionary [cat], pattern c..t. Dot consumes exactly one character. Does it match?',
    constraints: ['Match a whole word.', 'There is no zero-length wildcard.'],
    hints: ['The pattern consumes four characters.', 'cat has three characters.'],
    answer: {
      explanation: 'False. Two dots plus c and t require four character positions.',
      rubric: ['I used the exact wildcard rule.', 'I required a terminal match.', 'I did not accept a prefix.'],
      next: 'Choose a simpler exact-membership structure.'
    }
  }, {
    prompt: 'Assumption: all queries ask whether a whole lowercase word is present; none ask for prefixes. Is a trie the only correct choice?',
    constraints: ['The dictionary fits memory.', 'Compare storage and query needs.'],
    hints: ['Whole keys can be compared directly.', 'A hash set preserves exact membership too.'],
    answer: {
      explanation: 'No. A hash set or sorted dictionary can also work. Choose using the actual workload, key costs and memory rather than the pattern label.',
      rubric: ['I accepted valid alternatives.', 'I compared complete-key costs.', 'I did not invent prefix requirements.'],
      next: 'Use shared paths when the workload benefits from them.'
    }
  }]
});

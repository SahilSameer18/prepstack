import { example, step, makeGuide, practice, sources, listType } from "./authoring.js";
const subpatterns = [{
  id: "save-next-reverse",
  title: "Save the unread link before reversing it",
  when: "Reverse an acyclic singly linked list by reusing its nodes.",
  think: "Keep a reversed prefix and an unread suffix. Save next before changing the current link.",
  why: "Saving next keeps the suffix reachable. Moving one node grows the reversed prefix and shrinks the unread suffix.",
  fails: "Changing next first loses the rest of the list. Cyclic input needs a separate contract. Values do not identify nodes.",
  costs: "O(n) time, O(1) extra space. Mutates links; null returns null.",
  example: example({
    title: "Keep both regions reachable",
    input: "List 1 → 2 → 3 → null. Reuse nodes.",
    values: [1, 2, 3],
    columns: ["Reversed prefix", "Unread suffix"],
    steps: [step(["1", "2 → 3"], [0], "Save the link to 2 before reversing 1."), step(["3 → 2 → 1", "empty"], [2], "Return the new head, not the original one.")],
    expected: "[3, 2, 1]",
    code: `static ListNode reverseLinks(ListNode head) {
    ListNode previous = null, current = head;
    while (current != null) {
        ListNode next = current.next;
        current.next = previous;
        previous = current;
        current = next;
    }
    return previous;
}`
  })
}, {
  id: "dummy-gap-removal",
  title: "Keep a fixed gap and a dummy predecessor",
  when: "Remove the nth node from the end of an acyclic list, with 1 ≤ n ≤ length.",
  think: "Put a dummy before the head. Advance fast by n nodes, then move both until fast is last.",
  why: "The fixed gap places slow immediately before the removed node. The dummy makes head removal use the same splice.",
  fails: "Moving slow onto the target loses its predecessor. A gap outside the list is invalid, not a null node to silently remove.",
  costs: "O(length) time, O(1) extra space. Mutates one link; rejects an invalid n.",
  example: example({
    title: "Head removal is a normal splice",
    input: "List 4 → 5; remove n = 2 from the end.",
    values: [4, 5],
    columns: ["Fast", "Slow predecessor"],
    steps: [step(["5", "dummy"], [1], "Two initial moves put fast at the last node."), step(["last", "dummy"], [0], "Skip 4 and return dummy.next.")],
    expected: "[5]",
    code: `static ListNode removeFromEnd(ListNode head, int n) {
    if (n <= 0) throw new IllegalArgumentException();
    ListNode dummy = new ListNode(0); dummy.next = head;
    ListNode fast = dummy, slow = dummy;
    for (int i = 0; i < n; i++) {
        fast = fast.next;
        if (fast == null) throw new IllegalArgumentException();
    }
    while (fast.next != null) { fast = fast.next; slow = slow.next; }
    slow.next = slow.next.next;
    return dummy.next;
}`
  })
}, {
  id: "slow-fast-entry",
  title: "Find a cycle by node identity",
  when: "A singly linked list may loop. Find the cycle entry node, or null.",
  think: "Move slow by one and fast by two. After they meet, move one pointer from the head and one from the meeting point at equal speed.",
  why: "Inside a cycle their relative position advances by one each round, so they meet. At the meeting, the distance from head to entry and meeting-to-entry agree modulo cycle length.",
  fails: "Equal values are not a meeting. Check fast and fast.next before moving twice. The first meeting need not be the entry.",
  costs: "O(n) time over distinct reachable nodes, O(1) space. Does not change links.",
  example: example({
    title: "A meeting is not yet the entry",
    input: "Nodes 1 → 2 → 3, with node 3 linking back to node 2. Return the entry value for display; identity is the actual result.",
    values: [1, 2, 3],
    columns: ["Phase", "Result"],
    steps: [step(["Detect", "Pointers meet at node 3"], [2], "Compare references, not values."), step(["Reset one to head", "Both reach node 2"], [1], "Entry is original position 1.")],
    expected: "2",
    code: `static ListNode cycleEntry(ListNode head) {
    ListNode slow = head, fast = head;
    do {
        if (fast == null || fast.next == null) return null;
        slow = slow.next; fast = fast.next.next;
    } while (slow != fast);
    slow = head;
    while (slow != fast) { slow = slow.next; fast = fast.next; }
    return slow;
}`
  })
}, {
  id: "merge-linked-frontiers",
  title: "Merge two sorted node frontiers",
  when: "Two sorted, acyclic lists share no nodes. Merge by rewiring their existing nodes.",
  think: "Append the smaller head, advance only that list, and keep a tail for the output.",
  why: "Every remaining value in a list is at least its head. The smaller head is therefore a safe next output.",
  fails: "Shared nodes can create a cycle during rewiring. This does not sort unsorted lists. Define a tie rule; here the left list wins.",
  costs: "O(a + b) time, O(1) extra space. Mutates links and retains every node once.",
  example: example({
    title: "Advance only the chosen list",
    input: "Disjoint sorted lists [1,4] and [2,4].",
    values: [1, 4, 2, 4],
    columns: ["Chosen", "Output"],
    steps: [step(["Left 1", "1"], [0], "1 is the smallest remaining head."), step(["Right 2", "1 → 2"], [2], "The left frontier stays at 4."), step(["Tie: left first", "1 → 2 → 4 → 4"], [1, 3], "Append the remainder.")],
    expected: "[1, 2, 4, 4]",
    code: `static ListNode mergeLinks(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.value <= b.value) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a != null ? a : b;
    return dummy.next;
}`
  })
}];
export default makeGuide({
  patternId: "linked-pointers",
  goal: "Reason about node identity and reachable regions before changing a link.",
  supportCode: listType,
  overview: {
    when: "Use linked-pointer reasoning when positions are connected by references rather than array offsets.",
    think: "Draw a tiny list. Name the processed region, unread region and predecessor. State which links may change.",
    why: "A pointer invariant keeps every needed node reachable and gives each final link its intended meaning.",
    fails: "Repeated values do not mean repeated nodes. Null, cycles, shared nodes and head changes need explicit contracts."
  },
  baseline: "A list of node references uses extra space but is a valid baseline. Rewiring safely can avoid that storage; it still takes time to reach a position.",
  terms: [{
    term: "Node identity",
    meaning: "The particular object, even when another node stores the same value."
  }, {
    term: "Dummy node",
    meaning: "A temporary node before the real head, used to simplify predecessor cases."
  }],
  subpatterns,
  partial: {
    question: "What must be saved before reversing current.next?",
    options: ["The current value only", "The original next reference"],
    answer: 1,
    explanation: "The original link is the route to unread nodes. Saving only the value cannot recover it."
  },
  practice: [practice("neetcode-150", "linked-list", "reverse-linked-list", "Reverse Linked List — preserve the suffix"), practice("neetcode-150", "linked-list", "linked-list-cycle", "Linked List Cycle — compare identity")],
  sources: [sources.lists, sources.recursion],
  tasks: [{
    prompt: "Assumption: acyclic list [2, 7, 9]. Reverse its links.",
    constraints: ["Reuse nodes.", "Return the new head."],
    hints: ["Keep the original next reference.", "The final head was the original tail."],
    answer: {
      explanation: "[9, 7, 2]. The old head becomes the tail. An auxiliary reference list is also valid if extra space is allowed.",
      rubric: ["I preserved all three identities.", "I terminated at null.", "I explained mutation and storage."],
      next: "Check whether the same code accepts cycles."
    }
  }, {
    prompt: "Assumption: three distinct nodes store [5, 5, 5] and the last points to null. Is there a cycle?",
    constraints: ["Values repeat.", "A cycle means returning to the same node object."],
    hints: ["Equal values do not identify objects.", "Follow the links to null."],
    answer: {
      explanation: "No. Three equal values in distinct nodes do not form a cycle. A reference set or correctly guarded slow/fast pointers can check it.",
      rubric: ["I used reference identity.", "I checked null.", "I separated values from structure."],
      next: "Try a head-removal boundary."
    }
  }, {
    prompt: "Assumption: list [8, 3]. Remove the second node from the end.",
    constraints: ["n = 2.", "Return the remaining list."],
    hints: ["Count from the tail.", "The removed node is the head."],
    answer: {
      explanation: "[3]. A dummy predecessor or an explicit head case handles this boundary.",
      rubric: ["I identified the head.", "I returned its successor.", "I checked n against the length."],
      next: "Compare one-node and invalid-n cases."
    }
  }]
});

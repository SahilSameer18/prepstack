package org.prepstack.lld.practice;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Group membership is fixed after creation; independent groups never share a ledger. */
public final class SharedExpenses {
    private record Group(Set<String> members, ExpenseBook ledger) { }
    private final Set<String> users = new HashSet<>();
    private final Map<String, Group> groups = new HashMap<>();

    public synchronized void addUser(String id) {
        requireId(id);
        if (!users.add(id)) throw new IllegalArgumentException("Duplicate user");
    }

    public synchronized void createGroup(String id, List<String> members) {
        requireId(id);
        if (groups.containsKey(id) || members.isEmpty() || Set.copyOf(members).size() != members.size() || !users.containsAll(members)) {
            throw new IllegalArgumentException("Invalid group/membership");
        }
        Group group = new Group(Set.copyOf(members), new ExpenseBook("INR", members));
        groups.put(id, group);
    }

    // teaching:start practice-splitwise
    public synchronized void addEqualExpense(String groupId, String expenseId, String payer, long total, List<String> participants) {
        Group group = group(groupId);
        Map<String, Long> shares = ExpenseBook.equalSplit(total, participants);
        group.ledger().recordExpense(expenseId, payer, total, shares);
    }
    // teaching:end practice-splitwise

    public synchronized void addPercentExpense(String groupId, String expenseId, String payer, long total, Map<String, Integer> basisPoints) {
        Group group = group(groupId);
        Map<String, Integer> safe = Map.copyOf(basisPoints);
        int sum = 0;
        for (var part : safe.entrySet()) {
            if (!group.members().contains(part.getKey()) || part.getValue() < 0 || part.getValue() > 10000) {
                throw new IllegalArgumentException("Invalid percent/member");
            }
            sum = Math.addExact(sum, part.getValue());
        }
        if (sum != 10000) throw new IllegalArgumentException("Basis points must sum to 10000");
        Map<String, Integer> positive = new HashMap<>();
        safe.forEach((id, weight) -> { if (weight > 0) positive.put(id, weight); });
        group.ledger().recordExpense(expenseId, payer, total, ExpenseBook.weightedSplit(total, positive));
    }

    public synchronized void settle(String groupId, String id, String debtor, String creditor, long amount) {
        group(groupId).ledger().settle(id, debtor, creditor, amount);
    }
    public synchronized Map<String, Long> balances(String groupId) { return group(groupId).ledger().balances(); }

    private Group group(String id) {
        requireId(id);
        Group group = groups.get(id);
        if (group == null) throw new IllegalArgumentException("Unknown group");
        return group;
    }
    private static void requireId(String id) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

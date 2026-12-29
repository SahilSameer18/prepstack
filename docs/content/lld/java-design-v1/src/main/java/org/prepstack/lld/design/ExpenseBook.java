package org.prepstack.lld.design;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** One currency, integer minor units, direct pairwise debts. No payment execution. */
public final class ExpenseBook {
    private record Pair(String low, String high) {
        static Pair of(String first, String second) {
            return first.compareTo(second) < 0 ? new Pair(first, second) : new Pair(second, first);
        }
    }
    private final Set<String> members;
    private final Set<String> operationIds = new HashSet<>();
    // Positive value: high owes low. Negative value: low owes high.
    private Map<Pair, Long> debts = Map.of();
    private final String currency;

    public ExpenseBook(String currency, List<String> members) {
        if (currency == null || !currency.matches("[A-Z]{3}")) {
            throw new IllegalArgumentException("Use one declared currency code");
        }
        if (members.isEmpty()) throw new IllegalArgumentException("No members");
        members.forEach(ExpenseBook::requireId);
        this.members = Set.copyOf(members);
        if (this.members.size() != members.size()) throw new IllegalArgumentException("Duplicate member");
        this.currency = currency;
    }

    public String currency() { return currency; }

    // teaching:start expense-record
    public synchronized void recordExpense(String id, String payer, long total, Map<String, Long> shares) {
        requireNewId(id);
        requireMember(payer);
        if (total <= 0 || shares.isEmpty()) throw new IllegalArgumentException("Invalid total or shares");
        Map<String, Long> safeShares = Map.copyOf(shares);
        long sum = 0;
        for (var share : safeShares.entrySet()) {
            requireMember(share.getKey());
            if (share.getValue() < 0) throw new IllegalArgumentException("Negative share");
            sum = Math.addExact(sum, share.getValue());
        }
        if (sum != total) throw new IllegalArgumentException("Shares must equal total");

        Map<Pair, Long> next = new HashMap<>(debts);
        for (var share : safeShares.entrySet()) {
            if (!share.getKey().equals(payer) && share.getValue() != 0) {
                Pair pair = Pair.of(payer, share.getKey());
                long delta = pair.low().equals(payer) ? share.getValue() : -share.getValue();
                next.put(pair, Math.addExact(next.getOrDefault(pair, 0L), delta));
            }
        }
        commit(id, next);
    }
    // teaching:end expense-record

    public synchronized void settle(String id, String debtor, String creditor, long amount) {
        requireNewId(id);
        requireMember(debtor);
        requireMember(creditor);
        if (debtor.equals(creditor) || amount <= 0) throw new IllegalArgumentException("Invalid settlement");
        Pair pair = Pair.of(debtor, creditor);
        long signed = debts.getOrDefault(pair, 0L);
        long owed = pair.low().equals(creditor) ? signed : Math.negateExact(signed);
        if (owed < amount) throw new IllegalArgumentException("Settlement exceeds direct debt");
        Map<Pair, Long> next = new HashMap<>(debts);
        next.put(pair, pair.low().equals(creditor) ? signed - amount : signed + amount);
        commit(id, next);
    }

    private void commit(String id, Map<Pair, Long> next) {
        for (long amount : next.values()) Math.negateExact(amount); // Direct debt magnitude must fit long too.
        balancesOf(next); // Detect unrepresentable member totals before publishing any change.
        next.values().removeIf(value -> value == 0);
        debts = Map.copyOf(next);
        operationIds.add(id);
    }

    public synchronized Map<String, Long> balances() { return balancesOf(debts); }

    private Map<String, Long> balancesOf(Map<Pair, Long> ledger) {
        Map<String, BigInteger> exact = new HashMap<>();
        for (String member : members) exact.put(member, BigInteger.ZERO);
        for (var entry : ledger.entrySet()) {
            Pair pair = entry.getKey();
            BigInteger amount = BigInteger.valueOf(entry.getValue());
            exact.put(pair.low(), exact.get(pair.low()).add(amount));
            exact.put(pair.high(), exact.get(pair.high()).subtract(amount));
        }
        Map<String, Long> balances = new HashMap<>();
        exact.forEach((member, amount) -> balances.put(member, amount.longValueExact()));
        return Map.copyOf(balances);
    }

    // teaching:start expense-equal
    public static Map<String, Long> equalSplit(long total, List<String> participants) {
        if (total <= 0 || participants.isEmpty()) throw new IllegalArgumentException("Invalid split");
        participants.forEach(ExpenseBook::requireId);
        if (new HashSet<>(participants).size() != participants.size()) {
            throw new IllegalArgumentException("Duplicate participant");
        }
        List<String> ordered = participants.stream().sorted().toList();
        long base = total / ordered.size();
        long remainder = total % ordered.size();
        Map<String, Long> result = new HashMap<>();
        for (int index = 0; index < ordered.size(); index++) {
            result.put(ordered.get(index), base + (index < remainder ? 1 : 0));
        }
        return Map.copyOf(result);
    }
    // teaching:end expense-equal

    /** Follow-up: floor proportional shares; distribute residual units by fraction, then member ID. */
    public static Map<String, Long> weightedSplit(long total, Map<String, Integer> weights) {
        if (total <= 0 || weights.isEmpty()) throw new IllegalArgumentException("Invalid split");
        Map<String, Integer> safeWeights = Map.copyOf(weights);
        BigInteger weightSum = BigInteger.ZERO;
        for (var entry : safeWeights.entrySet()) {
            requireId(entry.getKey());
            if (entry.getValue() <= 0) throw new IllegalArgumentException("Nonpositive weight");
            weightSum = weightSum.add(BigInteger.valueOf(entry.getValue()));
        }
        Map<String, Long> shares = new HashMap<>();
        Map<String, BigInteger> fractions = new HashMap<>();
        long allocated = 0;
        for (var entry : safeWeights.entrySet()) {
            BigInteger[] division = BigInteger.valueOf(total)
                .multiply(BigInteger.valueOf(entry.getValue())).divideAndRemainder(weightSum);
            long share = division[0].longValueExact();
            shares.put(entry.getKey(), share);
            fractions.put(entry.getKey(), division[1]);
            allocated = Math.addExact(allocated, share);
        }
        List<String> priority = new ArrayList<>(safeWeights.keySet());
        priority.sort((a, b) -> {
            int fractionOrder = fractions.get(b).compareTo(fractions.get(a));
            return fractionOrder == 0 ? a.compareTo(b) : fractionOrder;
        });
        for (int index = 0; index < total - allocated; index++) {
            String member = priority.get(index);
            shares.put(member, shares.get(member) + 1);
        }
        return Map.copyOf(shares);
    }

    private void requireNewId(String id) {
        requireId(id);
        if (operationIds.contains(id)) throw new IllegalArgumentException("Duplicate operation ID");
    }
    private void requireMember(String member) {
        if (!members.contains(member)) throw new IllegalArgumentException("Unknown member");
    }
    private static void requireId(String id) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

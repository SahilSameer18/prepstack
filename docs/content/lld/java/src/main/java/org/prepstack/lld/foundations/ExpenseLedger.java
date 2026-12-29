package org.prepstack.lld.foundations;

import java.util.HashMap;
import java.util.Map;

/** Single-threaded example. Amounts are exact integer minor units, not doubles. */
public final class ExpenseLedger {
    private final Map<String, Long> expenses = new HashMap<>();
    private long total;

    public void add(String id, long amount) {
        if (id == null || id.isBlank() || expenses.containsKey(id) || amount <= 0) {
            throw new IllegalArgumentException("Use a new ID and a positive amount");
        }
        long nextTotal = Math.addExact(total, amount);
        expenses.put(id, amount);
        total = nextTotal;
    }

    // teaching:start validation
    public void edit(String id, long amount) {
        if (id == null || !expenses.containsKey(id) || amount <= 0) {
            throw new IllegalArgumentException("Use an existing ID and a positive amount");
        }
        long oldAmount = expenses.get(id);
        long nextTotal = Math.addExact(Math.subtractExact(total, oldAmount), amount);

        // Commit only after validation and arithmetic have succeeded.
        expenses.put(id, amount);
        total = nextTotal;
    }
    // teaching:end validation

    public long total() { return total; }
    public Map<String, Long> expenses() { return Map.copyOf(expenses); }
}

package org.prepstack.lld.practice;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;

public final class ExpenseTracker {
    public record Expense(String id, String title, long amountMinor, String category, LocalDate date) { }
    private final Set<String> categories;
    private final Map<String, Expense> expenses = new HashMap<>();

    public ExpenseTracker(Set<String> categories) {
        this.categories = Set.copyOf(categories);
        if (categories.isEmpty() || categories.stream().anyMatch(String::isBlank)) throw new IllegalArgumentException("Invalid categories");
    }

    public synchronized void add(Expense expense) {
        validate(expense);
        if (expenses.containsKey(expense.id())) throw new IllegalArgumentException("Duplicate expense ID");
        expenses.put(expense.id(), expense);
    }

    // teaching:start practice-expense-tracker
    public synchronized void edit(Expense expense) {
        validate(expense);
        if (!expenses.containsKey(expense.id())) throw new IllegalArgumentException("Unknown expense");
        expenses.put(expense.id(), expense);
    }
    // teaching:end practice-expense-tracker

    public synchronized Optional<Expense> delete(String id) {
        requireText(id);
        return Optional.ofNullable(expenses.remove(id));
    }

    public synchronized List<Expense> list(String category, LocalDate from, LocalDate to) {
        if (category != null && !categories.contains(category)) throw new IllegalArgumentException("Unknown category");
        if (from != null && to != null && from.isAfter(to)) throw new IllegalArgumentException("Reversed dates");
        return expenses.values().stream()
            .filter(item -> category == null || item.category().equals(category))
            .filter(item -> from == null || !item.date().isBefore(from))
            .filter(item -> to == null || !item.date().isAfter(to))
            .sorted(Comparator.comparing(Expense::date).thenComparing(Expense::id)).toList();
    }

    public synchronized long total(String category, LocalDate from, LocalDate to) {
        long sum = 0;
        for (Expense expense : list(category, from, to)) sum = Math.addExact(sum, expense.amountMinor());
        return sum;
    }

    public synchronized Map<String, Long> reportByCategory() {
        Map<String, Long> totals = new HashMap<>();
        for (Expense item : expenses.values()) {
            totals.put(item.category(), Math.addExact(totals.getOrDefault(item.category(), 0L), item.amountMinor()));
        }
        return Map.copyOf(totals);
    }

    private void validate(Expense expense) {
        Objects.requireNonNull(expense);
        requireText(expense.id());
        requireText(expense.title());
        Objects.requireNonNull(expense.date());
        if (expense.amountMinor() <= 0 || !categories.contains(expense.category())) throw new IllegalArgumentException("Invalid amount/category");
    }
    private static void requireText(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Blank text");
    }
}

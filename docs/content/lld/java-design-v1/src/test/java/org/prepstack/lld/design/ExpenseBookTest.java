package org.prepstack.lld.design;

import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ExpenseBookTest {
    private ExpenseBook book() { return new ExpenseBook("INR", List.of("A", "B", "C")); }

    @Test void equalRemainderRuleExactSharesAndPairwiseSettlement() {
        var split = ExpenseBook.equalSplit(100, List.of("C", "B", "A"));
        assertEquals(Map.of("A", 34L, "B", 33L, "C", 33L), split);
        ExpenseBook book = book();
        book.recordExpense("meal", "A", 100, split);
        assertEquals(Map.of("A", 66L, "B", -33L, "C", -33L), book.balances());
        book.settle("pay", "B", "A", 13);
        assertEquals(Map.of("A", 53L, "B", -20L, "C", -33L), book.balances());
        assertThrows(IllegalArgumentException.class, () -> book.settle("wrong", "C", "B", 1));
        assertThrows(IllegalArgumentException.class, () -> book.settle("excess", "B", "A", 21));
    }

    @Test void invalidAndDuplicateOperationsNeverPartiallyEdit() {
        ExpenseBook book = book();
        var empty = book.balances();
        assertThrows(IllegalArgumentException.class, () -> book.recordExpense("bad", "A", 100, Map.of("B", 99L)));
        assertThrows(IllegalArgumentException.class, () -> book.recordExpense("bad", "A", 100, Map.of("Z", 100L)));
        assertThrows(IllegalArgumentException.class, () -> book.recordExpense("bad", "A", 100, Map.of("B", -1L, "C", 101L)));
        assertEquals(empty, book.balances());
        book.recordExpense("bad", "A", 100, Map.of("B", 100L));
        var saved = book.balances();
        assertThrows(IllegalArgumentException.class, () -> book.recordExpense("bad", "A", 900, Map.of("B", 900L)));
        book.settle("settlement", "B", "A", 100);
        assertThrows(IllegalArgumentException.class, () -> book.settle("settlement", "B", "A", 100));
        assertEquals(empty, book.balances());
        assertThrows(UnsupportedOperationException.class, () -> saved.clear());
    }

    @Test void overflowIsRejectedBeforeCommitAndDoesNotConsumeTheId() {
        ExpenseBook book = book();
        book.recordExpense("large", "A", Long.MAX_VALUE, Map.of("B", Long.MAX_VALUE));
        var saved = book.balances();
        assertThrows(ArithmeticException.class, () -> book.recordExpense("extra", "A", 1, Map.of("C", 1L)));
        assertEquals(saved, book.balances());
        book.recordExpense("extra", "B", 1, Map.of("A", 1L));
        assertEquals(Long.MAX_VALUE - 1, book.balances().get("A"));
        assertThrows(ArithmeticException.class, () -> book.recordExpense("sum", "A", 1, Map.of("B", Long.MAX_VALUE, "C", 1L)));
    }

    @Test void weightedAlternativeConservesMoneyAndBreaksTiesByMemberId() {
        assertEquals(Map.of("A", 34L, "B", 33L, "C", 33L), ExpenseBook.weightedSplit(100, Map.of("C",1,"B",1,"A",1)));
        assertEquals(Map.of("A", 25L, "B", 75L), ExpenseBook.weightedSplit(100, Map.of("A",1,"B",3)));
        for (int total = 1; total <= 200; total++) {
            var result = ExpenseBook.weightedSplit(total, Map.of("A", 2, "B", 3, "C", 7));
            assertEquals(total, result.values().stream().mapToLong(Long::longValue).sum());
            var book = book();
            book.recordExpense("expense", "A", total, result);
            assertEquals(0, book.balances().values().stream().mapToLong(Long::longValue).sum());
        }
        assertEquals(Long.MAX_VALUE, ExpenseBook.weightedSplit(Long.MAX_VALUE, Map.of("A",1)).get("A"));
        assertThrows(IllegalArgumentException.class, () -> ExpenseBook.weightedSplit(1, Map.of("A",0)));
        assertThrows(IllegalArgumentException.class, () -> ExpenseBook.equalSplit(1, List.of("A","A")));
    }
}

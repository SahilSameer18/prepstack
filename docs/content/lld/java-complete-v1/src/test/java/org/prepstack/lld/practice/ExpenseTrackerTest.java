package org.prepstack.lld.practice;
import java.time.LocalDate;
import java.util.Set;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ExpenseTrackerTest {
    private final LocalDate day = LocalDate.of(2026,12,1);
    private ExpenseTracker.Expense expense(String id, long amount) {
        return new ExpenseTracker.Expense(id,"Lunch",amount,"Food",day);
    }
    @Test void addEditDeleteAndDuplicateRules() {
        ExpenseTracker book = new ExpenseTracker(Set.of("Food"));
        book.add(expense("A",100));
        assertThrows(IllegalArgumentException.class, () -> book.add(expense("A",200)));
        book.edit(expense("A",300));
        assertEquals(300, book.total(null,null,null));
        assertTrue(book.delete("A").isPresent());
        assertTrue(book.delete("A").isEmpty());
        assertThrows(IllegalArgumentException.class, () -> book.edit(expense("A",1)));
    }
    @Test void rejectsInvalidEditsAndFiltersInclusiveDates() {
        ExpenseTracker book = new ExpenseTracker(Set.of("Food","Travel"));
        book.add(expense("B",100)); book.add(expense("A",200));
        assertThrows(IllegalArgumentException.class, () -> book.edit(expense("A",0)));
        assertEquals(300, book.total("Food",day,day));
        assertEquals("A", book.list(null,null,null).getFirst().id());
        assertTrue(book.list(null,day.plusDays(1),null).isEmpty());
        assertThrows(IllegalArgumentException.class, () -> book.list(null,day.plusDays(1),day));
        assertThrows(IllegalArgumentException.class, () -> book.list("Other",null,null));
        assertThrows(UnsupportedOperationException.class, () -> book.list(null,null,null).clear());
    }
    @Test void totalOverflowIsVisibleAndDoesNotMutateEntries() {
        ExpenseTracker book = new ExpenseTracker(Set.of("Food"));
        book.add(expense("A",Long.MAX_VALUE)); book.add(expense("B",1));
        assertThrows(ArithmeticException.class, () -> book.total(null,null,null));
        assertEquals(2, book.list(null,null,null).size());
    }
    // challenge:start
    @Test void changedCategoryReportUsesTheEditedDataAndExactTotals() {
        ExpenseTracker book = new ExpenseTracker(Set.of("Food","Travel"));
        book.add(expense("A",100));
        book.add(new ExpenseTracker.Expense("B","Bus",50,"Travel",day));
        assertEquals(java.util.Map.of("Food",100L,"Travel",50L), book.reportByCategory());
        book.edit(new ExpenseTracker.Expense("A","Bus",150,"Travel",day));
        assertEquals(java.util.Map.of("Travel",200L), book.reportByCategory());
    }
    // challenge:end
}

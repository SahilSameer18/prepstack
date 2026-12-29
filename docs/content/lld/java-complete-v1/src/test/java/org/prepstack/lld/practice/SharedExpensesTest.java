package org.prepstack.lld.practice;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SharedExpensesTest {
    private SharedExpenses book() {
        var book = new SharedExpenses();
        for (String id : List.of("A","B","C")) book.addUser(id);
        book.createGroup("home",List.of("A","B","C"));
        book.createGroup("trip",List.of("A","B"));
        return book;
    }
    @Test void exactEqualSplitAndGroupIsolation() {
        var book = book();
        book.addEqualExpense("home","meal","A",100,List.of("C","B","A"));
        assertEquals(Map.of("A",66L,"B",-33L,"C",-33L),book.balances("home"));
        assertEquals(Map.of("A",0L,"B",0L),book.balances("trip"));
        book.addEqualExpense("trip","meal","B",100,List.of("A","B"));
        assertEquals(Map.of("A",-50L,"B",50L),book.balances("trip"));
    }
    @Test void invalidMembersAndDuplicateIdsDoNotPostPartially() {
        var book = book();
        assertThrows(IllegalArgumentException.class, () -> book.addUser("A"));
        assertThrows(IllegalArgumentException.class, () -> book.createGroup("bad",List.of("Z")));
        assertThrows(IllegalArgumentException.class, () -> book.addEqualExpense("trip","bad","A",100,List.of("A","C")));
        assertEquals(Map.of("A",0L,"B",0L),book.balances("trip"));
        book.addEqualExpense("trip","bad","A",100,List.of("A","B"));
        assertThrows(IllegalArgumentException.class, () -> book.addEqualExpense("trip","bad","A",100,List.of("A","B")));
        assertEquals(Map.of("A",50L,"B",-50L),book.balances("trip"));
    }
    @Test void settlementRejectsOverpaymentAndOverflowBeforeMutation() {
        var book = book();
        book.addEqualExpense("home","huge","A",Long.MAX_VALUE,List.of("B"));
        assertThrows(ArithmeticException.class, () -> book.addEqualExpense("home","extra","A",1,List.of("C")));
        assertEquals(Long.MAX_VALUE,book.balances("home").get("A"));
        book.settle("home","paid","B","A",1);
        assertEquals(Long.MAX_VALUE-1,book.balances("home").get("A"));
        var saved = book.balances("home");
        assertThrows(IllegalArgumentException.class, () -> book.settle("home","too-much","B","A",Long.MAX_VALUE));
        assertEquals(saved,book.balances("home"));
    }
    // challenge:start
    @Test void percentVariantHasExactBasisPointsAndRemainderPolicy() {
        var book = book();
        book.addPercentExpense("home","shares","A",101,Map.of("A",5000,"B",2500,"C",2500));
        assertEquals(Map.of("A",50L,"B",-25L,"C",-25L),book.balances("home"));
        var saved = book.balances("home");
        assertThrows(IllegalArgumentException.class, () -> book.addPercentExpense("home","bad","A",100,Map.of("A",5000)));
        assertThrows(IllegalArgumentException.class, () -> book.addPercentExpense("trip","bad","A",100,Map.of("A",10000,"Z",0)));
        assertEquals(saved,book.balances("home"));
    }
    // challenge:end
}

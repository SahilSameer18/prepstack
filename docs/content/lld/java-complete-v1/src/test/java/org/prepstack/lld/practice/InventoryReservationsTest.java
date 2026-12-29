package org.prepstack.lld.practice;
import java.time.Duration;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.InventoryReservations.*;

class InventoryReservationsTest {
    @Test void reserveConfirmConservesStockAndNeverReleasesConsumedUnits() {
        var stock=new InventoryReservations(new Fixtures.TestClock());stock.addStock("P",5);
        stock.reserve("P",3,Duration.ofSeconds(10),"R");
        assertEquals(new Totals(5,2,3,0),stock.totals("P"));
        assertEquals(State.CONFIRMED,stock.confirm("R"));
        assertEquals(State.CONFIRMED,stock.confirm("R"));
        assertEquals(new Totals(5,2,0,3),stock.totals("P"));
        assertThrows(IllegalStateException.class,()->stock.release("R"));
        assertEquals(new Totals(5,2,0,3),stock.totals("P"));
    }
    @Test void invalidAndInsufficientRequestsLeaveInventoryUnchangedAndIdsReusable() {
        var stock=new InventoryReservations(new Fixtures.TestClock());stock.addStock("P",2);
        assertThrows(IllegalArgumentException.class,()->stock.reserve("P",0,Duration.ofSeconds(10),"R"));
        assertThrows(IllegalStateException.class,()->stock.reserve("P",3,Duration.ofSeconds(10),"R"));
        assertEquals(new Totals(2,2,0,0),stock.totals("P"));
        var hold=stock.reserve("P",2,Duration.ofSeconds(10),"R");
        assertEquals(hold,stock.reserve("P",2,Duration.ofSeconds(10),"R"));
        assertThrows(IllegalArgumentException.class,()->stock.reserve("P",1,Duration.ofSeconds(10),"R"));
        assertEquals(State.RELEASED,stock.release("R"));assertEquals(State.RELEASED,stock.release("R"));
        assertEquals(new Totals(2,2,0,0),stock.totals("P"));
    }
    @Test void exactExpiryReturnsStockOnceAndRejectsBackwardsTime() {
        var clock=new Fixtures.TestClock();var stock=new InventoryReservations(clock);stock.addStock("P",5);
        stock.reserve("P",3,Duration.ofSeconds(10),"R");clock.time.set(Fixtures.START.plusSeconds(10));
        assertEquals(State.EXPIRED,stock.confirm("R"));assertEquals(State.EXPIRED,stock.release("R"));
        assertEquals(List.of(),stock.expireDue());assertEquals(new Totals(5,5,0,0),stock.totals("P"));
        stock.reserve("P",1,Duration.ofSeconds(10),"new");clock.time.set(Fixtures.START);
        assertThrows(IllegalStateException.class,()->stock.expireDue());
    }
    // challenge:start
    @Test void lastUnitHasOneWinnerAndExplicitSweepDoesNotTouchConfirmed() throws Exception {
        var clock=new Fixtures.TestClock();var stock=new InventoryReservations(clock);stock.addStock("P",1);
        var outcomes=Fixtures.race(()->reserveOrFalse(stock,"A"),()->reserveOrFalse(stock,"B"));
        assertEquals(1,outcomes.stream().filter(Boolean::booleanValue).count());
        clock.time.set(Fixtures.START.plusSeconds(10));assertEquals(1,stock.expireDue().size());
        stock.reserve("P",1,Duration.ofSeconds(10),"C");stock.confirm("C");
        clock.time.set(Fixtures.START.plusSeconds(30));assertTrue(stock.expireDue().isEmpty());
        assertEquals(new Totals(1,0,0,1),stock.totals("P"));
    }
    @Test void confirmAndExpiryAtDeadlineHaveOneTerminalOutcome() throws Exception {
        var clock=new Fixtures.TestClock();var stock=new InventoryReservations(clock);stock.addStock("P",1);
        stock.reserve("P",1,Duration.ofSeconds(10),"R");clock.time.set(Fixtures.START.plusSeconds(10));
        Fixtures.race(()->stock.confirm("R"),()->{stock.expireDue();return State.EXPIRED;});
        assertEquals(new Totals(1,1,0,0),stock.totals("P"));
    }
    private boolean reserveOrFalse(InventoryReservations stock,String id) {
        try {stock.reserve("P",1,Duration.ofSeconds(10),id);return true;}catch(IllegalStateException full){return false;}
    }
    // challenge:end
}

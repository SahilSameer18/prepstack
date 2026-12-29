package org.prepstack.lld.practice;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.SeatBookings.State;

class SeatBookingsTest {
    private SeatBookings book(Fixtures.TestClock clock) {return new SeatBookings(Map.of("S1",Set.of("A1","A2"),"S2",Set.of("A1")),clock);}
    @Test void showIsolationAtomicSeatSetsAndReplay() {
        var book=book(new Fixtures.TestClock());var ttl=Duration.ofSeconds(10);
        var hold=book.hold("H1","S1",List.of("A1"),ttl);
        assertThrows(IllegalStateException.class,()->book.hold("H2","S1",List.of("A1","A2"),ttl));
        assertEquals(List.of("A2"),book.freeSeats("S1"));
        assertEquals(hold,book.hold("H1","S1",List.of("A1"),ttl));
        assertThrows(IllegalArgumentException.class,()->book.hold("H1","S1",List.of("A2"),ttl));
        book.hold("H2","S2",List.of("A1"),ttl);assertTrue(book.freeSeats("S2").isEmpty());
        assertThrows(IllegalArgumentException.class,()->book.hold("bad","S1",List.of("A2","A2"),ttl));
    }
    @Test void confirmationTerminalAndExpiryNeverFreeTwice() {
        var clock=new Fixtures.TestClock();var book=book(clock);var ttl=Duration.ofSeconds(10);
        book.hold("confirmed","S1",List.of("A1"),ttl);assertEquals(State.CONFIRMED,book.confirm("confirmed"));
        assertEquals(State.CONFIRMED,book.confirm("confirmed"));assertThrows(IllegalStateException.class,()->book.release("confirmed"));
        book.hold("expired","S1",List.of("A2"),ttl);clock.time.set(Fixtures.START.plusSeconds(10));
        assertEquals(State.EXPIRED,book.confirm("expired"));assertEquals(State.EXPIRED,book.release("expired"));
        assertEquals(List.of("A2"),book.freeSeats("S1"));assertTrue(book.expireDue().isEmpty());
        assertEquals(State.EXPIRED,book.hold("expired","S1",List.of("A2"),ttl).state());
    }
    @Test void explicitSweepAndTerminalReleaseKeepLaterHoldsSafe() {
        var clock=new Fixtures.TestClock();var book=book(clock);var ttl=Duration.ofSeconds(10);
        book.hold("H1","S1",List.of("A1"),ttl);clock.time.set(Fixtures.START.plusSeconds(10));
        assertThrows(IllegalStateException.class,()->book.hold("H2","S1",List.of("A1"),ttl));
        assertEquals(List.of("H1"),book.expireDue());book.hold("H2","S1",List.of("A1"),ttl);
        assertEquals(State.EXPIRED,book.release("H1"));assertEquals(List.of("A2"),book.freeSeats("S1"));
        assertEquals(State.RELEASED,book.release("H2"));assertEquals(State.RELEASED,book.release("H2"));
        assertEquals(List.of("A1","A2"),book.freeSeats("S1"));
    }
    @Test void sameSeatConflictAndConfirmAtExpiryAreCoordinated() throws Exception {
        var clock=new Fixtures.TestClock();var book=book(clock);var ttl=Duration.ofSeconds(10);
        var outcomes=Fixtures.race(()->tryHold(book,"A",ttl),()->tryHold(book,"B",ttl));
        assertEquals(1,outcomes.stream().filter(Boolean::booleanValue).count());
        String id=outcomes.getFirst()?"A":"B";clock.time.set(Fixtures.START.plusSeconds(10));
        Fixtures.race(()->book.confirm(id),()->{book.expireDue();return State.EXPIRED;});
        assertEquals(List.of("A1","A2"),book.freeSeats("S1"));
    }
    private boolean tryHold(SeatBookings book,String id,Duration ttl) {
        try{book.hold(id,"S1",List.of("A1"),ttl);return true;}catch(IllegalStateException conflict){return false;}
    }
}

package org.prepstack.lld.design;

import java.time.*;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.design.ParkingGarage.*;

class ParkingGarageTest {
    private static final Instant START = Instant.parse("2026-12-01T00:00:00Z");
    static final class TestClock extends Clock {
        volatile Instant now = START;
        volatile boolean fail;
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) {
            return new Clock() {
                public ZoneId getZone() { return zone; }
                public Clock withZone(ZoneId next) { return TestClock.this.withZone(next); }
                public Instant instant() { return TestClock.this.instant(); }
            };
        }
        public Instant instant() {
            if (fail) throw new IllegalStateException("Clock unavailable");
            return now;
        }
    }
    private ParkingGarage garage(TestClock clock, long rate) {
        return new ParkingGarage(List.of(new Spot("S1", Size.SMALL), new Spot("L1", Size.LARGE)), clock, rate);
    }

    @Test void allocationEligibilityDuplicateFullAndRepeatedExit() {
        TestClock clock = new TestClock();
        ParkingGarage lot = garage(clock, 5000);
        Ticket car = lot.enter("car", Kind.CAR).ticket();
        assertEquals("L1", car.spot().id());
        assertEquals(Status.ALREADY_PARKED, lot.enter("car", Kind.CAR).status());
        assertEquals(Status.FULL, lot.enter("car2", Kind.CAR).status());
        assertEquals("S1", lot.enter("bike", Kind.MOTORCYCLE).ticket().spot().id());
        var beforeExit = lot.activeTickets();
        assertTrue(lot.exit("unknown").isEmpty());
        assertEquals(beforeExit, lot.activeTickets());
        Receipt receipt = lot.exit(car.id()).orElseThrow();
        lot.enter("car2", Kind.CAR);
        assertEquals(Optional.of(receipt), lot.exit(car.id()));
        assertEquals(2, lot.activeTickets().size(), "repeat exit must not release the next car");
        assertThrows(UnsupportedOperationException.class, () -> lot.activeTickets().clear());
    }

    @Test void exactTariffBoundariesIncludingFractionalSeconds() {
        for (long nanos : new long[]{0, 3_600_000_000_000L, 3_600_000_000_001L}) {
            TestClock clock = new TestClock();
            ParkingGarage lot = garage(clock, 5000);
            Ticket ticket = lot.enter("car", Kind.CAR).ticket();
            clock.now = START.plusNanos(nanos);
            assertEquals(nanos <= 3_600_000_000_000L ? 5000 : 10000,
                lot.exit(ticket.id()).orElseThrow().amountMinor());
        }
    }

    @Test void clockAndPriceFailuresLeaveAllocationIntact() {
        TestClock clock = new TestClock();
        ParkingGarage lot = garage(clock, Long.MAX_VALUE);
        clock.fail = true;
        assertThrows(IllegalStateException.class, () -> lot.enter("car", Kind.CAR));
        assertTrue(lot.activeTickets().isEmpty());
        clock.fail = false;
        Ticket ticket = lot.enter("car", Kind.CAR).ticket();
        clock.now = START.minusSeconds(1);
        assertThrows(IllegalStateException.class, () -> lot.exit(ticket.id()));
        clock.now = START.plusSeconds(3601);
        assertThrows(ArithmeticException.class, () -> lot.exit(ticket.id()));
        assertEquals(List.of(ticket), lot.activeTickets());
    }

    @Test void lastSpotHasOneWinnerWithBoundedConcurrentRequests() throws Exception {
        ParkingGarage lot = new ParkingGarage(List.of(new Spot("P1", Size.LARGE)), Clock.fixed(START, ZoneOffset.UTC), 0);
        CyclicBarrier gates = new CyclicBarrier(2);
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            var a = pool.submit(() -> { gates.await(2, TimeUnit.SECONDS); return lot.enter("A", Kind.CAR); });
            var b = pool.submit(() -> { gates.await(2, TimeUnit.SECONDS); return lot.enter("B", Kind.CAR); });
            long winners = List.of(a.get(3, TimeUnit.SECONDS), b.get(3, TimeUnit.SECONDS)).stream()
                .filter(result -> result.status() == Status.ACCEPTED).count();
            assertEquals(1, winners);
            assertEquals(1, lot.activeTickets().size());
        }
    }

    @Test void validatesConfigurationAndExecutesAlternativeSpotPriority() {
        TestClock clock = new TestClock();
        Spot small = new Spot("S1", Size.SMALL);
        Spot large = new Spot("L1", Size.LARGE);
        assertThrows(IllegalArgumentException.class, () -> new ParkingGarage(List.of(small, small), clock, 1));
        assertThrows(IllegalArgumentException.class, () -> garage(clock, -1));
        assertThrows(IllegalArgumentException.class, () -> garage(clock, 1).enter(" ", Kind.CAR));
        assertEquals("L1", new ParkingGarage(List.of(large, small), clock, 1).enter("bike", Kind.MOTORCYCLE).ticket().spot().id());
        assertEquals("S1", new ParkingGarage(List.of(small, large), clock, 1).enter("bike", Kind.MOTORCYCLE).ticket().spot().id());
        assertEquals(Status.FULL, new ParkingGarage(List.of(), clock, 1).enter("car", Kind.CAR).status());
    }
}

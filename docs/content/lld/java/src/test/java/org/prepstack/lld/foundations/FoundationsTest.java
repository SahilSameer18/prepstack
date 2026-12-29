package org.prepstack.lld.foundations;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import java.time.*;
import java.util.*;
import java.util.concurrent.*;
import static org.junit.jupiter.api.Assertions.*;

class FoundationsTest {
    private static final Instant START = Instant.parse("2026-12-29T10:00:00Z");
    private static final Clock CLOCK = Clock.fixed(START, ZoneOffset.UTC);

    @ParameterizedTest
    @CsvSource({"3,0,true", "3,2,true", "3,3,false", "0,0,false"})
    void capacityRules(int capacity, int occupied, boolean expected) {
        assertEquals(expected, ParkingRules.canEnter(capacity, occupied));
    }

    @ParameterizedTest
    @CsvSource({"-1,0", "3,-1", "3,4"})
    void rejectsImpossibleCounts(int capacity, int occupied) {
        assertThrows(IllegalArgumentException.class, () -> ParkingRules.canEnter(capacity, occupied));
    }

    @Test void valueEqualityAndHashLookup() {
        VehicleId first = new VehicleId("CAR-A");
        assertEquals(first, new VehicleId("CAR-A"));
        assertNotEquals(first, new VehicleId("car-a"));
        assertEquals("P1", Map.of(first, "P1").get(new VehicleId("CAR-A")));
        assertThrows(IllegalArgumentException.class, () -> new VehicleId(" "));
        assertThrows(IllegalArgumentException.class, () -> new VehicleId(null));
    }

    @Test void normalContractAndRepeatedExit() {
        ParkingLot lot = new ParkingLot(List.of("P1", "P2", "P3"), CLOCK);
        EntryGate gate = lot;
        var ticket = gate.enter(new VehicleId("CAR-A"));
        assertEquals("P1", ticket.spot());
        assertEquals(START, ticket.enteredAt());
        assertEquals(2, lot.available());
        assertTrue(gate.exit(ticket.id()));
        assertFalse(gate.exit(ticket.id()));
        assertFalse(gate.exit(-1));
        assertEquals(3, lot.available());
    }

    @Test void rejectionPreservesStateAndReturnsTypedReason() {
        ParkingLot lot = new ParkingLot(List.of("P1"), CLOCK);
        lot.enter(new VehicleId("A"));
        var before = lot.tickets();
        assertEquals(ParkingLot.Rejection.ALREADY_PARKED,
                assertThrows(ParkingLot.EntryRejected.class, () -> lot.enter(new VehicleId("A"))).reason());
        assertEquals(ParkingLot.Rejection.FULL,
                assertThrows(ParkingLot.EntryRejected.class, () -> lot.enter(new VehicleId("B"))).reason());
        assertThrows(NullPointerException.class, () -> lot.enter(null));
        assertEquals(before, lot.tickets());
        assertEquals(0, lot.available());
        assertThrows(UnsupportedOperationException.class, before::clear);
    }

    @Test void constructorCopiesAndValidatesSpots() {
        var spots = new ArrayList<>(List.of("P1"));
        ParkingLot lot = new ParkingLot(spots, CLOCK);
        spots.clear();
        assertEquals(1, lot.available());
        assertThrows(IllegalArgumentException.class, () -> new ParkingLot(List.of("P1", "P1"), CLOCK));
        assertThrows(IllegalArgumentException.class, () -> new ParkingLot(List.of(" "), CLOCK));
        assertEquals(ParkingLot.Rejection.FULL, assertThrows(ParkingLot.EntryRejected.class,
                () -> new ParkingLot(List.of(), CLOCK).enter(new VehicleId("A"))).reason());
    }

    @Test void clockFailureDoesNotAllocate() {
        Clock broken = new Clock() {
            public ZoneId getZone() { return ZoneOffset.UTC; }
            public Clock withZone(ZoneId zone) { return this; }
            public Instant instant() { throw new IllegalStateException("Clock unavailable"); }
        };
        ParkingLot lot = new ParkingLot(List.of("P1"), broken);
        assertThrows(IllegalStateException.class, () -> lot.enter(new VehicleId("A")));
        assertEquals(1, lot.available());
        assertTrue(lot.tickets().isEmpty());
    }

    @Test void lastSpotHasOneWinner() throws Exception {
        ParkingLot lot = new ParkingLot(List.of("P1", "P2", "P3"), CLOCK);
        lot.enter(new VehicleId("A"));
        lot.enter(new VehicleId("B"));
        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch start = new CountDownLatch(1);
        try (var executor = Executors.newFixedThreadPool(2)) {
            List<Future<Boolean>> results = new ArrayList<>();
            for (String id : List.of("C", "D")) {
                results.add(executor.submit(() -> {
                    ready.countDown();
                    if (!start.await(5, TimeUnit.SECONDS)) throw new TimeoutException();
                    try { lot.enter(new VehicleId(id)); return true; }
                    catch (ParkingLot.EntryRejected rejected) {
                        assertEquals(ParkingLot.Rejection.FULL, rejected.reason());
                        return false;
                    }
                }));
            }
            try { assertTrue(ready.await(5, TimeUnit.SECONDS)); }
            finally { start.countDown(); }
            int winners = 0;
            for (var result : results) if (result.get(5, TimeUnit.SECONDS)) winners++;
            assertEquals(1, winners);
            assertEquals(0, lot.available());
            assertEquals(3, new HashSet<>(lot.tickets().stream().map(ParkingLot.Ticket::spot).toList()).size());
        }
    }

    @Test void ledgerValidationAndOverflowNeverPartiallyEdit() {
        ExpenseLedger ledger = new ExpenseLedger();
        ledger.add("lunch", 200);
        ledger.edit("lunch", 250);
        assertEquals(250, ledger.total());
        for (long invalid : new long[]{0, -1}) {
            assertThrows(IllegalArgumentException.class, () -> ledger.edit("lunch", invalid));
        }
        assertThrows(IllegalArgumentException.class, () -> ledger.edit("missing", 10));
        assertThrows(IllegalArgumentException.class, () -> ledger.add("lunch", 10));
        assertEquals(Map.of("lunch", 250L), ledger.expenses());
        ledger.add("other", 1);
        assertThrows(ArithmeticException.class, () -> ledger.edit("lunch", Long.MAX_VALUE));
        assertEquals(251, ledger.total());
        assertEquals(250, ledger.expenses().get("lunch"));
        assertThrows(ArithmeticException.class, () -> ledger.add("overflow", Long.MAX_VALUE));
        assertFalse(ledger.expenses().containsKey("overflow"));
    }

    // teaching:start clock-test
    @Test void expiryIncludesTheExactBoundary() {
        MutableClock clock = new MutableClock(START);
        EntryPass pass = new EntryPass(clock, Duration.ofMinutes(5));
        clock.now = START.plusSeconds(299);
        assertFalse(pass.isExpired());
        clock.now = START.plusSeconds(300);
        assertTrue(pass.isExpired());
        clock.now = START.plusSeconds(301);
        assertTrue(pass.isExpired());
    }
    // teaching:end clock-test

    @Test void invalidLifetimeIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> new EntryPass(CLOCK, Duration.ZERO));
        assertThrows(IllegalArgumentException.class, () -> new EntryPass(CLOCK, Duration.ofSeconds(-1)));
    }

    private static final class MutableClock extends Clock {
        private Instant now;
        private MutableClock(Instant now) { this.now = now; }
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) { return Clock.fixed(now, zone); }
        public Instant instant() { return now; }
    }
}

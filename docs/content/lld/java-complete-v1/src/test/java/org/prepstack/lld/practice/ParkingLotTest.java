package org.prepstack.lld.practice;
import java.time.Duration;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.ParkingLot.*;

class ParkingLotTest {
    @Test void registersCompatibleSpotsAndPreservesExistingAllocation() {
        var clock = new Fixtures.TestClock();
        ParkingLot lot = new ParkingLot(List.of(new Spot("S",Size.SMALL)),clock,hourly(5000));
        assertEquals(Status.FULL, lot.enter("car",Kind.CAR).status());
        lot.register(new Spot("L",Size.LARGE));
        var car = lot.enter("car",Kind.CAR).ticket();
        assertEquals("L", car.spot().id());
        assertEquals(Status.ALREADY_PARKED, lot.enter("car",Kind.CAR).status());
        assertThrows(IllegalArgumentException.class, () -> lot.register(new Spot("L",Size.SMALL)));
        assertEquals(List.of(car), lot.activeTickets());
    }
    @Test void hourlyBoundaryRepeatAndUnknownExit() {
        var clock = new Fixtures.TestClock();
        ParkingLot lot = new ParkingLot(List.of(new Spot("L",Size.LARGE)),clock,hourly(5000));
        var ticket = lot.enter("A",Kind.CAR).ticket();
        clock.time.set(Fixtures.START.plusSeconds(3600));
        var receipt = lot.exit(ticket.id()).orElseThrow();
        assertEquals(5000, receipt.amountMinor());
        lot.enter("B",Kind.CAR);
        assertEquals(Optional.of(receipt), lot.exit(ticket.id()));
        assertEquals(1, lot.activeTickets().size());
        assertTrue(lot.exit("unknown").isEmpty());
    }
    @Test void invalidTariffAndArithmeticFailuresDoNotRelease() {
        var clock = new Fixtures.TestClock();
        ParkingLot lot = new ParkingLot(List.of(new Spot("L",Size.LARGE)),clock,hourly(Long.MAX_VALUE));
        var ticket = lot.enter("A",Kind.CAR).ticket();
        clock.time.set(Fixtures.START.plusSeconds(3601));
        assertThrows(ArithmeticException.class, () -> lot.exit(ticket.id()));
        assertEquals(List.of(ticket), lot.activeTickets());
        assertThrows(IllegalArgumentException.class, () -> hourly(-1));
        assertThrows(IllegalArgumentException.class, () -> firstHourThen(-1,2));
    }
    // challenge:start
    @Test void alternativePricingHasDifferentExecutedRules() {
        assertEquals(5000, hourly(5000).quote(Duration.ZERO));
        assertEquals(3000, firstHourThen(3000,1000).quote(Duration.ZERO));
        assertEquals(3000, firstHourThen(3000,1000).quote(Duration.ofHours(1)));
        assertEquals(4000, firstHourThen(3000,1000).quote(Duration.ofHours(1).plusNanos(1)));
        assertEquals(5000, firstHourThen(3000,1000).quote(Duration.ofHours(3)));
    }
    @Test void concurrentLastSpotIsAllocatedOnce() throws Exception {
        var lot = new ParkingLot(List.of(new Spot("L",Size.LARGE)),new Fixtures.TestClock(),hourly(0));
        var outcomes = Fixtures.race(() -> lot.enter("A",Kind.CAR).status(), () -> lot.enter("B",Kind.CAR).status());
        assertEquals(1, outcomes.stream().filter(value -> value == Status.ACCEPTED).count());
        assertEquals(1, lot.activeTickets().size());
    }
    // challenge:end
}

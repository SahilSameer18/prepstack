package org.prepstack.lld.design;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

/** In-memory, one-instance allocation. A receipt records a quote, not a payment. */
public final class ParkingGarage {
    public enum Kind { MOTORCYCLE, CAR }
    public enum Size { SMALL, LARGE }
    public enum Status { ACCEPTED, FULL, ALREADY_PARKED }
    public record Spot(String id, Size size) {
        public Spot { requireId(id); Objects.requireNonNull(size); }
    }
    public record Ticket(String id, String vehicle, Spot spot, Instant enteredAt) { }
    public record Admission(Status status, Ticket ticket) { }
    public record Receipt(Ticket ticket, Instant leftAt, long amountMinor) { }

    private final List<Spot> spots;
    private final Clock clock;
    private final long hourlyRateMinor;
    private final Map<String, Ticket> active = new HashMap<>();
    private final Map<String, Receipt> closed = new HashMap<>();
    private long sequence;

    public ParkingGarage(List<Spot> spots, Clock clock, long hourlyRateMinor) {
        this.spots = List.copyOf(spots);
        if (this.spots.stream().map(Spot::id).distinct().count() != spots.size()) {
            throw new IllegalArgumentException("Duplicate spot IDs");
        }
        if (hourlyRateMinor < 0) throw new IllegalArgumentException("Negative rate");
        this.clock = Objects.requireNonNull(clock);
        this.hourlyRateMinor = hourlyRateMinor;
    }

    // teaching:start garage-enter
    public synchronized Admission enter(String vehicle, Kind kind) {
        requireId(vehicle);
        Objects.requireNonNull(kind);
        if (active.values().stream().anyMatch(ticket -> ticket.vehicle().equals(vehicle))) {
            return new Admission(Status.ALREADY_PARKED, null);
        }
        Optional<Spot> free = spots.stream()
            .filter(spot -> kind == Kind.MOTORCYCLE || spot.size() == Size.LARGE)
            .filter(spot -> active.values().stream().noneMatch(ticket -> ticket.spot().equals(spot)))
            .findFirst();
        if (free.isEmpty()) return new Admission(Status.FULL, null);

        // Obtain fallible values before changing the allocation.
        long nextId = Math.incrementExact(sequence);
        Instant now = Objects.requireNonNull(clock.instant());
        Ticket ticket = new Ticket("T" + nextId, vehicle, free.get(), now);
        active.put(ticket.id(), ticket);
        sequence = nextId;
        return new Admission(Status.ACCEPTED, ticket);
    }
    // teaching:end garage-enter

    // teaching:start garage-exit
    public synchronized Optional<Receipt> exit(String ticketId) {
        requireId(ticketId);
        if (closed.containsKey(ticketId)) return Optional.of(closed.get(ticketId));
        Ticket ticket = active.get(ticketId);
        if (ticket == null) return Optional.empty();
        Instant now = clock.instant();
        Duration elapsed = Duration.between(ticket.enteredAt(), now);
        if (elapsed.isNegative()) throw new IllegalStateException("Clock moved before entry");
        long hours = elapsed.getSeconds() / 3600;
        if (elapsed.getSeconds() % 3600 != 0 || elapsed.getNano() != 0) hours++;
        long amount = Math.multiplyExact(Math.max(1, hours), hourlyRateMinor);
        Receipt receipt = new Receipt(ticket, now, amount);
        closed.put(ticketId, receipt);
        active.remove(ticketId);
        return Optional.of(receipt);
    }
    // teaching:end garage-exit

    public synchronized List<Ticket> activeTickets() { return List.copyOf(active.values()); }

    private static void requireId(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

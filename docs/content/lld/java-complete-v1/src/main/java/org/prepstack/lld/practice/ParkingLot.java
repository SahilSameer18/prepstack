package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

/** In-memory, one-instance allocation. A receipt records a quote, not a payment. */
public final class ParkingLot {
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
    private final Tariff tariff;
    public interface Tariff { long quote(Duration elapsed); }
    private final Map<String, Ticket> active = new HashMap<>();
    private final Map<String, Receipt> closed = new HashMap<>();
    private long sequence;

    public ParkingLot(List<Spot> spots, Clock clock, Tariff tariff) {
        this.spots = new ArrayList<>(List.copyOf(spots));
        if (this.spots.stream().map(Spot::id).distinct().count() != spots.size()) {
            throw new IllegalArgumentException("Duplicate spot IDs");
        }
        this.clock = Objects.requireNonNull(clock);
        this.tariff = Objects.requireNonNull(tariff);
    }

    // teaching:start practice-parking-enter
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
    // teaching:end practice-parking-enter

    // teaching:start practice-parking-exit
    public synchronized Optional<Receipt> exit(String ticketId) {
        requireId(ticketId);
        if (closed.containsKey(ticketId)) return Optional.of(closed.get(ticketId));
        Ticket ticket = active.get(ticketId);
        if (ticket == null) return Optional.empty();
        Instant now = clock.instant();
        Duration elapsed = Duration.between(ticket.enteredAt(), now);
        if (elapsed.isNegative()) throw new IllegalStateException("Clock moved before entry");
        long amount = tariff.quote(elapsed);
        if (amount < 0) throw new IllegalStateException("Negative tariff result");
        Receipt receipt = new Receipt(ticket, now, amount);
        closed.put(ticketId, receipt);
        active.remove(ticketId);
        return Optional.of(receipt);
    }
    // teaching:end practice-parking-exit

    public synchronized void register(Spot spot) {
        Objects.requireNonNull(spot);
        if (spots.stream().anyMatch(existing -> existing.id().equals(spot.id()))) throw new IllegalArgumentException("Duplicate spot");
        spots.add(spot);
    }

    // teaching:start parking-tariffs
    public static Tariff hourly(long rate) {
        if (rate < 0) throw new IllegalArgumentException("Negative rate");
        return elapsed -> Math.multiplyExact(hours(elapsed), rate);
    }

    public static Tariff firstHourThen(long first, long later) {
        if (first < 0 || later < 0) throw new IllegalArgumentException("Negative rate");
        return elapsed -> Math.addExact(first, Math.multiplyExact(hours(elapsed) - 1, later));
    }

    private static long hours(Duration elapsed) {
        if (elapsed.isNegative()) throw new IllegalArgumentException("Negative elapsed time");
        long hours = elapsed.getSeconds() / 3600;
        if (elapsed.getSeconds() % 3600 != 0 || elapsed.getNano() != 0) hours++;
        return Math.max(1, hours);
    }
    // teaching:end parking-tariffs

    public synchronized List<Ticket> activeTickets() { return List.copyOf(active.values()); }

    private static void requireId(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

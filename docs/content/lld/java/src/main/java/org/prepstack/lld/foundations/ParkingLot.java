package org.prepstack.lld.foundations;

import java.time.Clock;
import java.time.Instant;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/** An in-memory allocation example, not the complete Parking Lot case. */
public final class ParkingLot implements EntryGate {
    public enum Rejection { ALREADY_PARKED, FULL }

    public static final class EntryRejected extends IllegalStateException {
        private final Rejection reason;

        public EntryRejected(Rejection reason) {
            super(reason.name());
            this.reason = reason;
        }

        public Rejection reason() { return reason; }
    }

    public record Ticket(long id, VehicleId vehicle, String spot, Instant enteredAt) {}

    private final List<String> spots;
    private final Clock clock;
    // Tickets are the single source of occupancy; there is no second mutable count.
    private final Map<Long, Ticket> activeTickets = new HashMap<>();
    private long nextTicketId = 1;

    public ParkingLot(List<String> spots, Clock clock) {
        this.spots = List.copyOf(spots);
        if (this.spots.stream().anyMatch(String::isBlank)
                || new HashSet<>(this.spots).size() != this.spots.size()) {
            throw new IllegalArgumentException("Spot IDs must be nonblank and unique");
        }
        this.clock = Objects.requireNonNull(clock);
    }

    // teaching:start allocation
    @Override
    public synchronized Ticket enter(VehicleId vehicle) {
        Objects.requireNonNull(vehicle, "Vehicle is required");
        if (activeTickets.values().stream().anyMatch(t -> t.vehicle().equals(vehicle))) {
            throw new EntryRejected(Rejection.ALREADY_PARKED);
        }
        String freeSpot = spots.stream()
                .filter(spot -> activeTickets.values().stream()
                        .noneMatch(ticket -> ticket.spot().equals(spot)))
                .findFirst()
                .orElseThrow(() -> new EntryRejected(Rejection.FULL));

        // Prepare fallible values before changing the live state.
        long followingId = Math.incrementExact(nextTicketId);
        Ticket ticket = new Ticket(nextTicketId, vehicle, freeSpot, clock.instant());
        activeTickets.put(ticket.id(), ticket);
        nextTicketId = followingId;
        return ticket;
    }

    @Override
    public synchronized boolean exit(long ticketId) {
        return activeTickets.remove(ticketId) != null;
    }
    // teaching:end allocation

    // teaching:start ownership
    public synchronized int available() {
        return spots.size() - activeTickets.size();
    }

    public synchronized List<Ticket> tickets() {
        return List.copyOf(activeTickets.values());
    }
    // teaching:end ownership
}

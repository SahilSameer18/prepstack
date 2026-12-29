package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

/** Original show-seat example. It is not an implementation of the real BookMyShow service. */
public final class SeatBookings {
    public enum State { HELD, CONFIRMED, RELEASED, EXPIRED }
    public record Hold(String id, String show, List<String> seats, Instant expiresAt, State state) { }
    private record Seat(String show, String id) { }
    private record Request(String show, List<String> seats, Duration ttl) { }
    private final Map<String, Set<String>> shows;
    private final Clock clock;
    private final Map<Seat, String> allocated = new HashMap<>();
    private final Map<String, Hold> holds = new HashMap<>();
    private final Map<String, Request> requests = new HashMap<>();
    private Instant lastTime = Instant.MIN;

    public SeatBookings(Map<String, Set<String>> shows, Clock clock) {
        Map<String, Set<String>> copy = new HashMap<>();
        shows.forEach((show, seats) -> {
            requireId(show);
            seats.forEach(SeatBookings::requireId);
            copy.put(show, Set.copyOf(seats));
        });
        this.shows = Map.copyOf(copy);
        this.clock = Objects.requireNonNull(clock);
    }

    // teaching:start booking-hold
    public synchronized Hold hold(String id, String show, List<String> seats, Duration ttl) {
        requireId(id);
        Set<String> valid = show(show);
        List<String> requested = List.copyOf(seats).stream().sorted().toList();
        if (requested.isEmpty() || Set.copyOf(requested).size() != requested.size() || !valid.containsAll(requested)) {
            throw new IllegalArgumentException("Invalid seat set");
        }
        if (ttl == null || ttl.isZero() || ttl.isNegative()) throw new IllegalArgumentException("Positive TTL required");
        Request request = new Request(show, requested, ttl);
        if (requests.containsKey(id)) {
            if (!requests.get(id).equals(request)) throw new IllegalArgumentException("Conflicting hold ID");
            return holds.get(id);
        }
        if (requested.stream().anyMatch(seat -> allocated.containsKey(new Seat(show, seat)))) {
            throw new IllegalStateException("A seat is unavailable");
        }
        Instant deadline = now().plus(ttl);
        Hold hold = new Hold(id, show, requested, deadline, State.HELD);
        for (String seat : requested) allocated.put(new Seat(show, seat), id);
        holds.put(id, hold);
        requests.put(id, request);
        return hold;
    }
    // teaching:end booking-hold

    // teaching:start booking-confirm
    public synchronized State confirm(String id) { return finish(id, State.CONFIRMED, now()); }
    public synchronized State release(String id) { return finish(id, State.RELEASED, now()); }

    private State finish(String id, State requested, Instant time) {
        requireId(id);
        Hold old = holds.get(id);
        if (old == null) throw new IllegalArgumentException("Unknown hold");
        if (old.state() != State.HELD) {
            if (old.state() == requested || old.state() == State.EXPIRED) return old.state();
            throw new IllegalStateException("Conflicting terminal transition");
        }
        State next = time.isBefore(old.expiresAt()) ? requested : State.EXPIRED;
        if (next != State.CONFIRMED) {
            for (String seat : old.seats()) allocated.remove(new Seat(old.show(), seat));
        }
        holds.put(id, new Hold(id, old.show(), old.seats(), old.expiresAt(), next));
        return next;
    }
    // teaching:end booking-confirm

    public synchronized List<String> expireDue() {
        Instant time = now();
        return List.copyOf(holds.values()).stream()
            .filter(hold -> hold.state() == State.HELD && !time.isBefore(hold.expiresAt()))
            .map(hold -> {
                finish(hold.id(), State.EXPIRED, time);
                return hold.id();
            }).sorted().toList();
    }

    public synchronized List<String> freeSeats(String show) {
        return show(show).stream().filter(seat -> !allocated.containsKey(new Seat(show, seat))).sorted().toList();
    }
    private Set<String> show(String show) {
        requireId(show);
        Set<String> result = shows.get(show);
        if (result == null) throw new IllegalArgumentException("Unknown show");
        return result;
    }
    private Instant now() {
        Instant time = Objects.requireNonNull(clock.instant());
        if (time.isBefore(lastTime)) throw new IllegalStateException("Time moved backwards");
        lastTime = time;
        return time;
    }
    private static void requireId(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

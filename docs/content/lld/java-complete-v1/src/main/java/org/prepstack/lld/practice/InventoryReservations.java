package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/** Explicit expiry sweep, one process. Terminal records remain for safe retry semantics. */
public final class InventoryReservations {
    public enum State { HELD, CONFIRMED, RELEASED, EXPIRED }
    public record Totals(long added, long available, long held, long confirmed) { }
    public record Reservation(String id, String product, long quantity, Instant expiresAt, State state) { }
    private record Request(String product, long quantity, Duration ttl) { }
    private final Clock clock;
    private final Map<String, Totals> products = new HashMap<>();
    private final Map<String, Reservation> reservations = new HashMap<>();
    private final Map<String, Request> requests = new HashMap<>();
    private Instant lastTime = Instant.MIN;

    public InventoryReservations(Clock clock) { this.clock = Objects.requireNonNull(clock); }

    public synchronized void addStock(String product, long quantity) {
        requireId(product);
        if (quantity <= 0) throw new IllegalArgumentException("Positive quantity required");
        Totals old = products.getOrDefault(product, new Totals(0, 0, 0, 0));
        Totals next = new Totals(Math.addExact(old.added(), quantity), Math.addExact(old.available(), quantity), old.held(), old.confirmed());
        products.put(product, next);
    }

    // teaching:start practice-inventory-reservation
    public synchronized Reservation reserve(String product, long quantity, Duration ttl, String requestId) {
        requireId(product);
        requireId(requestId);
        if (quantity <= 0 || ttl == null || ttl.isNegative() || ttl.isZero()) throw new IllegalArgumentException("Invalid quantity/TTL");
        Request request = new Request(product, quantity, ttl);
        if (requests.containsKey(requestId)) {
            if (!requests.get(requestId).equals(request)) throw new IllegalArgumentException("Conflicting request ID");
            return reservations.get(requestId);
        }
        Totals old = totals(product);
        if (old.available() < quantity) throw new IllegalStateException("Insufficient stock");
        Instant deadline = now().plus(ttl);
        Totals next = new Totals(old.added(), old.available() - quantity, Math.addExact(old.held(), quantity), old.confirmed());
        Reservation hold = new Reservation(requestId, product, quantity, deadline, State.HELD);
        products.put(product, next);
        reservations.put(requestId, hold);
        requests.put(requestId, request);
        return hold;
    }
    // teaching:end practice-inventory-reservation

    public synchronized State confirm(String id) { return finish(id, State.CONFIRMED, now()); }
    public synchronized State release(String id) { return finish(id, State.RELEASED, now()); }

    private State finish(String id, State requested, Instant time) {
        requireId(id);
        Reservation old = reservations.get(id);
        if (old == null) throw new IllegalArgumentException("Unknown reservation");
        if (old.state() != State.HELD) {
            if (old.state() == requested || old.state() == State.EXPIRED) return old.state();
            throw new IllegalStateException("Conflicting terminal transition");
        }
        State state = !time.isBefore(old.expiresAt()) ? State.EXPIRED : requested;
        Totals stock = products.get(old.product());
        Totals next = state == State.CONFIRMED
            ? new Totals(stock.added(), stock.available(), stock.held() - old.quantity(), Math.addExact(stock.confirmed(), old.quantity()))
            : new Totals(stock.added(), Math.addExact(stock.available(), old.quantity()), stock.held() - old.quantity(), stock.confirmed());
        products.put(old.product(), next);
        reservations.put(id, new Reservation(id, old.product(), old.quantity(), old.expiresAt(), state));
        return state;
    }

    public synchronized List<String> expireDue() {
        Instant time = now();
        List<String> expired = new ArrayList<>();
        for (Reservation hold : List.copyOf(reservations.values())) {
            if (hold.state() == State.HELD && !time.isBefore(hold.expiresAt())) {
                finish(hold.id(), State.EXPIRED, time);
                expired.add(hold.id());
            }
        }
        return expired.stream().sorted().toList();
    }

    public synchronized Totals totals(String product) {
        requireId(product);
        Totals result = products.get(product);
        if (result == null) throw new IllegalArgumentException("Unknown product");
        return result;
    }
    private Instant now() {
        Instant time = Objects.requireNonNull(clock.instant());
        if (time.isBefore(lastTime)) throw new IllegalStateException("Time moved backwards");
        lastTime = time;
        return time;
    }
    private static void requireId(String id) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

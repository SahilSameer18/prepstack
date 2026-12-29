package org.prepstack.lld.practice;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.function.LongSupplier;

public final class FixedWindowLimiter {
    private record Counter(long window, int count) { }
    private final int limit;
    private final long width;
    private final LongSupplier ticker;
    private final Map<String, Counter> counters = new HashMap<>();
    private long lastTime;

    public FixedWindowLimiter(int limit, long widthNanos, LongSupplier ticker) {
        if (limit <= 0 || widthNanos <= 0) throw new IllegalArgumentException("Positive limit/window required");
        this.limit = limit;
        width = widthNanos;
        this.ticker = Objects.requireNonNull(ticker);
    }

    // teaching:start fixed-window
    public synchronized boolean tryAcquire(String key) {
        if (key == null || key.isBlank()) throw new IllegalArgumentException("Blank key");
        long now = ticker.getAsLong();
        if (now < lastTime) throw new IllegalStateException("Time moved backwards");
        long window = now / width;
        Counter current = counters.get(key);
        int used = current == null || current.window() != window ? 0 : current.count();
        lastTime = now;
        if (used == limit) return false;
        counters.put(key, new Counter(window, used + 1));
        return true;
    }
    // teaching:end fixed-window
}

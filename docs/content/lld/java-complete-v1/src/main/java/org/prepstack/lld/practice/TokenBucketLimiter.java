package org.prepstack.lld.practice;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.function.LongSupplier;

/** Whole-token refill: one token per interval; partial intervals carry until the bucket becomes full. */
public final class TokenBucketLimiter {
    private record Bucket(int tokens, long refilledAt) { }
    private final int capacity;
    private final long interval;
    private final LongSupplier ticker;
    private final Map<String, Bucket> buckets = new HashMap<>();
    private long lastTime;

    public TokenBucketLimiter(int capacity, long refillIntervalNanos, LongSupplier ticker) {
        if (capacity <= 0 || refillIntervalNanos <= 0) throw new IllegalArgumentException("Positive capacity/interval required");
        this.capacity = capacity;
        interval = refillIntervalNanos;
        this.ticker = Objects.requireNonNull(ticker);
    }

    // teaching:start practice-rate-limiter
    public synchronized boolean tryAcquire(String key) {
        if (key == null || key.isBlank()) throw new IllegalArgumentException("Blank key");
        long now = ticker.getAsLong();
        if (now < lastTime) throw new IllegalStateException("Time moved backwards");
        Bucket old = buckets.getOrDefault(key, new Bucket(capacity, now));
        long refill = (now - old.refilledAt()) / interval;
        int tokens = refill >= capacity - old.tokens() ? capacity : old.tokens() + (int) refill;
        long refilledAt = tokens == capacity ? now : old.refilledAt() + refill * interval;
        lastTime = now;
        boolean accepted = tokens > 0;
        buckets.put(key, new Bucket(accepted ? tokens - 1 : 0, refilledAt));
        return accepted;
    }
    // teaching:end practice-rate-limiter
}

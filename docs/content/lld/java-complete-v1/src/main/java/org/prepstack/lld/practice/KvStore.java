package org.prepstack.lld.practice;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.function.LongSupplier;

/** Time is nonnegative elapsed nanoseconds from an injected source, not a calendar timestamp. */
public final class KvStore {
    public record Value(String text, long version, long expiresAt) { }
    private final LongSupplier ticker;
    private final Map<String, Value> entries = new HashMap<>();
    private long lastTime;
    private long sequence;

    public KvStore(LongSupplier ticker) { this.ticker = Objects.requireNonNull(ticker); }

    public synchronized Value put(String key, String text, long ttlNanos) {
        validate(key, text, ttlNanos);
        long now = now();
        long deadline = Math.addExact(now, ttlNanos);
        long version = Math.incrementExact(sequence);
        Value value = new Value(text, version, deadline);
        entries.put(key, value);
        sequence = version;
        return value;
    }

    // teaching:start practice-kv-ttl
    public synchronized Optional<Value> get(String key) {
        requireKey(key);
        Value value = entries.get(key);
        long time = now();
        if (value != null && time >= value.expiresAt()) {
            entries.remove(key);
            return Optional.empty();
        }
        return Optional.ofNullable(value);
    }
    // teaching:end practice-kv-ttl

    public synchronized Optional<Value> delete(String key) {
        Optional<Value> current = get(key);
        entries.remove(key);
        return current;
    }

    /** Changed contract: only replace the currently live version; version zero means logical absence. */
    public synchronized boolean putIfVersion(String key, long expected, String text, long ttlNanos) {
        validate(key, text, ttlNanos);
        if (expected < 0) throw new IllegalArgumentException("Negative version");
        Optional<Value> current = get(key);
        if (current.map(Value::version).orElse(0L) != expected) return false;
        put(key, text, ttlNanos);
        return true;
    }

    private long now() {
        long time = ticker.getAsLong();
        if (time < lastTime) throw new IllegalStateException("Time moved backwards");
        lastTime = time;
        return time;
    }
    private static void requireKey(String key) {
        if (key == null || key.isBlank()) throw new IllegalArgumentException("Blank key");
    }
    private static void validate(String key, String text, long ttl) {
        requireKey(key);
        Objects.requireNonNull(text);
        if (ttl <= 0) throw new IllegalArgumentException("TTL must be positive");
    }
}

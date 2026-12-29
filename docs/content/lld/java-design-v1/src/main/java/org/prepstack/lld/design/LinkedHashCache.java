package org.prepstack.lld.design;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

/** Working library alternative under the same Cache contract. */
public final class LinkedHashCache<K, V> implements Cache<K, V> {
    private final int capacity;
    private final LinkedHashMap<K, V> entries = new LinkedHashMap<>(16, 0.75f, true);

    public LinkedHashCache(int capacity) {
        if (capacity < 0) throw new IllegalArgumentException("Negative capacity");
        this.capacity = capacity;
    }

    public synchronized Optional<V> get(K key) {
        return Optional.ofNullable(entries.get(Objects.requireNonNull(key)));
    }

    // teaching:start lru-library
    public synchronized void put(K key, V value) {
        Objects.requireNonNull(key);
        Objects.requireNonNull(value);
        if (capacity == 0) return;
        entries.put(key, value);
        if (entries.size() > capacity) entries.pollFirstEntry();
    }
    // teaching:end lru-library

    public synchronized List<K> leastToMostRecent() { return List.copyOf(entries.keySet()); }
}

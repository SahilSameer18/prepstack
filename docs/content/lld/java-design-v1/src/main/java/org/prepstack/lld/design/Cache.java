package org.prepstack.lld.design;

import java.util.List;
import java.util.Optional;

/** No null keys/values. Key equality/hash codes must stay stable while stored. */
public interface Cache<K, V> {
    Optional<V> get(K key);
    void put(K key, V value);
    List<K> leastToMostRecent();
}

package org.prepstack.lld.design;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

public final class LruCache<K, V> implements Cache<K, V> {
    private static final class Node<K, V> {
        final K key;
        V value;
        Node<K, V> previous;
        Node<K, V> next;
        Node(K key, V value) { this.key = key; this.value = value; }
    }
    private final int capacity;
    private final Map<K, Node<K, V>> entries = new HashMap<>();
    private final Node<K, V> head = new Node<>(null, null);
    private final Node<K, V> tail = new Node<>(null, null);

    public LruCache(int capacity) {
        if (capacity < 0) throw new IllegalArgumentException("Negative capacity");
        this.capacity = capacity;
        head.next = tail;
        tail.previous = head;
    }

    // teaching:start lru-get
    public synchronized Optional<V> get(K key) {
        Objects.requireNonNull(key);
        Node<K, V> node = entries.get(key);
        if (node == null) return Optional.empty();
        unlink(node);
        append(node);
        return Optional.of(node.value);
    }
    // teaching:end lru-get

    // teaching:start lru-put
    public synchronized void put(K key, V value) {
        Objects.requireNonNull(key);
        Objects.requireNonNull(value);
        if (capacity == 0) return;
        Node<K, V> existing = entries.get(key);
        if (existing != null) {
            existing.value = value;
            unlink(existing);
            append(existing);
            return;
        }
        if (entries.size() == capacity) {
            Node<K, V> oldest = head.next;
            unlink(oldest);
            entries.remove(oldest.key);
        }
        Node<K, V> node = new Node<>(key, value);
        entries.put(key, node);
        append(node);
    }
    // teaching:end lru-put

    private void unlink(Node<K, V> node) {
        node.previous.next = node.next;
        node.next.previous = node.previous;
    }

    private void append(Node<K, V> node) {
        node.previous = tail.previous;
        node.next = tail;
        tail.previous.next = node;
        tail.previous = node;
    }

    public synchronized List<K> leastToMostRecent() {
        List<K> keys = new ArrayList<>();
        for (Node<K, V> node = head.next; node != tail; node = node.next) keys.add(node.key);
        return List.copyOf(keys);
    }

    // A test/debug check; deliberately not on the O(1)-expected get/put path.
    synchronized void checkInvariants() {
        int seen = 0;
        Node<K, V> previous = head;
        for (Node<K, V> node = head.next; node != tail; node = node.next) {
            if (++seen > entries.size() || node.previous != previous || entries.get(node.key) != node) {
                throw new IllegalStateException("Broken map/list correspondence");
            }
            previous = node;
        }
        if (tail.previous != previous || seen != entries.size() || seen > capacity) {
            throw new IllegalStateException("Broken size or tail");
        }
    }
}

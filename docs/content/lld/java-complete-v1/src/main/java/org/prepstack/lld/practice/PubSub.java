package org.prepstack.lld.practice;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Consumer;

/** Snapshot at delivery start. Per-publish order only; no global concurrent ordering. */
public final class PubSub {
    public record Delivery(String subscriber, boolean success, String error) { }
    private final Map<String, LinkedHashMap<String, Consumer<String>>> topics = new LinkedHashMap<>();
    private final ThreadLocal<Boolean> delivering = ThreadLocal.withInitial(() -> false);

    public synchronized void subscribe(String topic, String id, Consumer<String> handler) {
        requireId(topic);
        requireId(id);
        Objects.requireNonNull(handler);
        var subscribers = topics.computeIfAbsent(topic, ignored -> new LinkedHashMap<>());
        if (subscribers.containsKey(id)) throw new IllegalArgumentException("Duplicate subscriber ID");
        subscribers.put(id, handler);
    }

    public synchronized boolean unsubscribe(String topic, String id) {
        requireId(topic);
        requireId(id);
        var subscribers = topics.get(topic);
        if (subscribers == null) return false;
        boolean removed = subscribers.remove(id) != null;
        if (subscribers.isEmpty()) topics.remove(topic);
        return removed;
    }

    // teaching:start practice-pub-sub
    public List<Delivery> publish(String topic, String event) {
        requireId(topic);
        Objects.requireNonNull(event);
        if (delivering.get()) throw new IllegalStateException("Reentrant publish is not supported");
        List<Map.Entry<String, Consumer<String>>> recipients;
        synchronized (this) {
            var subscribers = topics.get(topic);
            recipients = subscribers == null ? List.of() : subscribers.entrySet().stream()
                .map(entry -> Map.entry(entry.getKey(), entry.getValue())).toList();
        }
        List<Delivery> results = new ArrayList<>();
        delivering.set(true);
        try {
            for (var recipient : recipients) {
                try {
                    recipient.getValue().accept(event);
                    results.add(new Delivery(recipient.getKey(), true, null));
                } catch (RuntimeException failure) {
                    results.add(new Delivery(recipient.getKey(), false, failure.getMessage()));
                }
            }
        } finally { delivering.remove(); }
        return List.copyOf(results);
    }
    // teaching:end practice-pub-sub

    private static void requireId(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Blank ID");
    }
}

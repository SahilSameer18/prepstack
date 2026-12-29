package org.prepstack.lld.practice;

import java.util.Objects;

/** Bounded extension; recipients are selected when the worker begins delivery, not on enqueue. */
public final class AsyncPubSub implements AutoCloseable {
    private record Message(String topic, String event) { }
    private final BoundedDispatcher<Message> dispatcher;

    public AsyncPubSub(PubSub bus, int capacity) {
        Objects.requireNonNull(bus);
        dispatcher = new BoundedDispatcher<>(capacity, message -> {
            if (bus.publish(message.topic(), message.event()).stream().anyMatch(result -> !result.success())) {
                throw new IllegalStateException("One or more subscribers failed");
            }
        });
    }
    public boolean publish(String topic, String event) {
        if (topic == null || topic.isBlank()) throw new IllegalArgumentException("Blank topic");
        return dispatcher.offer(new Message(topic, Objects.requireNonNull(event)));
    }
    public void close() { dispatcher.close(); }
    public long failureCount() { return dispatcher.failureCount(); }
}

package org.prepstack.lld.design.patterns;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.function.Consumer;

/** Synchronous, single-thread teaching bus; not durable messaging. */
public final class EventBus {
    private final List<Consumer<String>> listeners = new ArrayList<>();

    public Runnable subscribe(Consumer<String> listener) {
        Objects.requireNonNull(listener);
        Consumer<String> subscription = event -> listener.accept(event);
        listeners.add(subscription);
        return () -> listeners.remove(subscription);
    }

    // teaching:start pattern-observer
    public List<RuntimeException> publish(String event) {
        Objects.requireNonNull(event);
        List<RuntimeException> failures = new ArrayList<>();
        // A listener may unsubscribe during delivery. This event keeps its original recipient list.
        for (Consumer<String> listener : List.copyOf(listeners)) {
            try {
                listener.accept(event);
            } catch (RuntimeException failure) {
                failures.add(failure);
            }
        }
        return List.copyOf(failures);
    }
    // teaching:end pattern-observer
}

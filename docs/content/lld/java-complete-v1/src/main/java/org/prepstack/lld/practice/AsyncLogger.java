package org.prepstack.lld.practice;

import java.util.Objects;

/** Optional changed requirement. Formatting/time observation happen on the worker. */
public final class AsyncLogger implements AutoCloseable {
    private record Message(LogPipeline.Level level, String text) { }
    private final LogPipeline logger;
    private final BoundedDispatcher<Message> dispatcher;

    public AsyncLogger(LogPipeline logger, int capacity) {
        this.logger = Objects.requireNonNull(logger);
        dispatcher = new BoundedDispatcher<>(capacity, message -> {
            if (!logger.log(message.level(), message.text()).isEmpty()) throw new IllegalStateException("One or more sinks failed");
        });
    }
    public boolean log(LogPipeline.Level level, String message) {
        Objects.requireNonNull(level);
        Objects.requireNonNull(message);
        return dispatcher.offer(new Message(level, message));
    }
    public void close() {
        dispatcher.close();
        logger.close();
    }
    public long failureCount() { return dispatcher.failureCount(); }
}

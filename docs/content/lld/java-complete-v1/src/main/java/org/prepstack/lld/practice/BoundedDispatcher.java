package org.prepstack.lld.practice;

import java.util.Objects;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.Consumer;

/** One worker, finite waiting queue, reject-on-full. Accepted means queued, not durably delivered. */
public final class BoundedDispatcher<T> implements AutoCloseable {
    private final ArrayBlockingQueue<T> queue;
    private final Consumer<T> handler;
    private final Thread worker;
    private final AtomicLong failures = new AtomicLong();
    private volatile boolean accepting = true;
    private volatile RuntimeException lastFailure;

    public BoundedDispatcher(int capacity, Consumer<T> handler) {
        if (capacity <= 0) throw new IllegalArgumentException("Positive queue capacity required");
        queue = new ArrayBlockingQueue<>(capacity);
        this.handler = Objects.requireNonNull(handler);
        worker = new Thread(this::run, "prepstack-local-dispatch");
        worker.setDaemon(true);
        worker.start();
    }

    // teaching:start bounded-dispatch
    public synchronized boolean offer(T event) {
        Objects.requireNonNull(event);
        if (!accepting) throw new IllegalStateException("Dispatcher closing");
        return queue.offer(event);
    }
    // teaching:end bounded-dispatch

    private void run() {
        while (accepting || !queue.isEmpty()) {
            try {
                T event = queue.poll(25, TimeUnit.MILLISECONDS);
                if (event != null) handler.accept(event);
            } catch (InterruptedException interrupted) {
                Thread.currentThread().interrupt();
                return;
            } catch (RuntimeException failure) {
                lastFailure = failure;
                failures.incrementAndGet();
            }
        }
    }

    public void close() {
        if (Thread.currentThread() == worker) throw new IllegalStateException("Worker cannot join itself");
        synchronized (this) { accepting = false; }
        try { worker.join(3000); }
        catch (InterruptedException interrupted) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Interrupted while draining", interrupted);
        }
        if (worker.isAlive()) throw new IllegalStateException("Handler still running; close can be retried");
    }
    public long failureCount() { return failures.get(); }
    public RuntimeException lastFailure() { return lastFailure; }
}

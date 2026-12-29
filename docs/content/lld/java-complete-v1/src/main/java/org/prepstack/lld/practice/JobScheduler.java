package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.PriorityQueue;

/** Explicit runDue driver; no background timer, durable store or exact real-time guarantee. */
public final class JobScheduler implements AutoCloseable {
    public enum State { PENDING, RUNNING, SUCCEEDED, FAILED, CANCELLED }
    public record Result(String id, State state, String error) { }
    private record Job(String id, Instant due, long order, Runnable action) { }
    private final Clock clock;
    private final PriorityQueue<Job> queue = new PriorityQueue<>(Comparator.comparing(Job::due).thenComparingLong(Job::order));
    private final Map<String, Job> jobs = new HashMap<>();
    private final Map<String, State> states = new HashMap<>();
    private final Map<String, Integer> attempts = new HashMap<>();
    private long sequence;
    private boolean closed;

    public JobScheduler(Clock clock) { this.clock = Objects.requireNonNull(clock); }

    public synchronized void schedule(String id, Instant due, Runnable action) {
        if (closed) throw new IllegalStateException("Scheduler closed");
        if (id == null || id.isBlank() || jobs.containsKey(id)) throw new IllegalArgumentException("Invalid/duplicate ID");
        Objects.requireNonNull(due);
        Objects.requireNonNull(action);
        long order = Math.incrementExact(sequence);
        Job job = new Job(id, due, order, action);
        jobs.put(id, job);
        queue.add(job);
        states.put(id, State.PENDING);
        attempts.put(id, 0);
        sequence = order;
    }

    public synchronized boolean cancel(String id) {
        State state = states.get(id);
        if (state == State.CANCELLED) return true;
        if (state != State.PENDING) return false;
        queue.remove(jobs.get(id));
        states.put(id, State.CANCELLED);
        return true;
    }

    // teaching:start practice-job-scheduler
    public List<Result> runDue() {
        List<Result> results = new ArrayList<>();
        while (true) {
            Job job;
            synchronized (this) {
                if (closed || queue.isEmpty()) break;
                Instant now = Objects.requireNonNull(clock.instant());
                if (queue.peek().due().isAfter(now)) break;
                job = queue.remove();
                states.put(job.id(), State.RUNNING);
                attempts.put(job.id(), attempts.get(job.id()) + 1);
            }
            State outcome = State.SUCCEEDED;
            String error = null;
            try { job.action().run(); }
            catch (RuntimeException failure) { outcome = State.FAILED; error = failure.getMessage(); }
            synchronized (this) { states.put(job.id(), outcome); }
            results.add(new Result(job.id(), outcome, error));
        }
        return List.copyOf(results);
    }
    // teaching:end practice-job-scheduler

    /** Changed requirement: explicitly retry a failed job once. No automatic retry loop. */
    public synchronized void retryFailed(String id, Instant due) {
        if (closed || states.get(id) != State.FAILED || attempts.get(id) >= 2) throw new IllegalStateException("Retry unavailable");
        Objects.requireNonNull(due);
        long order = Math.incrementExact(sequence);
        Job retried = new Job(id, due, order, jobs.get(id).action());
        jobs.put(id, retried);
        queue.add(retried);
        states.put(id, State.PENDING);
        sequence = order;
    }
    public synchronized Optional<State> state(String id) { return Optional.ofNullable(states.get(id)); }
    public synchronized void close() {
        if (closed) return;
        for (Job pending : queue) states.put(pending.id(), State.CANCELLED);
        queue.clear();
        closed = true; // Running callbacks may finish; new submissions/retries are rejected.
    }
}

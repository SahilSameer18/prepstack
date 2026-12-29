package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.function.Function;

/** Synchronous and ordered on one instance. A slow sink blocks that call by design. */
public final class LogPipeline implements AutoCloseable {
    public enum Level { DEBUG, INFO, WARN, ERROR }
    public record Event(Level level, String message, Instant time) { }
    public interface Sink {
        void write(String text);
        default void flush() { }
        default void close() { }
    }
    public record Target(String id, Level minimum, Sink sink) {
        public Target {
            if (id == null || id.isBlank()) throw new IllegalArgumentException("Blank sink ID");
            Objects.requireNonNull(minimum);
            Objects.requireNonNull(sink);
        }
    }
    public record Failure(String sink, String operation, String message) { }
    private final List<Target> targets;
    private final Function<Event, String> formatter;
    private final Clock clock;
    private boolean closed;
    private List<Failure> closeFailures = List.of();

    public LogPipeline(List<Target> targets, Function<Event, String> formatter, Clock clock) {
        this.targets = List.copyOf(targets);
        if (this.targets.stream().map(Target::id).distinct().count() != targets.size()) throw new IllegalArgumentException("Duplicate sink ID");
        this.formatter = Objects.requireNonNull(formatter);
        this.clock = Objects.requireNonNull(clock);
    }

    // teaching:start logger-log
    public synchronized List<Failure> log(Level level, String message) {
        Objects.requireNonNull(level);
        Objects.requireNonNull(message);
        if (closed) throw new IllegalStateException("Logger closed");
        List<Target> selected = targets.stream().filter(target -> level.compareTo(target.minimum()) >= 0).toList();
        if (selected.isEmpty()) return List.of();
        String text = Objects.requireNonNull(formatter.apply(new Event(level, message, clock.instant())));
        List<Failure> failures = new ArrayList<>();
        for (Target target : selected) {
            try {
                target.sink().write(text);
            } catch (RuntimeException failure) {
                failures.add(new Failure(target.id(), "write", failure.getMessage()));
            }
        }
        return List.copyOf(failures);
    }
    // teaching:end logger-log

    public synchronized List<Failure> flush() {
        if (closed) throw new IllegalStateException("Logger closed");
        List<Failure> failures = new ArrayList<>();
        for (Target target : targets) {
            try { target.sink().flush(); }
            catch (RuntimeException failure) { failures.add(new Failure(target.id(), "flush", failure.getMessage())); }
        }
        return List.copyOf(failures);
    }

    public synchronized void close() {
        if (closed) return;
        List<Failure> failures = new ArrayList<>();
        for (Target target : targets) {
            try { target.sink().flush(); }
            catch (RuntimeException failure) { failures.add(new Failure(target.id(), "flush", failure.getMessage())); }
            try { target.sink().close(); }
            catch (RuntimeException failure) { failures.add(new Failure(target.id(), "close", failure.getMessage())); }
        }
        closeFailures = List.copyOf(failures);
        closed = true;
    }

    public synchronized List<Failure> closeFailures() { return closeFailures; }
}

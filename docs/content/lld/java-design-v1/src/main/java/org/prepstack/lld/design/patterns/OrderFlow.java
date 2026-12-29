package org.prepstack.lld.design.patterns;

/** Immutable State-pattern alternative to a small enum transition table. */
public final class OrderFlow {
    // teaching:start pattern-state
    private interface Phase {
        default Phase send() { throw new IllegalStateException("Cannot send"); }
        default Phase cancel() { throw new IllegalStateException("Cannot cancel"); }
        String name();
    }
    private record Draft() implements Phase {
        public Phase send() { return new Sent(); }
        public Phase cancel() { return new Cancelled(); }
        public String name() { return "DRAFT"; }
    }
    private record Sent() implements Phase { public String name() { return "SENT"; } }
    private record Cancelled() implements Phase { public String name() { return "CANCELLED"; } }

    private Phase phase = new Draft();
    public void send() { phase = phase.send(); }
    public void cancel() { phase = phase.cancel(); }
    public String status() { return phase.name(); }
    // teaching:end pattern-state
}

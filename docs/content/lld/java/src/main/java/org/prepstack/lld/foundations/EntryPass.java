package org.prepstack.lld.foundations;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.Objects;

// teaching:start clock
public final class EntryPass {
    private final Clock clock;
    private final Instant expiresAt;

    public EntryPass(Clock clock, Duration lifetime) {
        this.clock = Objects.requireNonNull(clock);
        Objects.requireNonNull(lifetime);
        if (lifetime.isNegative() || lifetime.isZero()) {
            throw new IllegalArgumentException("Lifetime must be positive");
        }
        expiresAt = clock.instant().plus(lifetime);
    }

    public boolean isExpired() {
        return !clock.instant().isBefore(expiresAt);
    }
}
// teaching:end clock

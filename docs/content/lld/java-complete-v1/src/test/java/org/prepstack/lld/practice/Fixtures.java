package org.prepstack.lld.practice;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.CyclicBarrier;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;

final class Fixtures {
    static final Instant START = Instant.parse("2026-12-01T00:00:00Z");
    static final class TestClock extends Clock {
        final AtomicReference<Instant> time = new AtomicReference<>(START);
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) {
            return new Clock() {
                public ZoneId getZone() { return zone; }
                public Clock withZone(ZoneId next) { return TestClock.this.withZone(next); }
                public Instant instant() { return TestClock.this.instant(); }
            };
        }
        public Instant instant() { return time.get(); }
    }
    static <T> List<T> race(Callable<T> first, Callable<T> second) throws Exception {
        CyclicBarrier ready = new CyclicBarrier(2);
        try (var pool = Executors.newFixedThreadPool(2)) {
            var a = pool.submit(() -> { ready.await(2, TimeUnit.SECONDS); return first.call(); });
            var b = pool.submit(() -> { ready.await(2, TimeUnit.SECONDS); return second.call(); });
            return List.of(a.get(3, TimeUnit.SECONDS), b.get(3, TimeUnit.SECONDS));
        }
    }
    static void await(CountDownLatch latch) {
        try {
            if (!latch.await(2, TimeUnit.SECONDS)) throw new IllegalStateException("Timed out at test barrier");
        } catch (InterruptedException interrupted) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException(interrupted);
        }
    }
}

package org.prepstack.lld.design;

import java.util.concurrent.CyclicBarrier;
import java.util.concurrent.TimeUnit;

public final class CounterExample {
    private volatile int unsafeValue;
    private int safeValue;

    /** Deliberately incorrect: the test forces both callers to read the same old value. */
    public void unsafeIncrement(CyclicBarrier bothHaveRead) throws Exception {
        int observed = unsafeValue;
        bothHaveRead.await(2, TimeUnit.SECONDS);
        unsafeValue = observed + 1;
    }

    // teaching:start counter-safe
    public synchronized void increment() {
        safeValue = Math.incrementExact(safeValue);
    }

    public synchronized int value() {
        return safeValue;
    }
    // teaching:end counter-safe

    public int unsafeValue() { return unsafeValue; }
}

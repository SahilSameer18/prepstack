package org.prepstack.lld.practice;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class FixedWindowLimiterTest {
    @Test void boundaryBurstAndKeys() {
        AtomicLong time=new AtomicLong(9);var limiter=new FixedWindowLimiter(2,10,time::get);
        assertTrue(limiter.tryAcquire("A"));assertTrue(limiter.tryAcquire("A"));assertFalse(limiter.tryAcquire("A"));
        time.set(10);assertTrue(limiter.tryAcquire("A"));assertTrue(limiter.tryAcquire("A"));assertFalse(limiter.tryAcquire("A"));
        assertTrue(limiter.tryAcquire("B"));
    }
    @Test void configurationAndBackwardsTime() {
        AtomicLong time=new AtomicLong(10);var limiter=new FixedWindowLimiter(1,10,time::get);
        limiter.tryAcquire("A");time.set(9);assertThrows(IllegalStateException.class,()->limiter.tryAcquire("B"));
        assertThrows(IllegalArgumentException.class,()->limiter.tryAcquire(""));
        assertThrows(IllegalArgumentException.class,()->new FixedWindowLimiter(0,1,time::get));
        assertThrows(IllegalArgumentException.class,()->new FixedWindowLimiter(1,0,time::get));
    }
    @Test void onePermitCannotHaveTwoConcurrentWinners() throws Exception {
        var limiter=new FixedWindowLimiter(1,10,()->0);
        var outcomes=Fixtures.race(()->limiter.tryAcquire("A"),()->limiter.tryAcquire("A"));
        assertEquals(1,outcomes.stream().filter(Boolean::booleanValue).count());
    }
}

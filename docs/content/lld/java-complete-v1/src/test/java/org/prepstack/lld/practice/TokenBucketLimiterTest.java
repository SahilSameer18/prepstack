package org.prepstack.lld.practice;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TokenBucketLimiterTest {
    @Test void initialBurstAndExactRefillBoundary() {
        AtomicLong time=new AtomicLong();var limiter=new TokenBucketLimiter(2,10,time::get);
        assertTrue(limiter.tryAcquire("A"));assertTrue(limiter.tryAcquire("A"));assertFalse(limiter.tryAcquire("A"));
        time.set(9);assertFalse(limiter.tryAcquire("A"));time.set(10);assertTrue(limiter.tryAcquire("A"));
        assertFalse(limiter.tryAcquire("A"));time.set(19);assertFalse(limiter.tryAcquire("A"));
        time.set(20);assertTrue(limiter.tryAcquire("A"));
    }
    @Test void fullBucketDiscardsExcessCreditAndKeepsKeysSeparate() {
        AtomicLong time=new AtomicLong();var limiter=new TokenBucketLimiter(1,10,time::get);
        limiter.tryAcquire("A");time.set(100);assertTrue(limiter.tryAcquire("A"));
        assertFalse(limiter.tryAcquire("A"));assertTrue(limiter.tryAcquire("B"));
        time.set(109);assertFalse(limiter.tryAcquire("A"));time.set(110);assertTrue(limiter.tryAcquire("A"));
    }
    @Test void invalidConfigurationBackwardsClockAndLargeElapsedTime() {
        AtomicLong time=new AtomicLong();
        assertThrows(IllegalArgumentException.class,()->new TokenBucketLimiter(0,1,time::get));
        assertThrows(IllegalArgumentException.class,()->new TokenBucketLimiter(1,0,time::get));
        var limiter=new TokenBucketLimiter(3,1,time::get);limiter.tryAcquire("A");
        time.set(Long.MAX_VALUE);assertTrue(limiter.tryAcquire("A"));
        time.set(1);assertThrows(IllegalStateException.class,()->limiter.tryAcquire("A"));
        assertThrows(IllegalArgumentException.class,()->limiter.tryAcquire(" "));
    }
    // challenge:start
    @Test void concurrentLastPermitIsNotOversubscribedAndPartialIntervalsAccumulate() throws Exception {
        AtomicLong time=new AtomicLong();var limiter=new TokenBucketLimiter(1,10,time::get);
        var outcomes=Fixtures.race(()->limiter.tryAcquire("A"),()->limiter.tryAcquire("A"));
        assertEquals(1,outcomes.stream().filter(Boolean::booleanValue).count());
        time.set(6);assertFalse(limiter.tryAcquire("A"));time.set(10);assertTrue(limiter.tryAcquire("A"));
    }
    // challenge:end
}

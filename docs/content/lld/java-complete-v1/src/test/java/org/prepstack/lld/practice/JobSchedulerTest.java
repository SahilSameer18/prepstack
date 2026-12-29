package org.prepstack.lld.practice;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.JobScheduler.State;

class JobSchedulerTest {
    @Test void runsOnlyDueJobsAndTiesFollowSubmissionOrder() {
        var clock=new Fixtures.TestClock();var scheduler=new JobScheduler(clock);var events=new ArrayList<String>();
        scheduler.schedule("A",Fixtures.START,()->events.add("A"));scheduler.schedule("B",Fixtures.START,()->events.add("B"));
        scheduler.schedule("C",Fixtures.START.plusSeconds(1),()->events.add("C"));
        assertEquals(2,scheduler.runDue().size());assertEquals(List.of("A","B"),events);
        clock.time.set(Fixtures.START.plusSeconds(1));assertEquals(1,scheduler.runDue().size());
        assertEquals(List.of("A","B","C"),events);assertTrue(scheduler.runDue().isEmpty());scheduler.close();
    }
    @Test void cancellationDuplicateFailureAndShutdownRules() {
        var scheduler=new JobScheduler(new Fixtures.TestClock());var events=new ArrayList<String>();
        scheduler.schedule("A",Fixtures.START,()->events.add("bad"));
        assertThrows(IllegalArgumentException.class,()->scheduler.schedule("A",Fixtures.START,()->{}));
        assertTrue(scheduler.cancel("A"));assertTrue(scheduler.cancel("A"));assertFalse(scheduler.cancel("unknown"));
        scheduler.schedule("B",Fixtures.START,()->{throw new IllegalArgumentException("job failed");});
        scheduler.schedule("C",Fixtures.START,()->events.add("C"));
        var results=scheduler.runDue();assertEquals(State.FAILED,results.getFirst().state());assertEquals(List.of("C"),events);
        scheduler.schedule("D",Fixtures.START.plusSeconds(10),()->events.add("D"));scheduler.close();scheduler.close();
        assertEquals(State.CANCELLED,scheduler.state("D").orElseThrow());
        assertThrows(IllegalStateException.class,()->scheduler.schedule("E",Fixtures.START,()->{}));
        assertTrue(scheduler.runDue().isEmpty());
    }
    @Test void cancelAfterStartCannotPretendToStopRunningWork() throws Exception {
        var scheduler=new JobScheduler(new Fixtures.TestClock());var started=new CountDownLatch(1);var finish=new CountDownLatch(1);
        scheduler.schedule("A",Fixtures.START,()->{started.countDown();Fixtures.await(finish);});
        try(var executor=Executors.newSingleThreadExecutor()) {
            var run=executor.submit(scheduler::runDue);Fixtures.await(started);
            try {assertFalse(scheduler.cancel("A"));scheduler.close();assertEquals(State.RUNNING,scheduler.state("A").orElseThrow());}
            finally {finish.countDown();}
            run.get(3,TimeUnit.SECONDS);assertEquals(State.SUCCEEDED,scheduler.state("A").orElseThrow());
        }
    }
    // challenge:start
    @Test void explicitRetryRunsOnceMoreAndRejectsThirdAttempt() {
        var clock=new Fixtures.TestClock();var scheduler=new JobScheduler(clock);var attempts=new AtomicInteger();
        scheduler.schedule("A",Fixtures.START,()->{attempts.incrementAndGet();throw new IllegalStateException("retryable");});
        scheduler.runDue();scheduler.retryFailed("A",Fixtures.START.plusSeconds(5));
        assertTrue(scheduler.runDue().isEmpty());clock.time.set(Fixtures.START.plusSeconds(5));scheduler.runDue();
        assertEquals(2,attempts.get());assertThrows(IllegalStateException.class,()->scheduler.retryFailed("A",Fixtures.START));scheduler.close();
    }
    // challenge:end
}

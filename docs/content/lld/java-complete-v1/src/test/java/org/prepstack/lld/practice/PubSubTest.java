package org.prepstack.lld.practice;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class PubSubTest {
    @Test void topicsOrderAndNoSubscribers() {
        var bus=new PubSub();var received=new ArrayList<String>();
        assertTrue(bus.publish("empty","event").isEmpty());
        bus.subscribe("one","A",received::add);bus.subscribe("one","B",text->received.add(text+"!"));
        bus.subscribe("two","A",text->received.add("wrong"));
        assertEquals(2,bus.publish("one","event").size());assertEquals(List.of("event","event!"),received);
        assertThrows(IllegalArgumentException.class,()->bus.subscribe("one","A",text->{}));
        assertThrows(IllegalArgumentException.class,()->bus.publish(" ","event"));
    }
    @Test void failureIsolationAndSnapshotUnsubscribePolicy() {
        var bus=new PubSub();var received=new ArrayList<String>();
        bus.subscribe("topic","A",text->bus.unsubscribe("topic","B"));
        bus.subscribe("topic","bad",text->{throw new IllegalStateException("broken");});
        bus.subscribe("topic","B",received::add);
        assertEquals(1,bus.publish("topic","first").stream().filter(result->!result.success()).count());
        bus.publish("topic","second");assertEquals(List.of("first"),received);
        assertFalse(bus.unsubscribe("topic","B"));
    }
    @Test void reentrantPublishIsAReportedFailureInsteadOfRecursiveDelivery() {
        var bus=new PubSub();var received=new ArrayList<String>();
        var calls = new java.util.concurrent.atomic.AtomicInteger();
        bus.subscribe("topic","nested",event->{
            // Bound the broken implementation too: this check must fail an
            // assertion, rather than exhaust the Java stack without the guard.
            if (calls.incrementAndGet() == 1) bus.publish("topic","nested");
        });
        bus.subscribe("topic","good",received::add);
        var result=bus.publish("topic","one");assertFalse(result.getFirst().success());assertTrue(result.getLast().success());
        assertEquals(List.of("one"),received);
    }
    // challenge:start
    @Test void boundedAsyncDeliveryUsesSubscribersAtDeliveryTimeAndDrainsOnClose() {
        var bus=new PubSub();var entered=new CountDownLatch(1);var release=new CountDownLatch(1);
        List<String> received=java.util.Collections.synchronizedList(new ArrayList<>());
        bus.subscribe("topic","block",text->{if(text.equals("one")){entered.countDown();Fixtures.await(release);}});
        bus.subscribe("topic","reader",received::add);
        var async=new AsyncPubSub(bus,1);
        try {
            assertTrue(async.publish("topic","one"));Fixtures.await(entered);
            assertTrue(async.publish("topic","two"));assertFalse(async.publish("topic","three"));
            bus.unsubscribe("topic","reader");
        } finally {release.countDown();async.close();}
        assertEquals(List.of("one"),received);assertEquals(0,async.failureCount());
        assertThrows(IllegalStateException.class,()->async.publish("topic","late"));
    }
    // challenge:end
}

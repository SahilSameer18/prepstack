package org.prepstack.lld.design;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;
import org.junit.jupiter.api.Test;
import org.prepstack.lld.design.patterns.*;
import static org.junit.jupiter.api.Assertions.*;

class GuideExamplesTest {
    @Test void refactoringPreservesBothOriginalPoliciesAndRejectsBrokenSubstitutes() {
        for (int unit = 0; unit < 100; unit++) {
            for (int quantity = 0; quantity <= 5; quantity++) {
                assertEquals(PriceQuotes.before(unit, quantity, false), PriceQuotes.after(unit, quantity, PriceQuotes.STANDARD));
                assertEquals(PriceQuotes.before(unit, quantity, true), PriceQuotes.after(unit, quantity, PriceQuotes.STUDENT));
            }
        }
        assertThrows(IllegalArgumentException.class, () -> PriceQuotes.after(-1, 1, PriceQuotes.STANDARD));
        assertThrows(ArithmeticException.class, () -> PriceQuotes.after(Long.MAX_VALUE, 2, PriceQuotes.STUDENT));
        assertThrows(IllegalArgumentException.class, () -> PriceQuotes.after(100, 1, value -> -1));
        assertThrows(IllegalArgumentException.class, () -> PriceQuotes.after(100, 1, value -> value + 1));
    }

    @Test void strategyAndFactoryMethodHaveExecutedSimpleAlternatives() {
        assertEquals(80, PriceQuotes.after(100, 1, PriceQuotes.STUDENT));
        assertEquals(100, PriceQuotes.after(100, 1, value -> value));
        assertEquals("Report: READY", new ReportJob.UppercaseJob().run("ready"));
        assertEquals("Report: ready", new ReportJob.PlainJob().run("ready"));
        assertEquals("READY", ReportJob.simpleFactory(true).format("ready"));
        assertEquals("ready", ReportJob.simpleFactory(false).format("ready"));
    }

    @Test void observerHasDefinedUnsubscribeFailureAndSnapshotBehavior() {
        EventBus bus = new EventBus();
        List<String> received = new ArrayList<>();
        Runnable remove = bus.subscribe(received::add);
        bus.subscribe(event -> { throw new IllegalStateException("Listener failed"); });
        bus.subscribe(event -> received.add(event + "!"));
        assertEquals(1, bus.publish("entered").size());
        assertEquals(List.of("entered", "entered!"), received);
        remove.run(); remove.run();
        bus.publish("left");
        assertEquals(List.of("entered", "entered!", "left!"), received);
        EventBus changing = new EventBus();
        Runnable[] unsubscribe = new Runnable[1];
        changing.subscribe(event -> unsubscribe[0].run());
        unsubscribe[0] = changing.subscribe(received::add);
        changing.publish("current");
        changing.publish("next");
        assertEquals("current", received.getLast());
    }

    @Test void decoratorBuilderAdapterStateAndSingletonMatchTheirContracts() {
        Labels.Label label = new Labels.Uppercase(new Labels.Brackets(new Labels.Plain("ready")));
        assertEquals("[READY]", label.render());
        Message.Builder builder = new Message.Builder().recipient("learner");
        assertThrows(IllegalArgumentException.class, builder::build);
        Message message = builder.text("hello").build();
        builder.text("changed");
        assertEquals("hello", message.text());
        assertEquals("general", message.tag());
        assertEquals(2.5, new SensorAdapter(() -> 25).centimetres());
        OrderFlow order = new OrderFlow();
        order.send();
        assertEquals("SENT", order.status());
        assertThrows(IllegalStateException.class, order::cancel);
        assertEquals("SENT", order.status());
        OrderFlow cancelled = new OrderFlow();
        cancelled.cancel();
        assertThrows(IllegalStateException.class, cancelled::send);
        assertSame(Ruleset.INSTANCE, Ruleset.valueOf("INSTANCE"));
        assertEquals(20, Ruleset.INSTANCE.getAsInt());
    }

    @Test void forcedLostUpdateExplainsWhyVolatileIsNotAtomic() throws Exception {
        CounterExample counter = new CounterExample();
        CyclicBarrier bothRead = new CyclicBarrier(2);
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            var a = pool.submit(() -> { counter.unsafeIncrement(bothRead); return null; });
            var b = pool.submit(() -> { counter.unsafeIncrement(bothRead); return null; });
            a.get(3, TimeUnit.SECONDS); b.get(3, TimeUnit.SECONDS);
            assertEquals(1, counter.unsafeValue());
            var safeA = pool.submit(counter::increment);
            var safeB = pool.submit(counter::increment);
            safeA.get(3, TimeUnit.SECONDS); safeB.get(3, TimeUnit.SECONDS);
            assertEquals(2, counter.value());
        }
    }
}

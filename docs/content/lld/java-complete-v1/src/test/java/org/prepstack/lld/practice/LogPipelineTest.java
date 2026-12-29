package org.prepstack.lld.practice;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.LogPipeline.*;

class LogPipelineTest {
    @Test void perSinkThresholdAndFormattingOnlyForSelectedMessages() {
        var received=new ArrayList<String>(); var formats=new AtomicInteger();
        var logger=new LogPipeline(List.of(new Target("a",Level.INFO,received::add),new Target("b",Level.ERROR,text->received.add("b:"+text))),event->{formats.incrementAndGet();return event.message();},new Fixtures.TestClock());
        assertTrue(logger.log(Level.DEBUG,"hidden").isEmpty()); assertEquals(0,formats.get());
        logger.log(Level.INFO,"one"); logger.log(Level.ERROR,"two");
        assertEquals(List.of("one","two","b:two"),received); assertEquals(2,formats.get());
        logger.close();
    }
    @Test void failingSinkDoesNotPreventLaterSinkAndFormatterFailureWritesNothing() {
        var received=new ArrayList<String>();
        var logger=new LogPipeline(List.of(new Target("bad",Level.INFO,text->{throw new IllegalStateException("broken");}),new Target("good",Level.INFO,received::add)),Event::message,new Fixtures.TestClock());
        assertEquals(1,logger.log(Level.INFO,"kept").size()); assertEquals(List.of("kept"),received);
        var formatting=new LogPipeline(List.of(new Target("good",Level.INFO,received::add)),event->{throw new IllegalArgumentException("format");},new Fixtures.TestClock());
        assertThrows(IllegalArgumentException.class,()->formatting.log(Level.INFO,"not written"));
        assertEquals(List.of("kept"),received); logger.close(); formatting.close();
    }
    @Test void closeFlushesAllSinksOnceAndRetainsFailures() {
        var closes=new AtomicInteger(); var flushes=new AtomicInteger();
        Sink sink=new Sink(){public void write(String text){}public void flush(){flushes.incrementAndGet();throw new IllegalStateException("flush");}public void close(){closes.incrementAndGet();}};
        var logger=new LogPipeline(List.of(new Target("a",Level.INFO,sink)),Event::message,new Fixtures.TestClock());
        logger.close();logger.close();assertEquals(1,closes.get());assertEquals(1,flushes.get());
        assertEquals(1,logger.closeFailures().size());
        assertThrows(IllegalStateException.class,()->logger.log(Level.INFO,"late"));
        assertThrows(IllegalStateException.class,logger::flush);
    }
    // challenge:start
    @Test void boundedAsyncRejectsFullDrainsInOrderAndRejectsAfterClose() {
        CountDownLatch entered=new CountDownLatch(1), release=new CountDownLatch(1);
        List<String> received=java.util.Collections.synchronizedList(new ArrayList<>());
        Sink sink=text->{if(text.equals("one")){entered.countDown();Fixtures.await(release);}received.add(text);};
        var pipeline=new LogPipeline(List.of(new Target("a",Level.INFO,sink)),Event::message,new Fixtures.TestClock());
        var logger=new AsyncLogger(pipeline,1);
        try {
            assertTrue(logger.log(Level.INFO,"one"));Fixtures.await(entered);
            assertTrue(logger.log(Level.INFO,"two"));assertFalse(logger.log(Level.INFO,"three"));
        } finally {release.countDown();logger.close();}
        assertEquals(List.of("one","two"),received); assertEquals(0,logger.failureCount());
        assertThrows(IllegalStateException.class,()->logger.log(Level.INFO,"late"));
    }
    @Test void asyncFailuresRemainVisibleWithoutStoppingNextMessage() {
        var received=new ArrayList<String>();
        Sink sink=text->{if(text.equals("bad"))throw new IllegalStateException("broken");received.add(text);};
        var pipeline=new LogPipeline(List.of(new Target("a",Level.INFO,sink)),Event::message,new Fixtures.TestClock());
        var logger=new AsyncLogger(pipeline,2);logger.log(Level.INFO,"bad");logger.log(Level.INFO,"ok");logger.close();
        assertEquals(1,logger.failureCount());assertEquals(List.of("ok"),received);
    }
    // challenge:end
}

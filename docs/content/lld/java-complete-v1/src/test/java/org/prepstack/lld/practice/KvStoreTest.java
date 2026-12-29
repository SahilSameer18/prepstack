package org.prepstack.lld.practice;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class KvStoreTest {
    @Test void expiryIncludesBoundaryAndMissingDeleteIsEmpty() {
        AtomicLong time = new AtomicLong(); var store = new KvStore(time::get);
        store.put("A","one",10); time.set(9);
        assertEquals("one",store.get("A").orElseThrow().text());
        time.set(10); assertTrue(store.get("A").isEmpty());
        assertTrue(store.delete("A").isEmpty());
        assertTrue(store.get("missing").isEmpty());
    }
    @Test void overwriteSurvivesTheOldExpiryAndDeleteReturnsTheLiveValue() {
        AtomicLong time = new AtomicLong(); var store = new KvStore(time::get);
        store.put("A","old",5); time.set(3); var value = store.put("A","new",10);
        time.set(5); assertEquals("new",store.get("A").orElseThrow().text());
        assertEquals(value,store.delete("A").orElseThrow());
        assertTrue(store.get("A").isEmpty());
    }
    @Test void rejectsTtlClockAndDeadlineFailuresWithoutOverwriting() {
        AtomicLong time = new AtomicLong(); var store = new KvStore(time::get);
        var saved=store.put("A","one",Long.MAX_VALUE);
        assertThrows(IllegalArgumentException.class, () -> store.put("A","bad",0));
        time.set(1);
        assertThrows(ArithmeticException.class, () -> store.put("A","bad",Long.MAX_VALUE));
        assertEquals(saved,store.get("A").orElseThrow());
        time.set(0); assertThrows(IllegalStateException.class, () -> store.get("A"));
    }
    // challenge:start
    @Test void versionedUpdateRejectsStaleWritesAndOnlyOneContenderWins() throws Exception {
        AtomicLong time = new AtomicLong(); var store = new KvStore(time::get);
        long version=store.put("A","one",10).version();
        var results=Fixtures.race(() -> store.putIfVersion("A",version,"two",10), () -> store.putIfVersion("A",version,"three",10));
        assertEquals(1,results.stream().filter(Boolean::booleanValue).count());
        assertFalse(store.putIfVersion("A",version,"stale",10));
        time.set(10);
        assertTrue(store.putIfVersion("A",0,"fresh",10));
    }
    // challenge:end
}

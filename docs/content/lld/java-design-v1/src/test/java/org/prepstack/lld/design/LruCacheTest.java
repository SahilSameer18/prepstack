package org.prepstack.lld.design;

import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.concurrent.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class LruCacheTest {
    @Test void bothImplementationsMeetTheSameContract() {
        for (Cache<String, Integer> cache : List.of(new LruCache<String, Integer>(2), new LinkedHashCache<String, Integer>(2))) {
            assertTrue(cache.get("missing").isEmpty());
            cache.put("A", 1); cache.put("B", 2);
            assertEquals(Optional.of(1), cache.get("A"));
            cache.put("C", 3);
            assertTrue(cache.get("B").isEmpty());
            assertEquals(List.of("A", "C"), cache.leastToMostRecent());
            cache.put("A", 4);
            assertEquals(List.of("C", "A"), cache.leastToMostRecent());
            assertEquals(Optional.of(4), cache.get("A"));
            assertThrows(NullPointerException.class, () -> cache.put("D", null));
            assertThrows(NullPointerException.class, () -> cache.get(null));
            assertThrows(UnsupportedOperationException.class, () -> cache.leastToMostRecent().clear());
        }
    }

    @Test void zeroOneAndNegativeCapacity() {
        for (Cache<String, Integer> cache : List.of(new LruCache<String, Integer>(0), new LinkedHashCache<String, Integer>(0))) {
            cache.put("A", 1);
            assertTrue(cache.get("A").isEmpty());
            assertTrue(cache.leastToMostRecent().isEmpty());
        }
        for (Cache<String, Integer> cache : List.of(new LruCache<String, Integer>(1), new LinkedHashCache<String, Integer>(1))) {
            cache.put("A", 1); cache.put("A", 2);
            assertEquals(Optional.of(2), cache.get("A"));
            cache.put("B", 3);
            assertTrue(cache.get("A").isEmpty());
        }
        assertThrows(IllegalArgumentException.class, () -> new LruCache<>(-1));
        assertThrows(IllegalArgumentException.class, () -> new LinkedHashCache<>(-1));
    }

    @Test void seededOperationsMatchLibraryAndPreserveMapListInvariants() {
        Random random = new Random(6263);
        for (int capacity = 0; capacity <= 8; capacity++) {
            LruCache<Integer, Integer> manual = new LruCache<>(capacity);
            Cache<Integer, Integer> library = new LinkedHashCache<>(capacity);
            for (int i = 0; i < 1000; i++) {
                int key = random.nextInt(12);
                if (random.nextBoolean()) {
                    manual.put(key, i); library.put(key, i);
                } else {
                    assertEquals(library.get(key), manual.get(key));
                }
                assertEquals(library.leastToMostRecent(), manual.leastToMostRecent());
                manual.checkInvariants();
            }
        }
    }

    @Test void concurrentReadsAndWritesKeepTheListValid() throws Exception {
        LruCache<Integer, Integer> cache = new LruCache<>(3);
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            var writer = pool.submit(() -> { for (int i = 0; i < 1000; i++) cache.put(i % 5, i); });
            var reader = pool.submit(() -> { for (int i = 0; i < 1000; i++) cache.get(i % 5); });
            writer.get(3, TimeUnit.SECONDS);
            reader.get(3, TimeUnit.SECONDS);
        }
        cache.checkInvariants();
        assertTrue(cache.leastToMostRecent().size() <= 3);
    }
}

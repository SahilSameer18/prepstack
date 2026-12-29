package org.prepstack.lld.practice;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SnakeLadderTest {
    @Test void turnsJumpAndExactFinish() {
        SnakeLadder game = new SnakeLadder(10, List.of("A","B"), Map.of(2,8), false, false);
        assertEquals(new SnakeLadder.Move("A",0,8,false), game.play(2));
        assertEquals("B", game.play(1).player());
        assertTrue(game.play(2).won());
        assertEquals("A", game.winner().orElseThrow());
        assertThrows(IllegalStateException.class, () -> game.play(1));
    }
    @Test void overshootConsumesTurnButInvalidRollDoesNot() {
        SnakeLadder game = new SnakeLadder(5, List.of("A","B"), Map.of(), false, false);
        assertThrows(IllegalArgumentException.class, () -> game.play(0));
        assertThrows(IllegalArgumentException.class, () -> game.play(7));
        assertEquals("A", game.play(4).player());
        game.play(1);
        assertEquals(4, game.play(2).to());
        assertEquals("B", game.play(1).player());
        assertThrows(UnsupportedOperationException.class, () -> game.positions().clear());
    }
    @Test void singleJumpPolicyAndInvalidSetup() {
        SnakeLadder game = new SnakeLadder(10, List.of("A"), Map.of(2,4,4,8), false, false);
        assertEquals(4, game.play(2).to());
        assertThrows(IllegalArgumentException.class, () -> new SnakeLadder(10, List.of("A","A"), Map.of(), false, false));
        assertThrows(IllegalArgumentException.class, () -> new SnakeLadder(10, List.of("A"), Map.of(10,1), false, false));
    }
    // challenge:start
    @Test void changedRulesChainAndClampWithoutInfiniteCycles() {
        SnakeLadder game = new SnakeLadder(10, List.of("A"), Map.of(2,4,4,8), true, true);
        assertEquals(8, game.play(2).to());
        assertTrue(game.play(6).won());
        assertThrows(IllegalArgumentException.class, () -> new SnakeLadder(10, List.of("A"), Map.of(2,4,4,2), true, true));
    }
    // challenge:end
}

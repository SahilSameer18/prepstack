package org.prepstack.lld.design;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.design.TicTacToe.Mark.*;
import static org.prepstack.lld.design.TicTacToe.Status.*;

class TicTacToeTest {
    private final java.util.Set<String> seenBoards = new java.util.HashSet<>();
    @Test void winThenRejectEveryFurtherMove() {
        TicTacToe game = new TicTacToe();
        game.move(X, 0, 0); game.move(O, 1, 0);
        game.move(X, 0, 1); game.move(O, 1, 1);
        assertEquals(X_WON, game.move(X, 0, 2));
        var board = game.board();
        assertThrows(IllegalStateException.class, () -> game.move(X, 2, 0));
        assertEquals(board, game.board());
    }

    @Test void refusalsDoNotConsumeATurnOrExposeMutableBoard() {
        TicTacToe game = new TicTacToe();
        assertThrows(IllegalStateException.class, () -> game.move(O, 0, 0));
        assertThrows(IllegalArgumentException.class, () -> game.move(X, -1, 0));
        assertThrows(NullPointerException.class, () -> game.move(null, 0, 0));
        assertEquals(X, game.turn());
        game.move(X, 0, 0);
        assertThrows(IllegalArgumentException.class, () -> game.move(O, 0, 0));
        assertEquals(O, game.turn());
        assertThrows(UnsupportedOperationException.class, () -> game.board().get(0).set(0, O));
    }

    @Test void drawAndConfigurableSize() {
        TicTacToe game = new TicTacToe();
        int[][] cells = {{0,0},{0,1},{0,2},{1,1},{1,0},{1,2},{2,1},{2,0},{2,2}};
        for (int i = 0; i < cells.length; i++) game.move(i % 2 == 0 ? X : O, cells[i][0], cells[i][1]);
        assertEquals(DRAW, game.status());
        TicTacToe small = new TicTacToe(2);
        small.move(X, 0, 0); small.move(O, 1, 0);
        assertEquals(X_WON, small.move(X, 0, 1));
        assertThrows(IllegalArgumentException.class, () -> new TicTacToe(1));
        assertThrows(IllegalArgumentException.class, () -> new TicTacToe(21));
    }

    @Test void exploresEveryReachableThreeByThreeStateAgainstIndependentFullBoardScan() {
        explore(new int[9], 1);
    }

    // Independent oracle uses eight explicit winning lines, not the production last-move scan.
    private void explore(int[] moves, int depth) {
        TicTacToe game = new TicTacToe();
        for (int i = 0; i < depth - 1; i++) {
            int cell = moves[i];
            game.move(i % 2 == 0 ? X : O, cell / 3, cell % 3);
        }
        int[][] lines = {{0,1,2},{3,4,5},{6,7,8},{0,3,6},{1,4,7},{2,5,8},{0,4,8},{2,4,6}};
        var flat = game.board().stream().flatMap(java.util.List::stream).toList();
        if (!seenBoards.add(flat.toString())) return;
        var expected = PLAYING;
        for (int[] line : lines) {
            var mark = flat.get(line[0]);
            if (mark != EMPTY && mark == flat.get(line[1]) && mark == flat.get(line[2])) {
                expected = mark == X ? X_WON : O_WON;
            }
        }
        if (expected == PLAYING && !flat.contains(EMPTY)) expected = DRAW;
        assertEquals(expected, game.status());
        if (expected != PLAYING) return;
        for (int cell = 0; cell < 9; cell++) {
            if (flat.get(cell) == EMPTY) {
                moves[depth - 1] = cell;
                explore(moves, depth + 1);
            }
        }
    }
}

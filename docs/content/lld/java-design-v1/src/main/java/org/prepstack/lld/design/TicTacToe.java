package org.prepstack.lld.design;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** A local two-player game. N-by-N means N marks in a complete row, column or diagonal. */
public final class TicTacToe {
    public enum Mark { EMPTY, X, O }
    public enum Status { PLAYING, X_WON, O_WON, DRAW }

    private final Mark[][] board;
    private Mark turn = Mark.X;
    private Status status = Status.PLAYING;
    private int moves;

    public TicTacToe() {
        this(3);
    }

    public TicTacToe(int size) {
        if (size < 2 || size > 20) {
            throw new IllegalArgumentException("Size must be between 2 and 20");
        }
        board = new Mark[size][size];
        for (Mark[] row : board) {
            java.util.Arrays.fill(row, Mark.EMPTY);
        }
    }

    // teaching:start game-move
    public synchronized Status move(Mark player, int row, int column) {
        Objects.requireNonNull(player, "player");
        if (status != Status.PLAYING || player != turn) {
            throw new IllegalStateException("Game finished or wrong turn");
        }
        if (row < 0 || row >= board.length || column < 0 || column >= board.length) {
            throw new IllegalArgumentException("Cell outside board");
        }
        if (board[row][column] != Mark.EMPTY) {
            throw new IllegalArgumentException("Cell already occupied");
        }
        board[row][column] = player;
        moves++;
        if (wins(player, row, column)) {
            status = player == Mark.X ? Status.X_WON : Status.O_WON;
        } else if (moves == board.length * board.length) {
            status = Status.DRAW;
        } else {
            turn = player == Mark.X ? Mark.O : Mark.X;
        }
        return status;
    }
    // teaching:end game-move

    private boolean wins(Mark player, int row, int column) {
        boolean horizontal = true;
        boolean vertical = true;
        boolean diagonal = true;
        boolean otherDiagonal = true;
        for (int index = 0; index < board.length; index++) {
            horizontal &= board[row][index] == player;
            vertical &= board[index][column] == player;
            diagonal &= board[index][index] == player;
            otherDiagonal &= board[index][board.length - 1 - index] == player;
        }
        return horizontal || vertical || diagonal || otherDiagonal;
    }

    public synchronized Status status() { return status; }
    // After a terminal move this is the last player; no further turn is playable.
    public synchronized Mark turn() { return turn; }

    public synchronized List<List<Mark>> board() {
        List<List<Mark>> copy = new ArrayList<>();
        for (Mark[] row : board) {
            copy.add(List.of(row.clone()));
        }
        return List.copyOf(copy);
    }
}

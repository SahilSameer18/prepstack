package org.prepstack.lld.practice;

import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/** Deterministic dice input; no random generator or user interface. */
public final class SnakeLadder {
    public record Move(String player, int from, int to, boolean won) { }
    private final int lastSquare;
    private final List<String> players;
    private final Map<Integer, Integer> jumps;
    private final boolean chained;
    private final boolean clampOvershoot;
    private final Map<String, Integer> positions = new LinkedHashMap<>();
    private int turn;
    private String winner;

    public SnakeLadder(int lastSquare, List<String> players, Map<Integer, Integer> jumps,
                       boolean chained, boolean clampOvershoot) {
        if (lastSquare < 2 || lastSquare > 10000 || players.isEmpty()) throw new IllegalArgumentException("Invalid board/players");
        this.players = List.copyOf(players);
        for (String player : this.players) {
            if (player.isBlank() || positions.put(player, 0) != null) throw new IllegalArgumentException("Duplicate/blank player");
        }
        this.lastSquare = lastSquare;
        this.jumps = Map.copyOf(jumps);
        this.chained = chained;
        this.clampOvershoot = clampOvershoot;
        for (var jump : this.jumps.entrySet()) {
            if (jump.getKey() < 1 || jump.getKey() >= lastSquare || jump.getValue() < 1 || jump.getValue() > lastSquare) {
                throw new IllegalArgumentException("Jump outside board or from finish");
            }
            if (chained) destination(jump.getKey());
        }
    }

    // teaching:start practice-snake-ladder
    public synchronized Move play(int roll) {
        if (roll < 1 || roll > 6) throw new IllegalArgumentException("Roll must be 1 through 6");
        if (winner != null) throw new IllegalStateException("Game finished");
        String player = players.get(turn);
        int from = positions.get(player);
        int target = from + roll;
        if (target > lastSquare) target = clampOvershoot ? lastSquare : from;
        else target = destination(target);
        positions.put(player, target);
        if (target == lastSquare) winner = player;
        else turn = (turn + 1) % players.size();
        return new Move(player, from, target, winner != null);
    }
    // teaching:end practice-snake-ladder

    private int destination(int square) {
        if (!chained) return jumps.getOrDefault(square, square);
        var seen = new HashSet<Integer>();
        while (jumps.containsKey(square)) {
            if (!seen.add(square)) throw new IllegalArgumentException("Cyclic jumps");
            square = jumps.get(square);
        }
        return square;
    }

    public synchronized Map<String, Integer> positions() { return Map.copyOf(positions); }
    public synchronized Optional<String> winner() { return Optional.ofNullable(winner); }
}

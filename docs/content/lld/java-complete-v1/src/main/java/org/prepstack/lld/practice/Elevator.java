package org.prepstack.lld.practice;

import java.util.ArrayDeque;
import java.util.List;

/** Single-car software simulator; step() advances one discrete action, not real time or hardware. */
public final class Elevator {
    public enum State { IDLE, UP, DOWN, DOOR_OPEN }
    public record Snapshot(int floor, State state, List<Integer> stops) { }
    private final int top;
    private final boolean nearestFirst;
    private final ArrayDeque<Integer> stops = new ArrayDeque<>();
    private int floor;
    private State state = State.IDLE;

    public Elevator(int top, boolean nearestFirst) {
        if (top < 1 || top > 10000) throw new IllegalArgumentException("Invalid top floor");
        this.top = top;
        this.nearestFirst = nearestFirst;
    }

    public synchronized void request(int target) {
        if (target < 0 || target > top) throw new IllegalArgumentException("Floor outside building");
        if (!stops.contains(target)) stops.addLast(target);
    }

    // teaching:start elevator-step
    public synchronized Snapshot step() {
        if (state == State.DOOR_OPEN) {
            state = State.IDLE;
            return snapshot();
        }
        if (stops.isEmpty()) {
            state = State.IDLE;
            return snapshot();
        }
        int target = nearestFirst ? nearest() : stops.getFirst();
        if (floor != target) {
            state = floor < target ? State.UP : State.DOWN;
            floor += floor < target ? 1 : -1;
        }
        if (floor == target) {
            stops.removeFirstOccurrence(target);
            state = State.DOOR_OPEN;
        }
        return snapshot();
    }
    // teaching:end elevator-step

    private int nearest() {
        int result = stops.getFirst();
        for (int target : stops) {
            if (Math.abs(target - floor) < Math.abs(result - floor)) result = target;
        }
        return result; // Ties retain earlier request order.
    }

    public synchronized Snapshot snapshot() { return new Snapshot(floor, state, List.copyOf(stops)); }
}

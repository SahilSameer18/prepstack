package org.prepstack.lld.foundations;

public final class ParkingRules {
    private ParkingRules() {}

    // teaching:start requirements
    public static boolean canEnter(int capacity, int occupied) {
        if (capacity < 0 || occupied < 0 || occupied > capacity) {
            throw new IllegalArgumentException("Invalid capacity or occupied count");
        }
        return occupied < capacity;
    }
    // teaching:end requirements
}

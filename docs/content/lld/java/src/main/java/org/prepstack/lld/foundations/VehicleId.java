package org.prepstack.lld.foundations;

// teaching:start value-object
public record VehicleId(String value) {
    public VehicleId {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Vehicle ID is required");
        }
    }
}
// teaching:end value-object

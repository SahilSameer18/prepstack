package org.prepstack.lld.design.patterns;

import java.util.Objects;

// teaching:start pattern-adapter
public final class SensorAdapter {
    public interface LegacySensor { int millimetres(); }
    private final LegacySensor sensor;

    public SensorAdapter(LegacySensor sensor) { this.sensor = Objects.requireNonNull(sensor); }

    public double centimetres() {
        return sensor.millimetres() / 10.0;
    }
}
// teaching:end pattern-adapter

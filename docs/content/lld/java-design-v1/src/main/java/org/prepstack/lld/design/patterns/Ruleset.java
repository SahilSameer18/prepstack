package org.prepstack.lld.design.patterns;

import java.util.function.IntSupplier;

// teaching:start pattern-singleton
/** Immutable JVM/class-loader-local instance; explicit IntSupplier injection is usually enough. */
public enum Ruleset implements IntSupplier {
    INSTANCE;

    public int getAsInt() { return 20; }
}
// teaching:end pattern-singleton

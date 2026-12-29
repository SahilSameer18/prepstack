package org.prepstack.lld.design;

import java.util.Objects;
import java.util.function.LongUnaryOperator;

/** Assumed student discount: subtract floor(subtotal / 5), in minor units. */
public final class PriceQuotes {
    private PriceQuotes() { }

    public static long before(long unitPrice, int quantity, boolean student) {
        if (unitPrice < 0 || quantity < 0) throw new IllegalArgumentException("Negative input");
        long subtotal = Math.multiplyExact(unitPrice, quantity);
        return student ? subtotal - subtotal / 5 : subtotal;
    }

    public static final LongUnaryOperator STANDARD = value -> value;
    public static final LongUnaryOperator STUDENT = value -> value - value / 5;

    // teaching:start quote-refactor
    public static long after(long unitPrice, int quantity, LongUnaryOperator discount) {
        if (unitPrice < 0 || quantity < 0) throw new IllegalArgumentException("Negative input");
        Objects.requireNonNull(discount);
        long subtotal = Math.multiplyExact(unitPrice, quantity);
        long total = discount.applyAsLong(subtotal);
        if (total < 0 || total > subtotal) throw new IllegalArgumentException("Invalid discount result");
        return total;
    }
    // teaching:end quote-refactor
}

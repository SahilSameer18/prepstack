package org.prepstack.lld.design.patterns;

import java.util.Locale;

// teaching:start pattern-factory
public abstract class ReportJob {
    public interface Formatter { String format(String value); }
    protected abstract Formatter createFormatter();

    public final String run(String value) {
        return "Report: " + createFormatter().format(value);
    }

    public static final class UppercaseJob extends ReportJob {
        protected Formatter createFormatter() { return text -> text.toUpperCase(Locale.ROOT); }
    }

    public static final class PlainJob extends ReportJob {
        protected Formatter createFormatter() { return text -> text; }
    }

    // A simple factory chooses a product directly; it is not the subclass hook above.
    public static Formatter simpleFactory(boolean uppercase) {
        return uppercase ? text -> text.toUpperCase(Locale.ROOT) : text -> text;
    }
}
// teaching:end pattern-factory

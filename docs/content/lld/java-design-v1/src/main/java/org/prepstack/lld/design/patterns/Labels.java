package org.prepstack.lld.design.patterns;

import java.util.Locale;
import java.util.Objects;

public final class Labels {
    private Labels() { }
    // teaching:start pattern-decorator
    public interface Label { String render(); }
    public record Plain(String text) implements Label {
        public Plain { Objects.requireNonNull(text); }
        public String render() { return text; }
    }
    public record Brackets(Label inner) implements Label {
        public Brackets { Objects.requireNonNull(inner); }
        public String render() { return "[" + inner.render() + "]"; }
    }
    public record Uppercase(Label inner) implements Label {
        public Uppercase { Objects.requireNonNull(inner); }
        public String render() { return inner.render().toUpperCase(Locale.ROOT); }
    }
    // teaching:end pattern-decorator
}

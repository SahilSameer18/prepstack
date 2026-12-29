package org.prepstack.lld.design.patterns;

import java.util.Objects;

public record Message(String recipient, String text, String tag) {
    public Message {
        if (recipient == null || recipient.isBlank() || text == null || text.isBlank()) {
            throw new IllegalArgumentException("Recipient and text required");
        }
        Objects.requireNonNull(tag);
    }
    // teaching:start pattern-builder
    public static final class Builder {
        private String recipient;
        private String text;
        private String tag = "general";
        public Builder recipient(String value) { recipient = value; return this; }
        public Builder text(String value) { text = value; return this; }
        public Builder tag(String value) { tag = value; return this; }
        public Message build() { return new Message(recipient, text, tag); }
    }
    // teaching:end pattern-builder
}

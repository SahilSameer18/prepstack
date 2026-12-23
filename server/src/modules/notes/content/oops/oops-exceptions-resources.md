---
id: oops-exceptions-resources
title: Exceptions and Resource Ownership
lastChecked: 2026-12-22
next: oops-solid-principles
roadmapSteps: java-spring:java-language-basics
---

<!-- New Phase 3.4 section, technically self-checked, not independently reviewed or approved for publication. lastChecked enables the existing strict format/display; it is not human sign-off. Sources: docs/content/source-notes/oops-phase34.md. Examples compile with --release 21, without preview, and run on the observed JDK 27. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

An object contract describes failure as well as success. A method might reject an invalid argument, fail while reading data, or need to close a resource after work ends. Java exceptions let a failure move to a caller that can handle it. The type system checks some exception obligations, but it does not decide which recovery is sensible.

After this section you can separate checked and unchecked exceptions, trace catch and finally, explain try-with-resources and suppressed failures, and design a small exception contract. The examples use fake resources and strings, so they need no files, database or network service.

## Topic: Checked and unchecked exceptions

**Definition:** An exception is an object thrown to report abnormal completion. RuntimeException and Error families are unchecked. Other exception classes are checked: code that can throw them must catch them or declare an appropriate throws clause.

**Why:** A throws clause makes a checked failure part of the source-level caller contract. Unchecked does not mean impossible or harmless, and checked does not mean the compiler can repair it.

**Example:** The program catches a checked failure and prints missing. The resource name is fictional.

```java
import java.io.IOException;

public class CheckedExample {
    static String readName() throws IOException {
        throw new IOException("missing");
    }
    public static void main(String[] args) {
        try {
            System.out.println(readName());
        } catch (IOException failure) {
            System.out.println(failure.getMessage());
        }
    }
}
```

**Failure:** Removing both the catch and the throws obligation makes an unhandled checked exception a compile-time error. Catching Throwable broadly can also swallow serious errors; handle the failure your boundary can usefully explain or recover from.

Follow-up question: Does declaring throws IOException mean the method must fail?

Follow-up answer: No. It permits a checked failure to escape and tells callers to account for it. The method can also return normally. An unchecked exception may escape even when not listed.

## Topic: Catch, finally and failure propagation

**Definition:** A matching catch handles a thrown exception. A finally block normally runs when control leaves its try/catch, including a return or throw. A return or throw inside finally can replace the earlier result or failure.

**Why:** Cleanup should not accidentally hide the original problem. A finally block is not a promise of execution after every possible process termination or if control never leaves the try.

**Example:** The program prints cleanup and then 1. Java evaluates the return expression before running finally; changing the local afterward does not change that saved primitive result.

```java
public class FinallyExample {
    static int answer() {
        int value = 1;
        try {
            return value;
        } finally {
            value = 2;
            System.out.println("cleanup");
        }
    }
    public static void main(String[] args) {
        System.out.println(answer());
    }
}
```

**Failure:** A general catch before its more-specific subtype catch can make the latter unreachable. Multi-catch alternatives cannot be parent and child exception types. Avoid returning from finally; it can silently mask an earlier throw.

Follow-up question: Should a caught failure always be logged and rethrown?

Follow-up answer: No. Choose the boundary responsible for reporting it, preserve useful context and avoid duplicate logging at every layer. Never turn a failure into a fake success just to keep a method returning.

## Topic: AutoCloseable and suppressed cleanup failures

**Definition:** Try-with-resources closes successfully initialized AutoCloseable resources in reverse declaration order. If the body fails and closing also fails, the body failure stays primary and close failures are normally attached as suppressed exceptions.

**Why:** Resource ownership needs deterministic cleanup; garbage collection is not a timely close operation. A resource opened successfully must still be closed when initializing a later resource fails.

**Example:** Both fake resources open, then the body and their close methods fail. The program prints open A, open B, close B, close A, primary body, suppressed B and suppressed A, in that order.

```java
public class ResourcesExample {
    static final class Resource implements AutoCloseable {
        private final String name;
        Resource(String name) {
            this.name = name;
            System.out.println("open " + name);
        }
        @Override public void close() throws Exception {
            System.out.println("close " + name);
            throw new Exception(name);
        }
    }
    public static void main(String[] args) {
        try (Resource first = new Resource("A");
             Resource second = new Resource("B")) {
            throw new Exception("body");
        } catch (Exception failure) {
            System.out.println("primary " + failure.getMessage());
            for (Throwable suppressed : failure.getSuppressed()) {
                System.out.println("suppressed " + suppressed.getMessage());
            }
        }
    }
}
```

**Failure:** A borrowed resource is not automatically yours to close. AutoCloseable does not generally promise idempotent close; check the concrete contract. If only close fails, its failure can become primary. An exception type can disable suppression, so do not assume every secondary failure will be retained.

Follow-up question: What closes if constructing the second resource throws?

Follow-up answer: The first successfully initialized resource closes. The second was not initialized as a resource, so cleanup of any partially acquired state belongs to its constructor or factory.

## Topic: Custom failures and overriding contracts

**Definition:** A domain exception names a failure meaningful to the caller. An override can keep or narrow checked exceptions, or declare none; it cannot add an unrelated broader checked failure to the inherited method contract.

**Why:** Callers typed to an interface must not suddenly need to handle a new checked exception only because a different implementation was supplied. Translating a lower-level failure should preserve its cause when useful.

**Example:** This program prints load failed followed by storage offline. The fake failure performs no I/O.

```java
import java.io.IOException;

public class FailureContractExample {
    interface Repository { String load() throws IOException; }
    static final class LoadFailure extends RuntimeException {
        LoadFailure(String message, Throwable cause) {
            super(message, cause);
        }
    }
    static String fetch(Repository repository) {
        try {
            return repository.load();
        } catch (IOException failure) {
            throw new LoadFailure("load failed", failure);
        }
    }
    public static void main(String[] args) {
        try {
            fetch(() -> { throw new IOException("storage offline"); });
        } catch (LoadFailure failure) {
            System.out.println(failure.getMessage());
            System.out.println(failure.getCause().getMessage());
        }
    }
}
```

Practice ladder — try before checking.
Prompt: Work fails and cleanup fails too. Which failure should the caller inspect?
Check: With normal try-with-resources suppression, inspect the primary work failure and its suppressed cleanup failures. Close successful resources in reverse initialization order.
Change the requirement: If a later resource fails to initialize, previously initialized resources still close. The failed constructor/factory owns any partially acquired state.

**Failure:** Throwing an unchecked exception is legal at the type level but can still violate the documented behavior. Checked versus unchecked is an API design choice; do not wrap everything merely to avoid writing throws, lose the cause, or expose secrets in an error message.

Follow-up question: Does a narrower throws clause prove substitution is safe?

Follow-up answer: No. Java checks the declaration. Callers also rely on documented preconditions, postconditions and failure meaning, which require behavioral tests and design review.

## Questions

### What makes an exception checked?

It is outside the RuntimeException and Error families. A possible checked failure must be caught or covered by a suitable throws clause.

### In what order does try-with-resources close two successfully created resources?

The second closes before the first. If the body already failed, close failures are normally suppressed on that primary failure.

### Can an override add a broader checked exception?

No. It may retain, narrow or omit the inherited checked failures. Legal unchecked failures still need to respect the behavioral contract.

## Mistakes

- Saying finally runs after every imaginable termination, or returning from it and hiding an earlier failure.
- Relying on garbage collection to close a resource promptly, or closing a resource owned by the caller without an agreement.

## Quiz

### Which family is unchecked?

- [ ] IOException and all its siblings
- [x] RuntimeException and its subclasses
- [ ] Every class listed in a throws clause
- [ ] Every exception that has a message

Explanation: RuntimeException and Error families are unchecked; the compiler's catch-or-declare rule applies to checked exceptions.

### A try body throws and finally returns a value. What happens?

- [ ] The original exception always wins
- [ ] The return is ignored
- [x] The finally return can replace the exception
- [ ] Java refuses every return inside finally

Explanation: Abrupt completion of finally can replace the earlier abrupt completion; avoid this masking pattern.

### Resources A then B initialize successfully. Which closes first?

- [x] B
- [ ] A
- [ ] Both at exactly the same time
- [ ] Neither until garbage collection

Explanation: Try-with-resources closes resources in reverse declaration order.

### The body throws and close also throws, with normal suppression enabled. Which failure stays primary?

- [ ] The last close failure
- [ ] The first resource's constructor
- [ ] No exception is propagated
- [x] The body failure

Explanation: Close failures are normally attached to the body failure as suppressed exceptions.

### Which change is allowed when overriding a method declared throws IOException?

- [ ] Add an unrelated checked SQLException
- [x] Declare no checked exception
- [ ] Replace it with checked Exception
- [ ] Change the method's parameter type and call it an override

Explanation: An override can omit checked failures; it cannot widen the inherited checked-exception obligation.

---
id: oops-generics
title: Generics and Type-Safe Contracts
lastChecked: 2026-12-22
next: oops-exceptions-resources
roadmapSteps: java-spring:java-language-basics
---

<!-- New Phase 3.4 section, technically self-checked, not independently reviewed or approved for publication. lastChecked enables the existing strict format/display; it is not human sign-off. Sources: docs/content/source-notes/oops-phase34.md. Examples compile with --release 21, without preview, and run on the observed JDK 27. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

Generics let a class, interface or method describe the types it works with. A List<String> promises string elements; callers need fewer casts, and many mistakes are caught before the program runs. This section connects that promise to inheritance: even if Integer extends Number, a list of integers is not a list into which every kind of number may be written.

After this section you can write a small generic class and method, choose a useful bound, explain wildcard reads and writes, and describe what erasure removes. Start with the examples, then defend the restrictions in the follow-ups.

## Topic: Generic classes and invariance

**Definition:** A type parameter is a placeholder for a reference type. Box<T> can hold a T, while Box<String> selects String. Generic types are normally invariant: List<Integer> is not a subtype of List<Number>, even though Integer is a subtype of Number.

**Why:** If an integer list could be treated as an unrestricted number list, another caller could insert a Double. The original integer-only promise would be broken.

**Example:** This complete program prints hello. Each example in this section is a separate source file named after its public class.

```java
public class GenericBoxExample {
    static final class Box<T> {
        private final T value;
        Box(T value) { this.value = value; }
        T get() { return value; }
    }
    public static void main(String[] args) {
        Box<String> box = new Box<>("hello");
        System.out.println(box.get());
    }
}
```

**Failure:** Box<int> is invalid because type arguments are reference types; use Integer when appropriate. List<Integer> values cannot be assigned directly to List<Number>. A generic declaration does not automatically reject null or validate business rules.

Follow-up question: Would using a raw List fix the restriction?

Follow-up answer: It would discard useful checks and can cause an unchecked warning and a later bad cast. Describe the intended read/write contract instead of removing the type information.

## Topic: Bounds and generic methods

**Definition:** A bound limits which types a parameter accepts. T extends Number permits Number and its subtypes. A generic method declares its own type parameter before its return type; that parameter need not belong to the containing class.

**Why:** A bound gives the method a known set of operations without requiring one specific implementation. It also explains what callers must supply.

**Example:** The bound allows doubleValue without a cast. The program prints 5.0.

```java
public class BoundExample {
    static <T extends Number> double twice(T value) {
        return value.doubleValue() * 2;
    }
    public static void main(String[] args) {
        System.out.println(twice(2.5));
    }
}
```

**Failure:** Calling twice("2.5") does not satisfy the bound. A bound does not add operator overloading: a T extends Number does not make value + value legal Java arithmetic. Null can still reach this example and fail at the instance-method call.

Follow-up question: Can one type parameter require a class and an interface?

Follow-up answer: Yes. An intersection bound such as T extends Number & Comparable<T> requires both. If there is a class bound, it must come first. Choose only the capabilities the implementation needs.

## Topic: Wildcards and producer-consumer contracts

**Definition:** A wildcard ? stands for an unknown type. A List<? extends Number> can produce values readable as Number, but its exact element type is unknown. A List<? super Integer> can accept Integer values, while a read has only the Object guarantee.

**Why:** Use an upper bound for a source you read and a lower bound for a destination you write. The memory aid PECS means producer extends, consumer super. It is guidance for type roles, not a claim about object immutability.

**Example:** The source contains integers and the destination can store numbers. The program prints [1, 2].

```java
import java.util.ArrayList;
import java.util.List;

public class WildcardExample {
    static void copy(List<? extends Integer> source,
                     List<? super Integer> target) {
        for (Integer value : source) target.add(value);
    }
    public static void main(String[] args) {
        List<Number> numbers = new ArrayList<>();
        copy(List.of(1, 2), numbers);
        System.out.println(numbers);
    }
}
```

**Failure:** Adding 2.5 to List<? extends Number> is rejected: the actual list could be a list of integers. Calling it a read-only list is also wrong; operations such as clear or remove may be available, and the backing list may change elsewhere. Whether a permitted operation is supported is a separate runtime contract.

Follow-up question: What if a method needs to both read and write the same unknown type?

Follow-up answer: A named type parameter can connect those positions, or a capture helper can preserve the unknown type. Do not scatter casts to pretend unrelated unknown types are the same.

## Topic: Erasure, raw types and runtime checks

**Definition:** Erasure removes much generic type-argument information from executable type operations. An unbounded T erases to Object; a bounded T uses its leftmost bound. The compiler can insert casts and bridge methods to preserve source-level contracts.

**Why:** List<String> and List<Integer> do not create separate runtime List classes. This supports compatibility, but limits what can be tested or constructed from a type variable at run time.

**Example:** Different type arguments still produce the same runtime ArrayList class. The program prints true.

```java
import java.util.ArrayList;

public class ErasureExample {
    public static void main(String[] args) {
        Object strings = new ArrayList<String>();
        Object integers = new ArrayList<Integer>();
        System.out.println(strings.getClass() == integers.getClass());
    }
}
```

Practice ladder — try before checking.
Prompt: Design a copy operation that reads one element type from a source and writes it into a compatible destination.
Check: Relate the positions with a named type parameter: source uses ? extends T and destination uses ? super T. Do not remove checks with raw casts.
Change the requirement: A wildcard type does not promise a mutable destination or thread-safe iteration. Runtime operation support and concurrent mutation are separate contracts.

**Failure:** new T(), new T[3], and overloads differing only as List<String> versus List<Integer> are invalid. With an Object-typed value, instanceof List<String> is not allowed, while instanceof List<?> is allowed. Some parameterized tests are legal when the existing static type already supplies the element-type guarantee; a test never inspects every stored element. Some generic signature metadata remains available to reflection; erasure does not mean every declaration loses all metadata.

Follow-up question: Why can raw writes fail later at a seemingly safe read?

Follow-up answer: A raw or unchecked operation can put an incompatible element into a collection. The later compiler-inserted cast exposes that heap pollution. Fix the unsafe boundary and keep compiler warnings visible.

## Questions

### Why is List<Integer> not a List<Number>?

A List<Number> permits adding a Double. An integer-only list cannot honor that contract, so Java does not allow the assignment.

### When do you use extends or super in a wildcard?

Use extends for a source whose values you read through an upper bound; use super for a destination accepting the lower-bound type. A method relating several positions may need a named type parameter.

### Does erasure remove every trace of generic declarations?

No. Runtime class identity does not distinguish ordinary type arguments, but declaration metadata can preserve generic signatures. Some operations still need casts or an explicit runtime type token.

## Mistakes

- Treating List<? extends Number> as a promise of immutability.
- Using raw types to silence a design problem instead of fixing its type contract.

## Quiz

### Can List<Integer> be assigned directly to List<Number>?

- [ ] Yes, because Integer extends Number
- [x] No, the parameterized types are invariant
- [ ] Yes, but only if it currently contains one element
- [ ] No, because Integer is a primitive

Explanation: The assignment would allow a caller to insert other kinds of Number into an integer-only list.

### What can a List<? super Integer> accept at compile time?

- [x] An Integer value
- [ ] Any Number value
- [ ] Only a String value
- [ ] No non-null value

Explanation: Integer fits the lower-bound write contract; a general Number need not.

### What does an unbounded type variable T erase to?

- [ ] String
- [ ] Its most recent argument
- [x] Object
- [ ] A newly generated class for every argument

Explanation: Without a tighter bound, the erased reference type is Object.

### Which runtime test is permitted when value has static type Object?

- [ ] value instanceof List<String>
- [ ] value instanceof List<Integer>
- [ ] value instanceof T where T is an unbounded type variable
- [x] value instanceof List<?>

Explanation: List<?> is reifiable; the runtime does not need to prove a specific element type argument.

### What is a risk of unchecked raw writes?

- [ ] Every element becomes immutable
- [x] An incompatible value can cause a later ClassCastException
- [ ] The compiler verifies all element types more strictly
- [ ] A new generic runtime class is created

Explanation: The unsafe write can break the generic promise; a later cast may expose it.

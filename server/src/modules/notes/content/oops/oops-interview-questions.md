---
id: oops-interview-questions
title: Interview Questions and Common Mistakes
lastChecked: 2026-11-12
next: none
roadmapSteps: java-spring:java-language-basics
---

<!-- Phase 3.4 technical self-check, 22 December 2026. Primary sources and interview-depth map: docs/content/source-notes/oops-phase34.md. Baseline examples use --release 21; explicitly marked constructor prologues use --release 25, without preview. Compiler/runtime actually observed: Oracle JDK 27. lastChecked is historical display metadata; independent human review and approved publication remain pending. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

OOP (object-oriented programming, building programs from objects that hold data and the code that works on it) questions come in clusters: abstract class against interface, overloading against overriding, `==` against `equals`, and whether Java passes by value (Java hands a copy of each value to a method). This section gives a spoken answer for each cluster and points to the section that explains the idea in full. It also corrects a few wrong answers.

After this section you can answer each cluster in under a minute, say what is Java-only, and name the rule that makes a common wrong answer wrong.

## Topic: Abstract class, interface and concrete class

**Definition:** A concrete class is not abstract; creating it still requires an accessible applicable constructor and any required enclosing instance. An abstract class is declared `abstract`, cannot be instantiated, and may mix finished methods with methods that have no body. An interface is a contract of methods a class promises to provide; a class extends one class but can implement many interfaces.

**Why:** A common rule of thumb: use an abstract class when subclasses share state and code, and an interface when unrelated classes need the same ability. Full rules are in "Abstraction, Abstract Classes and Interfaces".

**Example:**

```java
static abstract class Shape { abstract double area(); }
Shape s = new Shape();
```

The compiler says: `Shape is abstract; cannot be instantiated`. A `Duck implements Swims, Flies` compiles, and `d.move() + " " + d.fly()` prints `swim fly`.

**Failure:** Saying "an interface has no code". Since Java 8 an interface can have default methods (methods with a body).

Follow-up question: Does non-abstract mean any caller can construct the class?

Follow-up answer: No. Constructor access, arguments and enclosing-instance requirements can still prevent a particular new expression.

## Topic: Overloading, overriding and hiding

**Definition:** Overloading is two methods with the same name but different parameters (different types or a different number of them), declared in one class or inherited by it; the compiler picks one from the declared types of the arguments. Overriding is a subclass giving its own body to an inherited instance method (an ordinary method, not `static`); the object's real class decides at run time. Hiding is a `static` method or a field with the same name in a subclass; the declared type of the variable decides.

**Why:** Mixing these up causes most "what does this print" mistakes. See "Polymorphism" and "Java Keywords and Object Behaviour".

**Example:** With `Animal a = new Dog();` and `Object o = "hello";`:

```
a.sound()          -> Woof           (overriding)
a.name             -> animal-field   (field hiding)
a.kind()           -> Animal.kind    (static hiding)
show(o)            -> show(Object)   (overloading)
show("hello")      -> show(String)
```

`o` holds a string, yet `show(Object)` runs, because overloads are chosen at compile time from the declared type.

**Failure:** Saying methods can be overloaded by return type. A signature is the method name plus its parameter types, and two methods `int size()` and `long size()` fail with `method size() is already defined`.

Follow-up question: What is the order of overload and override decisions?

Follow-up answer: Select the applicable signature using compile-time information, then dispatch an overridable instance method to the receiver implementation at runtime. Fields and static methods do not follow that second rule.

## Topic: Equality, hashCode and passing values

**Definition:** `==` on objects asks whether both sides are the same object; `equals` asks whether they mean the same thing, and unless a class overrides it, `equals` behaves like `==`. Equal objects must have equal `hashCode` values (a number that a hash collection such as `HashSet` uses to decide where to look for an item), so you override both together.

**Why:** A hash collection uses the hash code to find where to look, then `equals`. Also, Java passes by value: each argument's value is copied into the parameter, and for an object that value is a reference (a handle to the object).

**Example:** Compare a deliberately broken equality type with a separate record Key that has a matching equality/hash contract.

```
new String("java") == new String("java")        -> false
new String("java").equals(new String("java"))   -> true
set.contains(new BrokenKey(1)) with equals only -> not a portable expected result
set.contains(new Key(1)) with record Key(int id) -> true
```

For parameters: `swap(x, y)` left `x.n` and `y.n` at `1 2`, because the method swapped its own copies of the references. `bump(x)` changed the object (`x.n` became 2). `reset(x)`, which assigns a new object to the parameter, left `x.n` at 2.

**Failure:** Saying "objects are passed by reference". If that were true, `swap` would work. The method can change the object it is given, but not which object the caller's variable points to. A missing hashCode override can make a hash collection miss an equal object; no exact outcome is promised for that broken contract.

Follow-up question: Why should a fixed equality example avoid extending the broken one?

Follow-up answer: A mixed equality family can still compare a broken parent and supposedly fixed child as equal with different hashes. Use independent final types or a consciously designed family-wide contract.

## Topic: Composition against inheritance

**Definition:** Inheritance is an "is a" relationship (a `Dog` is an `Animal`). Composition is a "has a" relationship: one object holds another as a field and uses it. See "Relationships Between Classes".

**Why:** A subclass gets every public method of its parent. Composition exposes only what you choose.

**Example:** `Bag extends ArrayList<String>` lets any caller use `bag.clear()`; after `add` then `clear`, `bag.size()` printed `0`. `Basket` holds a private list and offers only `add` and `count`; `basket.count()` printed `1`. Calling `new Basket().clear()` fails with `cannot find symbol`.

Worked case — build one small order model, then defend its contract.
Assumptions: one currency represented as integer cents, one calling thread, no payment or database. Draft orders accept valid lines; confirming an empty order fails; confirmation freezes edits; only confirmed orders can be cancelled. Repeating confirm/cancel is an error in this deliberately strict contract. Clarify that rule before an interviewer changes it.

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class OrderExercise {
    enum Status { DRAFT, CONFIRMED, CANCELLED }

    record Line(String sku, long unitCents, int quantity) {
        Line {
            Objects.requireNonNull(sku, "sku");
            if (sku.isBlank() || unitCents < 0 || quantity <= 0) {
                throw new IllegalArgumentException("invalid line");
            }
        }
    }

    static final class Order {
        private final List<Line> lines = new ArrayList<>();
        private Status status = Status.DRAFT;
        private long totalCents;

        void add(Line line) {
            require(Status.DRAFT);
            Objects.requireNonNull(line, "line");
            // Calculate first: rejected overflow must leave the order unchanged.
            long nextTotal = Math.addExact(totalCents,
                    Math.multiplyExact(line.unitCents(), line.quantity()));
            lines.add(line);
            totalCents = nextTotal;
        }

        void confirm() {
            require(Status.DRAFT);
            if (lines.isEmpty()) throw new IllegalStateException("empty order");
            status = Status.CONFIRMED;
        }

        void cancel() {
            require(Status.CONFIRMED);
            status = Status.CANCELLED;
        }

        private void require(Status expected) {
            if (status != expected) throw new IllegalStateException("wrong state");
        }

        List<Line> lines() { return List.copyOf(lines); }
        Status status() { return status; }
        long totalCents() { return totalCents; }
    }

    public static void main(String[] args) {
        Order order = new Order();
        order.add(new Line("book", 600, 2));
        order.confirm();
        System.out.println(order.status() + " " + order.totalCents());
        order.cancel();
        System.out.println(order.status());
    }
}
```

Output: CONFIRMED 1200, then CANCELLED. Read the methods as invariants, not just setters. An invalid or overflowing addition must leave lines and total unchanged. The returned list is a snapshot; each line contains only immutable String and primitive values, so this model has no mutable nested component to expose.
Try without reading the checker: test empty confirmation, invalid quantity, overflow, edits after confirmation, cancellation before confirmation and a caller trying to mutate the returned list. Then add a second valid line and predict the total.
Experienced follow-up: if cancellation becomes repeatable, specify its return behavior and change the tests deliberately. Concurrent orders, durable retry identity, tax/currency rules, stock reservation and refunds need further design; this local class does not implement them. Prefer explicit responsibilities to inheriting a collection and accidentally exposing every mutator.

**Failure:** Saying "never use inheritance". Use it when the subclass can stand in everywhere the parent is used (the Liskov rule, see "SOLID Principles"); otherwise prefer composition.

Follow-up question: What does a smaller containing API actually protect?

Follow-up answer: It restricts which operations ordinary callers can invoke through that API. Its own methods must still enforce invariants and avoid leaking mutable internal objects.

## Topic: Static, instance and final

**Definition:** `static` means one copy for the class, `final` means assigned once; the full rules are in "Java Keywords and Object Behaviour".

**Why:** Interviewers often ask what `final` really fixes.

**Example:** A `final List<String> l` still accepts `l.add("still allowed")` and printed `[still allowed]`.

**Failure:** Saying `final` makes an object unchangeable. It fixes the variable, not the object it points to.

Follow-up question: Can final make an increment atomic?

Follow-up answer: No. A final reference only fixes its binding, and a final field cannot be repeatedly incremented. Shared mutable state needs its own coordination policy.

## Topic: Other languages and wrong answers

**Definition:** Some questions name C++, or repeat answers that are wrong. Answer with Java's rule.

**Why:** A question that names another language needs that language's answer, and a Java rule must not be passed off as a general OOP rule.

**Example:** "Does Java support multiple inheritance?" Not of classes (`extends A, B` is a compile error), but of types through interfaces. Another wrong answer: "a class always starts with all fields null". A field that holds an object reference and is never assigned is `null` (a number field starts at 0, a `boolean` at `false`); a local variable never assigned cannot be read: `variable local might not have been initialized`. Running it printed `null` for a `Dog field;`.

Practice ladder — try before checking.
Prompt: An interviewer adds cancellation after you design an order. What should change before you add a method?
Check: Clarify allowed states, repeated requests, ownership and side effects. Specify valid transitions and tests; do not simply add cancel that writes a status string.
Change the requirement: Distinguish an in-memory transition from a durable, concurrent operation. Persistence, payment refunds and cross-process retries need additional contracts beyond this object model.

**Failure:** Saying "structs live on the stack, classes on the heap" (stack: space for a call's local variables; heap: space for objects). Java has no struct, and the JVM specification describes objects abstractly on the heap while runtime optimizations may avoid a physical allocation. Do not infer a physical address or layout from Java source syntax. Java also has no friend functions.

Follow-up question: Should you answer a Java question using C++ memory-layout rules?

Follow-up answer: No. State the language and version. Java reference semantics and JVM abstractions do not expose a fixed physical object address or make a local variable prove stack allocation.

## Questions

### What is the difference between an abstract class and an interface?

Abstract class when subclasses share state and code and form one family. Interface when different classes need the same ability. A class extends one class but implements many interfaces. Since Java 8 an interface can also carry default methods. Details: "Abstraction, Abstract Classes and Interfaces".

### What is the difference between overloading, overriding and hiding?

Overloading: same name, different parameters, chosen by the compiler from declared types. Overriding: a subclass replaces an instance method, chosen at run time by the real class. Hiding: static methods and fields, chosen by declared type.

### Why override hashCode when you override equals?

Equal objects must give equal hash codes, and hash collections use the hash code to find where to look, so with only `equals` a `HashSet` can miss an equal object.

### Does Java pass objects by reference?

No. Java copies the value of each argument into the parameter; for an object that value is a reference. The method can change the object but cannot make the caller's variable point to another object.

## Mistakes

- Comparing strings with `==`, or overriding `equals` without `hashCode`.
- Describing `final` as "the object cannot change".
- Presenting Java rules as general OOP rules, for example saying "OOP has no multiple inheritance".

## Quiz

### What does `String a = new String("java"); String b = new String("java"); System.out.println(a == b);` print?

- [ ] true
- [x] false
- [ ] a compile error
- [ ] null

Explanation: `==` compares references, and `new` makes two separate objects. `a.equals(b)` would print true.

### Which change makes two methods in one class a valid overload?

- [ ] Only a new return type
- [ ] Only a new parameter name
- [x] Another parameter count or type
- [ ] Only a different method body and a new return type

Explanation: A signature is the name and the parameter types, so a different type or a different number of parameters gives a valid overload. A different return type alone gives "is already defined".

### A method receives a Box reference and runs `a = new Box(99);`. What happens to the caller's variable?

- [ ] It now points to the new Box
- [x] It is unchanged
- [ ] It becomes null
- [ ] The compiler rejects the line

Explanation: The parameter is a copy of the reference, so the caller's variable still points to the old Box. Assigning to the copy does not move it.

### Which statement about `final List<String> l` is true?

- [ ] You cannot add items to it
- [ ] It must be empty forever
- [ ] It cannot be read
- [x] `l` cannot be reassigned

Explanation: `final` fixes the variable, not the list. The run showed `l.add` still works.

### Which is allowed in Java?

- [ ] Extending two classes at once
- [ ] Creating an object of an abstract class
- [x] A class implementing two interfaces
- [ ] Two methods differing only in return type

Explanation: A class has one superclass but may implement many interfaces. The other three fail to compile.

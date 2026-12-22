# Java OOP Phase 3.4 research and verification record

Initial research snapshot. Clock checked: 2026-12-22 17:56:05 UTC. Research only; no content, register, application or test changes. Read the ten published OOP Markdown files (66 Topic headings), plus `oops-drafts.md` and `os-oops-phase1.md`. Those older records contain historical fetch summaries and Java 27 runs; they are not today's verification.

## Interview depth evidence read before authoring

These are coverage signals, not frequency measurements or universal hiring rules. Candidate accounts are unverified personal reports. Balance: two placement accounts and two experienced accounts. Recommendations below are editorial synthesis.

| ID | Source and portion read | Useful signal |
|---|---|---|
| E1 | [Amazon official software development interview topics](https://www.amazon.jobs/content/en/how-we-hire/interview-prep/software-development-topics), What topics / Object-oriented design (redirected to atoz.amazon) | Coding/design exercises; clarify role expectations with recruiter; OOD belongs in preparation. |
| P1 | [Infosys SP, on-campus 2025 batch, candidate account on GFG](https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-full-time-on-campus-2025-batch/), Operating Systems & OOP Concepts and takeaways | Inheritance, polymorphism, encapsulation; explanation alongside coding. |
| P2 | [Infosys SP L1 on-campus, candidate account on takeUforward](https://takeuforward.org/blogs/interview-experience/infosys-specialist-programmer-l1-interview-experience-on-campus), OOPs and System Design | Diamond problem, static/dynamic polymorphism and code demonstrating SOLID. |
| X1 | [Microsoft one-year-experienced candidate account on GFG](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-software-engineer-1-year-experienced/), Technical rounds 1 and 2 (page updated 23 July 2025) | Pillars plus modular classes, clean code, patterns and inheritance versus interfaces. Do not confuse interviewer's five years with candidate's one year. |
| X2 | [Flipkart SDE2 2.5-year-experienced candidate account on GFG](https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde2-2-5-yr-exp/), machine-coding expectations | Working code, separated responsibilities, failure handling, corners and extensible interface contracts. |

Editorial target: each topic needs a short answer, a concrete Java example or trace, one reason to choose it, and a follow-up about failure/change. Neither placement nor experienced learners should get definition-only material. Experienced practice should extend requirements, test contracts and defend trade-offs; placement practice should also include output prediction and simple working code. The accounts support those forms of practice, not claims that every listed topic is routinely asked.

## Primary technical sources actually accessed

Section names below distinguish targeted text returned by open/find from merely discovering a URL. Java 25 specifications are the versioned authority used here. Java 21 is the proposed non-preview example baseline; the parent observed Java/javac 27 locally, so release-target compilation is not a claim of a Java 21 runtime test. Do not call 25 the newest Java release in December 2026. This research does not independently verify vendor LTS policy.

| ID | URL | Portions read / limits |
|---|---|---|
| J8 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-8.html | 8.8.7 constructor-body/early-context text, 8.8.7.1 constructor invocations; 8.10 record classes, component fields/accessors, compact constructors. Other chapter headings guide follow-up checks, not an assertion every paragraph was read. |
| J9 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-9.html | 9.4.1 inheritance/default conflicts, 9.4.3 method bodies; private/static interface methods not inherited. |
| J4 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html | 4.6 erasure: parameterized type mapping, type-variable leftmost bound, erased signatures; chapter index for types and subtyping. |
| J14 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-14.html | 14.20.3 resource closing, reverse order and suppressed exceptions. |
| J11 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-11.html | exception chapter introduction and kinds/checking index; author should re-open detailed rules before writing checked exception examples. |
| J15 | https://docs.oracle.com/javase/specs/jls/se25/html/jls-15.html | expressions index, early-construction cross-reference from J8; targeted this/field rules still require close reading for an exact prologue example. |
| O | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html | equals equivalence conditions, hashCode contract, finalize removal warning; clone method summary. |
| M | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Map.html | introductory mutable-key warning, unmodifiable maps caveat. |
| L | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/List.html | sort contract/default method and Comparator parameter; not blanket proof of any named design pattern. |
| A | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/AutoCloseable.html | interface page and automatic closing overview. |
| RM | https://blog.cleancoder.com/uncle-bob/2016/01/04/ALittleArchitecture.html | business rules/database discussion, dependency inversion and source-code versus runtime dependencies. |
| LW | https://www.cs.cmu.edu/~wing/publications/LiskovWing94.pdf | search-returned first-page abstract/introduction and section 6.1 excerpt (pp. 1811, 1830). Direct PDF open failed; do not claim full-paper reading. Behavioral substitutability and preservation of visible supertype properties are supported by the excerpts. |

Unsuccessful or incomplete fetches: OpenJDK JEP 421 and 513; Martin's 2014 SingleResponsibilityPrinciple.html; original GoF chapter hosted at cs.unc.edu/~stotts/GOF/hires/chap1fso.htm. Martin Solid-Relevance.html opened but only navigation was returned initially; no claim rests on that initial opening. Oracle JDK8 I/O Streams page opened as context, not current language authority. Need a successful primary pattern definition source before replacing the existing tertiary pattern citations. Do not silently promote historical summaries to fresh primary verification.

## Corrections and bounded additions to prioritize

- Constructor examples: distinguish Java 21 non-preview rule from Java 25 flexible bodies; prior preview releases mean 'before 25 always first' is too broad. J8 establishes a prologue/epilogue and restricted early-construction context. Verify the precise own-field assignment exception in J15 before writing it; 'cannot use the object at all' is too broad. Keep ordinary examples release-21-compatible and label any release-25-specific example.
- Equality: include reflexivity, symmetry, transitivity, consistency and null, then an inherited-equality counterexample (O). Include a mutable map-key scenario: map behavior is unspecified if key mutation affects equality while stored (M); do not promise one failed lookup outcome.
- Immutability: propose defensive copies on input/output and mutable nested values. A final reference or a record header alone is not sufficient evidence of a deep immutable object; J8 establishes final component references. Re-open List.copyOf contract before claiming its exact behavior.
- Interfaces: cover default/private/static methods and inherited-method conflict resolution with J9; a functional interface explanation must account for inherited and Object-equivalent abstract signatures, not merely count written methods.
- Records/sealed: separate value carrier examples from controlled subtype-set design; add a small sealed hierarchy within pillars/keywords if section caps allow. Check J8 8.1.1.2 and permitted subtype rules before writing details.
- Finalization: O verifies deprecated-for-removal status. Never teach it as deterministic resource release. Today's JEP421 fetch failed, so the historical 'for removal since 18' claim still needs a direct source if retained. Use explicit close/TWR for resources (A,J14).
- Recommend a focused generics section if fitting it would exceed eight topics elsewhere: generic class/method; invariant parameterized types; upper/lower bounds; wildcard API choices; erasure/raw types; erased overload clash. J4 is the starting primary source. This is object-contract depth, not an entire collections course.
- Recommend a focused exception/resource-contract section if caps prevent integration: hierarchy and checked/unchecked; throw/throws; override restrictions; catch ordering/propagation; finally versus close; TWR reverse closing/suppression. J11,J14,A are starting sources. Existing NPE and GC topics cannot carry all of this clearly.
- Prefer a brief applied design exercise in the interview section over extra pattern names: state requirements, identify collaborators/invariants, implement one change, test a failure. Evidence E1,P2,X1,X2. Keep JVM tuning, collection internals, distributed design and full concurrency outside this phase.

## 66-topic depth and follow-up map

Every existing topic is retained in this planning map. The two columns specify proposed practice, not new factual claims or assertions that an employer asked that exact question. Source keys are starting authorities, with unresolved checks explicitly noted above.

| Section / existing topic | Core practice | Deeper follow-up |
|---|---|---|
| basics / Class and object | Distinguish type, instance and state | Model a domain rule rather than a bag of fields |
| basics / Creating objects with new, and reference variables | Trace aliasing versus a second instance | Explain shallow copying and ownership |
| basics / Access modifiers | Apply a four-level access table | Test protected access across packages |
| basics / Encapsulation, getters and setters | Enforce an invariant through behavior | Prevent alias leaks through mutable fields |
| basics / The this keyword | Resolve shadowed names and chaining | Compare inner-object this with enclosing this |
| basics / null and NullPointerException | Locate null receiver in a trace | Define boundary validation and absence handling |
| basics / Packages | Resolve qualified and imported names | Distinguish package access from import convenience |
| pillars / The four pillars | Give one example per idea | Explain where encapsulation and abstraction overlap |
| pillars / Inheritance with extends, and Object at the top | Draw a class hierarchy | Test behavioral substitutability, not word similarity |
| pillars / What a subclass receives | Separate inherited members from stored parent state | Explain private state and constructor noninheritance |
| pillars / The super keyword | Trace parent-method and constructor selection | Compare release21 and release25 early construction |
| pillars / Overriding and @Override | Catch a mistaken signature | Explain inherited interface implementations |
| pillars / Stopping inheritance with final | Apply final class/method restrictions | Compare final with a sealed hierarchy |
| pillars / Types of inheritance, multiple inheritance and the diamond problem | Write a legal class/interface graph | Resolve defaults without claiming interfaces eliminate every conflict |
| polymorphism / Overloading, chosen at compile time | Select overload from declared types | Separate overload selection from override dispatch |
| polymorphism / Overriding and its rules | Check return/access/throws constraints | Reject broader checked exceptions in implementation |
| polymorphism / Dynamic method dispatch and hidden fields | Trace instance-method and field accesses | Explain constructor-time virtual calls |
| polymorphism / Static methods are hidden, not overridden | Trace static call via declared type | Explain misleading instance-qualified static calls |
| polymorphism / Upcasting, downcasting and ClassCastException | Distinguish compile rejection and runtime cast failure | Use instanceof pattern to avoid an unsafe cast |
| polymorphism / Overload resolution surprises | Trace null, boxing and varargs candidates | Identify ambiguity before predicting output |
| abstraction / Abstraction as a contract | State client-visible promises | Test a replacement implementation against those promises |
| abstraction / Abstract classes | Build a partially implemented family | Explain constructors/state without direct instantiation |
| abstraction / Interfaces | Implement a capability | Compare default/private/static method roles |
| abstraction / One parent class, many interfaces | Compose several capabilities | Identify inherited conflicting signatures |
| abstraction / Abstract class or interface | Choose with a real requirement | Explain API evolution and coupling trade-offs |
| abstraction / When two default methods clash | Resolve unrelated defaults explicitly | Compare more-specific default and class precedence |
| abstraction / Functional interface | Identify target of a lambda | Count logical inherited abstract contracts, not declarations alone |
| constructors / What a constructor is, and the default constructor | Distinguish generated default and explicit no-arg constructor | Diagnose missing superclass no-arg construction |
| constructors / Overloaded constructors and chaining | Centralize validation in a chain | Reject recursive chains and qualify Java25 prologues |
| constructors / Setup order for one object | Trace parent and child initialization | Separate static initialization from per-instance setup |
| constructors / Constructors are not inherited; a copy constructor | Build an explicit copy | Decide shallow versus defensive deep copy |
| constructors / Calling an overridable method inside a constructor | Explain partially initialized state | Refactor to avoid premature dispatch/escape |
| constructors / Object lifetime and garbage collection | Separate reachability and resource ownership | Use AutoCloseable rather than finalization |
| relationships / Has-a and is-a | Choose a field or subtype | Test behavior when requirements change |
| relationships / Association | Draw a lasting collaboration | Explain navigability and ownership separately |
| relationships / Dependency | Recognize parameter/local usage | Compare a dependency with stored association |
| relationships / Aggregation | Explain shared/external part ownership | Acknowledge modeling convention rather than Java keyword |
| relationships / Composition | State exclusive ownership intent | Explain why GC timing does not enforce lifecycle semantics |
| relationships / One-to-many (multiplicity) | Model optional and required cardinalities | Enforce a nonempty invariant after updates |
| relationships / Composition over inheritance | Replace inappropriate extension with delegation | Defend a legitimate inheritance choice |
| relationships / Reading UML arrows in words | Read direction, diamond and multiplicity | Draw a change and translate it into fields/interfaces |
| keywords / static | Separate per-class from per-object state | Qualify class-loader scope if needed; avoid a JVM detour |
| keywords / final | Separate final variable/method/class | Explain mutable referent and constructor assignment |
| keywords / Pass by value | Trace mutation versus parameter reassignment | Explain why a swap method cannot rebind caller variables |
| keywords / equals() and hashCode() | Implement a matching value equality pair | Check symmetry/transitivity and mutable map keys (O,M) |
| keywords / Immutability | Defend constructor input and accessor output | Distinguish shallow and deep immutability |
| keywords / Records and enums | Choose data carrier versus fixed alternatives | Validate record input and examine mutable components |
| solid / Single responsibility | Separate two change requests | Avoid one-method-per-class fragmentation |
| solid / Open-closed | Add a supported variant | State the cost of speculative extension points |
| solid / Liskov substitution | Show a behavior-breaking subtype | Discuss preconditions, results and invariants (LW excerpt) |
| solid / Interface segregation | Split an interface by client needs | Avoid splitting by method count alone |
| solid / Dependency inversion | Pass a replaceable collaborator | Separate source dependency direction from runtime calls (RM) |
| patterns / Singleton | Explain scoped single instance and its costs | Compare injection/test isolation; verify initialization safety |
| patterns / Factory Method | Locate creator/subclass extension hook | Distinguish simple factory and static factory terminology |
| patterns / Observer | Implement subscribe/notify/unsubscribe flow | Define listener failure, order and removal semantics |
| patterns / Strategy | Swap one algorithm through a contract | Compare Strategy with State and a simple conditional |
| patterns / Builder | Build a valid object with named steps | State when a constructor or record is simpler |
| patterns / Decorator | Wrap behavior behind the same contract | Explain wrapper order and composition |
| patterns / State | Move state-specific behavior to collaborators | Define legal transitions and contrast Strategy |
| patterns / Adapter | Translate an incompatible API | Compare changed interface with Decorator's retained interface |
| interview / Abstract class, interface and concrete class | Give a concise comparison | Implement a requirement change and defend the choice |
| interview / Overloading, overriding and hiding | Explain one combined trace | Add an ambiguous overload and diagnose compile failure |
| interview / Equality, hashCode and passing values | Predict alias/equality effects | Repair a contract failure without promising hash bucket outcomes |
| interview / Composition against inheritance | Refactor a leaky inherited API | Explain testing and extensibility trade-offs |
| interview / Static, instance and final | Give a small runnable contrast | Locate shared mutable state and define its owner |
| interview / Other languages and wrong answers | Identify Java-specific rules | Correct destructor/friend/virtual claims without a C++ course |

Map source routing: basics/pillars/constructors/keywords start with J8,O and existing primary-source references; polymorphism with J8,J15 (read detailed target subsections before exact claims); abstraction J9; generics J4; resources J11,J14,A; equality O,M; SOLID RM,LW with missing principle sources still explicit; pattern names above are practice recommendations and require stronger definition-source checks. Relationship/UML notation needs an OMG normative source if materially rewritten; this record does not upgrade old Wikipedia citations.

## Recommended scope decision for the author

Two new focused four-topic sections are justified even though the existing ten sections have spare aggregate capacity: scattering generic type contracts and exception/resource contracts across unrelated pages breaks a teaching sequence. Suggested generics grouping: generic types/invariance; bounded generic methods; wildcard producer/consumer choices; erasure/raw types. Suggested exceptions grouping: checked/unchecked hierarchy; try/catch/finally flow; TWR/suppression; custom exceptions and override contracts. Add one nested-class topic in basics and one sealed-hierarchy topic in pillars if those are approved. That is a proposed 12-section, 76-topic OOP scope (66 existing plus 10 additions), requiring the existing navigation/register/check baselines to be updated by the parent as part of approved work. This research file changes no such contracts.

These suggestions are justified by coherent Java object/API design, not by claiming the four anecdotes directly mention generics or every exception feature. Keep the additional examples small, compiled with explicit release targets, and labeled with actual observed runtime. No Java example was compiled by this research-only agent.

## Follow-up reads completed before handoff

The initial unresolved notes above are preserved as a record of source limits; these later reads resolve the following parts:

- **RM2**: https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html actual article body (lines 683-716 returned by targeted open/find) was now read. Martin describes SRP by grouping change reasons; OCP by extension without modifying existing modules; LSP as subtype/interface behavior, extending beyond class inheritance; ISP by limiting unnecessary client dependencies; DIP by pointing source dependencies toward high-level abstractions. This is a usable primary source for the five explanations, although not the historical date/acronym attribution.
- **RM3**: https://blog.cleancoder.com/uncle-bob/2014/06/30/ALittleAboutPatterns.html actual body (lines 747-799 returned by find) was read. Martin explains pattern names/forms as communication of design intent and lists all eight patterns currently taught. This supports why patterns help and the vocabulary; it does not supply eight precise pattern definitions. The GoF primary chapter remains inaccessible.
- **J6**: https://docs.oracle.com/javase/specs/jls/se25/html/jls-6.html section 6.5.6.1 early-construction text was read: an unqualified own instance field name may occur there only on the left of simple assignment, its declaration must lack an initializer, and the assignment cannot be inside a nested lambda or inner class. An inherited field name cannot occur in the subclass early-construction context.
- **J15 close read**: section 15.8.3 now read: early-context `this` is allowed as qualifier of a field access on the left of simple assignment under nesting restrictions. It is not general permission to read fields, call instance methods or publish `this`. Author should combine field-access rules with this rule for exact examples. This resolves the earlier statement that J15 still needed a close read; the narrow constraints matter more than a slogan about never using this.

Verification for this research artifact: a PowerShell heading-row count returned exactly 66 topic-map rows. No tests, build, runtime compilation, source-license downloads or application writes were performed by this agent.

## Authoring decisions and completed source checks

The owner requested missing topics and sections as part of Phase 3.4. The author adopted the bounded scope above: keep the ten original lessons and all 66 original topics; add nested classes, sealed hierarchies and two four-topic lessons for generic and exception/resource contracts. The navigation chain is keywords → generics → exceptions/resources → SOLID. This is 12 sections / 76 topics, not a full Java, concurrency or machine-coding course. Original quiz answer positions and progress aliases stay intact.

The initial research-only notes above are historical. Subsequent authoring reads verified the applicable JLS 4/6/8/9/11/12/14/15/17 and JVM 2 passages, Object/List/Map/AutoCloseable/Throwable/Constructor/FilterInputStream API contracts, and the named design sources below. These are targeted passages, not claims of reading every linked book/specification. The publisher-authorized eight-page GoF preview supplies creational/structural intents and a Factory Method excerpt, not full behavioral-pattern chapters. Refactoring.Guru is supplementary teaching material. The earlier failed GoF, JEP and OMG direct accesses are not counted as successful reads; OMG and Liskov/Wing support here is explicitly limited to primary indexed excerpts. Martin's correct pattern-article URL is 30 June 2014, not a guessed December URL.

A final JLS 15.20.2 check also corrected a common generic-type oversimplification: Object-to-List<String> instanceof is rejected, but some parameterized tests are legal when the existing static type already supplies the element-type guarantee. The lesson and quiz now state the operand type. Nested member classes are distinguished from local/anonymous classes in static contexts; permitted ordinary subclasses are distinguished from enum/record implicit modifiers.

### Current source routing

Each active OOP register claim has sourceIds and a primary source object. Full source descriptions are retained here so a short key can be resolved during review.

| Key | Reference | Applicable passage and limit |
|---|---|---|
| J4 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-4.html) | 4.3–4.12 references, bounds, generics, erasure and defaults; Java Language Specification SE 25; no preview is assumed |
| J6 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-6.html) | 6.5.6.1 and 6.6 name/access and early-construction rules; Java Language Specification SE 25; no preview is assumed |
| J8 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-8.html) | 8.1–8.10 classes, members, constructors, sealed types, records and enums; Java Language Specification SE 25; no preview is assumed |
| J9 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-9.html) | 9.1–9.8 interfaces, defaults, private/static methods and functional contracts; Java Language Specification SE 25; no preview is assumed |
| J11 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-11.html) | 11.1–11.3 checked versus unchecked and exception checking; Java Language Specification SE 25; no preview is assumed |
| J12 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-12.html) | 12.2–12.6 loading/linking/initialization, object setup and finalization; Java Language Specification SE 25; no preview is assumed |
| J14 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-14.html) | 14.17 and 14.20 return/finally and try-with-resources translation; Java Language Specification SE 25; no preview is assumed |
| J15 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-15.html) | 15.8.3, 15.11–15.12 and 15.20–15.21 this, field/method resolution, casts and comparisons; Java Language Specification SE 25; no preview is assumed |
| J17 | [Source](https://docs.oracle.com/javase/specs/jls/se25/html/jls-17.html) | 17.4–17.5 visibility/ordering, synchronization and final-field constraints; Java Language Specification SE 25; no preview is assumed |
| OBJECT | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html) | equals/hashCode contract and finalization warning; Java SE 25 API reference, named contract passages |
| LIST | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/List.html) | copyOf shallow/unmodifiable behavior, iteration and sorting; Java SE 25 API reference, named contract passages |
| MAP | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Map.html) | Introduction: mutable-key equality warning; Java SE 25 API reference, named contract passages |
| AUTO | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/AutoCloseable.html) | Resource ownership, close exception and idempotence caveats; Java SE 25 API reference, named contract passages |
| THROWABLE | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Throwable.html) | Cause, suppressed exceptions and suppression controls; Java SE 25 API reference, named contract passages |
| REFLECT | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/Constructor.html) | newInstance enum rejection and access rules; Java SE 25 API reference, named contract passages |
| STREAM | [Source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/io/FilterInputStream.html) | Wrapped-stream forwarding and transformations; Java SE 25 API reference, named contract passages |
| IMMUTABLE | [Source](https://docs.oracle.com/javase/tutorial/essential/concurrency/imstrat.html) | Oracle tutorial: defensive copies, no mutators and controlling subclassing; JDK 8-era tutorial recipe; current List/JLS contracts verify applicable modern details |
| JVMS | [Source](https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-2.html) | 2.4 and 2.5.3 abstract references/heap, not physical placement; JVM Specification SE 25 |
| SOLID | [Source](https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html) | Author explanations of all five principles, body SRP through DIP; Robert C. Martin, 18 October 2020; design guidance, not compiler laws |
| DIP | [Source](https://blog.cleancoder.com/uncle-bob/2016/01/04/ALittleArchitecture.html) | Policy/source dependency versus runtime calls; Robert C. Martin, 4 January 2016 |
| LISKOV | [Source](https://www.cs.cmu.edu/~wing/publications/LiskovWing94.pdf) | Abstract/introduction and section 6.1 search-returned excerpts; Liskov/Wing 1994; targeted primary indexed excerpts, not a full PDF read |
| UML | [Source](https://www.omg.org/spec/UML/2.5.1/PDF) | Property aggregation and association/generalization/dependency notation; indexed normative excerpts; OMG UML 2.5.1; PDF direct open failed, relevant primary search text read; no complete-document claim |
| GOF | [Source](https://www.pearson.de/media/muster/ext/9780321700742.pdf) | Publisher preview: creational/structural intent summary and Factory Method chapter excerpt; Gamma/Helm/Johnson/Vlissides publisher-authorized 8-page preview; not the whole book |
| PATTERN | [Source](https://blog.cleancoder.com/uncle-bob/2014/06/30/ALittleAboutPatterns.html) | Pattern intent and shared design vocabulary; Robert C. Martin, June 2014; not all eight pattern definitions |
| RG-singleton | [Source](https://refactoring.guru/design-patterns/singleton) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-factory-method | [Source](https://refactoring.guru/design-patterns/factory-method) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-observer | [Source](https://refactoring.guru/design-patterns/observer) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-strategy | [Source](https://refactoring.guru/design-patterns/strategy) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-builder | [Source](https://refactoring.guru/design-patterns/builder) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-decorator | [Source](https://refactoring.guru/design-patterns/decorator) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-state | [Source](https://refactoring.guru/design-patterns/state) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |
| RG-adapter | [Source](https://refactoring.guru/design-patterns/adapter) | Intent, applicability and consequences; corroborated by original Java examples; Refactoring.Guru first-party teaching explanation, supplementary to language/API/publisher evidence; no copied text |

### Ten added topics and follow-up depth

| Added topic | First explanation / practical follow-up |
|---|---|
| Nested classes and captured values | Construct member/static nested types; explain effectively final capture and retained enclosing objects. |
| Sealed inheritance hierarchies | Compile an exhaustive result switch; reject an unlisted subtype and distinguish closed subtype set from immutable state. |
| Generic classes and invariance | Build Box<T>; explain why List<Integer> cannot become an unrestricted List<Number>. |
| Bounds and generic methods | Call Number operations; reject an incompatible input and explain class-first intersection bounds. |
| Wildcards and producer-consumer contracts | Copy a typed source into a lower-bound target; separate permitted writes from mutability and discuss capture helpers. |
| Erasure, raw types and runtime checks | Compare runtime classes; explain raw heap pollution, erased clashes and the limits of instanceof. |
| Checked and unchecked exceptions | Trace catch-or-declare; distinguish caller obligations from guaranteed failure/recovery. |
| Catch, finally and failure propagation | Predict return/finally order; reject unreachable catches and explain masked failures. |
| AutoCloseable and suppressed cleanup failures | Trace reverse closing and suppression; check failed second initialization and borrowed ownership. |
| Custom failures and overriding contracts | Preserve causes across an error boundary; reject wider checked throws and distinguish type legality from behavioral substitution. |

## Executable Java verification

Run from the repository root:

```powershell
node docs/content/checks/oops-check.cjs
```

[Checker](../checks/oops-check.cjs), [reviewed contexts and expected results](../checks/oops-cases.json), [actual full-run output](../checks/oops-check-output.txt). The full run passed **175 cases: all 69 current Java fences, 25 focused contract/failure cases, and 81 retained Java fixtures**. There are 48 intended compiler rejections, five intended runtime rejections and four compile-only cases. The record equality check additionally tries 300 integer inputs for reflexivity, symmetry, transitivity, null/unrelated values and hash-set consistency. These are scoped checks, not a percentage of interview readiness.

The installed compiler/runtime was **Oracle JDK 27 build 27+35-2325**. Normal source uses **--release 21**, explicit flexible-constructor cases use **--release 25**, and explicit old-interface rejection cases use release 8/9. No preview flags. Output is checked where specified; compiler/runtime diagnostic fragments are used instead of full version-dependent wording. All declared Java code fences are hash-bound to their reviewed wrappers, imports, dependencies and drivers; fragments are never silently rewritten by the runner. Complete new lesson programs compile directly. Generated classes stay in ignored .tmp/. No application package, .env, paid provider or production database is needed.

Corrected two field-access expressions that were incorrectly presented as Java statements, added the missing Builder toString for its promised printed output, separated the repaired equality type from the broken inheritance family, and restored swallowed interrupt flags in the toy singleton fixture. Initial wrapper placement and compiler-message matching errors were corrected before the full passing run. Ordinary field initialization and illegal Java 25 early reads/initialized-field assignments are separate checks. No arbitrary-GC timing, repeatable race count, proof of JMM correctness, native Java 21/25 runtime or production behavior is inferred.

## Integration and preservation results

All 54 non-OOP sources, 66 original OOP topic names, 50 original quiz answer positions, 451 assigned topic records, 648 prior Knowledge IDs and 1,075 earlier active field-check rows are preserved. Strict governance passes at 461 topics / 1,439 field/section checks; 20 invalid register variants are rejected. Full server: 1,242 tests / 235 suites; final relevant run: 190 / 33. Client full run passed 223/224 with one stale section-count expectation; the corrected SEO file passes all five tests, covering all 224 unique checks across runs. Lint, final build/prerender/SEO (103 pages, 93 indexable, no SEO warnings) pass. Final browser run covers all 12 lessons, 76 headings, 60 correct quiz choices and 48 lesson/width combinations; phone/desktop captures were visually inspected. See [verification and limits](../../../TESTING.md#phase-34-java-oop).

## Knowledge re-sync after the OOP batch

The local manifest has 660 chunks and retains all 648 pre-batch IDs. SEO copies are refreshed. Disposable DBMS/OS/CN/OOP regressions use synthetic embeddings to check dry-run, stale/missing text replacement, exact corpus version/count, keyword retrieval and zero-embedding replay. This verifies ingestion mechanics; no paid provider call, live seed or semantic-answer-quality claim.

From server/, local artifact commands are:

```powershell
npm run build:knowledge-manifest
npm run build:seo-content
```

After required independent review and explicit release approval, use a backed-up, approved notes version and the release database:

```powershell
npm run seed:notes
npm run seed:knowledge -- --dry-run
npm run seed:knowledge
```

Inspect the dry-run before provider ingestion, finish the incremental run, then verify stored model/chunk counts, corpus/cache invalidation and representative retrieval/Ask citations for DBMS, OS, CN and OOP against the approved notes. Do not announce live sync before notes and vectors agree. These release instructions were not executed in this batch. The human-review/publication hold is unchanged.

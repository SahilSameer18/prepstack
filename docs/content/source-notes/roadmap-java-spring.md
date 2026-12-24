# Roadmap source notes: Java & Spring Boot (11 Nov 2026)

Facts are restated in our own words. Tags: [V] read verbatim by the fetch agent, [S] from the fetch tool's summary of an unread part. Time ranges, goals, checkpoints and projects are our estimates and opinions. Written for a non-technical reader (owner rule). Status: read by us; one AI reviewer (not an outside reader).

## Pages used (all loaded, no login) and what we took
- **Dev.java "General Tutorials"**: sections: first steps; the language (basics, OOP, generics, lambdas, pattern matching, annotations, exceptions); the API (collections and streams, I/O, dates, regex, reflection, virtual threads); modules; the JVM (core tools, JFR, GC); JavaFX; certification. Used for the Java basics and concurrency (virtual threads) steps. Copyright Oracle, all rights reserved.
- **Oracle Java Tutorials** (Learning the Java Language, Collections, Exceptions, Concurrency, Generics). All carry a notice that they were written for JDK 8 and point to dev.java; the step labels say "written for JDK 8". Language lessons: OOP concepts, language basics, classes and objects, annotations, interfaces and inheritance, numbers and strings, generics, packages. Collections: introduction, interfaces, aggregate operations (streams), implementations, algorithms. Exceptions: catch or specify, try/catch/finally/try-with-resources, throwing, chained and custom exceptions, unchecked exceptions. Concurrency: processes and threads, thread objects, synchronization (interference, memory consistency, intrinsic locks), liveness (deadlock, starvation, livelock), guarded blocks, immutable objects, high-level concurrency (executors, thread pools, fork/join, concurrent collections, atomic variables).
- **HashMap, Java SE 21 API** [V]: constant-time get and put if the hash function spreads elements well; default capacity 16, load factor 0.75; not synchronized. **ArrayList API** [V for the class description]: size, isEmpty, get, set, iterator constant time; add amortized constant time; all other operations linear.
- **Maven**: the old "getting started guide" URL is a 404; the replacement `getting-started/index.html` was read (what Maven is, setup, first project from an archetype, pom.xml, directory layout, compile, test, package, dependencies; rest by summary). **JUnit User Guide** (moved to docs.junit.org; EPL 2.0): JUnit = Platform + Jupiter + Vintage; Java 17 or higher; annotations, assertions, lifecycle, parameterized tests.
- **Spring Boot project page and reference** (copyright Broadcom): stand-alone apps you "just run", embedded Tomcat/Jetty/Undertow, starters, auto-configuration, production features (metrics, health checks, externalized config). Spring Initializr (`start.spring.io`) is script-rendered and unreadable; the guides describe generating a project with it. **Spring Framework IoC page**: dependency injection and beans [S for the details]. **Spring MVC / Servlet web page**: @Controller, @RestController, @RequestMapping, @GetMapping [V]; Boot auto-configures MVC [V]; CORS and error handling exist [S].
- **Spring guides** (code Apache 2.0, text CC BY-ND 3.0): "Building a RESTful Web Service" (about 15 minutes; Java 17+; records, @RestController, @GetMapping, @RequestParam), "Accessing Data with JPA" (about 15 minutes; @Entity, @Id, @GeneratedValue, CrudRepository, findByLastName; H2), "Securing a Web Application" (about 15 minutes; form login, SecurityFilterChain, BCrypt in-memory user), "Spring Boot with Docker" (Dockerfile, non-root user, layered JAR, build image, profiles). The guide index page is script-rendered and unreadable.
- **Spring Data JPA reference**: repositories, query methods, transactions, locking, auditing. **Spring Boot SQL databases page**: spring.datasource.* settings; embedded H2/HSQL/Derby when no URL is set; HikariCP pooling preferred [V]; JPA details [S]. **Spring Security reference**: authentication, authorization, protection against common attacks (CSRF, headers), OAuth2 login and resource server. **Spring Boot testing page**: spring-boot-starter-test brings JUnit Jupiter, AssertJ and Hamcrest; Testcontainers is listed.

## Our own wording, not from a page
Step order; the plain-language glosses (for example "a security filter chain: which addresses are public"); the explanation of CSRF in one sentence (Spring Security page lists CSRF protection; the sentence is ours); every time range, checkpoint and project.

## Added after the accuracy review (11 Nov 2026)
From general knowledge, not from a page we read (flagged in SOURCES.md): @PostMapping, @PutMapping, @PathVariable and @RequestBody; that the default embedded test database keeps data in memory only; equals and hashCode for HashMap; lambdas in streams; MockMvc-style tests; that a BCrypt hash is one-way; HTTP Basic as a simple sign-in for an API; JDK and Maven must be installed first. Fixes made: a Spring Web dependency and a startup message in the Spring Core project, a database that keeps data for the JPA project, the user table and BCrypt hashing for the security project, JUnit named without a version number, and the practice links that did not match removed.

## Not read, unverified, or removed
`start.spring.io` options; the Spring guide index; the Well-Architected-style comparisons; Spring Framework IoC details beyond the intro [S]; version numbers (docs showed Spring Boot 4.1.x and Spring Security 7.1.x on 11 Nov 2026; the steps name no version, learners must check the guide's Java version, which was Java 17 or later). The Oracle tutorials are JDK 8 era. Mockito, Spring Actuator details, and Lombok were not read and are not in the steps.

## Terms of use
Oracle, Broadcom/Spring, Apache Maven, JUnit: copyright notices or the licences named above; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P11 — [Dev.java learning catalog](https://dev.java/learn/)**: Language, API, build/runtime and concurrency topic navigation; not a Java certification.
- **P12 — [Spring REST guide](https://spring.io/guides/gs/rest-service/)**: Controller/DTO/request example and build prerequisites; no guide execution.
- **P13 — [Spring Data JPA guide](https://spring.io/guides/gs/accessing-data-jpa/)**: Entity/repository persistence example and prerequisites; no SQL performance verification.
- **P15 — [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)**: Query/join/aggregate/constraint/transaction/window-function outline; not exhaustive SQL coverage.

### Resulting curriculum decisions

- Separate Java/OOP, collections/exceptions, concurrency, build/test tools and Spring application layers.
- Give Spring persistence a SQL bridge and distinguish DTO/controller contracts from entity/repository concerns.
- Keep concurrent-API depth optional and test authorization/persistence boundaries; the learning catalog is not proof of a fully verified course.

The [Java & Spring Boot draft](../roadmap-curriculum.json) uses design key `java-spring` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.

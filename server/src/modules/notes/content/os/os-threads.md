---
id: os-threads
title: Threads and Multithreading
lastChecked: 2026-11-12
next: os-ipc
roadmapSteps: java-spring:java-concurrency-basics
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/os-oops-phase1.md and os-drafts.md. Numbers computed by docs/content/checks/os-check.py. Claims: docs/content/SOURCES.md. -->

<!-- Phase 3.2 technical checking, 22 December 2026. Independent human review/release remain pending. Sources/checks: docs/content/source-notes/os-phase32.md. Historical lastChecked is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A thread is one line of execution inside a process (a running program). Threads in one process share its memory, so they cooperate easily but can corrupt shared data. Questions here cover how a thread differs from a process, where thread reuse can reduce overhead, how user and kernel threads relate (the kernel is the core of the operating system), what a thread pool is, and why shared data needs locks (a lock lets only one thread use a piece of data at a time).

After this section you can list what threads share and what they keep private, name the three threading models, state how Linux threads work, and show a lost update with real numbers.

## Topic: Thread against process

**Definition:** A thread has its own program counter (which marks the next instruction), its own registers (the CPU's tiny fast storage) and its own stack (space for local variables and function calls). It runs inside a process and shares that process's address space (the memory the process can use).

On POSIX (the standard interface of Unix-like systems), pthreads(7) says threads of one process share global memory (data and heap) and also the process ID, open files, signal settings (what the process does on each signal, a message from the OS) and the working directory. Each thread keeps its own thread ID, signal mask (the signals currently blocked for that thread) and `errno` (the last error code).

**Why:** Sharing memory makes communication simple, and the OS keeps less per thread than per process. A switch between different address spaces changes the active translation context (the map of addresses to memory); a switch between two threads of one process does not (the OSTEP textbook, Operating Systems: Three Easy Pieces).

**Example:** (Made-up numbers.) A process has 3 threads. There is one copy of the code, one set of global variables, one heap and one list of open files, but 3 stacks and 3 sets of registers.

**Failure:** Each thread has its own stack, but it remains in the shared address space. Another thread can access a live stack object through its address. A local variable is not automatically safe if a reference escapes. A related warning: never return a pointer to a variable on a thread's stack, because it is freed when the thread function returns.

Follow-up question: Can another thread access a local variable on your stack?

Answer: Yes, if it has a valid reference while the object is alive. Separate stacks are not protected address spaces.

## Topic: Why use threads

**Definition:** There are two main reasons. First, parallelism (doing parts of one job at the same time): on a machine with several CPUs, a thread per CPU can speed up work such as adding two large arrays. Second, to avoid blocking on slow I/O (input or output, like waiting for a network reply): while one thread waits, the scheduler (the part of the OS that picks what runs next) can run another. Other reasons are responsiveness, easy resource sharing, lower cost than creating a process, and scalability on multicore machines.

**Why:** A blocking operation can stop that thread. Non-blocking/event-driven designs are another way to overlap work without one thread per request.

**Example:** A web server uses one thread per request. If one request waits for a disk, the other requests keep running.

**Failure:** Saying threads always make a program faster. Extra threads on one CPU only give concurrency (tasks making progress by taking turns), not parallelism (tasks running at the same instant), though they still help while another thread waits. Splitting work, balancing it and testing it is hard.

Follow-up question: When can adding workers make response times worse?

Answer: When contention, memory pressure, oversubscription or an overloaded queue costs more than the extra useful overlap. Measure the bottleneck.

## Topic: User threads, kernel threads and the models

**Definition:** User threads are managed by a library in user space (the program's own side, outside the kernel, the core of the OS). Kernel threads are managed by the OS itself, and virtually all general-purpose systems support them. The models say how the two connect.

- Many-to-one: many user threads on a single kernel thread, so if one blocks (waits, for example for a disk), all block, and they cannot run in parallel.
- One-to-one: each user thread has its own kernel thread, giving more concurrency but with a cost per thread; Windows and Linux use this.
- Many-to-many: many user threads mapped to many kernel threads; the exact use depends on the language runtime.

**Why:** The model decides what happens when a thread blocks, and whether threads can use several CPUs.

**Example:** With the many-to-one model, 10 user threads share 1 kernel thread. One of them waits for the disk, and all 10 stop. With one-to-one, only that one stops.

**Failure:** An API does not by itself fix the runtime mapping. Linux POSIX threads typically use one kernel-scheduled task per thread; language runtimes can also multiplex lightweight tasks or virtual threads over a smaller worker set. A blocking call can stop a many-to-one design's sole worker unless the runtime avoids or compensates for it.

Follow-up question: Does a language calling something a thread settle its kernel mapping?

Answer: No. Check whether the runtime uses one-to-one kernel tasks or multiplexes lightweight execution over workers.

## Topic: Linux threads

**Definition:** Linux treats a thread as a task and creates it with the `clone()` system call, which lets the new task share the address space of its parent. pthreads(7) describes two Linux implementations. The old LinuxThreads (unsupported since glibc 2.4, the C library) gave each thread its own PID (process ID number). The glibc NPTL (Native POSIX Thread Library) implementation uses the one-to-one model, is based on futex (a fast kernel locking tool), and all threads share one PID.

**Why:** Many people think a Linux thread and a process are completely different things. Linux calls both tasks, and what differs is how much a new task shares with its parent.

**Example:** A Linux program starts 4 threads. Under NPTL they all report the same PID.

**Failure:** Saying each Linux thread has its own PID in modern systems. With NPTL, getpid reports one process ID for the thread group; each Linux task also has its own kernel thread ID from gettid. pthread_t is a separate API identifier.

Follow-up question: Are getpid, gettid and pthread_self interchangeable?

Answer: No. They identify the process/thread group, Linux kernel task and POSIX-library thread respectively. Use the API appropriate to the operation.

## Topic: Thread pools

**Definition:** A thread pool reuses worker threads for submitted tasks. Pools can be fixed-size or grow/shrink within configured limits; the example uses a fixed-size pool.

**Why:** Using a ready thread is usually a little faster than creating one. It also limits the number of threads to the pool size, so a flood of requests cannot create thousands. A pool of the wrong size either leaves CPUs idle or makes tasks wait too long.

**Example:** A pool of 4 threads gets 10 tasks. Four run at the same time (on a machine with at least 4 CPUs) and 6 wait in a queue (a waiting line) until a thread is free.

**Failure:** A worker limit does not bound an unbounded task queue. Define queue capacity, rejection or backpressure (slowing producers), timeouts and shutdown. A task waiting for another task queued to the same fully occupied pool can deadlock.

Follow-up question: Does a four-worker pool bound the memory used by queued requests?

Answer: No. An unbounded queue can grow while workers are busy. Define admission, queue size, backpressure and cancellation.

## Topic: Thread safety and shared data

**Definition:** Code is thread safe when several threads can run it at the same time and still get correct results. The problem is a race condition: the result depends on the exact timing of the threads. The code that touches shared data is a critical section, and mutual exclusion means only one thread may be in it at a time. A lock (also called a mutex, short for mutual exclusion lock) gives this: a thread locks before entering and unlocks when done, and others wait.

**Why:** An update like `counter = counter + 1` is really three steps: read, add, write. A thread switch between the steps loses an update. Locks and other tools are covered in the synchronization section.

**Example:** The counter starts at 0. Two threads each do read, add one, write, once. Counting the 20 possible orders of the three steps (each thread reads, adds, then writes in that order), 18 give 1 and only the 2 one-after-the-other orders give 2. So the final value is either 1 or 2. For example, if thread 1 reads 0, thread 2 reads 0, both add 1 and both write, the result is 1, though two increments ran. A stack object can become shared when its address escapes. This is a simplified interleaving model, not a guarantee about real C: conflicting unsynchronized accesses to a non-atomic object cause undefined behavior.

**Failure:** Saying "it works on my machine, so it is safe". A race happens only with bad timing, so tests may pass. Another mistake: locking too little. Within a mutex-based design, all conflicting accesses must obey the same protection protocol; another access path must not bypass it.

Follow-up question: Does seeing the expected counter value prove the program is race-free?

Answer: No. Finite executions do not establish synchronization correctness; the language memory model matters too.

## Topic: False sharing and cache locality

**Definition:** False sharing happens when CPUs repeatedly modify different objects that occupy the same cache line (the unit transferred between CPU caches). The program can be logically correct yet cause unnecessary cache-coherence traffic.

**Why:** Correct locking and more worker threads do not guarantee useful parallel speedup.

**Example:** Assume a toy cache line is 64 bytes. Two independently owned counters at offsets 0 and 8 share that line even though the counters differ. Separating or batching updates can reduce traffic if measurements identify this pattern.

**Failure:** Do not assume every CPU has a 64-byte line or that padding always improves speed. Extra padding costs memory and can harm locality. Profile the workload and inspect actual layout first.

Follow-up question: Can a race-free program still suffer false sharing?

Answer: Yes. Correctness concerns conflicting accesses to objects; cache coherence works at a larger unit. Different properly synchronized objects can still share a busy line.

## Topic: Multithreading against multitasking

**Definition:** Multitasking means the OS switches between several processes (separate programs) so they seem to run together. Multithreading means one process has several threads. The first is about sharing the CPU between programs; the second is about the structure inside a single program. Concurrency and parallelism are as defined above; parallelism needs more than one core.

**Why:** The two differ in cost and safety: threads share an address space, while separate processes normally have distinct spaces and can explicitly arrange shared mappings.

**Example:** A multiprocess browser can isolate some sites or tasks in separate processes. Exact renderer grouping is browser policy, not a guarantee of one process per website. Each of those processes can have many threads inside.

Practice ladder — try before checking.
Prompt: Four workers receive work faster than they finish it. What resource is still unbounded?
Check: The pending queue can grow even though the worker count is fixed. Bound admission and choose how callers wait, reject, cancel or retry.
Change the requirement: If each worker waits for work queued to the same exhausted pool, adding a queue limit alone does not solve the dependency deadlock.

**Failure:** Saying multithreading and multitasking are the same, or that concurrency and parallelism are the same. On one core you can have concurrency but not parallelism.

Follow-up question: Can processes deliberately share memory?

Answer: Yes. Separate address spaces do not prevent shared mappings or other IPC. State which resources are shared rather than using an absolute slogan.

## Questions

### What is the difference between a process and a thread?

A process has its own address space. Threads in one process share the code, data, heap and open files, but each has its own stack, registers and program counter. Threads often avoid some process/address-space overhead, but costs depend on implementation and workload.

### Why do we use threads?

To use several CPUs at once, and so that one slow I/O does not stop the whole program. They also make sharing data easy and are cheaper than processes.

### What are the multithreading models?

Many-to-one (many user threads on one kernel thread), one-to-one (one kernel thread per user thread, used by Windows and Linux), and many-to-many (many runtime-managed threads over several kernel workers).

### What is a thread pool, and why use it?

A reusable worker set, fixed or bounded by a pool policy, waiting for tasks. It avoids the cost of creating a thread per task and caps the number of threads.

### Why does shared data need a lock?

Because two threads can mix up the read, add and write steps of an update and lose one. A lock lets only one thread in the critical section at a time.

## Mistakes

- Saying Linux modern threads have different PIDs. NPTL threads share one PID.
- Believing that if a program passes tests, a race condition is not there.

## Quiz

### Which of these does each thread have its own copy of?

- [ ] The heap
- [ ] Open files
- [x] The stack
- [ ] Global variables

Explanation: Threads share the heap, global data and open files. Each has its own stack, registers and program counter.

### Which threading model maps each user thread to its own kernel thread?

- [ ] Many-to-one
- [x] One-to-one
- [ ] Many-to-many
- [ ] Zero-to-one

Explanation: One-to-one is used by Windows and Linux. In many-to-one, one blocking thread blocks all.

### With NPTL on Linux, how many PIDs does a process with 4 threads have?

- [x] 1
- [ ] 2
- [ ] 4
- [ ] 5

Explanation: pthreads(7) says all NPTL threads share one PID. The old LinuxThreads gave each thread a separate one.

### In the stated read/add/write model, two threads increment 0 once each. Which final values occur?

- [ ] Only 2
- [ ] Only 1
- [x] 1 or 2
- [ ] 0, 1 or 2

Explanation: Of the 20 possible orders of the three steps, 18 give 1 and only the 2 one-after-the-other orders give 2. If both read 0 before either writes, the result is 1.

### What is the main benefit of a thread pool?

- [ ] It removes the need for locks
- [x] It reuses threads and caps their number
- [ ] It makes every task run at the same instant
- [ ] It gives each thread its own address space

Explanation: A pool saves creation time and caps the thread count. It does not remove races.

## Diagram

```json
{ "kind": "layers", "caption": "Inside one process: the top layer is shared by all threads, the bottom layer is private to each thread.", "layers": [{ "label": "Shared by all threads: code, global data, heap, open files, process ID" }, { "label": "Private to each thread: stack, registers, program counter, thread ID" }] }
```

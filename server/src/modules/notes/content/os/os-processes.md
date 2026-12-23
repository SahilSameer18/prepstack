---
id: os-processes
title: Processes
lastChecked: 2026-11-12
next: os-threads
roadmapSteps: devops-cloud:linux-command-line
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/os-oops-phase1.md and os-drafts.md. Numbers computed by docs/content/checks/os-check.py. Claims: docs/content/SOURCES.md. -->

<!-- Phase 3.2 technical checking, 22 December 2026. Independent human review/release remain pending. Sources/checks: docs/content/source-notes/os-phase32.md. Historical lastChecked is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A process is a program that is running. The OS (operating system, the main software that runs the computer) keeps a record for each process and switches the CPU (the chip that runs instructions) between processes many times a second. Questions cover states, the process control block (PCB, that record), the context switch, fork and exec (make a process, swap its program), zombies (finished children awaiting collection) and orphans (children whose parent exited), and copy-on-write (copy memory only when changed). Example numbers are made up.

After this section you can explain each of these, draw the state diagram, and work out how many processes a chain of fork calls creates.

## Topic: Program against process

**Definition:** A program is a passive file on disk (an executable file). A process is that program in execution, an active thing. A process has code (the text section), global variables (the data section), the heap (memory handed out while the program runs), the stack (temporary data such as function arguments, return addresses and local variables), plus the program counter (which marks the next instruction) and the CPU registers.

**Why:** The OS must track the running state, not just the file, because one program can run several times at once.

**Example:** Two users start the same editor. There is one file on disk but two processes, each with its own stack, data and place in the code.

**Failure:** Saying "a process is a program". One program can be several processes, and a program that is not running is not a process.

Follow-up question: Can one executable file correspond to several running processes?

Answer: Yes. Each instance has its own execution state and address-space context, even when some underlying code pages are shared.

## Topic: Process states

**Definition:** The slides name five states: new (being created), ready (waiting for a CPU), running (instructions are executing), waiting or blocked (waiting for an event, such as a disk read), and terminated (finished). The OSTEP textbook (Operating Systems: Three Easy Pieces) uses the three main ones: running, ready, blocked. Moves: new to ready when admitted; ready to running when the scheduler (the part of the OS that picks the next process) picks it; running to ready when its turn ends; running to blocked when it starts I/O (input or output, like reading a file); blocked to ready when the I/O finishes; running to terminated when it exits.

**Why:** The OS gives the CPU only to ready processes, so a process waiting for the disk wastes no CPU time.

**Example:** Process 0 runs for 3 time units, then starts a disk read and becomes blocked. Process 1 runs meanwhile. When the read finishes, process 0 goes to ready, not straight to running.

**Failure:** Saying blocked goes straight to running. It always goes to ready first, then waits for the scheduler. The five-state and three-state models are both correct; say which one you use.

Follow-up question: Does a completed I/O guarantee the task runs immediately?

Answer: No. It becomes eligible in the ready state of this model; scheduling and available CPUs decide when it runs.

## Topic: Process control block

**Definition:** The process control block (PCB, also called a task control block) is the record the OS keeps for each process. It holds the process state, program counter, CPU registers, scheduling information (such as priority), memory-management information (where the process's memory is), accounting information (CPU time used), and I/O status (open files and devices). The list of all these records is called the process list.

**Why:** A stopped process saves its state in its PCB, so it can carry on exactly where it left off.

**Example:** In Linux the PCB is a C structure called `task_struct`. It holds the process identifier, the state, a pointer to the parent, the list of children, open files and the address space (the memory the process may use).

**Failure:** Saying the PCB holds the program's code and data. It holds what is needed to resume the process; the memory part only describes the process's memory.

Follow-up question: Does task_struct contain the entire program as one embedded object?

Answer: No. It records task state and references to resources; address-space contents and open-file objects are separate structures.

## Topic: Context switch

**Definition:** A context switch is the moment the OS stops one process and starts another. It saves the old process's registers and program counter into its PCB (or onto the kernel stack, a private area of memory the kernel keeps for each process), loads the saved values of the new one, and returns into the new process. It may start with a system call (a request from a program to the OS) or with a timer interrupt (a signal from the clock that gives the OS control back).

**Why:** It lets a few CPUs run many processes. It is also pure overhead, because the system does no useful work while switching. Cost depends on saved state and effects on caches and translation. A system-call mode transition need not switch to another task.

**Example:** Process A is running. The timer fires and the hardware saves A's registers and enters the kernel. The OS saves A's state, loads B's, and returns, so B runs. If a switch took 1 unit and a turn lasted 9 units, one tenth of the time would be lost.

**Failure:** Saying a context switch only happens on I/O. It also happens on a timer interrupt when the process has used its turn.

Follow-up question: Why can a task switch be costly beyond saving registers?

Answer: It can disturb useful cache and translation locality. The cost depends on the tasks, architecture and scheduler; do not assume every switch flushes everything.

## Topic: Creating processes with fork, exec and wait

**Definition:** In POSIX systems (the standard Unix-like interface, including Linux), `fork()` creates a new process that is an almost exact copy of the caller. Parent and child both continue after the `fork()` line. The parent gets the child's PID (process identifier, a number); the child gets 0. The child has its own memory (a copy made lazily; see copy-on-write), registers and program counter.

`exec` (the Linux call is `execve`) replaces the running program of the calling process with a new one; it creates no new process, and the PID and open files stay (unless they were marked to close when a new program starts). `wait()` returns a waitable child's PID and stores status through its argument. Interpret status using WIFEXITED/WEXITSTATUS or signal-related macros. It can return immediately for an already waitable child, block when necessary, or fail.

**Why:** Keeping fork and exec apart lets a shell (the program that reads your typed commands) do work between them in the child, such as pointing the output to a file, before the new program starts.

**Example:** This complete POSIX example starts wc and waits for that child. With two input lines on standard input, wc prints 2. The caller is single-threaded.

```c
#include <errno.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    char *args[] = {"wc", "-l", NULL};
    pid_t child = fork();
    if (child < 0) { perror("fork"); return 1; }
    if (child == 0) {
        execvp(args[0], args);
        perror("execvp");
        _exit(127); /* Only reached if exec failed. */
    }
    int status;
    while (waitpid(child, &status, 0) < 0) {
        if (errno == EINTR) continue;
        perror("waitpid");
        return 1;
    }
    return WIFEXITED(status) ? WEXITSTATUS(status) : 1;
}
```

If every existing process executes each successful fork once, n unconditional rounds give 2^n processes and 2^n - 1 children: 2, 4, 8 and 16 total for one to four rounds. A real fork can fail; always check it. Parent/child execution order is not fixed.

**Failure:** The child continues after fork, not from main. Two successful fork rounds followed by printf("hi\n") give four lines when each process flushes its output and no earlier buffered text is duplicated. After fork in a multi-threaded process, only the calling thread survives in the child; copied locks can be problematic. The child may call only async-signal-safe functions before exec. The example assumes a single-threaded caller.

Follow-up question: What does a successful exec return to the old program?

Answer: It does not return to the old program image. If an exec API returns an error, handle that failure in the calling process.

## Topic: Zombie and orphan processes

**Definition:** A zombie is a terminated child whose status still needs collection by an appropriate wait operation. Explicit SIGCHLD/SA_NOCLDWAIT policies can avoid leaving zombies; the ordinary example assumes default child-status handling. The kernel keeps its PID, exit status (how it ended) and a process-table slot (a place in the list of processes) so the parent can still read the result. An orphan is a child whose parent has ended first. On Linux, when a parent ends, its remaining children, including zombies, are adopted by `init` (the first process the system starts) or by the nearest subreaper (a process set up to take over such children), which is responsible for collecting their status (reaping them). A poorly behaved subreaper can still fail to wait.

**Why:** The zombie state lets a parent learn the exit status. Without reaping, finished children keep using process-table slots.

**Example:** A parent forks 3 children and sleeps without ever calling `wait()`. When the children finish, there are 3 zombie entries, until the parent waits or itself ends.

**Failure:** Saying a zombie is still running. It has finished; only the kernel's record remains until it is reaped.

Follow-up question: Can you remove a zombie by asking it to execute cleanup code?

Answer: No. It has already terminated; its status must be collected under the applicable parent/adoption policy.

## Topic: Copy-on-write

**Definition:** Copy-on-write (COW) means the parent and child share the same memory pages (blocks of memory) at first, and a page is copied only when one of them writes to it. The man page `fork(2)` says parent and child run in separate memory spaces and that Linux implements `fork()` with copy-on-write pages. The cost of fork is then only copying the page tables (the maps from addresses to memory) and creating a task structure (Linux's record for a process).

**Why:** Copying all memory on every fork is slow, especially when the child calls exec and throws the copy away.

**Example:** A parent has 1,000 pages. It forks, and the child runs exec at once. With COW almost no page is copied. Without it, 1,000 pages would be copied and then discarded.

Practice ladder — try before checking.
Prompt: A parent forks, the child exits, and the parent never waits. What state can remain?
Check: An exited child can remain as a zombie with exit information awaiting collection. It is not still running application code or consuming an entire normal process address space.
Change the requirement: If the parent exits first, reparenting and reaping depend on the OS/subreaper setup. Do not promise one universal replacement parent for every container.

**Failure:** Saying fork copies nothing. Page tables and a task structure are still created, and a shared page is copied when either side writes to it.

Follow-up question: Does a COW test prove exactly how many physical pages Linux copied?

Answer: Not by itself. It can show private-write behavior, while page allocation/copy counts need appropriate measurement and implementation context.

## Questions

### What is the difference between a program and a process?

A program is a passive file on disk. A process is that program running, with its own memory, registers and state. One program can be many processes.

### Draw and explain the process states.

New, ready, running, waiting (blocked) and terminated. The scheduler moves ready to running; running goes back to ready when its turn ends, or to blocked when it waits for I/O; blocked goes to ready when the I/O is done.

### What does a context switch do and why is it costly?

It saves the running process's registers and program counter, loads the next one's, and returns into it. It is pure overhead, because no useful work is done meanwhile.

### What do fork, exec and wait do?

Fork makes a near copy of the caller; the parent gets the child's PID, the child gets 0. Exec replaces the program in the calling process. Wait returns a child PID and stores status when a child is waitable; it blocks when necessary and can fail.

### What is the difference between a zombie and an orphan process?

A zombie is a finished child nobody has waited for yet. An orphan is a child whose parent has ended. On Linux, when a parent ends, its remaining children, including zombies, are adopted by init or the nearest subreaper, which becomes responsible for waiting on them.

## Mistakes

- Saying exec creates a new process. It replaces the program; the PID stays.
- Saying a zombie and an orphan are the same. Under ordinary wait-based handling, its parent or an adopting process reaps it. Explicit child-status policies can avoid zombies.
- Saying three forks in a row give 3 or 6 processes. They give 2^3 = 8.

## Quiz

### What value does `fork()` return in the child process?

- [ ] The PID of the parent
- [ ] The PID of the child
- [x] 0
- [ ] -1

Explanation: The parent receives the new child's PID and the child receives 0.

### Every process executes three unconditional successful fork rounds. How many processes exist in total at the end?

- [ ] 3
- [ ] 6
- [x] 8
- [ ] 9

Explanation: Each fork doubles the count: 2, 4, 8.

### Which transition is NOT possible in the usual process state diagram?

- [ ] Running to ready
- [ ] Running to blocked
- [x] Blocked to running
- [ ] Blocked to ready

Explanation: When the event ends, a blocked process goes to ready and waits for the scheduler. It never goes straight to running.

### What does the Linux man page say about how fork copies memory?

- [ ] It copies every page at once
- [x] Copy-on-write: pages are copied only when written to
- [ ] Parent and child share one memory space forever
- [ ] The child never gets its own memory

Explanation: The man page says parent and child run in separate memory spaces, and Linux defers the copying with copy-on-write. The main cost is copying page tables and creating a task structure.

### What is a zombie process?

- [ ] A process whose parent has ended
- [ ] A process stuck in an infinite loop
- [x] A terminated child whose wait status still needs collection
- [ ] A process using all the CPU

Explanation: A child whose parent ended first is an orphan.

## Diagram

```json
{ "kind": "graph", "caption": "Process states and the moves between them.", "nodes": [{ "id": "new", "label": "New", "x": 8, "y": 50 }, { "id": "ready", "label": "Ready", "x": 35, "y": 50 }, { "id": "running", "label": "Running", "x": 65, "y": 50 }, { "id": "blocked", "label": "Blocked", "x": 50, "y": 90 }, { "id": "done", "label": "Terminated", "x": 92, "y": 50 }], "edges": [{ "from": "new", "to": "ready", "label": "admitted" }, { "from": "ready", "to": "running", "label": "scheduled" }, { "from": "running", "to": "ready", "label": "turn over" }, { "from": "running", "to": "blocked", "label": "waits for I/O" }, { "from": "blocked", "to": "ready", "label": "I/O done" }, { "from": "running", "to": "done", "label": "exit" }] }
```

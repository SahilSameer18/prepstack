# OS Phase 3.2: interview depth, sources and verification

22 December 2026. Interview-depth research was completed before authoring changes. Technical self-check is complete; independent human review and publication remain pending. All 11 existing lessons and their 76 topics were read. Preserve the original simple English, identities, destinations and quiz answer positions. MAANG-level preparation is the minimum depth target, not a measured readiness score or hiring promise.

## Interview research before authoring

| ID | Source read | Date/context | Limited use |
| --- | --- | --- | --- |
| I1 | [Amazon official software-development interview topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics) | Undated; accessed 22 December 2026 | Lists OS; emphasizes applying fundamentals rather than memorizing detail. No exact OS question frequency or guaranteed syllabus. |
| I2 | [Microsoft official technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) | Undated; accessed 22 December 2026 | Role-dependent technical depth, testing and design trade-offs; not an OS-specific question list. |
| I3 | [Cisco intern campus candidate account](https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-for-summer-intern-2025/) | Updated 15 October 2025; title Summer Intern 2025; September event dates reported without a separate year | Reports real-time OS, process/thread differences, starvation, deadlock, critical sections and semaphores. Unverified first-person report. |
| I4 | [Wissen campus Java-developer candidate account](https://www.geeksforgeeks.org/interview-experiences/wissen-technology-interview-experience-on-campus-2022/) | Title identifies 2022; updated 23 July 2025 | Reports threads, paging, virtual memory, deadlock and mutual exclusion. Historical anecdote, not current employer policy. |
| I5 | [Microsoft SDE2 candidate account](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-sde-2-5/) | April 2024 interviews, 6.3 years experience, L62; updated 6 May 2024 | Reports ordered multi-thread work and thread safety alongside design discussion. Unverified anecdote. |
| I6 | [Flipkart SDE2 candidate account](https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-interview-experience-september-2026-selected) | September 2026 in title, 4.3 years experience; anonymous, publication shown only relatively | Reports concurrent allocation/booking scenarios and lock choices. Scope cue only; original exercises will be authored rather than copying its question wording. |

Official guidance and public candidate accounts are different evidence. This small qualitative sample cannot establish interview frequencies or represent all employers. Search-only excerpts, inaccessible pages and mirrored question banks are not used as fully read evidence. The technical answers use the primary sources recorded below, not candidate recollection. Placement and experienced/job-switching learners are treated equally; advanced follow-ups build on the same readable prerequisites.

## Coverage decision

Keep all 11 sections: they already form a coherent process → concurrency → memory → persistence → Linux sequence. Eight small missing topics fit within the existing four-to-eight-topics format; another section is not currently justified. Deepen existing explanations for descriptors/open-file descriptions, child reaping, bounded worker queues, TLB assumptions, NUMA locality and durable writes rather than creating duplicate lessons.

| Existing section | Existing topics | Proposed additions | Depth target |
| --- | --- | --- | --- |
| os-introduction | 7 | None; retain and correct existing coverage | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-processes | 7 | None; retain and correct existing coverage | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-threads | 7 | False sharing and cache locality | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-ipc | 6 | Non-blocking I/O and partial transfers; Readiness with select, poll and epoll | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-cpu-scheduling | 7 | Priority inversion and inheritance | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-synchronization | 7 | Atomics, memory ordering and futexes | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-deadlocks | 6 | None; retain and correct existing coverage | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-memory-management | 8 | None; retain and correct existing coverage | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-virtual-memory | 7 | Memory mappings, allocation and page-fault types | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-file-systems-disk | 8 | None; retain and correct existing coverage | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |
| os-linux-security-interview | 6 | Namespaces, cgroups and containers; Diagnosing CPU, memory and descriptor pressure | Accurate short explanation → mechanism/example → failure or diagnosis → original follow-up |

## Original-topic depth map

Every original topic remains required even when public interview reports are sparse. Definitions receive a correct example and distinction; scheduling/memory/deadlock topics also receive trace checks; Linux APIs receive named-platform execution where feasible.

| Section | Original topic | Required follow-up direction |
| --- | --- | --- |
| os-introduction | What an operating system does | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | User mode and kernel mode | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | System calls | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | System call against library function | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | Interrupts and traps | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | Types of operating systems | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-introduction | Kernel designs and booting | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Program against process | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Process states | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Process control block | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Context switch | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Creating processes with fork, exec and wait | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Zombie and orphan processes | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-processes | Copy-on-write | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Thread against process | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Why use threads | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | User threads, kernel threads and the models | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Linux threads | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Thread pools | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Thread safety and shared data | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-threads | Multithreading against multitasking | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Why processes need IPC, and the two models | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Shared memory against message passing | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Producer-consumer, the standard IPC example | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Pipes and named pipes (FIFO) | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Sockets and signals | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-ipc | Direct and indirect communication, blocking and non-blocking | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Criteria, preemption and the dispatcher | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | First come, first served (FCFS) and the convoy effect | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Shortest job first (SJF) and shortest remaining time first (SRTF) | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Round robin (RR) and the time quantum | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Priority scheduling, starvation and aging | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Multilevel queue and multilevel feedback queue | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-cpu-scheduling | Multiprocessor scheduling and Linux | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | Race condition | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | The critical section and its three requirements | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | Peterson's solution | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | Locks, mutex, spinlock and blocking locks | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | Semaphores | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | Monitors and condition variables | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-synchronization | The classic problems | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Deadlock and its four conditions | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Resource-allocation graph | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Prevention (break one condition) | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Avoidance and the Banker's algorithm | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Detection, recovery and ignoring the problem | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-deadlocks | Deadlock, starvation and livelock | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Logical and physical addresses, and the MMU | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Contiguous allocation (first, best and worst fit) | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Fragmentation and compaction | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Paging | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | The TLB and effective access time | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Multilevel page tables | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Segmentation, and how it compares with paging | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-memory-management | Swapping | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Virtual memory and demand paging | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Valid bit, page fault steps and their cost | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Copy-on-write | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | FIFO, LRU and optimal replacement | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Belady's anomaly | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Approximating LRU (second chance and clock) | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-virtual-memory | Thrashing and the working set | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Talking to devices: polling, interrupts and DMA | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | A hard disk and its access time | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Disk scheduling | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | RAID | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Files, directories and links | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Allocation methods and inodes | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Free space and caching | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-file-systems-disk | Crash consistency and journaling | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | Linux files and permissions | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | The shell, kernel space and user space | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | Security: threats and defences | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | Protection: rings, domains and the access matrix | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | Virtual machines and hypervisors | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |
| os-linux-security-interview | Cross-topic questions: where each answer lives | Explain the mechanism, identify a boundary/assumption, and apply it to a fresh small scenario. Final authored question and source checks are tracked with the current field version in CONTENT_REGISTER.json. |

## Primary technical sources

Relevant passages were re-read for the edited fields. These are technical references, not copied lesson text. Public candidate accounts select depth; primary references verify answers. Official slides were downloaded/extracted in ignored scratch storage and relevant slides read; slides are not redistributed. Unavailable web renderings of the OS-book PDFs/QNX/JEP page were not counted as reads; the available official PPTX files, Oracle guide and other references below were used instead.

| ID | Reference | Scope / version |
| --- | --- | --- |
| O-CPU | [4: process abstraction, states and context](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-API | [5: fork, exec, wait and buffering](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-MECHANISM | [6: privilege, traps, timer and context-switch model](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-SCHED | [7: workload assumptions, waiting/response and simple policies](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-MLFQ | [8: accounting, demotion and boosts](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-THREADS | [26: shared address spaces, stacks and interleaving model](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-LOCKS | [28: exclusion, hardware operations and futex-backed paths](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-CV | [30: predicate, mutex and while-loop reasoning](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-SEMA | [31: semaphore model and bounded-buffer protocol](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-BUGS | [32: deadlock conditions, ordering, recovery and livelock](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-FREE | [17: allocation policies and fragmentation](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-PAGING | [18: translation and page-table model](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-TLB | [19: misses, context switches and ASIDs](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-TABLES | [20: sparse/multilevel page tables and geometry](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-SEGMENT | [16: segment bounds and protection](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-POLICY | [22: replacement policies, OPT comparison and working sets](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-DEVICES | [36: programmed I/O, interrupts and DMA](https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-DISKS | [37: mechanical disk timing and scheduling assumptions](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-RAID | [38: parity/mirror capacity and failure limits](https://pages.cs.wisc.edu/~remzi/OSTEP/file-raid.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-FILES | [39: links, descriptors and file API](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-FS | [40: inode, allocation and bitmap models](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-JOURNAL | [42: ordered logging, commit and crash-consistency limits](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| O-SECURITY | [53: OS security/protection and defense in depth](https://pages.cs.wisc.edu/~remzi/OSTEP/security-intro.pdf) | OSTEP 1.10; relevant passages re-read 22 December 2026 |
| M-SYSCALL | [Architecture-specific ABI tables; x86-64 registers](https://man7.org/linux/man-pages/man2/syscall.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-FORK | [Return values, private/shared memory and multi-threaded child restrictions](https://man7.org/linux/man-pages/man2/fork.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-EXEC | [Image replacement, preserved descriptors and set-user-ID exceptions](https://man7.org/linux/man-pages/man2/execve.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-WAIT | [PID return, wait status, WNOWAIT and zombie policy](https://man7.org/linux/man-pages/man2/waitpid.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-THREADS | [Shared/per-thread state, getpid and glibc NPTL context](https://man7.org/linux/man-pages/man7/pthreads.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-PIPE | [Capacity controls, PIPE_BUF, EOF, EAGAIN and partial writes](https://man7.org/linux/man-pages/man7/pipe.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-READ | [Short read, EOF and error semantics](https://man7.org/linux/man-pages/man2/read.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-WRITE | [Partial writes, accepted bytes and error handling](https://man7.org/linux/man-pages/man2/write.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-UNIX | [AF_UNIX addresses and descriptor passing](https://man7.org/linux/man-pages/man7/unix.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-SHM | [Shared-object lifecycle, ftruncate and mmap](https://man7.org/linux/man-pages/man7/shm_overview.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-SIGNAL | [Dispositions, masks, coalescing and queued real-time values](https://man7.org/linux/man-pages/man7/signal.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-EPOLL | [Level/edge triggering and draining non-blocking descriptors](https://man7.org/linux/man-pages/man7/epoll.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-MMAP | [Anonymous/file-backed, private/shared mappings](https://man7.org/linux/man-pages/man2/mmap.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-USAGE | [Minor/major faults and measurement limits](https://man7.org/linux/man-pages/man2/getrusage.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-OPEN | [Open file descriptions, inherited/dup offsets and EMFILE](https://man7.org/linux/man-pages/man2/open.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-FSYNC | [File and containing-directory persistence; errors](https://man7.org/linux/man-pages/man2/fsync.2.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-FUTEX | [Compare/wait/wake building block; user-space fast paths](https://man7.org/linux/man-pages/man7/futex.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-SCHED | [Scheduling-policy APIs and distinct real-time/deadline rules](https://man7.org/linux/man-pages/man7/sched.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-PATH | [Directory traversal/search and credential checks](https://man7.org/linux/man-pages/man7/path_resolution.7.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-STATUS | [Owned-process virtual/resident counters; snapshot limits](https://man7.org/linux/man-pages/man5/proc_pid_status.5.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-MALLOC | [Allocator versus mappings and failure behavior](https://man7.org/linux/man-pages/man3/malloc.3.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| M-SHADOW | [Restricted password-record access](https://man7.org/linux/man-pages/man5/shadow.5.html) | Linux man-pages pages accessed 22 December 2026; applicable API/version qualifications retained |
| K-EEVDF | [Fair-class transition starting in Linux 6.6, eligibility and virtual deadlines](https://docs.kernel.org/scheduler/sched-eevdf.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| K-PI | [Priority inheritance is a supported mutex protocol, not every spinlock](https://docs.kernel.org/locking/rt-mutex.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| K-SHARING | [Cache-line coherence, layout and measurement limits](https://docs.kernel.org/kernel-hacking/false-sharing.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| K-NUMA | [CPU locality versus memory-node policy](https://docs.kernel.org/admin-guide/mm/numa_memory_policy.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| K-CGROUP | [cpu.max, memory.max, resource scope and OOM qualifications](https://docs.kernel.org/admin-guide/cgroup-v2.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| K-JOURNAL | [Metadata journaling and mode-specific data guarantees](https://docs.kernel.org/filesystems/ext4/journal.html) | Linux kernel documentation, relevant sections accessed 22 December 2026; not a claim that the test VM implements every newest feature |
| OSC2 | [Services and kernel structure, slides 25–46](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch2.pptx) | Operating System Concepts 10th-edition official slides; downloaded/extracted locally, relevant slides read, not redistributed |
| OSC8 | [Conditions, safe/unsafe states and Banker, slides 16–30](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch8.pptx) | Operating System Concepts 10th-edition official slides; downloaded/extracted locally, relevant slides read, not redistributed |
| OSC17 | [Least privilege, domains, rings and access matrix](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch17.pptx) | Operating System Concepts 10th-edition official slides; downloaded/extracted locally, relevant slides read, not redistributed |
| OSC18 | [Hypervisor classification and OS-level containment](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch18.pptx) | Operating System Concepts 10th-edition official slides; downloaded/extracted locally, relevant slides read, not redistributed |
| C11 | [5.1.2.4 data races; 7.17.3 ordering; 7.17.7 atomic operations](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) | WG14 N1570 C11 committee draft, 12 April 2011; C11 examples compiled with explicit -std=c11 |
| JAVA | [Platform versus runtime-managed virtual threads; conceptual contrast only](https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html) | Oracle Java 25 guide; not execution evidence or a claim about every Java version |
| BANKER | [Declared maximum needs and safe lending/completion idea; translated conceptual reading](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD108.html) | Dijkstra EWD108 author archive, original Dutch text; numerical multi-resource fixture checked separately |
| NAMESPACE | [Namespace resource views and /proc namespace handles](https://man7.org/linux/man-pages/man7/namespaces.7.html) | Linux man-pages, accessed 22 December 2026 |

## Versioned follow-up and coverage map

All original topics remain; new topic IDs take no historical alias. Follow-ups are original PrepStack questions. Source/self-review checks bind the full current field, including each answer, in CONTENT_REGISTER.json. Placement learners start with the explanation/example; experienced learners also defend assumptions and failure cases.

| Assigned ID | Original follow-up | Primary reference IDs |
| --- | --- | --- |
| os-introduction/what-an-operating-system-does | Is the kernel executing every instant the machine is on? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/user-mode-and-kernel-mode | Does running as root put all your instructions in kernel mode? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/system-calls | Does a system call always switch to another process? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/system-call-against-library-function | Can one library call cause no immediate write system call? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/interrupts-and-traps | Must an interrupt handler schedule a different task? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/types-of-operating-systems | Does real-time mean merely running faster on average? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-introduction/kernel-designs-and-booting | Does a smaller privileged core prove the system will be faster? | OSC2, O-MECHANISM, M-SYSCALL, M-SCHED |
| os-processes/program-against-process | Can one executable file correspond to several running processes? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/process-states | Does a completed I/O guarantee the task runs immediately? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/process-control-block | Does task_struct contain the entire program as one embedded object? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/context-switch | Why can a task switch be costly beyond saving registers? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/creating-processes-with-fork-exec-and-wait | What does a successful exec return to the old program? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/zombie-and-orphan-processes | Can you remove a zombie by asking it to execute cleanup code? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-processes/copy-on-write | Does a COW test prove exactly how many physical pages Linux copied? | O-API, M-FORK, M-EXEC, M-WAIT, O-CPU |
| os-threads/thread-against-process | Can another thread access a local variable on your stack? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/why-use-threads | When can adding workers make response times worse? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/user-threads-kernel-threads-and-the-models | Does a language calling something a thread settle its kernel mapping? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/linux-threads | Are getpid, gettid and pthread_self interchangeable? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/thread-pools | Does a four-worker pool bound the memory used by queued requests? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/thread-safety-and-shared-data | Does seeing the expected counter value prove the program is race-free? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-threads/false-sharing-and-cache-locality | Can a race-free program still suffer false sharing? | K-SHARING, K-NUMA |
| os-threads/multithreading-against-multitasking | Can processes deliberately share memory? | O-THREADS, M-THREADS, C11, JAVA, K-SHARING |
| os-ipc/why-processes-need-ipc-and-the-two-models | Does having a message channel eliminate protocol design? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/shared-memory-against-message-passing | Does a shared mapping automatically serialize two writers? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/producer-consumer-the-standard-ipc-example | Why can a four-slot ring hold only three items here? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/pipes-and-named-pipes-fifo | Is pipe capacity the same as PIPE_BUF? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/sockets-and-signals | Can ordinary signals safely count every occurrence of an event? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/direct-and-indirect-communication-blocking-and-non-blocking | Does a blocking send prove the receiver completed the business action? | M-PIPE, M-SHM, M-UNIX, M-SIGNAL, M-READ, M-WRITE, M-EPOLL, O-SEMA |
| os-ipc/non-blocking-i-o-and-partial-transfers | If write returns a positive count smaller than the buffer, what is retried? | M-READ, M-WRITE, M-PIPE |
| os-ipc/readiness-with-select-poll-and-epoll | Does one epoll event mean one complete request arrived? | M-EPOLL, M-READ, M-WRITE |
| os-cpu-scheduling/criteria-preemption-and-the-dispatcher | Can waiting time always be computed as turnaround minus CPU burst? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/first-come-first-served-fcfs-and-the-convoy-effect | What assumptions let FCFS avoid starvation of a queued job? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/shortest-job-first-sjf-and-shortest-remaining-time-first-srtf | Can a real scheduler know an arbitrary program's next burst exactly? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/round-robin-rr-and-the-time-quantum | Does the round-robin waiting bound include switch costs and priority interference? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/priority-scheduling-starvation-and-aging | Does increasing priority create CPU capacity? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/priority-inversion-and-inheritance | Does aging solve the same problem as inheritance? | K-PI, M-SCHED |
| os-cpu-scheduling/multilevel-queue-and-multilevel-feedback-queue | Why count total time allowance across repeated yields in MLFQ? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-cpu-scheduling/multiprocessor-scheduling-and-linux | Does Linux EEVDF describe every scheduling class? | O-SCHED, O-MLFQ, K-EEVDF, M-SCHED, K-PI, K-NUMA |
| os-synchronization/race-condition | Are the 20 interleavings equally likely real executions? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/the-critical-section-and-its-three-requirements | Does mutual exclusion imply fairness? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/peterson-s-solution | Are atomic reads and writes alone enough for textbook Peterson reasoning? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/atomics-memory-ordering-and-futexes | Does an atomic counter make a check-then-update across two fields safe? | C11, M-FUTEX, O-LOCKS |
| os-synchronization/locks-mutex-spinlock-and-blocking-locks | When is spinning particularly wasteful? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/semaphores | Can a semaphore signal be issued by a different thread? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/monitors-and-condition-variables | Does signaling a condition store an item for a future waiter? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-synchronization/the-classic-problems | Does breaking the philosophers' wait cycle prove nobody can starve? | O-LOCKS, O-CV, O-SEMA, C11, M-FUTEX, K-PI, OSC8 |
| os-deadlocks/deadlock-and-its-four-conditions | Does the whole machine have to stop for a deadlock to exist? | OSC8, O-BUGS, BANKER |
| os-deadlocks/resource-allocation-graph | Why is a cycle inconclusive with multiple resource instances? | OSC8, O-BUGS, BANKER |
| os-deadlocks/prevention-break-one-condition | Can nested callbacks break a global lock-order rule? | OSC8, O-BUGS, BANKER |
| os-deadlocks/avoidance-and-the-banker-s-algorithm | Why does the Banker require maximum claims? | OSC8, O-BUGS, BANKER |
| os-deadlocks/detection-recovery-and-ignoring-the-problem | Why is killing an arbitrary lock holder risky? | OSC8, O-BUGS, BANKER |
| os-deadlocks/deadlock-starvation-and-livelock | Can randomized retry be advertised as guaranteed fairness? | OSC8, O-BUGS, BANKER |
| os-memory-management/logical-and-physical-addresses-and-the-mmu | Is the same virtual address necessarily the same physical location in two processes? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/contiguous-allocation-first-best-and-worst-fit | Why does one successful best-fit example not establish a universal winner? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/fragmentation-and-compaction | Does half a page of average waste hold for every workload? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/paging | Does base-page allocation eliminate fragmentation for huge pages? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/the-tlb-and-effective-access-time | Is a TLB miss the same as a page fault? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/multilevel-page-tables | Does a multilevel table allocate all lower-level tables immediately? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/segmentation-and-how-it-compares-with-paging | Does a modern segmentation fault prove hardware used textbook segmentation? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-memory-management/swapping | Does Linux swap necessarily move a whole process? | O-PAGING, O-FREE, O-TLB, O-TABLES, O-SEGMENT, M-MMAP |
| os-virtual-memory/virtual-memory-and-demand-paging | Does every nonresident virtual page already occupy swap space? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/valid-bit-page-fault-steps-and-their-cost | Can a page fault finish without reading storage? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/copy-on-write | Does fork make all mappings private COW mappings? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/memory-mappings-allocation-and-page-fault-types | Can a process have a large virtual size and modest resident memory? | M-MMAP, M-MALLOC, M-USAGE |
| os-virtual-memory/fifo-lru-and-optimal-replacement | Why is OPT useful even though a real general scheduler cannot know future references? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/belady-s-anomaly | Must a larger LRU cache give strictly fewer misses? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/approximating-lru-second-chance-and-clock | Does a reference bit record exact recency order? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-virtual-memory/thrashing-and-the-working-set | Is low CPU utilization enough to diagnose thrashing? | O-POLICY, M-MMAP, M-USAGE, M-FORK, M-MALLOC |
| os-file-systems-disk/talking-to-devices-polling-interrupts-and-dma | Is DMA completely free of CPU work? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/a-hard-disk-and-its-access-time | Do rotational-latency formulas apply to an SSD? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/disk-scheduling | Can two SCAN totals differ without either calculation being wrong? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/raid | Do two failed disks always destroy two mirrored pairs? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/files-directories-and-links | Can an open file still be read after its last pathname is removed? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/allocation-methods-and-inodes | Is the indirect-block overhead included in the file's data byte count? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/free-space-and-caching | Does fsync on a file automatically persist its new directory name? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-file-systems-disk/crash-consistency-and-journaling | Does filesystem journaling prove the latest application write survived? | O-FILES, O-DEVICES, O-DISKS, O-RAID, O-FS, O-JOURNAL, M-OPEN, M-FSYNC, K-JOURNAL |
| os-linux-security-interview/linux-files-and-permissions | What does execute permission mean on a directory? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/the-shell-kernel-space-and-user-space | Why is cd normally a shell built-in? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/security-threats-and-defences | Should the unsafe strcpy overflow be run to verify the arithmetic? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/protection-rings-domains-and-the-access-matrix | Does successful authentication grant access to every file? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/virtual-machines-and-hypervisors | Does a container provide a different Linux kernel from its host? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/namespaces-cgroups-and-containers | Does a separate PID namespace limit CPU use? | NAMESPACE, K-CGROUP, OSC18 |
| os-linux-security-interview/diagnosing-cpu-memory-and-descriptor-pressure | Why can open fail while disk space is still available? | M-STATUS, M-OPEN, K-CGROUP |
| os-linux-security-interview/cross-topic-questions-where-each-answer-lives | What turns a memorized definition into a useful interview explanation? | OSC17, OSC18, O-SECURITY, M-PATH, M-EXEC, M-SHADOW, M-STATUS, M-OPEN, K-CGROUP |

## Executed checks and limits

`python docs/content/checks/os-check.py` passed 4,828 assertions across the retained examples and 200 fresh model scenarios (seed 320022). The SRTF oracle exhaustively explores runnable choices in small CPU-only states; replacement compares OPT with exhaustive victim choices; Banker decisions are compared with completion permutations. Model enumeration is not a probability distribution or Linux scheduler implementation.

`python3 docs/content/checks/os-linux-check.py` passed 64 Linux/C checks. The test compiles the exact fenced fork/exec/wait example and its exec-error branch, plus the small C11/POSIX fixture with -Wall -Wextra -Werror. It checks shared stack accessibility, PID/TID, errno, atomics, semaphore count/protocol and a futex syscall trace; then checks private fork writes/reaping, variable pipe capacity, partial I/O, level/edge epoll, UNIX socket pairs, descriptor offsets/unlink, mappings, minor faults, fsync calls, umask/unprivileged reads, child-only descriptor exhaustion, /proc and a child-only hostname namespace. Outputs are saved beside the checkers.

This is real Linux under WSL 2, not native hardware or glibc NPTL: Alpine uses musl. Observed page size/pipe capacity/fault delta are not constants. Cgroup membership is read only; limits/OOM are documentary, not induced. The priority-inheritance check verifies the mutex attribute, not a real-time scheduling guarantee. fsync success and journal reasoning do not constitute power-loss recovery testing. No unsafe overflow, racy C, kernel-module load, host-limit change, storage fault, OOM kill, native-cache benchmark or production action ran. Finite successful executions do not prove all concurrency behavior.

WSL had no installed distributions. A checksum-verified official Alpine 3.25.1 mini-root image was imported as PrepStackOSCheck, stored under .tmp/phase32/runtime/alpine. Test-only free compiler/Python/inspection tools and Linux headers are inside that distribution; application dependencies and .env are unchanged. Initial native compilation identified missing Linux headers; the final run passed after adding them. The named distribution is retained for later Linux checks; shut down only it with `wsl --terminate PrepStackOSCheck`. No distribution/data was unregistered or deleted.

Current Linux sched(7) introductory wording still refers to CFS; the more specific kernel EEVDF document is used for the qualified fair-class transition. Real-time/deadline policies are separate. Classical whole-process swapping, Linux page swap, TLB misses, present bits and minor/major faults are distinguished. Source checks and finite tests do not mark independent human review as passed.

## Integration and preservation results

The strict schema/governance check passes for all 64 sections/442 topics and 745 current field/section checks. All 53 non-OS source snapshots match the pre-batch register, all 76 original OS topics and 55 quiz answer positions remain, and all 434 prior catalog records/aliases remain unchanged. Fourteen invalid-register mutations were rejected. No extra section was needed; each lesson still satisfies the supported four-to-eight-topic format. The final diff retains historical lastChecked dates and no independent-review state is promoted.

Full server 1,240 tests/235 suites and client 224 tests/18 files passed. All eleven OS Chrome lesson journeys passed, covering all 84 headings, all 55 correct quiz choices and 44 section/viewport combinations at 320, 390, 768 and 1366 pixels. No page/paragraph horizontal overflow or captured page JavaScript error was observed. Phone/desktop virtual-memory screenshots were inspected. Lint, production build, 101 prerendered pages and SEO checks (91 indexable, zero SEO warnings) passed; the existing Vite large-chunk advisory remains. This is local Chrome/emulated viewport verification, not a physical-device or Safari/Firefox claim.

The three planner acceptance snapshots now reflect the current content-derived 12,211-minute syllabus. Planned totals for 12/8/6 weeks are 8,823/6,023/4,533 minutes, with 41/83/108 items explicitly left out. Capacity, fairness, subject coverage and no-loss assertions remain; no scheduling implementation or learner history changed. See [actual verification](../../../TESTING.md#phase-32-operating-systems).

## Knowledge re-sync after the OS batch

Owner requirement: refresh Knowledge after each verified subject batch. The existing v2 manifest was rebuilt to 639 chunks; all 631 previous IDs remain. SEO copies were regenerated. New topic identities and a reordered lesson do not steal old aliases. The permanent disposable ingestion regression passes for both OS and DBMS: refresh stale text and a missing addition, verify stored text/count/corpus version, then replay with zero embedding calls. Synthetic embeddings validate ingestion behavior, not semantic search quality.

From `server/`, local artifact commands are:

```powershell
npm run build:knowledge-manifest
npm run build:seo-content
```

After required independent review and explicit release approval, use the backed-up approved notes version and release database:

```powershell
npm run seed:notes
npm run seed:knowledge -- --dry-run
npm run seed:knowledge
```

Review dry-run counts before paid/provider ingestion, complete the full incremental run, then verify stored model/chunk count, corpus/cache version and representative OS retrieval/Ask citations against the approved notes. Do not announce live synchronization before notes and vectors agree. No live seed, paid embeddings, production retrieval benchmark or deployment ran in this batch. The publication/review gate is unchanged.

## Re-running the Linux examples

In the named test distribution, use the repository root and run `python3 docs/content/checks/os-linux-check.py`. It requires Python, a C11 compiler, Linux API headers, strace and unshare; the permission fixture uses a root test parent solely to launch an unprivileged owned child. Application code must not adopt that privilege requirement. The image was obtained from the official Alpine download path and its SHA-256 matched `b1382140c8e6c1b83d2aa7a1e2f1ea96d049110e9e75f79ea64af63ec0fa5a53`. Microsoft documents custom WSL imports at https://learn.microsoft.com/en-us/windows/wsl/use-custom-distro . The distribution uses about 328 MiB of installed test packages, with no application dependency changes. Guest scratch data is retained for inspection. `wsl --terminate PrepStackOSCheck` stops this distribution without deleting it or touching other distributions.

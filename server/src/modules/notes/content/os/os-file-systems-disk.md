---
id: os-file-systems-disk
title: File Systems, I/O and Disk Scheduling
lastChecked: 2026-11-12
next: os-linux-security-interview
roadmapSteps: devops-cloud:linux-command-line
---

<!-- Published 13 Nov 2026 WITHOUT an outside reader (none has agreed yet; see docs/content/SOURCES.md). lastChecked is the date the author checked this section against its sources, and AI reviewers read it (two for accuracy, one for plain words); no second person did. Written from docs/content/source-notes/os-oops-phase1.md and os-drafts.md. Numbers computed by docs/content/checks/os-check.py. Claims: docs/content/SOURCES.md. -->

<!-- Phase 3.2 technical checking, 22 December 2026. Independent human review/release remain pending. Sources/checks: docs/content/source-notes/os-phase32.md. Historical lastChecked is retained. -->

<!-- Applied-depth follow-up: worked cases and practice ladders; sources/checks in docs/content/source-notes/phase3-applied-depth.md. Independent review/publication remain pending. -->

## Overview

A computer keeps files on a disk, and a disk is slow compared with the CPU (the processor). This section covers how the operating system (the main software of the computer) talks to devices, how a hard disk spends its time, the order of disk requests, RAID (using several disks together), and how files, inodes (the record that describes one file) and a journal (a log of changes written before the real change) are organised. Example numbers are made up unless a source is named.

After this section you can compute disk access time, count head movement for FCFS, SSTF and SCAN, find the space RAID gives, and explain hard and soft links and journaling.

## Topic: Talking to devices: polling, interrupts and DMA

**Definition:** Polling (the CPU keeps asking a device "are you done?") is simple but wastes CPU time while the device is slow. An interrupt (the device sends a signal, and the CPU jumps to a small routine called the interrupt handler) lets the CPU run other work meanwhile. DMA (direct memory access: hardware transfers data between a device and memory after software sets it up) takes the copying away from the CPU.

**Why:** Copying a big block by the CPU itself keeps it busy with a boring job. DMA frees it.

**Example:** Assume a toy disk read takes 9 ms. With polling, the CPU spins for those 9 ms. With an interrupt, the system runs another process meanwhile. With DMA, the 4 KiB block is also copied without the CPU (copying by the CPU itself is called programmed I/O).

**Failure:** "Interrupts are always better." For a very fast device, the interrupt costs more than a short wait, and a flood of interrupts can leave the system busy but making no progress (livelock).

Follow-up question: Is DMA completely free of CPU work?

Answer: No. Software sets up operations, handles completion/errors and manages relevant memory/coherence rules. It avoids the CPU copying each byte itself.

## Topic: A hard disk and its access time

**Definition:** A hard disk spins platters (round plates coated to hold data) under a read-write head on a moving arm. Data sits on tracks (rings), cut into sectors (small fixed-size pieces of a track); the disk reads and writes in blocks (such as 4 KiB). Time for one request = seek time (moving the arm to the right track) + rotational latency (waiting for the right spot to spin under the head) + transfer time (reading the bytes).

**Why:** Seek and rotation involve moving parts and are hundreds of times slower than the transfer of one small block (about 300 times in the example below). This is why the order of requests matters and why sequential reading (blocks that follow each other) is far faster than random reading (blocks spread around).

**Example:** A 7200 RPM disk (rotations per minute) makes one turn in 60 / 7200 = 8.33 ms, so assuming uniformly distributed rotational positions, the average wait is half a turn, 4.17 ms. With an average seek of 5 ms, and a transfer of 4 KiB at 1 Gbit/s taking about 0.03 ms, the total is 5 + 4.17 + 0.03, about 9.2 ms (the slide adds 0.1 ms controller overhead: 9.3 ms).

**Failure:** Counting only the transfer time. An SSD (a flash drive with no moving parts) has no seek or rotation, so these formulas are for hard disks.

Follow-up question: Do rotational-latency formulas apply to an SSD?

Answer: No. SSDs have different devices and costs; the mechanical disk model is explicitly scoped.

## Topic: Disk scheduling

**Definition:** When many requests wait, the operating system picks an order to reduce arm movement. The measure is total tracks crossed. Our explicit scheduling fixture: tracks 0 to 199, head at 53, queue 98 183 37 122 14 124 65 67.

**Why:** Fewer tracks crossed means less seek time.

**Example:**
- FCFS (first come, first served): 53 to 98 (45), 183 (85), 37 (146), 122 (85), 14 (108), 124 (110), 65 (59), 67 (2) = 640.
- SSTF (shortest seek time first, always the nearest request): 65, 67, 37, 14, 98, 122, 124, 183 = 236.
- SCAN (the elevator: sweep one way to the end of the disk, then back). Toward 0 first: 53 to 0 (53), then 0 to 183 (183) = 236. Toward 199 first: 53 to 199 (146), then back to 14 (185) = 331.
- LOOK (SCAN that turns around at the last request, not the disk end; a common variant not in our course slides). Toward 0 first: 53 to 14 (39), then 14 to 183 (169) = 208.

The course slide shows 208 for SCAN, but that is really this turn-at-the-last-request version; the full sweep to track 0 gives 236. Interview answer: SCAN 236 toward 0, 331 toward 199. C-SCAN and C-LOOK sweep one way only and jump back instead of reversing. For the same queue, going toward track 199 first: C-SCAN moves 382 in total (including the jump back to track 0), LOOK moves 299 and C-LOOK moves 322 (including its jump). LOOK and C-LOOK are common variants that our course slides do not cover.

**Failure:** SSTF can starve (keep ignoring) far requests when near ones keep arriving; SCAN greatly reduces that, though the slides say starvation is still possible. Totals depend on the start direction, so always say which.

Follow-up question: Can two SCAN totals differ without either calculation being wrong?

Answer: Yes. Initial direction, endpoint travel, stop condition and whether wrap travel counts must all be stated.

## Topic: RAID

**Definition:** RAID (redundant array of inexpensive disks) joins several disks to look like one. RAID 0 (striping) splits blocks across disks and stores no copies. RAID 1 (mirroring) keeps two copies of every block. RAID 5 stores data plus parity (a check value made by XOR, which gives 1 when the number of 1s is odd), spread across all disks.

**Why:** RAID 0 gives speed and full space. RAID 1 and RAID 5 survive one failed disk.

**Example:** Four disks of 1 TiB each. RAID 0: 4 TiB. Two independent two-disk RAID 1 mirror pairs: 2 TiB total usable across two volumes. A single four-way mirror would instead hold 1 TiB. RAID 5: 3 TiB, one disk's worth holds parity. Parity example: data bits 0 0 1 1 give parity 0; if the third disk dies, the rest must still have an even count of 1s, so the lost bit is 1.

**Failure:** Saying RAID always stores copies. RAID 0 keeps none, and one failed disk loses everything. RAID is not a backup.

Follow-up question: Do two failed disks always destroy two mirrored pairs?

Answer: It depends which disks fail. Two failures in one pair can lose that pair; one failure in each pair can leave both volumes available. RAID is still not a backup.

## Topic: Files, directories and links

**Definition:** A file is a named stream of bytes. A directory (folder) is a file holding (name, inode number) pairs. A path (like /home/a/notes.txt) names a file by walking directories. A hard link is a second name for the same inode. A soft link (symbolic link) is a small file that holds a path to another name.

**Why:** The inode keeps a link count (how many names point to it). Unlink removes a name. Storage can be reclaimed only when the last hard link and remaining open references are gone; an open descriptor can still use an unlinked file.

**Example:** `ln a b` makes b a hard link: both names show the same inode, the count is 2, and after `rm a` the data is still reachable as b. `ln -s a c` makes c a soft link. After `rm a`, c still exists but points to nothing (a dangling link). Opening a file returns a file descriptor (a small number per process) that leads to the open-file table, which holds the current position in the file (the offset). On Linux, dup and inherited fork descriptors can share one open file description and its offset; a separate open creates a separate description. A descriptor is not an inode or a filename.

**Failure:** Hard links cannot point to a directory or to a file on another file system (inode numbers are unique only inside one). A soft link can, but it can dangle.

Follow-up question: Can an open file still be read after its last pathname is removed?

Answer: Yes. Its open reference can keep it usable. Storage reclamation waits for the relevant links and references to disappear.

## Topic: Allocation methods and inodes

**Definition:** Allocation is how the file system chooses disk blocks for a file. Contiguous: one run of neighbouring blocks, so only the start and length are stored. Linked: each block holds the number of the next block (FAT, the file allocation table, moves these pointers into one table at the start of the disk). Indexed: an index block, or the inode itself, lists all the file's blocks.

**Why:** Contiguous is fast but suffers external fragmentation (free space split in pieces too small to use). Linked has no such waste but is slow for random access (jumping straight to any part of a file): to find block 5 you must follow the pointers through the blocks before it. Indexed gives direct access.

**Example:** One layout (not every file system): an inode with 12 direct pointers, 1 single, 1 double and 1 triple indirect pointer (a pointer to a block of pointers), with 4 KiB blocks and 4-byte pointers, so one block holds 4096 / 4 = 1,024 pointers. Direct: 12 x 4 KiB = 48 KiB. Single indirect adds 4 MiB, double 4 GiB, triple 4 TiB. By the pointers alone the largest file is about 4.0 TiB (real limits also depend on the size field). A 100 KiB file needs 25 blocks: 12 direct, 13 via the single indirect block.

**Failure:** Calling this every file system's layout. ext4 and XFS use extents (a start plus a length).

Follow-up question: Is the indirect-block overhead included in the file's data byte count?

Answer: No. Data capacity and metadata blocks are different costs; the pointer layout and filesystem limits must be specified.

## Topic: Free space and caching

**Definition:** A bitmap uses one bit per block to say free or used. A free list links the free blocks. A cache keeps recently used disk blocks in memory.

**Why:** Allocation must find free blocks fast. Caching avoids slow repeat reads.

**Example:** A 1 TiB disk with 4 KiB blocks has 2^40 / 2^12 = 2^28 blocks, so the bitmap has 2^28 bits = 2^25 bytes = 32 MiB.

**Failure:** A cache holds writes in memory before they reach the disk, so a crash can lose recent writes unless the application follows its durability protocol. Linux fsync requests persistence of file data and associated metadata; check its errors. A newly created or renamed name can also need fsync on the containing directory. Filesystem/storage guarantees still matter, and this is not a backup.

Follow-up question: Does fsync on a file automatically persist its new directory name?

Answer: Not necessarily on Linux. A durability protocol can also require syncing its containing directory and checking errors.

## Topic: Crash consistency and journaling

**Definition:** A file system can be left inconsistent (its records disagree) if the machine crashes in the middle of an update. A journal is a note written before the real change; after a crash, the system reads the note and finishes or skips the change.

**Why:** Appending one block needs three writes: the inode, the bitmap and the data. If only the bitmap is written, the block is marked used but no file owns it (a leak). If only the inode is written, it points to a block the bitmap calls free. The older repair tool, fsck, scans the whole disk after a crash, which is slow.

**Example:** Journal steps: (1) write the transaction (one group of changes treated as a single unit: begin mark, new inode, new bitmap, data) to the journal; (2) write the end mark (commit); (3) copy the changes to their real places (checkpoint). After a crash, committed transactions are replayed (redo logging); uncommitted ones are skipped. Metadata-only journaling records structures such as inodes and bitmaps rather than all file data. Guarantees depend on filesystem/mode: ordered data-before-metadata and writeback modes differ. A journal does not universally preserve the latest file contents.

Worked case — replace a saved configuration without confusing atomicity and durability.
Assume Linux, an existing destination and a temporary file in the same directory/filesystem. Write the complete new contents, checking for short writes and errors. Synchronize the temporary file; if that fails, do not report success. Rename it over the destination, then synchronize the containing directory and check that result too. File contents and the directory's name update are separate persistence concerns. Exact guarantees still depend on filesystem, storage and failure behavior.
Trace the boundaries: before rename, new opens of the destination see the old name's file. After a successful replacement, new opens resolve to the new file; a reader holding the old descriptor can still read the old object. A crash before successful persistence steps does not justify promising the new version survived. A failure after rename may require reporting an uncertain durability outcome even though the visible name already changed.
Check your reasoning: a journal alone is not proof of latest-content durability, and file fsync alone does not establish directory-entry persistence. Never implement replacement as deleting the only old copy first.
Experienced follow-up: state whether existing readers must switch versions, how errors are surfaced and how startup validates a recovered configuration. A process-crash demonstration or an ordering model is not a power-loss test.

Practice ladder — try before checking.
Prompt: A program writes a replacement file and renames it. Has it proved crash durability?
Check: No. Separate an atomic name change from persistence. Check writes, flush results, file and directory synchronization and filesystem/storage guarantees.
Change the requirement: A journal can preserve metadata consistency while recent application data is lost. Tests of process termination do not establish power-loss safety.

**Failure:** "A journal prevents data loss." It keeps the file system consistent; the last few seconds of writes can still be lost. The end mark must come last, or a half-written transaction would look complete.

Follow-up question: Does filesystem journaling prove the latest application write survived?

Answer: No. Journal mode, ordering, flush completion and storage guarantees matter; consistency and application-level durability are different.

## Questions

### Compare polling, interrupts and DMA.

Polling keeps the CPU asking the device. An interrupt lets the CPU do other work until the device signals. DMA also copies the data without the CPU.

### Compare FCFS, SSTF and SCAN on a queue.

Using head 53 and queue 98 183 37 122 14 124 65 67 on tracks 0 to 199: FCFS crosses 640 tracks, SSTF 236, SCAN 236 going toward 0 first or 331 going toward 199 first. SSTF can starve far requests; SCAN sweeps both ways and so greatly reduces this, though the slides say starvation is still possible.

### What is the difference between a hard link and a soft link?

A hard link is another name for the same inode. After the last name is removed, open references can still keep the file available until they close. A soft link is a small file holding a path, so it breaks if the target is removed.

### How does the OS find a file's blocks?

Through the inode: 12 direct pointers reach the first 48 KiB, a single indirect pointer adds 4 MiB, and double and triple indirect pointers reach more.

### How does journaling help after a crash?

Each change is first written to a log. After a crash, committed entries are replayed and unfinished ones ignored, under the filesystem's recovery rules. A journal does not prove every application write survived or that repair is never necessary.

## Mistakes

- Saying RAID always stores copies. RAID 0 stores none.
- Quoting a disk scheduling total without saying which way the head moves first.

## Quiz

### Head at 53, queue 98 183 37 122 14 124 65 67. How many tracks does FCFS cross?

- [ ] 236
- [ ] 331
- [x] 640
- [ ] 299

Explanation: 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640.

### Four disks of 1 TiB each in RAID 5 give how much usable space?

- [ ] 4 TiB
- [ ] 2 TiB
- [x] 3 TiB
- [ ] 1 TiB

Explanation: One disk's worth holds parity: (4 - 1) x 1 TiB = 3 TiB.

### An inode has 12 direct pointers, 4 KiB blocks and 4-byte pointers. How much data do the direct pointers reach?

- [ ] 12 KiB
- [x] 48 KiB
- [ ] 4 MiB
- [ ] 4 GiB

Explanation: 12 x 4 KiB = 48 KiB.

### After `rm a`, which link still works if `b` is a hard link and `c` is a soft link to `a`?

- [ ] c only
- [x] b only
- [ ] Both
- [ ] Neither

Explanation: The hard link b keeps the inode alive. The soft link c holds the path "a", which no longer exists.

### In journaling, why is the commit (end) mark written after the other blocks of the transaction?

- [ ] To make the journal smaller
- [x] So a half-written transaction never looks complete
- [ ] Because data must come last on the disk
- [ ] To avoid using the bitmap

Explanation: If the end mark reached the disk first, recovery could replay a transaction with a garbage block.

## Diagram

```json
{ "kind": "flow", "caption": "Journaling an update: log it, commit it, then copy it to its real place.", "steps": [{ "label": "Write begin mark, inode, bitmap and data to the journal" }, { "label": "Write the end (commit) mark" }, { "label": "Checkpoint: copy changes to their real places" }, { "label": "After a crash: replay committed entries" }] }
```

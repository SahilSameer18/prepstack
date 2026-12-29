# PrepStack LLD Foundations — Java 21

Original learning examples, version 1.0.0. These examples accompany the first six guides.
This is not the complete Parking Lot case or a production parking/payment service.

## Run the checks

Install a Java 21 JDK and point JAVA_HOME to it. You do not need a global Maven installation.

Windows PowerShell:

```powershell
.\mvnw.cmd test
```

macOS / Linux (scripts supplied; native execution on these systems is not yet verified):

```sh
sh mvnw test
```

The first run downloads pinned Maven 3.9.9, compiler 3.13.0, Surefire 3.5.2 and JUnit 5.11.4
from their official repositories. Later runs can use cached dependencies. No framework,
database, account, API key or hosted runner is needed. No learner input is uploaded.

## Read in guide order

1. ParkingRules: capacity checks do not themselves reserve a spot.
2. VehicleId: immutable String value, equality and hash lookup.
3. ParkingLot: one owner and one authoritative set of active tickets.
4. EntryGate: success, typed refusal and repeated exit contracts.
5. ExpenseLedger: validate/calculate before mutation, exact minor-unit arithmetic.
6. EntryPass: injected Clock and exact expiry boundary.

FoundationsTest checks normal/boundary/error behavior, unchanged state on refusal,
collection copies, a controlled two-request final-spot race, and clock failures.
The clock-test excerpt uses MutableClock, defined at the end of that test file.
Teaching markers bind the web snippets to these exact source files.

## Limits

ParkingLot coordinates only one in-memory instance. It does not persist history, price
parking, process payments or coordinate multiple processes. Its free-spot search scans
spots and active tickets; it is not an O(1) allocation claim. ExpenseLedger is deliberately
single-threaded. EntryPass uses absolute wall-clock expiry, not monotonic elapsed time.
A passing concurrency test is evidence for the tested case, not a proof of every interleaving.

Independent content review and physical-device/other-OS checks remain separate from these tests.

## Licensing

Authored Java and tests: MIT, see LICENSE. Maven wrapper scripts retain their own Apache-2.0
headers and license in WRAPPER-LICENSE.txt. Dependencies keep their respective licenses;
they are downloaded on first use rather than redistributed in this archive.

# PrepStack LLD — Design references v1

Original teaching code for foundation guides 7–12 and the first four worked cases. This is a **reference project**, not an independent assignment, remote grader or production service. See each case's contract on PrepStack. No server, paid API, database or account is needed.

## Run

Install a Java 21 JDK and set `JAVA_HOME` to its installation folder. Check `java -version` and `javac -version` in the terminal you will use. Unzip this archive into a new directory.

Windows PowerShell:

```powershell
.\mvnw.cmd test
```

macOS/Linux:

```sh
sh mvnw test
```

The wrapper pins Maven 3.9.9; compiler plugin 3.13.0, Surefire 3.5.2 and JUnit 5.11.4 are pinned in `pom.xml`. The first run requires internet to download Maven and build dependencies. Later `-o test` works only after those dependencies exist in your Maven cache. Nothing is uploaded to PrepStack. Java below 21 is unsupported. Windows/native Java 21 is the verified host; macOS/Linux commands are supplied but not claimed executed natively.

## Read and change

| File | Contract / test class |
| --- | --- |
| `TicTacToe.java` | Valid turns, terminal states, immutable board; `TicTacToeTest` |
| `ParkingGarage.java` | Eligible allocation, integer hourly quote, repeatable exit receipt; `ParkingGarageTest` |
| `ExpenseBook.java` | Exact shares, direct debts, safe settlements, weighted follow-up; `ExpenseBookTest` |
| `LruCache.java`, `LinkedHashCache.java`, `Cache.java` | Manual and library versions under one contract; `LruCacheTest` |
| `PriceQuotes.java`, `CounterExample.java`, `patterns/` | Refactoring, a deliberately unsafe counter demonstration, and eight pattern references; `GuideExamplesTest` |

To run one test class: `./mvnw -Dtest=LruCacheTest test` (Windows: `.\mvnw.cmd -Dtest=LruCacheTest test`). Open `target/surefire-reports` for actual results. `// teaching:start` markers bind the site's excerpts to these exact sources; they are comments, not a special runtime.

Assumptions and limits:

- Tic-Tac-Toe defaults to 3×3; the N×N follow-up is bounded 2–20 with N-in-a-row. No arbitrary K, AI or networking.
- Parking uses first eligible free spot in the supplied order. A car needs LARGE; a motorcycle fits either. The fixed rate is in minor units; round up partial hours, minimum one hour. A repeated exit returns the original receipt; a receipt is **not a charge**. Receipts remain in memory.
- ExpenseBook has one declared currency and fixed members. Positive net means receivable. Pairwise settlement cannot exceed a direct debt. Equal splits break remainder ties by member ID; weighted splits use largest remainder then ID. Direct-debt magnitude and final member balances must fit signed `long`. IDs/history remain in memory; no financial or persistence guarantee is implied.
- LRU rejects nulls and negative capacity, retains nothing at capacity zero and promotes hits/updates. Key equality/hash behavior must be stable, nonthrowing and non-reentrant. Get/put are expected O(1) under normal hashing assumptions. Debug/snapshot work is O(entries).
- Synchronization coordinates threads sharing a single object only. No distributed coordination, fairness, crash durability, external payment or VM-failure recovery is claimed. Observer/State/builder demos are single-thread examples unless explicitly synchronized.
- Tests and deliberately broken-behavior checks are finite technical evidence, not independent review, learner validation, a hiring score or a guarantee of interview success. Reference exposure is not independent work.

The original `prepstack-lld-foundations-v1.zip` and guides 1–6 remain separate and unchanged. New versions must receive new archive names; do not silently overwrite this published version after release.

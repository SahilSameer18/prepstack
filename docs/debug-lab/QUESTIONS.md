> **Note (17 Dec 2026):** The *"Start with QuixBugs / adapt QuixBugs items"* advice below is **superseded** by [DEBUGLAB_PLAN2.md](DEBUGLAB_PLAN2.md) §4.2. Write original exercises instead; public datasets (`QuixBugs`, `Defects4J`, `BugsInPy`, `BugsJS`) are for **theme inspiration only**, never adapted directly into student items.

Yes, several public repos hold exactly this kind of material: a buggy program, a failing test and a known fix.

| Dataset | What it has | Fit for DebugLab |
|---|---|---|
| **QuixBugs** | 40 programs in both Python and Java, each with a one-line bug and passing and failing test cases | **Best starting point.** Small, readable, and covers two of your three languages |
| **Defects4J** | Real Java bugs curated from well-known open-source projects such as Apache Lang and Mockito | Real bugs, but many are large. Pick small ones |
| **BugsInPy** | 493 Python bugs, collected by manually reproducing each one with a failing test and isolating the fix from unrelated changes | Good for Python, since the fixes are already minimal |
| **BugsJS** | Bugs from 10 server-side Node.js projects | Closest to MERN-style work. Reproducibility is a known problem, because only 72 of the 139 single-hunk bugs were reproducible with a relevant test |

QuixBugs and Defects4J cover Java and BugsInPy covers Python. BugsJS covers JavaScript, but check each bug before using it.

## How to use them

- **Start with QuixBugs.** Take about 4 or 5 programs and re-write them in your own words and names. Use its failing tests as your `failingOutput`.
- **Add 2 or 3 small real bugs** from Defects4J, BugsInPy or BugsJS. Choose bugs that touch one file and one function. In these datasets, roughly 130 of the 493 BugsInPy bugs and 276 of the 845 Defects4J bugs are single-hunk, so filter for those.
- **Run each one yourself** with your verifier. Some of these datasets have old dependencies that no longer build on current Java or Python.
- **Credit the source** in the item's `source` field.

## Two things to check before you use any of them

1. **Licences.** I did not verify the licence of each dataset or of each underlying project. Read the dataset's LICENSE file and the original project's licence, and credit both.
2. **Real bugs are harder than they look.** Many are obscure, so expect to reject about half of the candidates.

## Your end-to-end plan, updated

The plan stays the same as my last message, with one change in step 3 (content):
- 4 items adapted from QuixBugs (2 Java, 2 Python)
- 2 to 3 small real bugs from Defects4J, BugsInPy or BugsJS
- 2 to 3 original items from your research themes, such as round-robin removal and a booking-service status-code bug

Want me to start now? I'd write the schema and one QuixBugs-based item, so you can build the verifier against it.

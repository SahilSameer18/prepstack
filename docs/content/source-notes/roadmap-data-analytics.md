# Roadmap source notes: Data Analytics (11 Nov 2026)

Facts are restated in our own words. All pages below loaded (HTTP 200) on 11 Nov 2026 and `npm run check:links` showed no broken link for this roadmap. Where a fetch tool gave only a summary of a long page, the claim is marked in `SOURCES.md` as "summary". Time ranges, goals and checkpoints are our estimates and opinions, not facts from the pages.
Status: read by us; two AI reviewers (not an outside reader) read the steps against this file. Written for a non-technical reader (owner rule, 11 Nov 2026).

## Steps (topics follow the headings and sections of the pages listed under each step)

### data-fundamentals: Data Fundamentals
- Pages used: Data analysis – Wikipedia <https://en.wikipedia.org/wiki/Data_analysis>; OpenIntro Statistics <https://www.openintro.org/book/os/>
- In-app practice: dbms:dbms-introduction
- Time 10 to 15 hours: our estimate
- Project: Spreadsheet

### spreadsheet-skills-excel: Spreadsheet Skills (Excel)
- Pages used: Excel help & learning – Microsoft Support <https://support.microsoft.com/en-us/excel>; How to use Google Sheets – Google Docs Editors Help <https://support.google.com/docs/answer/6000292>
- Time 15 to 25 hours: our estimate
- Project: Excel / Google Sheets

### data-cleaning-preprocessing: Data Cleaning & Preprocessing
- Pages used: Working with missing data – pandas docs <https://pandas.pydata.org/docs/user_guide/missing_data.html>; Getting started tutorials – pandas docs <https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html>
- Time 15 to 25 hours: our estimate
- Project: Python / Pandas

### statistics-probability: Statistics & Probability
- Pages used: OpenIntro Statistics <https://www.openintro.org/book/os/>; Think Stats 2e – Green Tea Press <https://greenteapress.com/wp/think-stats-2e/>
- Time 40 to 60 hours: our estimate
- Project: Python / Pandas

### python-for-data-analytics: Python for Data Analytics
- Pages used: The Python Tutorial – Python docs <https://docs.python.org/3/tutorial/index.html>; NumPy: the absolute basics for beginners – NumPy docs <https://numpy.org/doc/stable/user/absolute_beginners.html>; Getting started tutorials – pandas docs <https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html>
- Time 40 to 60 hours: our estimate
- Project: Python / Pandas

### data-visualization: Data Visualization
- Pages used: Quick start guide – Matplotlib docs <https://matplotlib.org/stable/users/explain/quick_start.html>; User guide and tutorial – seaborn docs <https://seaborn.pydata.org/tutorial.html>; Plotly Python graphing library <https://plotly.com/python/>
- Time 20 to 30 hours: our estimate
- Project: Python / Pandas

### sql-databases: SQL & Databases
- Pages used: PostgreSQL Tutorial – PostgreSQL docs <https://www.postgresql.org/docs/current/tutorial.html>; SQLZoo <https://sqlzoo.net/>
- In-app practice: dbms:dbms-sql, dbms:dbms-keys-constraints, dbms:dbms-normalization
- Time 25 to 40 hours: our estimate
- Project: SQL

### business-analytics: Business Analytics
- Pages used: Looker Studio documentation – Google Cloud <https://docs.cloud.google.com/looker/docs/studio>; What is Power BI? – Microsoft Learn <https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview>; Performance indicator – Wikipedia <https://en.wikipedia.org/wiki/Performance_indicator>
- Time 15 to 25 hours: our estimate
- Project: Looker Studio or Power BI

### capstone-portfolio: Capstone & Portfolio
- Pages used: Kaggle Datasets <https://www.kaggle.com/datasets>; public-apis – GitHub <https://github.com/public-apis/public-apis>
- Time 25 to 40 hours: our estimate
- Project: Python / Pandas

## Not read, unverified, or removed
- Kaggle Learn pages, Khan Academy, LearnFree Excel lessons and Kaggle datasets only returned titles (JS-rendered), so they are not used for topics; Kaggle Datasets is linked only as a place to find data.
- Google Data Analytics certificate costs money after a free trial (about $20 a month in India as read) and IBM page was a hub, so both were dropped. Coursera and DataCamp links removed (404 or blocked). Towards Data Science links removed (blocked).
- Mode SQL tutorial moved to ThoughtSpot (landing page only); replaced by the PostgreSQL tutorial and SQLZoo. Think Stats 2e is marked outdated on its own page (a 3rd edition exists, not read).
- A portfolio-examples page that is free and not DataCamp/Coursera was not found; the capstone step uses Kaggle datasets and public-apis only. Data ethics and privacy are no longer a topic (no page read).
- Wikipedia (CC BY-SA 4.0): Data analysis, Performance indicator (page has a "needs more citations" notice).

## Terms of use
MDN: Creative Commons. Wikipedia: CC BY-SA 4.0. OWASP: CC BY-SA 4.0. Python docs: PSF licence. scikit-learn: BSD. FastAPI: MIT. Other sites: copyright notices with no open licence; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P14 — [pandas introductory tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)**: Tabular input, selection, joins, aggregation, reshape and time-series topic navigation.
- **P15 — [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)**: Query/join/aggregate/constraint/transaction/window-function outline; not exhaustive SQL coverage.
- **P17 — [Google ML prerequisites](https://developers.google.com/machine-learning/crash-course/prereqs-and-prework)**: Python/NumPy/pandas and mathematical prework; optional calculus distinguished.
- **P24 — [Microsoft PivotTables](https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data)**: Data organization and pivot-summary workflow; product/version access differs, no paid spreadsheet required.
- **P27 — [Python tutorial](https://docs.python.org/3/tutorial/)**: Language outline and explicit prior-programming assumption; do not offer this alone as a complete absolute-beginner bridge.
- **P32 — [NIST statistical comparisons introduction](https://www.itl.nist.gov/div898/handbook/prc/section1/prc1.htm)**: Scope: statistical tests, confidence intervals, assumptions and interpretation. No numerical examples executed.

### Resulting curriculum decisions

- Organise questions/data grain, preparation, statistics, SQL and communication separately.
- Make SQL joins/window functions and uncertainty/causation visible; require SQL before business-analysis checkpoints that use it.
- Preserve current step order/IDs while explicit prerequisites allow SQL independently after data fundamentals; spreadsheet product choice is not the learning outcome.

The [Data Analytics draft](../roadmap-curriculum.json) uses design key `data-analytics` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.

Additional exact wording checks (same access date):

- **P36 — [NIST statistical tests](https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm)**: Hypothesis-test framing and assumptions; not executed statistical examples.
- **P37 — [NIST confidence intervals](https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm)**: Repeated-procedure interpretation of confidence intervals; not a probability claim about a fixed unknown parameter.

The structured overlay records wording corrections for 8.3; unchanged runtime summaries are not claimed fixed by this research phase.

# Roadmap source notes: Machine Learning (11 Nov 2026)

Facts are restated in our own words. All pages below loaded (HTTP 200) on 11 Nov 2026 and `npm run check:links` showed no broken link for this roadmap. Where a fetch tool gave only a summary of a long page, the claim is marked in `SOURCES.md` as "summary". Time ranges, goals and checkpoints are our estimates and opinions, not facts from the pages.
Status: read by us; two AI reviewers (not an outside reader) read the steps against this file. Written for a non-technical reader (owner rule, 11 Nov 2026).

## Steps (topics follow the headings and sections of the pages listed under each step)

### python-basics: Python Basics
- Pages used: The Python Tutorial – Python docs <https://docs.python.org/3/tutorial/index.html>; Python for Everybody <https://www.py4e.com/>; Automate the Boring Stuff with Python <https://automatetheboringstuff.com/>
- In-app practice: oops:oops-basics
- Time 30 to 45 hours: our estimate
- Project: Python / scikit-learn

### data-handling: Data Handling
- Pages used: NumPy: the absolute basics for beginners – NumPy docs <https://numpy.org/doc/stable/user/absolute_beginners.html>; Getting started tutorials – pandas docs <https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html>
- Time 20 to 30 hours: our estimate
- Project: Python / scikit-learn

### eda-visualization: EDA & Visualization
- Pages used: User guide and tutorial – seaborn docs <https://seaborn.pydata.org/tutorial.html>; Plotly Python graphing library <https://plotly.com/python/>
- Time 15 to 25 hours: our estimate
- Project: Python / scikit-learn

### ml-algorithms: ML Algorithms
- Pages used: User Guide – scikit-learn docs <https://scikit-learn.org/stable/user_guide.html>; Machine Learning Crash Course – Google <https://developers.google.com/machine-learning/crash-course>; Clustering – scikit-learn docs <https://scikit-learn.org/stable/modules/clustering.html>
- Time 50 to 80 hours: our estimate
- Project: Python / scikit-learn

### deep-learning: Deep Learning
- Pages used: Learn the Basics – PyTorch tutorials <https://docs.pytorch.org/tutorials/beginner/basics/intro.html>; Machine Learning Crash Course – Google <https://developers.google.com/machine-learning/crash-course>
- Time 50 to 80 hours: our estimate
- Project: Python / scikit-learn

### model-evaluation: Model Evaluation
- Pages used: Metrics and scoring – scikit-learn docs <https://scikit-learn.org/stable/modules/model_evaluation.html>; Accuracy, recall, precision – Google ML Crash Course <https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall>; Tuning the hyper-parameters – scikit-learn docs <https://scikit-learn.org/stable/modules/grid_search.html>
- Time 15 to 25 hours: our estimate
- Project: Python / scikit-learn

### deployment: Deployment
- Pages used: Tutorial – FastAPI <https://fastapi.tiangolo.com/tutorial/>; What is Docker? – Docker docs <https://docs.docker.com/get-started/overview/>; Spaces Overview – Hugging Face docs <https://huggingface.co/docs/hub/spaces-overview>
- In-app practice: cn:cn-http-https-tls
- Time 30 to 45 hours: our estimate
- Project: Python / scikit-learn

### monitoring-optimization: Monitoring & Tracking
- Pages used: MLflow documentation <https://mlflow.org/docs/latest/index.html>; What is data drift in ML – Evidently AI <https://www.evidentlyai.com/ml-in-production/data-drift>
- Time 15 to 25 hours: our estimate
- Project: Python / scikit-learn

### capstone-project: Capstone Project
- Pages used: Kaggle Competitions <https://www.kaggle.com/competitions>; Spaces Overview – Hugging Face docs <https://huggingface.co/docs/hub/spaces-overview>
- Time 40 to 60 hours: our estimate
- Project: Python / scikit-learn

## Not read, unverified, or removed
- Kaggle Feature Engineering, Data Visualization and Competitions pages returned titles only. Papers with Code redirected to Hugging Face papers and was dropped. Vertex AI doc was renamed (title absent) and was dropped.
- DeepLearning.AI Deep Learning Specialization is paid (membership shown at $25 a month billed annually); Coursera ML course and the DeepLearning.AI/Coursera links were dropped. Weights & Biases is a commercial platform and was dropped (its free tier was not checked).
- Scikit-learn model-evaluation page: the last 34.7k characters were not read. Hugging Face Spaces: Gradio/Docker Spaces need a paid plan to create; static Spaces are free; the step says only "demo on Hugging Face Spaces" and tells learners to check the plan.
- "What CNNs and transformers are used for" is general knowledge (the PyTorch and crash course pages list them but the step's one-line uses are ours).

## Terms of use
MDN: Creative Commons. Wikipedia: CC BY-SA 4.0. OWASP: CC BY-SA 4.0. Python docs: PSF licence. scikit-learn: BSD. FastAPI: MIT. Other sites: copyright notices with no open licence; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P14 — [pandas introductory tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)**: Tabular input, selection, joins, aggregation, reshape and time-series topic navigation.
- **P16 — [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course)**: Model/data/evaluation/production curriculum overview; no ML benchmark run.
- **P17 — [Google ML prerequisites](https://developers.google.com/machine-learning/crash-course/prereqs-and-prework)**: Python/NumPy/pandas and mathematical prework; optional calculus distinguished.
- **P18 — [scikit-learn common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html)**: Inconsistent preprocessing and leakage sections; pipeline/split-before-fit guidance.
- **P27 — [Python tutorial](https://docs.python.org/3/tutorial/)**: Language outline and explicit prior-programming assumption; do not offer this alone as a complete absolute-beginner bridge.

### Resulting curriculum decisions

- State Python/NumPy/pandas and maths bridges. The official Python tutorial itself assumes previous programming.
- Keep dataset split/leakage guidance before fitted preprocessing; make model baselines, appropriate validation and error analysis explicit.
- Deep learning is optional for the baseline classical-ML route; deployment does not require finishing deep learning.

The [Machine Learning draft](../roadmap-curriculum.json) uses design key `machine-learning` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.

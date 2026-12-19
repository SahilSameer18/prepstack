# Knowledge Engine Retrieval Benchmark

**Date:** 18–19 Dec 2026  
**Fixture:** `server/test/fixtures/knowledge-eval.json` (50 questions: 25 `dev`, 15 in-scope `holdout`, 10 `out_of_scope` reserved for abstention evaluation)  
**Corpus:** 623 chunks across 64 CS notes, 9 roadmaps, and 50 behavioral questions (`chunkerVersion: v1`, retrieval eval filtered to `sourceType: "notes"`)  
**Models compared:** MongoDB `$text` keyword baseline vs. `gemini-embedding-001` (`768` dims, normalized, Atlas `$vectorSearch` cosine)

---

## 1. `dev` Split (`n = 25`, used during Phase 2 Go/No-Go)

| Metric | Keyword baseline (`$text`) | Vector (`gemini-embedding-001`) |
|---|---|---|
| Overall `hit@1` | 80.0% (95% CI 61–91%) | **84.0%** (95% CI 65–94%) |
| Overall `hit@3` | 84.0% (95% CI 65–94%) | **100.0%** (95% CI 87–100%) |
| Overall `hit@5` | 84.0% (95% CI 65–94%) | **100.0%** (95% CI 87–100%) |
| Overall `MRR` | 0.813 | **0.920** |
| Direct `hit@1` / `hit@3` (`n=10`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |
| Paraphrase `hit@1` / `hit@3` (`n=10`) | 50.0% / 60.0% (MRR 0.533) | **60.0% / 100.0% (MRR 0.800)** |
| Hinglish `hit@1` / `hit@3` (`n=5`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |

---

## 2. `holdout` Split (`n = 15` in-scope, run ONCE after Phase 3B)

| Metric | Keyword baseline (`$text`) | Vector (`gemini-embedding-001`) |
|---|---|---|
| Overall `hit@1` | 60.0% (95% CI 36–80%) | **93.3%** (95% CI 70–99%) |
| Overall `hit@3` | 93.3% (95% CI 70–99%) | **100.0%** (95% CI 80–100%) |
| Overall `hit@5` | 93.3% (95% CI 70–99%) | **100.0%** (95% CI 80–100%) |
| Overall `MRR` | 0.756 | **0.967** |
| Direct `hit@1` / `hit@3` (`n=5`) | 60.0% / 100.0% (MRR 0.767) | **80.0% / 100.0% (MRR 0.900)** |
| Paraphrase `hit@1` / `hit@3` (`n=7`) | 42.9% / 85.7% (MRR 0.643) | **100.0% / 100.0% (MRR 1.000)** |
| Hinglish `hit@1` / `hit@3` (`n=3`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |

---

## 3. Honest Limitations
- Sample sizes are small (`n = 25` `dev`, `n = 15` in-scope `holdout`), so 95% Wilson intervals overlap on `hit@3` and should be interpreted alongside the larger `hit@1` and `MRR` gains on paraphrases.
- Holdout questions are currently `synthetic-starter` items; replacing them with anonymous real student questions will make future re-evaluations even stronger.
- The 5 Hinglish `dev` and 3 Hinglish `holdout` questions include English CS keywords (e.g., `Deadlock`, `ACID`, `TCP`, `SQL`), which explains why `$text` also scored 100% on them.

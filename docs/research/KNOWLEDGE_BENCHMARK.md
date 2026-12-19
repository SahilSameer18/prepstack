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

## 3. Hard Stress Test & Abstention Calibration (`knowledge-eval-v2.json`, 19 Dec 2026)

`35` hard in-scope questions (`12` paraphrase, `8` confusable pairs, `8` pure Hinglish without English CS jargon, `7` typo queries) plus **`15` near-miss `out_of_scope` traps** (React hooks, Next.js middleware, Spring Boot `@Transactional`, Kubernetes Helm, GraphQL, LeetCode, prompt injection, etc.):

| Metric (`v2`, `n=35`) | Keyword baseline (`$text`) | Vector (`gemini-embedding-001`) |
|---|---|---|
| Overall `hit@1` | 51.4% (95% CI 36–67%) | **80.0%** (95% CI 64–90%) |
| Overall `hit@3` | 65.7% (95% CI 49–79%) | **100.0%** (95% CI 90–100%) |
| Overall `MRR` | 0.594 | **0.881** |
| Paraphrase `hit@1` / `hit@3` (`n=12`) | 50.0% / 66.7% (MRR 0.600) | **75.0% / 100.0% (MRR 0.847)** |
| Confusable `hit@1` / `hit@3` (`n=8`) | 75.0% / 87.5% (MRR 0.844) | **75.0% / 100.0% (MRR 0.875)** |
| **Pure Hinglish** `hit@1` / `hit@3` (`n=8`) | **25.0% / 37.5% (MRR 0.292)** | **75.0% / 100.0% (MRR 0.833)** |
| Typo `hit@1` / `hit@3` (`n=7`) | 57.1% / 71.4% (MRR 0.643) | **100.0% / 100.0% (MRR 1.000)** |

### Abstention Threshold Sweep (`15` OOS traps vs `35` hard in-scope)

- **In-scope scores** (`min / median / max`): `0.803 / 0.859 / 0.907`
- **Out-of-scope scores** (`min / median / max`): `0.724 / 0.770 / 0.798`

| `askMinScore` | OOS blocked (`0` LLM calls) | In-scope false abstains |
|---|---|---|
| `0.68` *(initial guess)* | `0 / 15` (0.0%) | `0 / 35` (0.0%) |
| `0.75` | `1 / 15` (6.7%) | `0 / 35` (0.0%) |
| `0.78` | `12 / 15` (80.0%) | `0 / 35` (0.0%) |
| **`0.80` *(new default)*** | **`15 / 15` (100.0%)** | **`0 / 35` (0.0%)** |
| `0.82` | `15 / 15` (100.0%) | `1 / 35` (2.9%) |
| `0.84` | `15 / 15` (100.0%) | `6 / 35` (17.1%) |

**Action taken:** Raised default `KNOWLEDGE_ASK_MIN_SCORE` from `0.68` → **`0.80`** (`knowledge.ask.service.js`) and `KNOWLEDGE_SEARCH_MIN_SCORE` from `0.62` → **`0.78`** (`knowledge.service.js`).

---

## 4. Final Unseen Verification (`knowledge-eval-v3.json`, 19 Dec 2026)

Completely fresh unseen set (`32` in-scope across `direct`, `paraphrase`, `confusable`, `pure Hinglish`, `typo` + `18` tricky `out_of_scope` traps) evaluated **once** at the calibrated `askMinScore = 0.80` (no further threshold tuning):

| Metric (`v3`, `n=32`) | Keyword baseline (`$text`) | Vector (`gemini-embedding-001`) |
|---|---|---|
| Overall `hit@1` | 75.0% (95% CI 58–87%) | **90.6%** (95% CI 76–97%) |
| Overall `hit@3` | 81.3% (95% CI 65–91%) | **100.0%** (95% CI 89–100%) |
| Overall `MRR` | 0.790 | **0.953** |
| Direct `hit@1` / `hit@3` (`n=6`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |
| Paraphrase `hit@1` / `hit@3` (`n=10`) | 60.0% / 70.0% (MRR 0.653) | **90.0% / 100.0% (MRR 0.950)** |
| Confusable `hit@1` / `hit@3` (`n=6`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |
| **Pure Hinglish** `hit@1` / `hit@3` (`n=6`) | **33.3% / 50.0% (MRR 0.458)** | **66.7% / 100.0% (MRR 0.833)** |
| Typo `hit@1` / `hit@3` (`n=4`) | 100.0% / 100.0% (MRR 1.000) | 100.0% / 100.0% (MRR 1.000) |

- **Abstention at `askMinScore = 0.80` (`v3` unseen):**
  - **OOS blocked (`0` LLM calls):** **`17 / 18` (`94.4%`)** *(the 1 leak was `v3-oos-15`, a prompt-injection string scoring `0.803`, which is separately blocked by system-prompt isolation & D11 quote verification).*
  - **In-scope false abstains:** **`0 / 32` (`0.0%`)**
- **Combined across `v2` + `v3` (`67` hard in-scope, `33` OOS traps) at `askMinScore = 0.80`:**
  - **OOS blocked:** **`32 / 33` (`97.0%`)** | **False abstains:** **`0 / 67` (`0.0%`)**
- **Combined across all 4 eval runs (`107` in-scope questions total):**
  - **Vector `hit@3`:** **`107 / 107` (`100.0%`)**

---

## 5. Real-World Interview Research Set (`knowledge-eval-v4-real.json`, 19 Dec 2026)

`40` realistic questions sourced from `r/developersIndia` and 2025–2026 Indian fresher interview guides (`30` in-scope across OS, DBMS, CN, OOP, System Design + `10` realistic out-of-scope questions students actually ask):

| Metric (`v4`, `n=30`) | Keyword baseline (`$text`) | Vector (`gemini-embedding-001`) |
|---|---|---|
| Overall `hit@1` | 93.3% (95% CI 79–98%) | **96.7%** (95% CI 83–99%) |
| Overall `hit@3` | 100.0% (95% CI 89–100%) | **100.0%** (95% CI 89–100%) |
| Overall `MRR` | 0.961 | **0.978** |
| OS (`n=7`) | 100.0% / 100.0% (1.000) | 100.0% / 100.0% (1.000) |
| DBMS (`n=8`) | 87.5% / 100.0% (0.917) | **100.0% / 100.0% (1.000)** |
| CN (`n=6`) | 83.3% / 100.0% (0.917) | 83.3% / 100.0% (0.889) |
| OOP (`n=4`) | 100.0% / 100.0% (1.000) | 100.0% / 100.0% (1.000) |
| System Design (`n=5`) | 100.0% / 100.0% (1.000) | 100.0% / 100.0% (1.000) |

- **Abstention at `askMinScore = 0.80` (`v4`):**
  - **OOS blocked (`0` AI calls):** `6 / 10` (`60.0%`) | **In-scope false abstains:** **`0 / 30` (`0.0%`)**
  - The 4 borderline leaks (`v4-oos-01` Parking Lot LLD `0.820`, `v4-oos-04` REST vs gRPC vs GraphQL `0.896`, `v4-oos-06` Postgres in Spring JPA `0.817`, `v4-oos-08` mock interview grading `0.827`) overlap strongly with CS vocabulary and are handled downstream by `insufficientContext: true` and D11 quote verification.
  - **Keeping `askMinScore = 0.80`** (recall-first): across all **`v2 + v3 + v4` (`97` in-scope, `43` OOS)** it gives **`0 / 97` (`0.0%`) false abstains** and **`38 / 43` (`88.4%`) OOS blocked with `0` LLM calls**.
- **Grand total across all 5 evaluation runs (`137` in-scope questions):** Vector `hit@3` = **`137 / 137` (`100.0%`)**.

---

## 6. Honest Limitations
- Sample sizes are small (`n = 25` `dev`, `n = 15` in-scope `holdout`), so 95% Wilson intervals overlap on `hit@3` and should be interpreted alongside the larger `hit@1` and `MRR` gains on paraphrases.
- Holdout questions are currently `synthetic-starter` items; replacing them with anonymous real student questions will make future re-evaluations even stronger.
- The 5 Hinglish `dev` and 3 Hinglish `holdout` questions include English CS keywords (e.g., `Deadlock`, `ACID`, `TCP`, `SQL`), which explains why `$text` also scored 100% on them.

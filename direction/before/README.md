# `direction/before/` — Deferred, Pre-Roadmap & Supporting Plans

Created: 21 Dec 2026
Purpose: Keep all unbuilt, deferred, or pre-`direction/whole/` plans in **one clean folder** so we never confuse them with the active `direction/whole/` execution roadmap (`Phases 0–15`) or `docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md`.

---

## 1. Golden Rule: How to Use This Folder

1. **Do NOT treat files here as active tasks by default.**
   - Your active master plan is `direction/whole/` (`PREPSTACK_MASTER_ROADMAP.md` + `MODULE_IMPLEMENTATION_PLANS.md`) and `docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md`.
   - Files here are **historical inputs, conditional add-ons, or deferred future pillars**.
2. **Before implementing anything from `before/`, always:**
   - Check the **Trigger / When to Use** column below.
   - Check `direction/whole/UPGRADE_PROTECTION_POLICY.md` (so it doesn't break existing plans, IDs, or `₹0` infra cost).
   - Reconcile it against the current codebase first (some plans here were written in Nov–Dec 2026 before later changes).

---

## 2. File-by-File Guide (What, When, and How to Use)

| File | What It Covers | Current Status | **When** to Use It | **How** to Use It Safely |
|---|---|---|---|---|
| [SECURITY_FIXES_PLAN.md](./SECURITY_FIXES_PLAN.md) | `S3` (lower-case Google email + dev stack-trace warning), `S1` (fresh Google re-auth before `set-password` / `deleteAccount`), `S2` (non-blocking email confirmation), `S4` (hashing cost). | Unbuilt | **Pull forward into Phase 0–2** (`S3` & `S1` now; `S2` before public launch; `S4` only after real load data). | Follow its exact test + mutation-check steps (`S3` takes <1 hr, `S1` ~half a day). Keep `NODE_ENV=production` / `.env` rules intact. |
| [RAG_KNOWLEDGE_PLAN.md](./RAG_KNOWLEDGE_PLAN.md) | Knowledge Engine history (`Phases 0–3B` already shipped) + unbuilt **Phase 4** (contextual help inside *My Plan*) + saved Ideas 2 & 3 (Role-gap Q&A, study-note RAG). | Phases 0–3B done; Phase 4 unbuilt | **Use in Phase 10C / 10D** when connecting Knowledge Engine to `My Plan` & `Role Analyzer`. | Reuse its existing chunker/retriever/budget rules; follow `direction/whole/` Phase 10C rules (answer entailment, no private data in shared corpus). |
| [READINESS_PLAN.md](./READINESS_PLAN.md) | `ReviewEvent` collection + optional post-tick prompt (*alone / hints / solution*) on DSA sheets so sheet-only users get topic readiness. | Unbuilt | **Use in Phase 2A & Phase 10D** when designing the shared Evidence Contract and `My Plan` / DSA sheet evidence adapters. | Do **not** build a separate tracker alongside `direction/whole/`'s Evidence Contract — merge its `ReviewEvent` / sheet-tick UX into Phase 2A/10D. |
| [EXTENSION.md](./EXTENSION.md) | Unpacked Chrome extension that detects `"Accepted"` on `leetcode.com` and calls `POST /api/sheets/sync-problem` (~250 LeetCode links). | Parked (`0` built) | **Only after core Phases 3–11 ship**, and only if learners actually ask for auto-sync. | Run its **Step 0 (1-day browser spike)** first to verify LeetCode's live GraphQL/network response; stop if unreliable. Keep unpacked (`₹0`, no Chrome Web Store fee). |
| [REDIS_PLAN.md](./REDIS_PLAN.md) | 8-phase learning + integration plan using free Aiven Valkey + BullMQ inside the web process (for slow AI Project Ideas) or MongoDB job fallback. | Phase 1 host check done; `0` app code built | **Only if real traffic/timeouts prove requests pile up**, or separately on your own laptop for Redis interview learning. | Do **not** add Redis/BullMQ during Phases 0–10 unless measured latency/timeouts require it. Keep `REDIS_URL` optional so the app works with Redis off. |
| [IMP/](./IMP/PREPSTACK_MASTER_PLAN_2027.md) | `PREPSTACK_MASTER_PLAN_2027.md`, `MY_PLAN_USER_FEEDBACK_RESEARCH_2026-12-11.md`, `PREPSTACK_POSITIONING_AND_ADOPTION_RESEARCH_2026-12-11.md`, `product_diff/RESEARCH_A.md`. Covers **Coach**, **Campus (B2B SaaS)**, **Autopilot**, **Event-driven backend**, and user/competitor research. | Research & 2027 vision; deferred | **Reconcile in Phase 0A** (retain/defer log), then revisit **only after Phase 15** (when the core B2C platform is rock-solid). | Use the 11 Dec research files as evidence inputs for `F01–F09` (`direction/whole/`). Keep **Coach / Campus / Autopilot** parked until explicit Phase 15+ approval. |

---

## 3. Quick Decision Cheat-Sheet (Avoid Confusion)

- **"I want to build core CS, DSA, SQL, LLD, Career, Roadmaps, or My Plan upgrades"** → Use `direction/whole/`.
- **"I want to build DebugLab"** → Use `docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md` (and `direction/whole/` Phase 2A/11A for how it plugs into `My Plan`).
- **"I want to tighten auth/account security right away"** → Open `direction/before/SECURITY_FIXES_PLAN.md` (`S3` and `S1`).
- **"I want to see how RAG Phase 4 or sheet-only readiness was originally designed"** → Check `direction/before/RAG_KNOWLEDGE_PLAN.md` or `READINESS_PLAN.md` when working on Phase 2A / Phase 10.
- **"Should I build the Chrome extension, BullMQ, Coach, or Campus B2B right now?"** → **No.** Leave them in `direction/before/` until the core platform ships and users ask for them.

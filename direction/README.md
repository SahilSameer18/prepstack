# PrepStack Direction — Master Index & Alignment Guide

Created: 21 Dec 2026
Purpose: **Start here.** This file aligns every folder and planning document across PrepStack so there is never confusion about what is built, what is active, what is deferred, and what order to execute.

---

## 1. Folder Map (Single Source of Navigation)

| Folder / File | Role | Authority |
|---|---|---|
| [../PROJECT_STATUS.md](../PROJECT_STATUS.md) & [../TESTING.md](../TESTING.md) | **Live baseline truth** — what is already built, seeded, and tested in code. | Current state |
| [whole/](./whole/PREPSTACK_MASTER_ROADMAP.md) | **Active Master Direction (`Phases 0–15` + Flagship `0A–15A`)** — charter, protection policy, coverage matrix, governance, module specs, and roadmap. | **Primary execution authority** |
| [../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md](../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md) | **DebugLab v5 (`Phase 11`)** — full practical engineering lab (`Learn · Practice · Simulate`), local repos, AI-patch review, and ₹0 policy. | Authoritative for DebugLab |
| [before/](./before/README.md) | **Deferred, Pre-Roadmap & Supporting Plans** — security fixes (`S1–S4`), RAG Phase 4, topic readiness (`ReviewEvent`), Chrome extension, Redis/BullMQ, and 2027 `IMP/` pillars (`Coach`, `Campus`, `Autopilot`). | Conditional / deferred (see [before/README.md](./before/README.md)) |
| [ui/PrepStack_Design_Research_and_Creative_Direction.md](./ui/PrepStack_Design_Research_and_Creative_Direction.md) | **Future Brand & Creative Direction** — studio research, composition, and brand evolution after core content & adaptive engine ship. | Reference for Phase 9 / v2 launch |
| [../docs/content-upgrade/REFERENCE_REPOS.md](../docs/content-upgrade/REFERENCE_REPOS.md) | **9 Benchmark Repo Audits (`01`–`09`)** — completed raw-file comparisons folded into `whole/`. | Historical audit evidence |
| [../docs/content/SOURCES.md](../docs/content/SOURCES.md) & [REVIEW_CHECKLIST.md](../docs/content/REVIEW_CHECKLIST.md) | **Source & Review Records** — primary references and review status for all CS notes and roadmaps. | Active verification ledger |

---

## 2. Inside `direction/whole/` (Read in This Order)

1. [PREPSTACK_PRODUCT_CHARTER.md](./whole/PREPSTACK_PRODUCT_CHARTER.md) — Mission, 7 non-negotiables (`₹0` mandatory infra, preserve progress, no fake readiness scores), and flagship positioning (`My Plan` as central hub).
2. [UPGRADE_PROTECTION_POLICY.md](./whole/UPGRADE_PROTECTION_POLICY.md) — Binding compatibility rules (protect 64 CS notes, 5 DSA sheets, behavioral IDs `1–50`, 83 roadmap steps, active plans, AI budgets).
3. [PREPSTACK_MASTER_ROADMAP.md](./whole/PREPSTACK_MASTER_ROADMAP.md) — Dependency-driven execution order (`Phases 0–15` + `0A–15A`) and the 12 common release gates.
4. [CONTENT_COVERAGE_MATRIX.md](./whole/CONTENT_COVERAGE_MATRIX.md) — Inventory of all 17 domains, 36 unlinked roadmap steps, and technical correction candidates in OS/DBMS/SQL/CN/OOP/HLD.
5. [CONTENT_GOVERNANCE_STANDARD.md](./whole/CONTENT_GOVERNANCE_STANDARD.md) — L1–L6 depth bar, primary-source hierarchy, claim ledger, executable checks, and evaluation gates.
6. [CONTENT_UPGRADE_MASTER_PLAN_V2.md](./whole/CONTENT_UPGRADE_MASTER_PLAN_V2.md) — Synthesis of all repo audits, competitor research, and `F01–F09` flagship decisions.
7. [MODULE_IMPLEMENTATION_PLANS.md](./whole/MODULE_IMPLEMENTATION_PLANS.md) — Detailed per-module implementation specifications.

---

## 3. Execution Order & Alignment Rules (Zero Confusion)

1. **One active primary slice at a time:** Follow `whole/PREPSTACK_MASTER_ROADMAP.md` (`0 → 1 → 2/2A → 3 → 4 → 5 → 6 → 7 → 8/8A → 9 → 10A–10D → 11 → 12 → 13 → 14 → 15`).
2. **Pull in from `before/` only at the right trigger:**
   - **Phase `0–2`:** Reconcile `before/IMP/` in `0A`; apply `before/SECURITY_FIXES_PLAN.md` (`S3` + `S1`).
   - **Phase `2A` / `10D`:** Reuse `before/READINESS_PLAN.md` (`ReviewEvent` / sheet-tick outcome UX) inside the shared Evidence Contract.
   - **Phase `10C` / `10D`:** Apply `before/RAG_KNOWLEDGE_PLAN.md` Phase 4 (contextual help inside *My Plan*).
   - **Phase `11` (parallel after `2A`):** Follow `docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md` using the shared skill/evidence IDs from `2A`.
   - **Keep parked until core Phases `3–15` ship:** `before/EXTENSION.md`, `before/REDIS_PLAN.md`, and `before/IMP/` (`Coach`, `Campus`, `Autopilot`).
3. **Never duplicate core systems:**
   - One deterministic scheduler (`My Plan`)
   - One shared skill & concept taxonomy
   - One evidence contract
   - One knowledge retrieval pipeline & AI budget guard
4. **Never break existing users:** Every change must pass `UPGRADE_PROTECTION_POLICY.md` and keep core learning working at `₹0` mandatory infra cost.

---

## 4. Quick "Where Do I Look?" Lookup

- **Checking what is already built in code?** → [../PROJECT_STATUS.md](../PROJECT_STATUS.md)
- **Starting or checking the next phase?** → [whole/PREPSTACK_MASTER_ROADMAP.md](./whole/PREPSTACK_MASTER_ROADMAP.md)
- **Upgrading CS notes, DSA, SQL, LLD, Career, Roadmaps, or My Plan?** → [whole/MODULE_IMPLEMENTATION_PLANS.md](./whole/MODULE_IMPLEMENTATION_PLANS.md)
- **Building DebugLab?** → [../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md](../docs/debug-lab/DEBUGLAB_MASTER_PLAN_V5.md)
- **Checking a deferred/older plan (`Security`, `RAG Phase 4`, `Readiness`, `Extension`, `Redis`, `IMP`)?** → [before/README.md](./before/README.md)
- **Working on future brand/landing-page creative direction?** → [ui/PrepStack_Design_Research_and_Creative_Direction.md](./ui/PrepStack_Design_Research_and_Creative_Direction.md)

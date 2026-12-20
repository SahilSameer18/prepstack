# Content Upgrade — Reference Repositories (Source of Truth)

Created: 20 Dec 2026
Purpose: Track every external benchmark repository we are analyzing one by one before finalizing PrepStack's master content upgrade plan.

## Workflow
1. **Analyze one repo at a time** honestly against PrepStack's actual content (zero sugarcoating, zero feature-bragging).
2. **Write one dedicated `.md` audit file per repo** inside `docs/content-upgrade/` covering:
   - What that repo actually contains (exact topics, depth, style, strengths, and weaknesses).
   - Where it beats PrepStack's current content.
   - Where PrepStack's current content already holds up (especially CS theory notes, which we are **not** rewriting).
   - Exact, concrete content upgrades PrepStack should adopt (and what to skip).
3. **Synthesize everything** into the final master upgrade plan once all target repos are audited.

---

## Master Repository Tracker (9 Repos)

### Priority / Recommended Repos
| # | Repo | Link | Status | Audit File |
|---|---|---|---|---|
| 1 | `yangshun/tech-interview-handbook` | https://github.com/yangshun/tech-interview-handbook | **Done** | [01_tech_interview_handbook.md](./01_tech_interview_handbook.md) ([plan](./CONTENT_UPGRADE_TIH_PLAN.md)) |
| 2 | `ashishps1/awesome-leetcode-resources` | https://github.com/ashishps1/awesome-leetcode-resources | **Done** | [02_awesome_leetcode_resources.md](./02_awesome_leetcode_resources.md) |
| 3 | `Chalarangelo/30-seconds-of-interviews` | https://github.com/Chalarangelo/30-seconds-of-interviews | **Done** | [03_30_seconds_of_interviews.md](./03_30_seconds_of_interviews.md) |
| 4 | `arialdomartini/Back-End-Developer-Interview-Questions` | https://github.com/arialdomartini/Back-End-Developer-Interview-Questions | **Done** | [04_backend_developer_interview_questions.md](./04_backend_developer_interview_questions.md) |
| 5 | `donnemartin/system-design-primer` | https://github.com/donnemartin/system-design-primer | **Done** | [05_system_design_primer.md](./05_system_design_primer.md) |

### Other Mentioned Repos
| # | Repo | Link | Status | Audit File |
|---|---|---|---|---|
| 6 | `jwasham/coding-interview-university` | https://github.com/jwasham/coding-interview-university | **Done** | [06_coding_interview_university.md](./06_coding_interview_university.md) |
| 7 | `kdn251/interviews` | https://github.com/kdn251/interviews | **Done** | [07_kdn251_interviews.md](./07_kdn251_interviews.md) |
| 8 | `binhnguyennus/awesome-scalability` | https://github.com/binhnguyennus/awesome-scalability | **Done** | [08_awesome_scalability.md](./08_awesome_scalability.md) |
| 9 | `DopplerHQ/awesome-interview-questions` *(no longer maintained)* | https://github.com/DopplerHQ/awesome-interview-questions | **Done** | [09_awesome_interview_questions.md](./09_awesome_interview_questions.md) |

---

## Supporting Links & Notes

### Tech Interview Handbook Website Pages
- **Main site:** https://www.techinterviewhandbook.org
- **Grind 75 plan:** https://www.techinterviewhandbook.org/grind75/
- **Resume guide:** https://www.techinterviewhandbook.org/resume/
- **Behavioral questions:** https://www.techinterviewhandbook.org/behavioral-interview-questions/
- **Coding interview cheatsheet:** https://www.techinterviewhandbook.org/coding-interview-cheatsheet/

### Source Article & Unverified Entry
- **Source article for the list:** https://www.kdnuggets.com/10-github-repositories-to-ace-any-tech-interview
- **`MAZHARMIK/Interview_DS_Algo`:** Only seen via Trendshift (https://trendshift.io/repositories/4125); verify the GitHub link directly before relying on it.

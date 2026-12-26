# Implementation Plan: Project M 四层 OpenLLMWiki 知识库与跨界面试作战体系

**Feature Directory**: `specs/001-project-m-interview-wiki` | **Date**: 2026-12-26 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `specs/001-project-m-interview-wiki/spec.md` & Constitution `v1.0.0`

---

## 1. Summary

围绕Project M深度面试准备，按单向四层 OpenLLMWiki 编译架构（`raw -> entity -> synthesis -> conclusion`）构建包含 **20 张连通知识卡**、**4 份高密度专题报告**（创始团队凝聚态知识树、4P 与 `[金额已脱敏]` 早期阶段单位经济审计、`>= 10,000` 纯中文字符 OpenLLMWiki 专家语料与八步思维蒸馏、UE4 打包确定性 DAG × 非技术操作员 RSI 面试作战手册）、**1 套 `<150` 行策略技能**、**4 组双格式高清架构图**、**1 个零外链离线交互工作台（`workbench.html`）** 与 **双交付手册** 的完整工程包，并通过零依赖 AST 图谱 Linter、沙箱故意失败负例自检、无头 Playwright 桌面/移动双视口真机交互测试及 3 席异构模型两轮盲审收敛签收。

---

## 2. Technical Context

- **Language / Runtime**: Node.js ESM (`>= 18.x`, `"type": "module"`), zero external npm packages required for `bin/wiki-lint.mjs`, `bin/test-negative-lint.mjs`, and `bin/verify-all.mjs`
- **Knowledge Storage**: File-system Git-native Markdown + YAML Frontmatter + JSON registries (`UTF-8` without BOM corruption)
- **Visual Deliverables**: Self-contained offline HTML5 / CSS3 / Vanilla ES2022 (`deliverables/v1.0.0/workbench.html`) + vector `1600×960` SVG & raster PNG diagrams (`deliverables/v1.0.0/assets/`)
- **Testing & Verification**:
  - AST & Undirected Graph Linter: `node bin/wiki-lint.mjs [--root <dir>] [--json]`
  - Deliberate Negative Self-Test: `node bin/test-negative-lint.mjs` (isolated `os.tmpdir()` fixture)
  - 4-Metric Text & Domain Fact Verifier: `node bin/verify-all.mjs`
  - Browser Automation: Headless Playwright driving local Chromium / Microsoft Edge over `file://` (`node bin/verify-workbench-playwright.mjs`)
- **Target Platform**: Offline-capable Windows / macOS / Linux local filesystem & modern desktop/mobile browsers (`1440×900` desktop, `390×844` mobile)
- **Constraints**: Immutable root binary PDF/DOCX & `raw/` layer; strictly read-only external reference vaults; zero hardcoded user-home paths or API tokens; max 3 active governance lanes (`lanes.md`)

---

## 3. Constitution Check *(Pre-Design & Post-Design Evaluation)*

| Principle | Gate Requirement | Status | Verification Mechanism |
| --- | --- | --- | --- |
| **I. Layer-0 Raw Immutability** | Binary PDF/DOCX untouched; `sources` point to `raw/documents/*`; 3-state confidence tags | **PASS** | `verify-all.mjs` checks exact original byte sizes (`2,778,491 B` & `1,741,854 B`) + `wiki-lint.mjs` checks `sources` |
| **II. Popperian Falsifiability & Steel-Man** | Every card has `falsification_condition >= 20` chars + `## 铁人反方辩护与失效边界` | **PASS** | Enforced mechanically in `bin/wiki-lint.mjs` |
| **III. Miller's Law & Graph Connectivity** | 20 canonical slugs; `3 <= related <= 7`; `0` self-links; `1` undirected connected component (`0` orphans) | **PASS** | Enforced via BFS connectivity & degree check in `bin/wiki-lint.mjs` |
| **IV. Factual Precision Guardrails** | `[金额已脱敏]` (`[金额已脱敏]/ [金额已脱敏]`) baseline; 创始人A `助理教授`; 联合创始人B `Topogivity` ML chemical rule | **PASS** | Locked in `canonical-terms.json` & asserted by `bin/verify-all.mjs` (`G3`) |
| **V. Deterministic & Negative Verification** | Zero-dep `wiki-lint.mjs --root` + deliberate failure proof `test-negative-lint.mjs` | **PASS** | Gate `G1` requires both positive exit `0` and negative fixture exit `1` |
| **VI. Zero PII / Offline Self-Containment** | Zero host user-home paths; `workbench.html` `0` external HTTP requests & `0` overflow | **PASS** | Regex hygiene scan + Playwright request interceptor & `scrollWidth` assertions (`G5`) |
| **VII. 3-Model Adversarial Council** | 3 heterogeneous models blind Round 1 -> fix -> Round 2 same-blocker convergence | **PASS** | Scheduled in Sessions `S3` (`T017`) and `S4` (`T018`), logged in `COUNCIL_REVIEW.md` (`G6`) |

---

## 4. Architecture & Execution Diagrams (Rule §14 & §15)

### 4.1 Task Dependency DAG (`T001`–`T018`)

```mermaid
flowchart TD
    T001["T001 Prompt-Pro 5+1 Brief & Task Package (S0)"]

    T002["T002 Layer-0 Raw Extract & North Star Audit"]
    T003["T003 OpenLLMWiki Chassis & wiki-lint.mjs"]
    T004["T004 Spec-Kit Lifecycle Suite"]
    T005["T005 Founders & Physics Trunk Cards (7)"]
    T006["T006 Report 01: Founders Knowledge Tree"]
    T007["T007 Business 4P & Funnel Cards (6)"]
    T008["T008 Report 02: 4P & 3000W Metrics Audit"]
    T009["T009 OpenLLMWiki Cards (4) & >=10k Report 03"]
    T010["T010 Expert-Distiller Skill L1-L6 (<150L)"]
    T011["T011 UE4-RSI Cards (3) & Report 04 Playbook"]
    T012["T012 verify-all + test-negative + Playwright"]
    T013["T013 4 SVG/PNG Diagrams (1600x960)"]

    T014["T014 Offline Single-File workbench.html"]
    T015["T015 README + HANDOFF + Product/Tech Manuals"]
    T016["T016 Execute Automated Gates G1-G5 & Screenshots"]

    T017["T017 3-Model Heterogeneous Blind Council (Round 1)"]
    T018["T018 Blocker Fixes, Round 2 Convergence & v1.0.0 Seal"]

    T001 --> T002
    T001 --> T003
    T001 --> T004
    T001 --> T005
    T001 --> T006
    T001 --> T007
    T001 --> T008
    T001 --> T009
    T001 --> T010
    T001 --> T011
    T001 --> T012
    T001 --> T013

    T002 --> T014
    T003 --> T014
    T004 --> T015
    T005 --> T014
    T006 --> T014
    T007 --> T014
    T008 --> T014
    T009 --> T014
    T010 --> T015
    T011 --> T014
    T013 --> T014

    T002 --> T016
    T003 --> T016
    T005 --> T016
    T007 --> T016
    T009 --> T016
    T011 --> T016
    T012 --> T016
    T013 --> T016
    T014 --> T016
    T015 --> T016

    T016 --> T017
    T017 --> T018
```

### 4.2 Session Parallel Execution Plan (`S0`–`S4`)

```mermaid
flowchart LR
    S0["S0: Prompt-Pro & Swarm Plan (T001)"]
    S1["S1: 8-Worker Zero-Conflict Parallel Build (T002..T013)"]
    S2["S2: Workbench + Manuals + Gates G1-G5 (T014..T016)"]
    S3["S3: 3-Model Blind Adversarial Council R1 (T017)"]
    S4["S4: Same-Blocker R2 Convergence & Seal (T018)"]

    S0 --> S1 --> S2 --> S3 --> S4
```

### 4.3 Data & Verification Flow Pipeline

```mermaid
flowchart LR
    SRC["BP.pdf + Interview.docx + WorkBuddy V6 + OpenLLMWiki (Read-Only)"]
    RAW["Layer 0: raw/documents/*.md + manifest.json (SHA-256)"]
    GRAPH["Layers 1-3: 20 Wiki Cards + 4 Reports + Distilled Skill"]
    GATES["Verification: wiki-lint + test-negative + verify-all + Playwright"]
    DELIV["Release: deliverables/v1.0.0/workbench.html + Manuals + COUNCIL_REVIEW.md"]

    SRC --> RAW --> GRAPH --> GATES --> DELIV
```

---

## 5. Session & Swarm Worker Write-Ownership Isolation Matrix

为彻底杜绝并行会话中的文件写冲突（Write-Write Race），`S1` 波次 8 个专业 Worker 的可写路径集合两两完全互斥（交集为空集 $\emptyset$）：

| Session | Worker Role | Owned Tasks | Exclusive Writable Paths | Entry Condition | Exit Artifact & Check |
| --- | --- | --- | --- | --- | --- |
| **S0** | `coordinator` / `spec-chassis` | `T001` | `deliverables/v1.0.0/PROMPT_PRO_BRIEF.md` | Raw PDF/DOCX & reference repos readable | 5+1 Brief + §17 Check + 5-Slot Task Package + ROI Table |
| **S1** | `raw-harvester` | `T002` | `raw/documents/*.md`, `raw/[已脱敏]` | `S0` frozen | 3 extracted evidence docs + SHA-256 manifest, zero user-path leaks |
| **S1** | `spec-chassis` | `T003`, `T004` | `AGENTS.md`, `lanes.md`, `schema.md`, `schema.json`, `design.md`, `canonical-terms.json`, `package.json`, `bin/wiki-lint.mjs`, `.specify/**`, `specs/001-project-m-interview-wiki/**` | `S0` frozen | `wiki-lint.mjs` passes temp positive/negative tests; full Spec-Kit suite valid |
| **S1** | `founders-phys` | `T005`, `T006` | `entity/{trunk-symmetry-band-topology,branch-founder-a-experiment,branch-researcher-c-dft-computation,branch-founder-b-topogivity-theory,branch-engineering-team-upro-execution}.md`, `conclusion/{physics-trunk-dominates-interview-vocabulary,topogivity-is-ml-rule-not-llm-engineering}.md`, `reports/01-founders-knowledge-tree.md` | 20-slug contract frozen | 7 cards + `>=[已脱敏]` CJK char report with 2 mandatory corrections |
| **S1** | `biz-4p-analyst` | `T007`, `T008` | `entity/{project-m-4p-marketing-mix,crystal-conversion-death-funnel,three-stage-rocket-commercialization}.md`, `synthesis/project-m-4p-and-unit-economics-moc.md`, `conclusion/{academic-flywheel-lowers-stage1-cac-but-caps-tam,negative-synthesis-data-is-true-defensible-moat}.md`, `reports/02-business-4p-and-metrics.md` | 20-slug contract frozen | 6 cards + `>=4,500` CJK char 4P & `[金额已脱敏]` metrics report |
| **S1** | `wiki-distiller` | `T009`, `T010` | `entity/{openllmwiki-walk-forward-epistemology,two-layer-hard-chassis-soft-skill-rsi}.md`, `synthesis/openllmwiki-to-project-m-knowledge-engine-moc.md`, `conclusion/walk-forward-backtesting-prevents-materials-hallucination.md`, `reports/03-openllmwiki-expert-corpus-and-distillation.md`, `skills/project-m-interview-strategist/**` | 20-slug contract & `expert-thinking-distiller` loaded | 4 cards + `>=10,000` CJK char report + `<150`-line target `SKILL.md` |
| **S1** | `ue4-rsi-coach` | `T011` | `entity/ue4-packaging-deterministic-dag.md`, `synthesis/ue4-rsi-to-self-driving-crystal-lab-moc.md`, `conclusion/non-technical-operator-rsi-bridges-wetlab-automation.md`, `reports/04-ue4-rsi-interview-playbook.md` | 20-slug contract frozen | 3 cards + `>=5,500` CJK char 8-point isomorphism & founder Q&A playbook |
| **S1** | `qa-harness` | `T012` | `bin/verify-all.mjs`, `bin/test-negative-lint.mjs`, `bin/verify-workbench-playwright.mjs` | Gate contract frozen | 3 executable `.mjs` scripts passing `node --check` & Playwright resolution |
| **S1** | `diagram-artist` | `T013` | `deliverables/v1.0.0/assets/fig1..fig4.{svg,png}`, `deliverables/v1.0.0/assets/diagrams-manifest.json` | Canonical IDs `S0..S4` & `T001..T018` frozen | 4 SVGs + 4 PNGs (`1600×960`, `>25 KB`) visually inspected |
| **S1** | `sdl-lila-benchmark` | `T019` | `reports/05-candidate-sdl-and-global-benchmark.md`, `skills/project-m-interview-strategist/references/sdl-global-benchmark-and-intern-pitch.md`, `deliverables/v1.0.0/{PROMPT_PRO_DELTA_SDL.md,WORKING_TRIAL_PROPOSAL_CANDIDATE.md}` | `S1` delta brief (#10) | Engineering Lead D SDL deep-dive, global SDL benchmark & 14-day working-trial contract |
| **S2** | `workbench` / `docs` / `verifier` | `T014`, `T015`, `T016` | `deliverables/v1.0.0/{workbench.html,HANDOFF.md,PRODUCT_MANUAL.md,TECHNICAL_MANUAL.md,verification-report.json,playwright-report.json}`, `deliverables/v1.0.0/assets/screenshots/*.png`, `README.md` | All `S1` outputs landed | `G1`–`G5` exit `0` with screenshots & JSON reports |
| **S3** | `3 heterogeneous council models` | `T017` | `deliverables/v1.0.0/COUNCIL_REVIEW.md` (Round 1 blind ledger) | `G1`–`G5` green | Blind critiques from `Claude Sonnet 5.5`, `Gemini Hydrogen`, `Gemini Neon` |
| **S4** | `coordinator` + `3 council models` | `T018` | Targeted blocker fixes + `COUNCIL_REVIEW.md` Round 2 + `tasks.md` final checkoffs | Unified Round 1 blocker list | `3/3` convergence on same blocker list + full `G1`–`G6` re-run exit `0` |

---

## 6. Project Structure (Target Repository Layout)

```text
Project M/
├── Project M Technology BP.pdf                       # [READ-ONLY] Original 19-page BP (2,778,491 B)
├── Project M_访谈纪要_20261014.docx          # [READ-ONLY] Original 8-page interview minutes (1,741,854 B)
├── AGENTS.md                                        # Agent epistemic & factual constitution
├── README.md                                        # Repository overview & quick entrypoint
├── lanes.md                                         # 3-active-lane concurrent status & metrics ledger
├── design.md                                        # Architectural rationale (OpenLLMWiki x UE4-RSI)
├── schema.md                                        # Human-readable 20-card schema & topology contract
├── schema.json                                      # JSON Schema Draft-07 for wiki cards
├── canonical-terms.json                             # Frozen 20 canonical slugs & mandatory guardrails
├── package.json                                     # ESM package manifest & verification scripts
├── .specify/
│   ├── feature.json                                 # Active Spec-Kit feature pointer
│   └── memory/
│       └── constitution.md                          # 7 non-negotiable governance principles (v1.0.0)
├── specs/
│   └── 001-project-m-interview-wiki/
│       ├── spec.md                                  # Feature specification (US1-US5, FR-001..015, SC-001..006)
│       ├── checklists/
│       │   └── requirements.md                      # Validated quality checklist (16/16 [x])
│       ├── plan.md                                  # Architecture, Mermaid DAGs & ownership matrix
│       ├── research.md                              # Phase 0 architectural & factual resolutions (R1-R8)
│       ├── data-model.md                            # Entity schemas, state machine & 20-card registry
│       ├── quickstart.md                            # End-to-end validation runbook
│       ├── contracts/
│       │   └── deliverable-schema.json              # Machine contract for deliverables & reports
│       └── tasks.md                                 # Speckit checklist T001..T018 mapped to S0..S4
├── bin/
│   ├── wiki-lint.mjs                                # Zero-dependency AST & graph topology linter
│   ├── test-negative-lint.mjs                       # Isolated sandbox negative self-test
│   ├── verify-all.mjs                               # 4-metric text, CJK count & factual regression verifier
│   └── verify-workbench-playwright.mjs              # Headless Chromium/Edge desktop+mobile UI verifier
├── raw/
│   ├── manifest.json                                # SHA-256 & byte/line provenance manifest
│   └── documents/
│       ├── project-m-bp-extracted.md
│       ├── project-m-interview-20261014-extracted.md
│       └── workbuddy-v6-baseline-and-northstar.md
├── entity/                                          # 11 Layer-1 domain entity cards
├── synthesis/                                       # 3 Layer-2 Miller's Law MOC cards
├── conclusion/                                      # 6 Layer-3 Popperian falsifiable conclusion cards
├── reports/
│   ├── 01-founders-knowledge-tree.md
│   ├── 02-business-4p-and-metrics.md
│   ├── 03-openllmwiki-expert-corpus-and-distillation.md
│   └── 04-ue4-rsi-interview-playbook.md
├── skills/
│   └── project-m-interview-strategist/
│       ├── SKILL.md                                 # Concise (<150 lines) distilled interview skill
│       └── references/
│           ├── expert-glossary-and-decisions.md
│           └── blind-eval-cases.md
└── deliverables/
    └── v1.0.0/
        ├── PROMPT_PRO_BRIEF.md
        ├── workbench.html
        ├── HANDOFF.md
        ├── PRODUCT_MANUAL.md
        ├── TECHNICAL_MANUAL.md
        ├── COUNCIL_REVIEW.md
        ├── verification-report.json
        ├── playwright-report.json
        └── assets/
            ├── diagrams-manifest.json
            ├── fig1-spec-dependency-dag.{svg,png}
            ├── fig2-session-parallel-plan.{svg,png}
            ├── fig3-data-verification-flow.{svg,png}
            ├── fig4-founder-knowledge-tree.{svg,png}
            └── screenshots/
```

---

## 7. Failure Handling & Stop Rules (Rule §4 & §12)

1. **3-Strike Circuit Breaker**: Any task failing its verification command 3 consecutive times MUST halt immediately, append a 3-line diagnostic (`现象 / 已排除 / 建议`) to `lanes.md`, and escalate rather than blind-looping.
2. **Single-Concern Diffs**: Post-Council remediation commits in `S4` MUST address one blocker category at a time and re-run `node bin/wiki-lint.mjs` + `node bin/verify-all.mjs` after every edit.
3. **Zero Silent Skips**: In `bin/verify-all.mjs`, `"skip"` status is permitted ONLY under explicit `--wave 1` mode with reason `"本轮范围不含: Wave 2/3/4 待生成"`; in final `v1.0.0` release mode, `skip` MUST be `0` and `fail` MUST be `0`.

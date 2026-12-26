# Tasks: Project M 四层 OpenLLMWiki 知识库与跨界面试作战体系

**Input**: Design documents from `specs/001-project-m-interview-wiki/` (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/deliverable-schema.json`, `quickstart.md`)  
**Sessions**: `S0` (Prompt-Pro & Swarm Plan: `T001`) → `S1` (9-Worker / 13-Task Parallel Build: `T002`–`T013` + `T019`) → `S2` (Workbench, Manuals & Automated Gates: `T014`–`T016`) → `S3` (3-Model Heterogeneous Blind Council R1: `T017`) → `S4` (Wave 4A Remediation, Round 2 Blocker Convergence & `v1.0.0` Seal: `T018`)

---

## Dual-Metric Progress Snapshot (Rule §16)

- **上一轮快照 (`S3 R1 + S4 Wave 4A Remediation Checkpoint`)**: 交付完成度 `18 / 19 (94.7%)`，验收完成度 `18 / 19 (94.7%)`（`--wave 3` `23/23` 激活项 `PASS`，仅 `T018` 待 Round 2 复核）。
- **当前交付完成度 (Delivered)**: `19 / 19 (100.0%)` — `S0` (`T001`)、`S1` 全量 `13` 项并行任务 (`T002`–`T013` + `T019`)、`S2` 离线工作台与双手册验机 (`T014`–`T016`)、`S3` 三异构模型第一轮盲审 (`T017`) 及 `S4` 统一 `7` 项 Blocker 修复与第二轮 `3/3 PASS` 收敛封版 (`T018` `specs/001-project-m-interview-wiki/COUNCIL.md` & `deliverables/v1.0.0/COUNCIL_REVIEW.md`) 全部 `100%` 落盘闭环。
- **当前验收完成度 (Verified)**: `19 / 19 (100.0%)` — 机器门禁 `G1`–`G5` 经独立 `@verifier` (`#30`) 与全量严格模式 `node bin/verify-all.mjs` 实测全绿 (`0 fail / 0 skip`)，且三席异构模型在 Round 2 (`#47` `Gemini Hydrogen High`, `#48` `Gemini Neon High`, `#52` `Gemini Helium High` 接续 `Claude Sonnet 5.5 High`) 对同一批 `7` 项 Blocker (`PHYS-B1..B3`, `BIZ-B1..B2`, `ARCH-B1..B2`) 达成 **`3/3 PASS` (`7/7 已解决`, `0` 未决反例)** 收敛签收（`G6 PASS`）。

---

## Session S0: Prompt-Pro Grounding & Task Package Freeze (Setup)

**Purpose**: Ground primary PDF/DOCX & historical V6 audit truth, establish North Star pivot, and freeze the 5+1 Prompt-Pro brief and 5-slot task package before parallel execution.

- [x] T001 Author Prompt-Pro 5+1 executable brief, §17 premise check, 5-slot task package, and `我1/我2/你1/你2` ROI comparison table in `deliverables/v1.0.0/PROMPT_PRO_BRIEF.md`

---

## Session S1: 9-Worker Zero-Conflict Parallel Foundation, Domain Corpus, Global SDL Benchmark & QA Harness (13 Tasks: `T002`–`T013` + `T019`)

**Purpose**: Execute Layer-0 raw extraction, OpenLLMWiki AST chassis, Spec-Kit governance contracts, all 20 canonical wiki cards, 5 deep reports (including `T019` Engineering Lead D SDL & global benchmark), `<150`-line distilled skill, deterministic verification suite, and 4 SVG/PNG architectural diagrams concurrently across 9 strictly disjoint worker write-sets.

### Foundational Layer-0 & Governance Chassis (`@raw-harvester`, `@spec-chassis`)

- [x] T002 [P] Extract immutable Layer-0 evidence with SHA-256 provenance and North Star transition audit in `raw/documents/[已脱敏原始凭证]`, `raw/documents/[已脱敏原始凭证]`, `raw/documents/[已脱敏原始凭证]`, and `raw/[已脱敏]`
- [x] T003 [P] Build OpenLLMWiki governance chassis, 20-slug registry (`3 <= related <= 7`, `falsification_condition >= 20` chars, 4 required H2 headings, `0` orphans), and zero-dependency AST graph linter in `AGENTS.md`, `lanes.md`, `schema.md`, `schema.json`, `design.md`, `canonical-terms.json`, `package.json`, and `bin/wiki-lint.mjs`
- [x] T004 [P] Author full Spec-Kit lifecycle artifacts (`S0..S4` & `T001..T018` parity) in `.specify/feature.json`, `.specify/memory/constitution.md`, `specs/001-project-m-interview-wiki/spec.md`, `specs/001-project-m-interview-wiki/checklists/requirements.md`, `specs/001-project-m-interview-wiki/plan.md`, `specs/001-project-m-interview-wiki/research.md`, `specs/001-project-m-interview-wiki/data-model.md`, `specs/001-project-m-interview-wiki/quickstart.md`, `specs/001-project-m-interview-wiki/contracts/deliverable-schema.json`, and `specs/001-project-m-interview-wiki/tasks.md`

### User Story 1 - Founders' Work & Trunk-Branch-Leaf Knowledge Tree (Priority: P1, `@founders-phys`)

**Goal**: Map condensed-matter trunk (`Symmetry -> Band Topology -> DFT -> Single-Crystal Transport`), 4 founder/engineering branches, 2 mandatory corrections (创始人A 某高校 Assistant Professor rank; 联合创始人B *Topogivity* ML chemical rule boundary), and non-physicist vocabulary survival table.  
**Independent Test**: Run `node bin/wiki-lint.mjs` on the 7 US1 cards and verify `reports/01-founders-knowledge-tree.md` (`>= [已脱敏]` CJK chars) contains `助理教授` and `Topogivity` corrections with zero misattributions.

- [x] T005 [P] [US1] Author 5 founder/physics entity cards and 2 falsifiable conclusion cards (`status: "solid"`, `3..7` canonical `related` slugs) in `entity/trunk-symmetry-band-topology.md`, `entity/branch-founder-a-experiment.md`, `entity/branch-researcher-c-dft-computation.md`, `entity/branch-founder-b-topogivity-theory.md`, `entity/branch-engineering-team-upro-execution.md`, `conclusion/physics-trunk-dominates-interview-vocabulary.md`, and `conclusion/topogivity-is-ml-rule-not-llm-engineering.md`
- [x] T006 [P] [US1] Author Founders' Trunk-Branch-Leaf Knowledge Structure & Non-Physicist Vocabulary Survival Report (`>= [已脱敏]` CJK chars) in `reports/01-founders-knowledge-tree.md`

### User Story 2 - Business 4P Marketing Mix, Venture Metrics & Death-Funnel Audit (Priority: P1, `@biz-4p-analyst`)

**Goal**: Audit Project M's 4P marketing mix, reconciled `[金额已脱敏]` RMB seed budget (`[金额已脱敏]` [已脱敏] lab + `[金额已脱敏]` [已脱敏] team/market), `[金额已脱敏]-> [金额已脱敏]-> [已脱敏] -> <10` death funnel, unit economics (`50` groups × `[金额已脱敏]` = `[金额已脱敏]`), and unspoken Capex/TAM bottlenecks.  
**Independent Test**: Run `node bin/wiki-lint.mjs` on the 6 US2 cards and verify `reports/02-business-4p-and-metrics.md` (`>= 4,500` CJK chars) enforces reconciled `[金额已脱敏]` (`[已脱敏]` / `[已脱敏]`) baseline and separates `[documented]` facts from `[inferred]` estimates.

- [x] T007 [P] [US2] Author 3 business entity cards, 1 Miller's Law synthesis MOC, and 2 conclusion cards in `entity/project-m-4p-marketing-mix.md`, `entity/crystal-conversion-death-funnel.md`, `entity/three-stage-rocket-commercialization.md`, `synthesis/project-m-4p-and-unit-economics-moc.md`, `conclusion/academic-flywheel-lowers-stage1-cac-but-caps-tam.md`, and `conclusion/negative-synthesis-data-is-true-defensible-moat.md`
- [x] T008 [P] [US2] Author Business 4P Marketing Mix, Reconciled `[金额已脱敏]` Seed Venture Metrics & Adversarial Bottleneck Audit Report (`>= 4,500` CJK chars) in `reports/02-business-4p-and-metrics.md`

### User Story 3 - `>=10,000`-Char OpenLLMWiki Corpus & 8-Step Expert Thinking Distillation (Priority: P1, `@wiki-distiller`)

**Goal**: Synthesize OpenLLMWiki walk-forward epistemology + AgentOS Two-Layer Hard-Chassis × Soft-Skill RSI into a `>= 10,000` pure Chinese character report and execute the 8-step `expert-thinking-distiller` (`L1–L6`) workflow to produce `<150`-line `skills/project-m-interview-strategist/SKILL.md`.  
**Independent Test**: Verify pure Chinese character regex `[\u4e00-\u9fff]` count on `reports/03-openllmwiki-expert-corpus-and-distillation.md` is `>= 10,000`, `SKILL.md` is `< 150` lines, and L6 status honestly states `"结构就绪 · 能力增益未测（待独立匿名双盲运行后报告）"`.

- [x] T009 [P] [US3] Author 4 OpenLLMWiki/RSI wiki cards and `>= 10,000` pure Chinese character expert corpus & 8-step L1–L6 distillation report in `entity/openllmwiki-walk-forward-epistemology.md`, `entity/two-layer-hard-chassis-soft-skill-rsi.md`, `synthesis/openllmwiki-to-project-m-knowledge-engine-moc.md`, `conclusion/walk-forward-backtesting-prevents-materials-hallucination.md`, and `reports/03-openllmwiki-expert-corpus-and-distillation.md`
- [x] T010 [P] [US3] Package concise (`< 150` lines) target repo skill, `>= 20`-term glossary/decision reference, and held-out blind evaluation suite in `skills/project-m-interview-strategist/SKILL.md`, `skills/project-m-interview-strategist/references/expert-glossary-and-decisions.md`, and `skills/project-m-interview-strategist/references/blind-eval-cases.md`

### User Story 4 - UE4 Packaging Automation & Non-Technical Operator RSI Interview Playbook (Priority: P1, `@ue4-rsi-coach`)

**Goal**: Map 8 concrete UE4 deterministic packaging mechanisms (`179` builds, `62m -> 45m`, `7->1` cmdlet batching, CL-diff skipping, `8x` shader deduplication, `-iterate` determinism) + non-technical operator Hard-Chassis × Soft-Skill RSI onto Project M's self-driving crystal lab, with `60s/3m/5m` pitches and `12` founder-specific Q&A scripts.  
**Independent Test**: Run `node bin/wiki-lint.mjs` on the 3 US4 cards and verify `reports/04-ue4-rsi-interview-playbook.md` (`>= 5,500` CJK chars) covers all 8 isomorphisms, 4 interviewer profiles, 5 taboos, and 6 reverse questions with zero PII/path leaks.

- [x] T011 [P] [US4] Author 3 UE4-RSI isomorphism wiki cards and comprehensive Interview War-Room Playbook (`>= 5,500` CJK chars) in `entity/ue4-packaging-deterministic-dag.md`, `synthesis/ue4-rsi-to-self-driving-crystal-lab-moc.md`, `conclusion/non-technical-operator-rsi-bridges-wetlab-automation.md`, and `reports/04-ue4-rsi-interview-playbook.md`
- [x] T019 [P] [US4] Author Engineering Lead D Autonomous Lab deep-dive, global Self-Driving Materials Lab benchmark (Lila Sciences / Ken Stanley, Periodic Labs, Berkeley A-Lab, Orbital Materials), Prompt-Pro delta, and 14-day Working-Trial proposal in `reports/05-candidate-sdl-and-global-benchmark.md`, `skills/project-m-interview-strategist/references/sdl-global-benchmark-and-intern-pitch.md`, `deliverables/v1.0.0/PROMPT_PRO_DELTA_SDL.md`, and `deliverables/v1.0.0/WORKING_TRIAL_PROPOSAL_CANDIDATE.md`

### User Story 5 (Part A) - Verification Harness & Vector/Raster Diagrams (Priority: P2, `@qa-harness`, `@diagram-artist`)

**Goal**: Build deterministic verification scripts (including negative self-test & headless Playwright runner) and render 4 `1600×960` SVG/PNG diagrams matching `S0..S4` & `T001..T018` IDs 1-to-1.  
**Independent Test**: `node --check` passes on all 3 scripts; `node bin/test-negative-lint.mjs` exits `0`; all 4 PNGs exist (`1600×960`, `> 25 KB`) and pass human visual `read_file` inspection.

- [x] T012 [P] [US5] Implement 4-metric & factual regression verifier, isolated sandbox negative linter self-test, and headless Playwright desktop/mobile UI verifier in `bin/verify-all.mjs`, `bin/test-negative-lint.mjs`, and `bin/verify-workbench-playwright.mjs`
- [x] T013 [P] [US5] Design, render, and visually inspect 4 `1600×960` architectural & knowledge-tree SVG/PNG diagram pairs and manifest in `deliverables/v1.0.0/assets/fig1-spec-dependency-dag.svg`, `deliverables/v1.0.0/assets/fig1-spec-dependency-dag.png`, `deliverables/v1.0.0/assets/fig2-session-parallel-plan.svg`, `deliverables/v1.0.0/assets/fig2-session-parallel-plan.png`, `deliverables/v1.0.0/assets/fig3-data-verification-flow.svg`, `deliverables/v1.0.0/assets/fig3-data-verification-flow.png`, `deliverables/v1.0.0/assets/fig4-founder-knowledge-tree.svg`, `deliverables/v1.0.0/assets/fig4-founder-knowledge-tree.png`, and `deliverables/v1.0.0/assets/diagrams-manifest.json`

---

## Session S2: Offline Workbench Integration, Dual Manuals & Automated Gate Execution (`T014`–`T016`)

**Purpose**: Compile all `S1` cards, reports, and diagrams into an air-gapped single-file interactive workbench and dual user/technical manuals, then execute automated gates `G1`–`G5`.

- [x] T014 [P] [US5] Build zero-external-dependency offline interactive knowledge & interview simulator workbench (`1440×900` desktop & `390×844` mobile responsive) in `deliverables/v1.0.0/workbench.html` (`278,874 B`, `4,062` lines, verified `5/5 PASS` in `#23` & `#30`)
- [x] T015 [P] [US5] Author repository entrypoint, comprehensive handoff guide, interview user product manual, and maintainer technical manual in `README.md`, `deliverables/v1.0.0/HANDOFF.md`, `deliverables/v1.0.0/PRODUCT_MANUAL.md`, and `deliverables/v1.0.0/TECHNICAL_MANUAL.md` (plus decision ledger `DECISION_LOG.tsv`)
- [x] T016 [US5] Execute automated gates `G1`–`G5` (`wiki-lint.mjs`, `test-negative-lint.mjs`, `verify-all.mjs`, `verify-workbench-playwright.mjs` + visual inspection of browser screenshots) producing `deliverables/v1.0.0/verification-report.json`, `deliverables/v1.0.0/playwright-report.json`, and `8` PNG screenshots in `deliverables/v1.0.0/assets/screenshots/` (verified `0` errors / `0` overflow in `#30`)

---

## Session S3: 3-Model Heterogeneous Adversarial Council Blind Critique (`T017`)

**Purpose**: Audit the complete `S2`-verified repository across 3 distinct model families operating blind to surface factual, epistemological, business, or UX blockers (Rule §13).

- [x] T017 [US5] Run Round 1 independent blind adversarial reviews across 3 heterogeneous models (`Claude Sonnet 5.5`, `Gemini Hydrogen`, `Gemini Neon`) and consolidate unified 7-blocker ledger (`PHYS-B1..B3`, `BIZ-B1..B2`, `ARCH-B1..B2`) in `specs/001-project-m-interview-wiki/COUNCIL.md` (to be sealed into `deliverables/v1.0.0/COUNCIL_REVIEW.md` upon Round 2 convergence)

---

## Session S4: Blocker Remediation, Round 2 Convergence & `v1.0.0` Release Seal (`T018`)

**Purpose**: Resolve every reproducible Round 1 blocker, verify Round 2 convergence on the exact same blocker list (`0` unresolved counterexamples), re-run all automated gates `G1`–`G5`, and seal `v1.0.0`.

- [x] T018 [US5] Remediate Round 1 blockers, run Round 2 per-blocker verification across all 3 heterogeneous models (`3/3 PASS` convergence across `#47` `Gemini Hydrogen High`, `#48` `Gemini Neon High`, `#52` `Gemini Helium High` [resumed from `Claude Sonnet 5.5 High`]), verify `bin/verify-all.mjs` & `bin/verify-workbench-playwright.mjs` to `0` failures, and seal final `19/19 (100%)` dual-metric status in `specs/001-project-m-interview-wiki/COUNCIL.md`, `deliverables/v1.0.0/COUNCIL_REVIEW.md`, `deliverables/v1.0.0/HANDOFF.md`, `README.md`, `DECISION_LOG.tsv`, and `specs/001-project-m-interview-wiki/tasks.md`

---

## Dependencies & Parallel Execution Summary

1. **Session Ordering**: `S0 (T001)` → `S1 (13 tasks: T002..T013 + T019 in parallel)` → `S2 (T014 + T015 in parallel -> T016)` → `S3 (T017)` → `S4 (T018)`.
2. **Parallel Wave `S1` (`13` tasks across `9` disjoint workers)**: `T002` through `T013` plus incremental global-SDL & working-trial extension `T019` (`@sdl-lila-benchmark`) hold zero overlapping writable file paths and synchronize on the pre-registered 20 canonical slugs in `canonical-terms.json` (note: architectural diagrams `fig1..fig4` render the `18` baseline Spec-Kit tasks `T001..T018`, with `T019` tracked as the `US4` delta package).
3. **MVP Increment**: Completing `S0` + `US1` (`T005`, `T006`) + `US2` (`T007`, `T008`) + `US4` (`T011`, `T019`) checked by `T003` (`bin/wiki-lint.mjs`) already yields a lint-verified founder/business/SDL/interview playbook; `US3` (`T009`, `T010`) adds the `>=10,000`-char OpenLLMWiki compounding engine & reusable skill; `US5` (`T012`–`T018`) adds visual diagrams, offline interactive workbench, Playwright proof, and 3-model adversarial seal.

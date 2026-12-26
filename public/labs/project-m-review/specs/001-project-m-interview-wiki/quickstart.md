# Quickstart & End-to-End Verification Guide: Project M Interview OpenLLMWiki

**Feature**: `001-project-m-interview-wiki`  
**Schema Reference**: [data-model.md](data-model.md) & [contracts/deliverable-schema.json](contracts/deliverable-schema.json)

---

## 1. Prerequisites

- **Node.js**: `>= 18.x` (`node -v`) — `bin/wiki-lint.mjs`, `bin/test-negative-lint.mjs`, and `bin/verify-all.mjs` require **zero external npm packages**.
- **Local Browser (for Gate `G5` UI check)**: Pre-installed Microsoft Edge or Chromium + local Playwright runtime resolved automatically by `bin/verify-workbench-playwright.mjs`.
- **Working Directory**: Repository root (`Project M/`).

---

## 2. Step-by-Step Validation Scenarios

### Scenario A · Gate `G1`: AST & Undirected Graph Topology Lint + Negative Self-Test

1. Validate all 20 OpenLLMWiki cards across `entity/`, `synthesis/`, and `conclusion/`:
   ```powershell
   node bin/wiki-lint.mjs
   ```
   - **Expected Outcome**: Exit code `0`, reporting `Cards: 20 (entity=11, synthesis=3, conclusion=6)` and `0 errors`.
   - For machine-readable output: `node bin/wiki-lint.mjs --json`.

2. Prove the linter catches malformed cards (Rule §12 negative self-test):
   ```powershell
   node bin/test-negative-lint.mjs
   ```
   - **Expected Outcome**: Exit code `0`, printing JSON `{ "id": "NEG-01", "status": "pass", ... }` confirming `wiki-lint.mjs` returned exit code `1` on an isolated malformed temp card in `os.tmpdir()`.

---

### Scenario B · Gates `G2`–`G4`: 4-Metric Text Audit, `>=10,000` CJK Corpus & Factual Regression Check

1. During `S1` parallel authoring (before `workbench.html` and Council Review exist):
   ```powershell
   node bin/verify-all.mjs --wave 1
   ```
   - **Expected Outcome**: Exit code `0`; all `S0/S1` files pass byte/line/key-heading/UTF-8 checks, while `S2–S4` artifacts report `skip` with explicit scope reason `"本轮范围不含: Wave 2/3/4 待生成"`.

2. Full `v1.0.0` release verification:
   ```powershell
   node bin/verify-all.mjs --out deliverables/v1.0.0/verification-report.json
   ```
   - **Expected Outcome**: Exit code `0` with `fail: 0` and `skip: 0`. Confirms:
     - `reports/03-openllmwiki-expert-corpus-and-distillation.md` pure Chinese character count `>= 10,000`;
     - Reconciled `[金额已脱敏]` (`[金额已脱敏]/ [金额已脱敏]`) seed figures, `助理教授` rank for 创始人A, and `Topogivity` ML chemical rule boundary for 联合创始人B;
     - Original binary files `Project M Technology BP.pdf` (`2,778,491 B`) and `Project M_访谈纪要_20261014.docx` (`1,741,854 B`) untouched;
     - 4 SVG + 4 PNG (`1600×960`) diagrams present with valid PNG `IHDR` dimensions.

---

### Scenario C · Gate `G5`: Offline Single-File Workbench Headless Browser Verification

```powershell
node bin/verify-workbench-playwright.mjs
```

- **Expected Outcome**: Exit code `0`; writes `deliverables/v1.0.0/playwright-report.json` and PNG screenshots under `deliverables/v1.0.0/assets/screenshots/` proving:
  - `0` `console.error`, `0` `pageerror`, and `0` external `http://` or `https://` requests;
  - Desktop (`1440×900`) and Mobile (`390×844`) viewports exhibit `0 px` horizontal overflow across all interactive tabs and search/filter actions.

---

### Scenario D · Gate `G6` & Interview Preparation Walkthrough

1. Open `deliverables/v1.0.0/workbench.html` directly in any browser (offline `file://` supported).
2. Read `deliverables/v1.0.0/PRODUCT_MANUAL.md` for the 90-minute pre-interview study sequence (`Founders Knowledge Tree` → `4P & [金额已脱敏]Unit Economics` → `UE4-RSI 8-Point Isomorphism & Per-Founder Q&A Simulator`).
3. Inspect `deliverables/v1.0.0/COUNCIL_REVIEW.md` to verify Round 1 blind critiques and Round 2 blocker convergence across all 3 heterogeneous models.

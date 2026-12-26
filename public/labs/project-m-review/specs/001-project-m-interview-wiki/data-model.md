# Data Model & Entity Schemas: Project M Interview OpenLLMWiki

**Feature**: `001-project-m-interview-wiki`  
**Date**: 2026-12-26  
**Machine Schemas**: `../../schema.json` (Wiki Card Contract) & `contracts/deliverable-schema.json` (Deliverable & Verification Contract)

---

## 1. Entity Relationship Overview

```mermaid
erDiagram
    RAW_MANIFEST ||--|{ RAW_DOCUMENT : indexes
    CANONICAL_REGISTRY ||--|{ WIKI_CARD : governs
    WIKI_CARD }|--|{ RAW_DOCUMENT : cites_in_sources
    WIKI_CARD }|--|{ WIKI_CARD : links_via_related_3_to_7
    WIKI_CARD ||--o{ TOPIC_REPORT : synthesizes_into
    TOPIC_REPORT ||--o| DISTILLED_SKILL : distills_into
    VERIFICATION_REPORT ||--|{ CHECK_RESULT : aggregates
    COUNCIL_LEDGER ||--|{ BLOCKER_ITEM : tracks_convergence
```

---

## 2. Core Data Entities & Field Constraints

### 2.1 `RawEvidenceDocument` & `RawManifest` (`raw/[已脱敏]`)

| Field | Type | Required | Validation Rule / Constraint |
| --- | --- | --- | --- |
| `generated_at` | `string (ISO-8601)` | Yes | Valid UTC timestamp |
| `binary_sources` | `array<AssetHash>` | Yes | Exact `2` entries: `Project M Technology BP.pdf` (`2,778,491` bytes) & `Project M_访谈纪要_20261014.docx` (`1,741,854` bytes) |
| `extracted_documents` | `array<AssetHash>` | Yes | Exact `3` entries under `raw/documents/*.md` with `sha256` (`^[a-f0-9]{64}$`), `bytes > 1000`, `lines > 20`, zero host user-home paths |

### 2.2 `WikiCard` (`entity/*.md`, `synthesis/*.md`, `conclusion/*.md`)

| Field | Type | Required | Validation Rule / Constraint |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Matches `^[a-z0-9]+(?:-[a-z0-9]+)*$`, equals filename without `.md`, globally unique across layers, registered in `canonical-terms.json` |
| `title` | `string` | Yes | Non-empty (`trim().length >= 4`) |
| `layer` | `enum` | Yes | `"entity"` \| `"synthesis"` \| `"conclusion"` — MUST match parent directory name |
| `category` | `enum` | Yes | `"founder"` \| `"physics"` \| `"business"` \| `"engineering"` \| `"rsi"` \| `"synthesis"` \| `"conclusion"` |
| `status` | `enum` | Yes | `"solid"` \| `"draft"` |
| `confidence` | `enum` | Yes | `"[measured]"` \| `"[documented]"` \| `"[inferred]"` |
| `sources` | `string[]` | Yes | `length >= 1`; each starts with `"raw/documents/"`, no `..`, target file exists when `raw/documents/` exists |
| `related` | `string[]` | Yes | **Miller's Law**: `3 <= length <= 7`, unique items, `!includes(id)`, every slug exists on disk inside `--root` or in `canonical-terms.json` |
| `falsification_condition` | `string` | Yes | Non-placeholder testable Popperian boundary, `trim().length >= 20` |
| `body_sections` | `Markdown H2[]` | Yes | Must include `## 核心命题与定义`, `## 证据与溯源`, `## 铁人反方辩护与失效边界`, `## 面试与决策挂钩`, each with `>= 10` chars body text |

#### Lifecycle State Transitions (`status`)

- `draft` → `solid`: Promoted once cross-checked against Layer-0 `raw/documents/`, equipped with finite `falsification_condition` & Steel-man dissent, and passing `node bin/wiki-lint.mjs` with `0` errors.
- `solid` → `contested` *(future maintenance state)*: Triggered if post-interview feedback or new experimental evidence contradicts the card's claim.

---

## 3. Canonical 20-Card Registry (`canonical-terms.json`)

| # | Canonical Slug (`id`) | Layer | Category | Owner Task | Core Role in Graph |
| --- | --- | --- | --- | --- | --- |
| 1 | `trunk-symmetry-band-topology` | `entity` | `physics` | `T005` | Condensed-matter trunk (space groups -> band topology -> DFT -> crystal transport) |
| 2 | `branch-founder-a-experiment` | `entity` | `founder` | `T005` | Founder A (某高校 Assistant Prof.): flux/CVT single crystals, quantum transport |
| 3 | `branch-researcher-c-dft-computation` | `entity` | `founder` | `T005` | Advisor C (IOP CAS): high-throughput DFT, `Materiae`, `WannierTools` |
| 4 | `branch-founder-b-topogivity-theory` | `entity` | `founder` | `T005` | Co-founder B (某高校 Assistant Prof.): band topology & *Topogivity* ML chemical rule |
| 5 | `branch-engineering-team-upro-execution` | `entity` | `founder` | `T005` | Operations Lead F (CEO/COO), Engineering Lead D (`Project M Agent`), Team Member E (`u-Pro`) & harness gap |
| 6 | `project-m-4p-marketing-mix` | `entity` | `business` | `T007` | Product/Price/Place/Promotion mix for B2R single crystals & R&D POCs |
| 7 | `crystal-conversion-death-funnel` | `entity` | `business` | `T007` | `[金额已脱敏]-> [金额已脱敏]-> [已脱敏] -> <10` discovery-to-manufacturing attrition funnel |
| 8 | `three-stage-rocket-commercialization` | `entity` | `business` | `T007` | Stage 1 crystals/POC -> Stage 2 `Project M Fab` IP/supply -> Stage 3 `MatterSense` cloud |
| 9 | `openllmwiki-walk-forward-epistemology` | `entity` | `rsi` | `T009` | Immutable Layer-0, no look-ahead bias, walk-forward deviation writeback |
| 10 | `two-layer-hard-chassis-soft-skill-rsi` | `entity` | `rsi` | `T009` | Hard safety chassis × soft editable `SKILL.md` non-parametric RSI with replay gate |
| 11 | `ue4-packaging-deterministic-dag` | `entity` | `engineering` | `T011` | 179-build telemetry (`62m -> 45m`), 7->1 fusion, CL-diff skip, 8x dedup, `-iterate` |
| 12 | `project-m-4p-and-unit-economics-moc` | `synthesis` | `synthesis` | `T007` | MOC bridging `[金额已脱敏]` (`[已脱敏]/[已脱敏]`) capex, furnace utilization & academic CAC/TAM |
| 13 | `openllmwiki-to-project-m-knowledge-engine-moc` | `synthesis` | `synthesis` | `T009` | MOC mapping OpenLLMWiki compounding epistemology to dry-wet materials data flywheel |
| 14 | `ue4-rsi-to-self-driving-crystal-lab-moc` | `synthesis` | `synthesis` | `T011` | MOC connecting 8 UE4 deterministic pipeline & RSI mechanisms to unmanned crystal lab |
| 15 | `physics-trunk-dominates-interview-vocabulary` | `conclusion` | `conclusion` | `T005` | Claim: Engineering proposals must anchor onto physical invariants rather than generic AI buzz |
| 16 | `topogivity-is-ml-rule-not-llm-engineering` | `conclusion` | `conclusion` | `T005` | Claim: *Topogivity* is chemical heuristic discovery, leaving production agent harness open |
| 17 | `academic-flywheel-lowers-stage1-cac-but-caps-tam` | `conclusion` | `conclusion` | `T007` | Claim: Co-authorship yields near-zero Stage-1 CAC (~`[金额已脱敏]`), but caps B2R TAM |
| 18 | `negative-synthesis-data-is-true-defensible-moat` | `conclusion` | `conclusion` | `T007` | Claim: Failed growth batches & process windows outlast the 2-year IOP DB exclusivity window |
| 19 | `walk-forward-backtesting-prevents-materials-hallucination` | `conclusion` | `conclusion` | `T009` | Claim: Walk-forward calibration & batch failure writeback halt generative crystal hallucination |
| 20 | `non-technical-operator-rsi-bridges-wetlab-automation` | `conclusion` | `conclusion` | `T011` | Claim: Constrained-card UX + Hard-Chassis RSI lets non-coder lab technicians run automation safely |

---

## 4. Verification & Council Entities

### 4.1 `VerificationReport` (`deliverables/v1.0.0/verification-report.json`)

- `generated_at`: ISO-8601 string
- `summary`: `{ total: integer, pass: integer, fail: integer, skip: integer }` (in release seal: `fail === 0` and `skip === 0`)
- `metrics`: `{ total_cards: 20, report03_cjk_chars: integer (>= 10000), total_repo_cjk_chars: integer, text_artifacts_checked: integer }`
- `checks`: array of `{ id: string, status: "pass" | "fail" | "skip", detail: string, evidence: object }` where every text artifact `evidence` prints `bytes`, `lines`, `required_fields_ok`, and `utf8_valid`.

### 4.2 `PlaywrightReport` (`deliverables/v1.0.0/playwright-report.json`)

- `generated_at`: ISO-8601 string
- `workbench_url`: local `file://` URL (sanitized relative representation in report)
- `console_errors`: `0`
- `page_errors`: `0`
- `external_requests`: `0`
- `viewports`: desktop (`1440×900`, `scrollWidth <= 1440`) & mobile (`390×844`, `scrollWidth <= 390`)
- `tabs_tested`: array of interactive tab IDs clicked (`>= 5`)
- `screenshots`: array of `{ file: string, width: integer, height: integer, bytes: integer (> 10000) }` parsed directly from PNG `IHDR` headers.

### 4.3 `CouncilReviewLedger` (`deliverables/v1.0.0/COUNCIL_REVIEW.md`)

- Records `3` distinct model seats (`Claude Sonnet 5.5`, `Gemini Hydrogen`, `Gemini Neon`), Round 1 blind verdicts, consolidated numbered blockers (`BLK-01..BLK-N`), exact file diffs applied, and Round 2 per-blocker verdicts (`已解决` / `明确拒绝附理由` / `未解决`, requiring `0` `未解决` to seal `v1.0.0`).

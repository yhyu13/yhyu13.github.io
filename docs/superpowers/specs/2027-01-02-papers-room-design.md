# Papers Volume & Monograph Reading Room (`Field Manual · VI · Papers`)

Date: 2027-01-02
Status: Implemented for Issue #59
Author: Hang Yu + Chief of Staff

## Problem & Design Goal

The personal library at `yhyu13.github.io` organizes Hang Yu's public desk into clothbound CSS 3D **Field Manuals** (`Identity`, `Craft`, `Archive`, `Video Slides`, `Courses`). Up to now:
- `Archive` (`Field Manual · III`) holds inline prose field notes and literature reviews.
- `Video Slides` (`Field Manual · IV`) holds single-PDF slide decks paired with external talks.
- `Courses` (`Field Manual · V`) holds multi-lecture courseware bundles.

None of these volumes is shaped for **original research monographs & reproducible scientific preprints**—which bring together a compiled camera-ready manuscript PDF, a visual/engineering supplement PDF, high-resolution empirical plates, a reproducible Docker + GitHub repository, a one-click BibTeX citation, and a bilingual plain-language glossary, and which will grow over time as Hang publishes more papers.

## Design Decisions

### 1. A Sixth Clothbound Volume on the Main Shelf: `Field Manual · VI — Papers`
- **Shelf identity:** `id: "papers"`, `kicker: "Field Manual · VI"`, `coverTitle: "Papers"`, `subtitle: "Research · Preprints"`, `footer: "Monographs · Code · PDF"`, `coverColor: "#633f48"` (deep oxblood/burgundy bookcloth) with `--cover-ink: #2a151b` debossed lettering.
- **Six-book responsive shelf choreography:** All four responsive shelf breakpoints in `src/styles/field-manuals.css` (wide desktop `>= 1180px`, small desktop `900..1179px`, mobile snap rail `<= 899.98px` + short landscape `<= 500px`, and phone portrait `<= 639.98px`) distribute the six volumes across `~8% .. 92%` so every cover stays clear of viewport edges, `Archive` (index `2`) remains the initial centered mobile rail focus, and zero horizontal overflow occurs down to `320px`.

### 2. Static Assets Under `public/papers/<slug>/files/` (Never Shadowing SPA Routes)
Following the `Courses` volume invariant:
- `/papers` → SPA route opening `<Library openId="papers" />` with `<PaperShelf />` on the right-hand desk.
- `/papers/:slug` → SPA route opening `<PaperPage />`, a dedicated full-desk **Monograph & Specimen Reading Room**.
- `public/papers/<slug>/files/*` → static PDFs and high-resolution empirical figure plates (`VMWM_2017_Rewind_Paper.pdf`, `VMWM_2017_Supplement.pdf`, `plate-*.png`). **No `index.html` ever sits at `public/papers/<slug>/`**, preventing GitHub Pages directory shadowing.

### 3. Aesthetic & Functional Architecture of the Paper Room (`PaperShelf` & `PaperPage`)
To match the warm editorial Field Manuals world (`--ink: #29251d`, `--paper: #eadfc7`, `--pink: #c3a47b`, `Iowan Old Style / Palatino` serif typography) while making the Paper Room uniquely memorable and anti-slop:
1. **The Offprint Folio Shelf (`/papers`, `PaperShelf.tsx`)**:
   - Displays a research ledger header (domain filter pills + reproducible monograph manifesto), tactile offprint folio cards with call numbers (`FM-P01`), panorama specimen strips, key verified metric stamps, and an honest "Next on the Research Bench" ledger previewing upcoming investigations without inflating the published paper count.
2. **The Monograph & Specimen Reading Room (`/papers/:slug`, `PaperPage.tsx`)**:
   - **Frontispiece & Plain-English Abstract**: Balanced serif display title (`text-wrap: balance`), call-number ribbon, affiliation, epistemic horizon badge, plain-English abstract (`text-wrap: pretty`), key empirical findings strip, and direct download/repo pills.
   - **Dual-Document Inline Manuscript Desk (`pdf.js`, lazy-loaded only on `/papers/:slug`)**: Lets readers toggle smoothly between the **Main Paper PDF** and the **Visual & Reproducibility Supplement PDF** right on the desk, with keyboard/touch page turning, page thumbnails/jump controls, and zero `pdf.js` cost on `/` or `/papers` (preserving the `<= 300 kB` entry chunk budget).
   - **Empirical Specimen Plates (`role="tablist"` with underline indicator & `hidden="until-found"` panels)**: Interactive plate viewer showcasing high-resolution figures alongside plain-English explanations and observed metric callouts, remaining searchable via browser Find-in-Page (`beforematch` state sync).
   - **Reproducibility & Citation Vault**: One-click accessible copy buttons (with `role="status"` live feedback and check-glyph state) for both the **BibTeX citation** and the **3-line Linux Docker reproduction commands**.
   - **Bilingual Plain-Language Field Glossary (`<details>` disclosures)**: Searchable Chinese-English plain-talk glossary organized by domain so readers outside neuroscience or RL can read every concept effortlessly.

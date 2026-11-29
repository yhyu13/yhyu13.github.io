# One-page profile PDF in Identity (Refs #48)

The owner asked to publish the reviewed November 28 one-page profile on the personal website. Add it to the existing Identity profile actions as `下载一页版 PDF`. The static file lives at `/profile/hang-yu-one-page.pdf`; the path is declared in `src/data/profile.ts` so the internal-link check verifies it.

The November 28 PDF is a standalone summary, not a rendering of the canonical Markdown. Keep the original PDF, Markdown, integrity manifest and clipboard flow unchanged. Do not publish source notes or alter photos, contact details, weekly posts, automation or routes.

Use the reviewed one-page A4 artifact verbatim (SHA-256 `43f24e09e22c18ba76e8f59a8304a2c9ba4cbec2ce9889779bd5d9cba2d663b8`). Playwright must exercise the new native download, match its bytes against the checked-in PDF, and include the fourth control in narrow-screen and keyboard checks. Verify the exact PDF and link on GitHub Pages after deployment. Roll back by reverting the implementation squash commit through a PR.

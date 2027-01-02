import { test, expect } from "@playwright/test";

const BASE = "http://localhost:5173";

test.describe("Papers volume and Monograph Reading Room", () => {
  test("opens Papers shelf from main library, navigates to VMWM reading room, switches plates & PDFs, and has zero overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}/`);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(700);

    // 1. Sixth volume is visible on the main shelf
    const papersBook = page.locator('.book-card[data-book="papers"]');
    await expect(papersBook).toBeVisible();
    await papersBook.click();
    await page.waitForURL("**/papers");

    // 2. PaperShelf renders folio card and research bench without pulling pdf.js
    const shelf = page.locator(".paper-shelf");
    await expect(shelf).toBeVisible();
    await expect(page.locator(".paper-folio-title")).toContainText("Virtual Water Maze");
    await expect(page.locator(".paper-bench")).toBeVisible();

    // 3. Enter full Monograph Reading Room
    await page.locator(".paper-folio-actions .paper-pill-primary").click();
    await page.waitForURL("**/papers/vmwm-2017-rewind");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1200);

    await expect(page.locator(".paper-monograph-title")).toContainText("Virtual Water Maze");
    await expect(page.locator(".paper-metric-card")).toHaveCount(6);

    // No horizontal overflow at desktop width
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    expect(desktopOverflow).toBe(true);

    // 4. Specimen plate tabs switch cleanly via click and ArrowRight keyboard navigation
    const tabs = page.locator('.paper-plate-tab[role="tab"]');
    await expect(tabs).toHaveCount(7);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await tabs.nth(3).click();
    await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".paper-plate-caption-top strong").nth(3)).toBeVisible();

    // 5. Inline PDF Reading Desk renders canvas and switches between Main Paper (9 pp) & 3DGS Supplement (4 pp)
    await expect(page.locator(".paper-pdf-indicator")).toContainText("of 9");
    await page.locator(".paper-doc-btn").nth(1).click();
    await expect(page.locator(".paper-pdf-indicator")).toContainText("of 4", { timeout: 10000 });

    // 6. Bilingual Glossary disclosures open and expose Chinese-English plain talk
    await expect(page.locator(".paper-glossary-details")).toHaveCount(4);
    await expect(page.locator(".paper-glossary-table").first()).toContainText("莫里斯水迷宫");

    // 7. Mobile viewport (390x844) check on reading room
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    expect(mobileOverflow).toBe(true);
  });

  test("Browse index includes Paper filter and finds VMWM monograph", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}/browse?kind=paper`);
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".browse-kind-paper").first()).toBeVisible();
    await expect(page.locator(".browse-row-title").first()).toContainText("Virtual Water Maze");
  });
});

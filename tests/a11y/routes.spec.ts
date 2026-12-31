import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/method",
  "/engagements",
  "/proof",
  "/hawi",
  "/faq",
  "/enquire",
  "/check",
  "/library",
  "/privacy",
  "/terms",
  "/cookies",
  "/nda",
];

for (const route of routes) {
  test(`${route} has no WCAG A or AA violations`, async ({ page }) => {
    // Animations fade text in from opacity 0; audit the settled state.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await page.waitForLoadState("networkidle");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}

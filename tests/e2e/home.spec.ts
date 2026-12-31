import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
  test("loads the story and the primary routes", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Lucid Elegance/i);
    await expect(page.locator("h1")).toContainText("Know your market");

    const header = page.locator("header");
    const primaryNav = header.locator('nav[aria-label="Primary"]');

    for (const href of [
      "/method",
      "/engagements",
      "/proof",
      "/hawi",
      "/faq",
      "/library",
    ]) {
      await expect(primaryNav.locator(`a[href="${href}"]`)).toHaveCount(1);
    }

    await expect(
      header.locator('a[href="/enquire"]', { hasText: "Book a briefing" }),
    ).toHaveCount(1);
    await expect(
      header.locator('a[href="/check"][aria-label="Take the Self-Check"]'),
    ).toHaveCount(1);

    await expect(page.locator("[data-story-chapter]")).toHaveCount(6);
    await expect(page.getByRole("contentinfo")).toContainText(
      "London standards",
    );
  });

  test("does not overflow horizontally", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("the London clock renders local time", async ({ page }) => {
    await page.goto("/");
    const clock = page
      .locator("header")
      .getByLabel("Current time in London and Addis Ababa");
    if (await clock.isVisible()) {
      await expect(clock).toContainText(/LDN/i);
      await expect(clock).toContainText(/\d{2}:\d{2}/);
    }
  });
});

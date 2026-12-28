import { expect, test, type Page } from "@playwright/test";

async function runCheck(page: Page, sector: string) {
  // Keep the result local and fast; the narrative API is optional.
  await page.route("**/api/narrative", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "unavailable in test" }),
    }),
  );

  await page.goto("/check");
  await page.getByRole("button", { name: "Start the sixteen questions" }).click();
  await page.getByRole("button", { name: sector }).click();
  await page.getByRole("button", { name: "Continue to the questions" }).click();

  await expect(page.getByText(new RegExp(`${sector} ·`))).toBeVisible();

  for (let index = 0; index < 16; index += 1) {
    const answer = page.locator('[role="group"] .choice').first();
    await expect(answer).toBeVisible();
    await answer.click();

    const label = index === 15 ? "See my result" : "Next";
    await page.getByRole("button", { name: label, exact: true }).click();
  }

  await expect(
    page.getByRole("heading", {
      name: "Help me show what this is worth to you.",
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Run my simulation" }).click();
  await page
    .getByRole("button", { name: /Show me the result|See my impact/ })
    .click();

  await expect(page).toHaveURL(/\/check\/impact$/, { timeout: 20_000 });
  await expect(page.getByText("01 · The score")).toBeVisible();
}

test.describe("Self-Check", () => {
  test("answers sixteen questions and reaches the simulated impact", async ({ page }) => {
    await runCheck(page, "Hotel or lodge");

    await expect(
      page.getByRole("heading", { name: "100 guests set out to find you." }),
    ).toBeVisible();
  });

  test("adapts the flow to a clinic", async ({ page }) => {
    await runCheck(page, "Clinic or wellness practice");

    await expect(
      page.getByRole("heading", { name: "100 patients set out to find you." }),
    ).toBeVisible();
    await expect(page.getByText("Booked and satisfied", { exact: true })).toBeVisible();
  });
});

import { expect, test } from "@playwright/test";

test.describe("Quick lead", () => {
  test("sends a quick enquiry and shows the receipt", async ({ page }) => {
    await page.route("**/api/leads", async (route) => {
      expect(route.request().method()).toBe("POST");
      const body = route.request().postDataJSON();
      expect(body.kind).toBe("quick");
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, id: "test-lead" }),
      });
    });

    await page.goto("/");
    await page.locator("#quick-name").scrollIntoViewIfNeeded();

    await page.locator("#quick-name").fill("Test Guest");
    await page.locator("#quick-business").fill("Sample Hotel A");
    await page.locator("#quick-email").fill("guest@example.com");
    await page.locator("#quick-note").fill("Check the booking confirmation.");
    await page
      .getByRole("checkbox", { name: /I agree that Lucid Elegance/i })
      .check();
    await page.getByRole("button", { name: "Send the enquiry" }).click();

    await expect(page.getByRole("status")).toContainText("Thank you");
    await expect(page.getByRole("status")).toContainText("next working day");
  });

  test("shows an error when the API refuses the enquiry", async ({ page }) => {
    await page.route("**/api/leads", (route) =>
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "The enquiry could not be sent." }),
      }),
    );

    await page.goto("/");
    await page.locator("#quick-name").scrollIntoViewIfNeeded();

    await page.locator("#quick-name").fill("Test Guest");
    await page.locator("#quick-business").fill("Sample Hotel A");
    await page.locator("#quick-email").fill("guest@example.com");
    await page
      .getByRole("checkbox", { name: /I agree that Lucid Elegance/i })
      .check();
    await page.getByRole("button", { name: "Send the enquiry" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText(
      "The enquiry could not be sent.",
    );
  });
});

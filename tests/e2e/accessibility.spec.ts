import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("accessibility", () => {
  test("home, privacy, and terms have no serious axe violations", async ({
    page,
  }) => {
    for (const route of ["/", "/privacy", "/terms"] as const) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = results.violations.filter(
        (violation) =>
          violation.impact === "critical" || violation.impact === "serious",
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    }
  });

  test("supports keyboard type switching, customize, and reset", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("#payload-url")).toBeFocused();

    await page.getByRole("radio", { name: "URL" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#payload-text")).toBeFocused();
    await expect(page.getByRole("radio", { name: "Text" })).toHaveAttribute(
      "aria-checked",
      "true",
    );

    await page.locator("summary", { hasText: "Customize" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#qr-foreground")).toBeVisible();

    await page.getByRole("radio", { name: "URL" }).click();
    await page.locator("#payload-url").fill("https://example.com/a11y");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(page.locator("#payload-url")).toBeFocused();
    await expect(page.locator("#payload-url")).toHaveValue("");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeDisabled();
  });
});

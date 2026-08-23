import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { E2E_SHELL_ROUTES } from "@/lib/legal";

test.describe("accessibility", () => {
  for (const route of E2E_SHELL_ROUTES) {
    test(`${route} has no serious axe violations`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = results.violations.filter(
        (violation) =>
          violation.impact === "critical" || violation.impact === "serious",
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    });
  }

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

  test("announces disabled export, preview updates, and skip-link target", async ({
    page,
  }) => {
    await page.goto("/");
    const png = page.getByRole("button", { name: "Download PNG" });
    const svg = page.getByRole("button", { name: "Download SVG" });
    await expect(png).toBeDisabled();
    await expect(svg).toBeDisabled();
    await expect(png).toHaveAttribute("aria-describedby", "export-status");
    await expect(svg).toHaveAttribute("aria-describedby", "export-status");
    await expect(page.locator("#export-status")).toHaveText(
      /export is disabled until the current input is valid/i,
    );

    await page.getByRole("link", { name: "Skip to content" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();

    await page.locator("#payload-url").fill("https://example.com/a11y-busy");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await expect(png).toBeEnabled();
    await expect(page.locator("#export-status")).toHaveText(
      /export is ready for the current payload/i,
    );

    await page.locator("#payload-url").pressSequentially("z");
    await expect(page.getByRole("region", { name: "Preview" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await expect(page.getByText("Updating the preview for the current input.")).toBeVisible();
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Preview" })).not.toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  test("customize, expert, and Wi-Fi disclosures are keyboard operable", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("#payload-url")).toBeFocused();
    await page.locator("summary", { hasText: "Customize" }).focus();
    await page.keyboard.press("Enter");
    await expect(
      page.locator("details").filter({
        has: page.locator("summary", { hasText: /^Customize$/ }),
      }),
    ).toHaveAttribute("open");
    await expect(page.locator("#qr-foreground")).toBeVisible();
    await expect(page.locator("#qr-foreground-hex")).toHaveAttribute(
      "aria-label",
      "Foreground hex",
    );
    await expect(page.locator("#qr-background-hex")).toHaveAttribute(
      "aria-label",
      "Background hex",
    );

    await expect(page.locator("#qr-quiet-zone")).toBeVisible();
    await expect(page.locator("#qr-ecc")).toBeVisible();

    await page.getByRole("radio", { name: "Wi-Fi" }).click();
    await page.locator("summary", { hasText: "Optional Wi-Fi fields" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByLabel("Hidden network")).toBeVisible();
    await expect(page.locator("#payload-wifi-password")).toHaveAttribute(
      "aria-describedby",
      /payload-wifi-password-hint/,
    );
  });
});

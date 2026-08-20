import { expect, test } from "@playwright/test";
import { E2E_SHELL_ROUTES } from "@/lib/legal";

const routes = E2E_SHELL_ROUTES;

test.describe("footer contract", () => {
  for (const route of routes) {
    test(`${route} shows the required attribution`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveTitle(/QR Generator/);
      const footer = page.locator("footer");
      await expect(footer).toContainText("Developed by Alexandru Jungean");
      const link = footer.locator('a[href="https://alexjungean.com"]');
      await expect(link).toHaveText("Alexandru Jungean");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  }
});

import { expect, test } from "@playwright/test";

test.describe("supporting content", () => {
  test("keeps the homepage on the generator", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#payload-url")).toBeVisible();
    await expect(page.getByRole("link", { name: "QR Generator" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Other tools" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "QR Generator" })).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Questions" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "About this generator" }),
    ).toHaveCount(0);
  });

  test("serves llms.txt without third-party hosts", async ({ page }) => {
    const response = await page.goto("/llms.txt");
    expect(response?.ok()).toBeTruthy();
    const body = (await response?.text()) ?? "";
    expect(body).toContain("QR Generator");
    expect(body).toContain("Scan success is not guaranteed");
    expect(body).not.toMatch(/googletagmanager|plausible|sentry\.io/i);
  });
});

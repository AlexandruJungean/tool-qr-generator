import { expect, test } from "@playwright/test";

test.describe("supporting content", () => {
  test("shows the FAQ after the generator", async ({ page }) => {
    await page.goto("/");
    const faq = page.getByRole("heading", { name: "Questions" });
    await expect(faq).toBeVisible();
    await expect(page.locator("#payload-url")).toBeVisible();
    const faqBox = await faq.boundingBox();
    const inputBox = await page.locator("#payload-url").boundingBox();
    expect(faqBox && inputBox && faqBox.y > inputBox.y).toBe(true);
    const questions = page.getByRole("region", { name: "Questions" });
    await questions.getByText("Does my content leave this browser?").click();
    await expect(questions.getByText(/stay in browser memory/i)).toBeVisible();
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

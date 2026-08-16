import { expect, test } from "@playwright/test";

test.describe("generator failure paths", () => {
  test("switching types and reset cannot export a stale payload", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#payload-url").fill("https://secret.example/stale");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();

    await page.getByRole("radio", { name: "Text" }).click();
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeDisabled();
    await expect(page.locator("#payload-text")).toHaveValue("");
    await expect(page.locator("#payload-url")).toHaveCount(0);

    await page.getByRole("radio", { name: "URL" }).click();
    await page.locator("#payload-url").fill("https://example.com/reset");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await page.locator("summary", { hasText: "Customize" }).click();
    await page.locator("#qr-foreground-hex").fill("#111111");
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(page.locator("#payload-url")).toHaveValue("");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeDisabled();
    await page.locator("summary", { hasText: "Customize" }).click();
    await expect(page.locator("#qr-foreground-hex")).toHaveValue("#181818");
  });

  test("rejects an SVG logo and cannot shrink the quiet zone below 4", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("summary", { hasText: "Customize" }).click();
    await page.locator("#qr-logo").setInputFiles({
      name: "logo.svg",
      mimeType: "image/svg+xml",
      buffer: Buffer.from(
        '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
      ),
    });
    await expect(page.getByText(/svg or markup logo input is not allowed/i)).toBeVisible();

    await page.locator("summary", { hasText: "Expert controls" }).click();
    await page.locator("#qr-quiet-zone").fill("2");
    await expect(page.locator("#qr-quiet-zone")).toHaveValue("4");
  });

  test("shows a contrast heuristic when colors are too similar", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("summary", { hasText: "Customize" }).click();
    await page.locator("#qr-foreground-hex").fill("#eeeeee");
    await page.locator("#qr-background-hex").fill("#ffffff");
    await expect(page.getByRole("status").filter({ hasText: /heuristic/i })).toBeVisible();
  });

  test("sends security headers on tool routes", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBeTruthy();
    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("no-referrer");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["content-security-policy"]).not.toContain("report-uri");
    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["strict-transport-security"]).toContain("max-age=31536000");
  });

  test("places phone-context and Wi-Fi password errors on the causing field", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("radio", { name: "Phone" }).click();
    await page.locator("#payload-phone").fill("5550100");
    await expect(page.locator("#payload-phone-context-error")).toBeVisible();
    await expect(page.locator("#payload-phone-error")).toHaveCount(0);

    await page.getByRole("radio", { name: "Wi-Fi" }).click();
    await page.locator("#payload-wifi-ssid").fill("Cafe");
    await expect(page.locator("#payload-wifi-password-error")).toBeVisible();
    await expect(page.locator("#payload-wifi-ssid-error")).toHaveCount(0);
    await expect(
      page.getByText(/shown so you can check it/i),
    ).toBeVisible();
  });
});

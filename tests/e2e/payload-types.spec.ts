import { expect, test } from "@playwright/test";

const cases = [
  {
    type: "URL",
    fill: async (page: import("@playwright/test").Page) => {
      await page.locator("#payload-url").fill("https://example.com/all-types");
    },
  },
  {
    type: "Text",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "Text" }).click();
      await page.locator("#payload-text").fill("Café QRMint");
    },
  },
  {
    type: "Email",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "Email" }).click();
      await page.locator("#payload-email-to").fill("user@example.com");
    },
  },
  {
    type: "Phone",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "Phone" }).click();
      await page.locator("#payload-phone").fill("+14155550100");
    },
  },
  {
    type: "SMS",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "SMS" }).click();
      await page.locator("#payload-sms").fill("+14155550100");
    },
  },
  {
    type: "Wi-Fi",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "Wi-Fi" }).click();
      await page.locator("#payload-wifi-ssid").fill("CafeNet");
      await page.locator("#payload-wifi-password").fill("secret-pass");
    },
  },
  {
    type: "vCard",
    fill: async (page: import("@playwright/test").Page) => {
      await page.getByRole("radio", { name: "vCard" }).click();
      await page.locator("#payload-vcard-fn").fill("Jane Doe");
    },
  },
] as const;

test.describe("all payload types", () => {
  for (const item of cases) {
    test(`creates a live preview for ${item.type}`, async ({ page }) => {
      await page.goto("/");
      await item.fill(page);
      await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible({
        timeout: 5_000,
      });
      await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
    });
  }

  test("keeps Wi-Fi and vCard optional fields collapsed", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("radio", { name: "Wi-Fi" }).click();
    await expect(page.locator("summary", { hasText: "Optional Wi-Fi fields" })).toBeVisible();
    await expect(page.getByLabel("Hidden network")).toBeHidden();
    await page.locator("summary", { hasText: "Optional Wi-Fi fields" }).click();
    await expect(page.getByLabel("Hidden network")).toBeVisible();

    await page.getByRole("radio", { name: "vCard" }).click();
    await expect(page.locator("summary", { hasText: "Optional vCard fields" })).toBeVisible();
    await expect(page.locator("#payload-vcard-given")).toBeHidden();
    await page.locator("summary", { hasText: "Optional vCard fields" }).click();
    await expect(page.locator("#payload-vcard-given")).toBeVisible();
  });
});

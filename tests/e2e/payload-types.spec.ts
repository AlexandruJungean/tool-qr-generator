import { expect, test, type Page } from "@playwright/test";
import { serializePayload, type PayloadInput } from "@/lib/qr";
import { decodePngQr, downloadBytes } from "./helpers/download";

const cases: Array<{
  type: string;
  input: PayloadInput;
  fill: (page: Page) => Promise<void>;
}> = [
  {
    type: "URL",
    input: { type: "url", url: "https://example.com/all-types" },
    fill: async (page) => {
      await page.locator("#payload-url").fill("https://example.com/all-types");
    },
  },
  {
    type: "Text",
    input: {
      type: "text",
      text: "Hello QRMint from the in-browser text payload.",
    },
    fill: async (page) => {
      await page.getByRole("radio", { name: "Text" }).click();
      await page
        .locator("#payload-text")
        .fill("Hello QRMint from the in-browser text payload.");
    },
  },
  {
    type: "Email",
    input: {
      type: "email",
      to: "user@example.com",
      subject: "Hello",
      body: "Hi there",
    },
    fill: async (page) => {
      await page.getByRole("radio", { name: "Email" }).click();
      await page.locator("#payload-email-to").fill("user@example.com");
      await page.locator("#payload-email-subject").fill("Hello");
      await page.locator("#payload-email-body").fill("Hi there");
    },
  },
  {
    type: "Phone",
    input: { type: "phone", number: "+14155550100" },
    fill: async (page) => {
      await page.getByRole("radio", { name: "Phone" }).click();
      await page.locator("#payload-phone").fill("+14155550100");
    },
  },
  {
    type: "SMS",
    input: {
      type: "sms",
      recipients: "+14155550100",
      body: "Hello from SMS",
    },
    fill: async (page) => {
      await page.getByRole("radio", { name: "SMS" }).click();
      await page.locator("#payload-sms").fill("+14155550100");
      await page.locator("#payload-sms-body").fill("Hello from SMS");
    },
  },
  {
    type: "Wi-Fi",
    input: {
      type: "wifi",
      ssid: "CafeNet",
      authentication: "WPA",
      password: "secret-pass",
      hidden: true,
    },
    fill: async (page) => {
      await page.getByRole("radio", { name: "Wi-Fi" }).click();
      await page.locator("#payload-wifi-ssid").fill("CafeNet");
      await page.locator("#payload-wifi-password").fill("secret-pass");
      await page.locator("summary", { hasText: "Optional Wi-Fi fields" }).click();
      await page.getByLabel("Hidden network").check();
    },
  },
  {
    type: "vCard",
    input: {
      type: "vcard",
      formattedName: "Jane Doe",
      organization: "Acme",
      telephone: "+14155550100",
      email: "jane@example.com",
    },
    fill: async (page) => {
      await page.getByRole("radio", { name: "vCard" }).click();
      await page.locator("#payload-vcard-fn").fill("Jane Doe");
      await page.locator("summary", { hasText: "Optional vCard fields" }).click();
      await page.locator("#payload-vcard-org").fill("Acme");
      await page.locator("#payload-vcard-tel").fill("+14155550100");
      await page.locator("#payload-vcard-email").fill("jane@example.com");
    },
  },
];

function expectedPayload(input: PayloadInput): string {
  const serialized = serializePayload(input);
  if (!serialized.ok) {
    throw new Error(serialized.error.message);
  }
  return serialized.value;
}

test.describe("all payload types", () => {
  for (const item of cases) {
    test(`creates a live preview and recoverable PNG for ${item.type}`, async ({
      page,
    }) => {
      await page.goto("/");
      await item.fill(page);
      await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible({
        timeout: 5_000,
      });
      await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
      await page.locator("#export-size").selectOption("512");
      const pngDownload = page.waitForEvent("download");
      await page.getByRole("button", { name: "Download PNG" }).click();
      const pngBytes = await downloadBytes(await pngDownload);
      expect(decodePngQr(pngBytes)).toBe(expectedPayload(item.input));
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

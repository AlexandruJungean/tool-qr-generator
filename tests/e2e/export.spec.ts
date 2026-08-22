import { expect, test } from "@playwright/test";
import jsQR from "jsqr";
import { decodePng, readPngSize } from "@/lib/images/png";
import { rasterizeModules } from "@/lib/qr/raster";
import { pngFixture } from "../helpers/images";
import { parseModulesFromRestrictedSvg } from "../helpers/svg-modules";
import { downloadBytes } from "./helpers/download";
import { browserWebpBytes } from "./helpers/webp";

test.describe("exports and logo", () => {
  test("Download PNG and SVG recover the typed URL", async ({ page }) => {
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/export-ui");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
    await page.locator("#export-size").selectOption("512");

    const pngDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download PNG" }).click();
    const pngFile = await pngDownload;
    expect(pngFile.suggestedFilename()).toBe("qr-generator.png");
    const pngBytes = await downloadBytes(pngFile);
    expect(readPngSize(pngBytes)).toEqual({ width: 512, height: 512 });
    const pngImage = decodePng(pngBytes);
    const pngDecoded = jsQR(
      new Uint8ClampedArray(pngImage.data),
      pngImage.width,
      pngImage.height,
      { inversionAttempts: "attemptBoth" },
    );

    const svgDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download SVG" }).click();
    const svgFile = await svgDownload;
    expect(svgFile.suggestedFilename()).toBe("qr-generator.svg");
    const svgText = new TextDecoder().decode(await downloadBytes(svgFile));
    const recovered = parseModulesFromRestrictedSvg(svgText);
    const raster = rasterizeModules(
      recovered.modules,
      recovered.quietZoneModules,
    );
    const svgDecoded = jsQR(raster.data, raster.width, raster.height);
    expect(svgDecoded?.data).toBe("https://example.com/export-ui");
    expect(pngDecoded?.data).toBe("https://example.com/export-ui");
    await expect(
      page.getByRole("status").filter({ hasText: "Downloaded qr-generator.svg." }),
    ).toBeVisible();
  });

  test("rounded PNG download recovers the typed URL", async ({ page }) => {
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/rounded-ui");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
    await page.locator("summary", { hasText: "Customize" }).click();
    await page.getByRole("radio", { name: "Rounded" }).first().check();
    await page.getByRole("radio", { name: "Rounded" }).nth(1).check();
    await expect(page.locator("#qr-finder-radius")).toBeVisible();
    await page.locator("#export-size").selectOption("512");

    const pngDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download PNG" }).click();
    const pngFile = await pngDownload;
    const pngBytes = await downloadBytes(pngFile);
    const pngImage = decodePng(pngBytes);
    const pngDecoded = jsQR(
      new Uint8ClampedArray(pngImage.data),
      pngImage.width,
      pngImage.height,
      { inversionAttempts: "attemptBoth" },
    );
    expect(pngDecoded?.data).toBe("https://example.com/rounded-ui");
    await expect(
      page.getByRole("status").filter({ hasText: "Downloaded qr-generator.png." }),
    ).toBeVisible();
  });

  test("adding a PNG logo raises error correction to H with a visible notice", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/logo-ui");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await page.locator("summary", { hasText: "Customize" }).click();
    await page.locator("#qr-logo").setInputFiles({
      name: "logo.png",
      mimeType: "image/png",
      buffer: Buffer.from(pngFixture(16, 16)),
    });
    await expect(
      page.getByText(/error correction was raised to h/i),
    ).toBeVisible();
    await page.locator("summary", { hasText: "Expert controls" }).click();
    await expect(page.locator("#qr-ecc")).toHaveValue("H");
    await page.locator("#qr-logo-size").fill("0.5");
    await expect(page.getByText(/logo covers a large part/i)).toBeVisible();
    await page.getByRole("button", { name: "Remove logo" }).click();
    await expect(page.getByRole("button", { name: "Remove logo" })).toHaveCount(0);
  });

  test("a browser-encoded WebP logo is accepted and re-encoded locally", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/webp-ui");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();
    await page.locator("summary", { hasText: "Customize" }).click();
    const webp = await browserWebpBytes(page);
    expect(webp.subarray(8, 12).toString()).toBe("WEBP");
    await page.locator("#qr-logo").setInputFiles({
      name: "logo.webp",
      mimeType: "image/webp",
      buffer: webp,
    });
    await expect(
      page.getByText(/error correction was raised to h/i),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Remove logo" })).toBeVisible();
  });
});

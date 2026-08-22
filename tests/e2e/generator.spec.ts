import { expect, test, type Request } from "@playwright/test";

test.describe("generator happy path", () => {
  test("focuses the URL field and creates a live preview without a Generate click", async ({
    page,
  }) => {
    const requests: Request[] = [];
    page.on("request", (request) => {
      requests.push(request);
    });

    await page.goto("/");
    const url = page.locator("#payload-url");
    await expect(url).toBeFocused();
    await expect(page.locator("summary", { hasText: "Customize" })).toBeVisible();
    await expect(
      page.locator("details").filter({ has: page.locator("summary", { hasText: /^Customize$/ }) }),
    ).not.toHaveAttribute("open");

    await url.fill("https://example.com/phase-1");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible({
      timeout: 5_000,
    });
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
    await expect(page.getByRole("button", { name: "Generate" })).toHaveCount(0);

    await url.fill("example.com");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeDisabled();
    await expect(page.locator("#payload-url-error")).toBeVisible();
    await expect(page.locator("#payload-url-error")).toContainText(/explicit http/i);

    const origin = new URL(page.url()).origin;
    for (const request of requests) {
      expect(new URL(request.url()).origin).toBe(origin);
      expect(request.url()).not.toContain("phase-1");
    }
  });

  test("keeps export reachable on a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");
    await expect(page.locator("#payload-url")).toBeInViewport();
    await page.locator("#payload-url").fill("https://example.com");
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeVisible();
  });

  test("keeps input and preview above the fold on a desktop viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/");
    await expect(page.locator("#payload-url")).toBeInViewport();
    await page.locator("#payload-url").fill("https://example.com/desktop");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeInViewport();
    await expect(page.getByRole("button", { name: "Download PNG" })).toBeInViewport();
    await expect(page.locator("summary", { hasText: "Customize" })).toBeInViewport();
  });

  test("keeps the preview visible while customizing on desktop", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/style");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible();

    await page.locator("summary", { hasText: "Customize" }).click();
    await page
      .getByRole("group", { name: "Corner style" })
      .getByRole("radio", { name: "Rounded" })
      .click();
    const finder = page.locator("#qr-finder-radius");
    await expect(finder).toBeVisible();
    await finder.evaluate((node) =>
      node.scrollIntoView({ block: "end", inline: "nearest" }),
    );
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeInViewport();
    await page.locator("#qr-logo").evaluate((node) =>
      node.scrollIntoView({ block: "end", inline: "nearest" }),
    );
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeInViewport();
  });

  test("uses three equal columns on a wide desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const payload = await page.locator("[data-generator-column=payload]").boundingBox();
    const preview = await page.locator("[data-generator-column=preview]").boundingBox();
    const customize = await page
      .locator("[data-generator-column=customize]")
      .boundingBox();
    expect(payload && preview && customize).toBeTruthy();
    expect(preview!.x).toBeGreaterThan(payload!.x);
    expect(customize!.x).toBeGreaterThan(preview!.x);
    const widths = [payload!.width, preview!.width, customize!.width];
    expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(48);
  });

  test("keeps preview beside the form on a tablet viewport", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await page.locator("#payload-url").fill("https://example.com/tablet");
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeInViewport();
    const payload = await page.locator("[data-generator-column=payload]").boundingBox();
    const preview = await page.locator("[data-generator-column=preview]").boundingBox();
    expect(payload && preview).toBeTruthy();
    expect(preview!.x).toBeGreaterThan(payload!.x);

    await page.locator("summary", { hasText: "Customize" }).click();
    await page.locator("#qr-logo").evaluate((node) =>
      node.scrollIntoView({ block: "end", inline: "nearest" }),
    );
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeInViewport();
  });
});


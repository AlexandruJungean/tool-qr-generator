import { expect, test, type Request } from "@playwright/test";
import { E2E_SHELL_ROUTES } from "@/lib/legal";

const routes = E2E_SHELL_ROUTES;

function isSameOrigin(url: URL, origin: string): boolean {
  return url.origin === origin;
}

function isAllowedSameOriginRequest(request: Request, origin: string): boolean {
  const url = new URL(request.url());
  if (url.origin !== origin) {
    return false;
  }
  const type = request.resourceType();
  if (
    type === "document" ||
    type === "script" ||
    type === "stylesheet" ||
    type === "font" ||
    type === "image" ||
    type === "other"
  ) {
    return true;
  }
  if (
    (type === "fetch" || type === "xhr") &&
    !url.pathname.startsWith("/api")
  ) {
    return true;
  }
  return false;
}

test.describe("tool-route privacy boundary", () => {
  for (const route of routes) {
    test(`${route} loads only same-origin bundled assets`, async ({ page }) => {
      const requests: Request[] = [];
      page.on("request", (request) => {
        requests.push(request);
      });

      const response = await page.goto(`${route}?marker=local-only-secret`);
      expect(response?.ok()).toBeTruthy();
      await page.waitForLoadState("networkidle");

      const origin = new URL(page.url()).origin;
      expect(requests.length).toBeGreaterThan(0);

      for (const request of requests) {
        const url = new URL(request.url());
        expect(isSameOrigin(url, origin), request.url()).toBe(true);
        expect(
          isAllowedSameOriginRequest(request, origin),
          `${request.resourceType()} ${request.url()}`,
        ).toBe(true);
        expect(request.resourceType()).not.toBe("websocket");
        expect(request.resourceType()).not.toBe("ping");
        expect(request.resourceType()).not.toBe("eventsource");
        if (request.resourceType() !== "document") {
          expect(request.url()).not.toContain("local-only-secret");
          expect(request.postData() ?? "").not.toContain("local-only-secret");
        }
      }

      expect(await page.context().cookies()).toEqual([]);
      expect(await page.evaluate(() => localStorage.length)).toBe(0);
      expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
      expect(
        await page.evaluate(
          () =>
            indexedDB.databases
              ? indexedDB.databases().then((databases) => databases.length)
              : 0,
        ),
      ).toBe(0);
    });
  }

  test("typing a payload on / does not send it off-origin or into storage", async ({
    page,
  }) => {
    const secret = "https://example.com/local-only-phase-1-secret";
    const requests: Request[] = [];
    page.on("request", (request) => {
      requests.push(request);
    });

    await page.goto("/");
    await page.locator("#payload-url").fill(secret);
    await expect(page.getByRole("img", { name: "QR code preview" })).toBeVisible({
      timeout: 5_000,
    });
    await page.waitForLoadState("networkidle");

    const origin = new URL(page.url()).origin;
    for (const request of requests) {
      const url = new URL(request.url());
      expect(url.origin, request.url()).toBe(origin);
      expect(isAllowedSameOriginRequest(request, origin)).toBe(true);
      if (request.resourceType() !== "document") {
        expect(request.url()).not.toContain("local-only-phase-1-secret");
        expect(request.postData() ?? "").not.toContain("local-only-phase-1-secret");
      }
    }
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
    expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
  });
});

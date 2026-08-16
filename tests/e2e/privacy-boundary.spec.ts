import { expect, test, type Request } from "@playwright/test";

const routes = ["/", "/privacy", "/terms"] as const;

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
});

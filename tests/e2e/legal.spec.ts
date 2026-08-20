import { expect, test } from "@playwright/test";

test.describe("legal documents", () => {
  test("English privacy names the controller and the two processing layers", async ({
    page,
  }) => {
    await page.goto("/privacy");
    await expect(
      page.getByRole("heading", { name: "Privacy policy" }),
    ).toBeVisible();
    await expect(page.getByText("Alexandru Jungean").first()).toBeVisible();
    await expect(
      page.getByText(/does not receive, store, or have access/i),
    ).toBeVisible();
    await expect(
      page.getByText("Hosting layer.", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText(/Netlify/i).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Română" })).toHaveAttribute(
      "href",
      "/ro/privacy",
    );
  });

  test("Romanian privacy is a full document, not a stub", async ({ page }) => {
    await page.goto("/ro/privacy");
    await expect(
      page.getByRole("heading", { name: "Politica de confidențialitate" }),
    ).toBeVisible();
    await expect(page.locator("#main")).toHaveAttribute("lang", "ro");
    await expect(
      page.getByText(/nu pretinde că încărcarea unui site/i),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/privacy",
    );
  });

  test("legal notice identifies the Romanian provider", async ({ page }) => {
    await page.goto("/legal");
    await expect(
      page.getByRole("heading", { name: "Legal notice" }),
    ).toBeVisible();
    await expect(page.getByText(/Law no\. 365\/2002/i)).toBeVisible();
    await expect(page.getByText(/Cluj-Napoca/).first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: "alex.jungean@gmail.com" }),
    ).toBeVisible();
  });

  test("terms and acceptable use state the scan and fraud limits", async ({
    page,
  }) => {
    await page.goto("/terms");
    await expect(
      page.getByText(/No QR generator can guarantee/i),
    ).toBeVisible();
    await page.goto("/acceptable-use");
    await expect(page.getByText(/facilitate fraud, phishing/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /No payload monitoring/i }),
    ).toBeVisible();
  });

  test("cookie policy states that the application sets no cookies", async ({
    page,
  }) => {
    await page.goto("/cookies");
    await expect(
      page.getByRole("heading", { name: "Cookie policy" }),
    ).toBeVisible();
    await expect(
      page.getByText(/does not set first-party cookies/i),
    ).toBeVisible();
    expect(await page.context().cookies()).toEqual([]);
  });
});

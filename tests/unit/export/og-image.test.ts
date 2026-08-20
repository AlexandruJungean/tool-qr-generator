import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { createOgImagePng, OG_IMAGE } from "@/lib/export/og-image";
import { decodePng } from "@/lib/images/png";

describe("Open Graph image", () => {
  it("is a 1200×630 PNG of the site URL and contains no user payload", () => {
    const png = createOgImagePng();
    if (process.env.OG_WRITE === "1") {
      writeFileSync(resolve("public/og.png"), png);
    }
    expect(png[0]).toBe(0x89);
    expect(png[1]).toBe(0x50);
    const image = decodePng(png);
    expect(image.width).toBe(OG_IMAGE.width);
    expect(image.height).toBe(OG_IMAGE.height);
    const decoded = jsQR(
      new Uint8ClampedArray(image.data),
      image.width,
      image.height,
    );
    expect(decoded?.data).toBe(OG_IMAGE.payload);
    expect(OG_IMAGE.payload).toBe("https://qr.alexjungean.com/");
  });
});

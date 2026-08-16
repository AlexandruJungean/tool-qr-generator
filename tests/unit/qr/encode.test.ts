import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { encodeQrPayload } from "@/lib/qr/encode";
import { rasterizeModules } from "@/lib/qr/raster";
import { serializeUrl } from "@/lib/qr/serialize-url";

describe("QR encoder", () => {
  it("encodes a canonical HTTPS URL that an independent decoder can read", () => {
    const serialized = serializeUrl({ url: "https://example.com/qr" });
    expect(serialized.ok).toBe(true);
    if (!serialized.ok) {
      return;
    }
    const encoded = encodeQrPayload(serialized.value, "M");
    expect(encoded.moduleCount).toBeGreaterThanOrEqual(21);
    const image = rasterizeModules(encoded.modules, 4);
    const decoded = jsQR(image.data, image.width, image.height);
    expect(decoded?.data).toBe(serialized.value);
  });

  it("encodes the same payload deterministically", () => {
    const first = encodeQrPayload("https://example.com/", "M");
    const second = encodeQrPayload("https://example.com/", "M");
    expect(first.version).toBe(second.version);
    expect(first.moduleCount).toBe(second.moduleCount);
    expect(first.modules).toEqual(second.modules);
  });
});

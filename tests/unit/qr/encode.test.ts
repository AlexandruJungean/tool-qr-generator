import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { encodeQrPayload } from "@/lib/qr/encode";
import { serializeUrl } from "@/lib/qr/serialize-url";

function rasterize(
  modules: readonly (readonly boolean[])[],
  quietZone: number,
  modulePx = 8,
): { data: Uint8ClampedArray; width: number; height: number } {
  const count = modules.length + quietZone * 2;
  const width = count * modulePx;
  const data = new Uint8ClampedArray(width * width * 4);
  data.fill(255);
  for (let y = 0; y < modules.length; y += 1) {
    for (let x = 0; x < modules[y]!.length; x += 1) {
      if (!modules[y]![x]) {
        continue;
      }
      for (let py = 0; py < modulePx; py += 1) {
        for (let px = 0; px < modulePx; px += 1) {
          const ix = (x + quietZone) * modulePx + px;
          const iy = (y + quietZone) * modulePx + py;
          const offset = (iy * width + ix) * 4;
          data[offset] = 24;
          data[offset + 1] = 24;
          data[offset + 2] = 24;
          data[offset + 3] = 255;
        }
      }
    }
  }
  return { data, width, height: width };
}

describe("QR encoder", () => {
  it("encodes a canonical HTTPS URL that an independent decoder can read", () => {
    const serialized = serializeUrl({ url: "https://example.com/qr" });
    expect(serialized.ok).toBe(true);
    if (!serialized.ok) {
      return;
    }
    const encoded = encodeQrPayload(serialized.value, "M");
    expect(encoded.moduleCount).toBeGreaterThanOrEqual(21);
    const image = rasterize(encoded.modules, 4);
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


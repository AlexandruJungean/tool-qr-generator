import { describe, expect, it } from "vitest";
import { enforcedQuietZone, rasterizeModules } from "@/lib/qr/raster";

describe("raster quiet zone", () => {
  it("cannot paint fewer than four quiet-zone modules", () => {
    expect(enforcedQuietZone(2)).toBe(4);
    expect(enforcedQuietZone(3.5)).toBe(4);
    const image = rasterizeModules([[true]], 1, { modulePx: 1 });
    expect(image.width).toBe(9);
  });
});

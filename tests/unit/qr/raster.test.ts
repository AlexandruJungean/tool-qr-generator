import { describe, expect, it } from "vitest";
import { enforcedQuietZone, rasterizeModules } from "@/lib/qr/raster";

describe("raster quiet zone", () => {
  it("cannot paint fewer than four quiet-zone modules", () => {
    expect(enforcedQuietZone(2)).toBe(4);
    expect(enforcedQuietZone(3.5)).toBe(4);
    const image = rasterizeModules([[true]], 1, { modulePx: 1 });
    expect(image.width).toBe(9);
  });

  it("rounded finder modules leave corner pixels as background", () => {
    const square = rasterizeModules([[true]], 4, { modulePx: 10 });
    const rounded = rasterizeModules([[true]], 4, {
      modulePx: 10,
      cornerStyle: "rounded",
    });
    const origin = 4 * 10;
    const corner = (origin * square.width + origin) * 4;
    const center = ((origin + 5) * square.width + (origin + 5)) * 4;
    expect(square.data[corner]).toBe(24);
    expect(rounded.data[corner]).toBe(255);
    expect(rounded.data[center]).toBe(24);
  });
});

import { describe, expect, it } from "vitest";
import { encodeQrPayload } from "@/lib/qr/encode";
import { overlayFittedLogo, enforcedQuietZone, rasterizeModules } from "@/lib/qr/raster";
import { layoutCenterLogo } from "@/lib/qr/logo-layout";
import { solidRgba } from "../../helpers/images";

describe("raster quiet zone", () => {
  it("paints the requested quiet zone, including zero", () => {
    expect(enforcedQuietZone(2)).toBe(2);
    expect(enforcedQuietZone(0)).toBe(0);
    expect(enforcedQuietZone(3.5)).toBe(4);
    const image = rasterizeModules([[true]], 1, { modulePx: 1 });
    expect(image.width).toBe(3);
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

  it("keeps square finder corners sharp even if a finder radius is set", () => {
    const encoded = encodeQrPayload("https://example.com/finder", "M");
    const image = rasterizeModules(encoded.modules, 0, {
      modulePx: 8,
      cornerStyle: "square",
      finderRadius: 1,
    });
    expect(image.data[0]).toBe(24);
    const innerRing = (12 * image.width + 12) * 4;
    expect(image.data[innerRing]).toBe(255);
  });

  it("paints unified rounded finders on a real QR matrix", () => {
    const encoded = encodeQrPayload("https://example.com/finder", "M");
    const rounded = rasterizeModules(encoded.modules, 4, {
      modulePx: 8,
      cornerStyle: "rounded",
      finderRadius: 1,
    });
    const origin = 4 * 8;
    const corner = (origin * rounded.width + origin) * 4;
    const eye = ((origin + 28) * rounded.width + (origin + 28)) * 4;
    expect(rounded.data[corner]).toBe(255);
    expect(rounded.data[eye]).toBe(24);
  });

  it("covers modules behind a fitted wide logo", () => {
    const encoded = encodeQrPayload("https://example.com/logo-fit", "H");
    const image = rasterizeModules(encoded.modules, 4, { modulePx: 8 });
    const logo = solidRgba(20, 8, [10, 200, 30, 255]);
    const layout = layoutCenterLogo({
      moduleCount: encoded.moduleCount,
      quietZoneModules: 4,
      logoBoxModules: 8,
      imageWidth: logo.width,
      imageHeight: logo.height,
      padModules: 1,
      cornerRadius: 0,
    });
    overlayFittedLogo(image, logo, layout, 8, [255, 255, 255]);
    const modulePx = 8;
    const padY = Math.round((layout.pad.y + layout.pad.height / 2) * modulePx);
    const padX = Math.round(layout.pad.x * modulePx) + 2;
    const padOffset = (padY * image.width + padX) * 4;
    expect(image.data[padOffset]).toBe(255);
    const logoX = Math.round((layout.image.x + layout.image.width / 2) * modulePx);
    const logoY = Math.round((layout.image.y + layout.image.height / 2) * modulePx);
    const logoOffset = (logoY * image.width + logoX) * 4;
    expect(image.data[logoOffset]).toBe(10);
  });
});

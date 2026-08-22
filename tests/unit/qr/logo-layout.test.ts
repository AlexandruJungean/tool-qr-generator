import { describe, expect, it } from "vitest";
import { layoutCenterLogo, logoHideRect } from "@/lib/qr/logo-layout";

describe("center logo layout", () => {
  it("fits a wide logo without stretching", () => {
    const layout = layoutCenterLogo({
      moduleCount: 21,
      quietZoneModules: 4,
      logoBoxModules: 8,
      imageWidth: 20,
      imageHeight: 10,
      padModules: 1,
    });
    expect(layout.image.width).toBe(8);
    expect(layout.image.height).toBe(4);
    expect(layout.image.x).toBe(4 + (21 - 8) / 2);
    expect(layout.image.y).toBe(4 + (21 - 8) / 2 + 2);
    expect(layout.pad.width).toBe(10);
    expect(layout.pad.height).toBe(6);
  });

  it("fits a tall logo without stretching", () => {
    const layout = layoutCenterLogo({
      moduleCount: 21,
      quietZoneModules: 2,
      logoBoxModules: 8,
      imageWidth: 10,
      imageHeight: 20,
      padModules: 0.5,
      cornerRadius: 1,
    });
    expect(layout.image.width).toBe(4);
    expect(layout.image.height).toBe(8);
    expect(layout.imageRadius).toBe(2);
    expect(layout.padRadius).toBe(2.5);
  });

  it("returns the pad as the hide rect, or null without a logo", () => {
    expect(logoHideRect(null)).toBeNull();
    const hide = logoHideRect({
      moduleCount: 21,
      quietZoneModules: 4,
      logoBoxModules: 8,
      imageWidth: 20,
      imageHeight: 10,
      padModules: 1,
    });
    expect(hide).toEqual({
      x: 4 + (21 - 8) / 2 - 1,
      y: 4 + (21 - 8) / 2 + 2 - 1,
      width: 10,
      height: 6,
    });
  });
});

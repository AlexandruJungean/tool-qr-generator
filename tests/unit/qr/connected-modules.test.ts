import { describe, expect, it } from "vitest";
import { serializeRestrictedSvg } from "@/lib/export/serialize-svg";
import {
  MODULE_SEAM_OVERLAP,
  connectedModuleSvgPath,
  connectedRadii,
  edgeOverlapRects,
  expandModuleRect,
  moduleHiddenByLogo,
  neighborsOf,
} from "@/lib/qr/connected-modules";
import { encodeQrPayload } from "@/lib/qr/encode";
import { isFinderModule } from "@/lib/qr/finders";
import { logoHideRect } from "@/lib/qr/logo-layout";
import { rasterizeModules } from "@/lib/qr/raster";
import { pngFixture } from "../../helpers/images";
import { parseModulesFromRestrictedSvg } from "../../helpers/svg-modules";

function emptyMatrix(size: number): boolean[][] {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false),
  );
}

describe("connected modules", () => {
  it("expands only toward present neighbors to close seams", () => {
    expect(
      expandModuleRect(5, 6, 1, {
        left: false,
        right: true,
        top: false,
        bottom: false,
      }, MODULE_SEAM_OVERLAP),
    ).toEqual({
      x: 5,
      y: 6,
      width: 1 + MODULE_SEAM_OVERLAP,
      height: 1,
    });
  });

  it("closes seams on edges without filling a diagonal gap", () => {
    const neighbors = {
      left: false,
      right: true,
      top: false,
      bottom: true,
    };
    expect(edgeOverlapRects(5, 6, 1, neighbors, MODULE_SEAM_OVERLAP)).toEqual([
      { x: 6, y: 6, width: MODULE_SEAM_OVERLAP, height: 1 },
      { x: 5, y: 7, width: 1, height: MODULE_SEAM_OVERLAP },
    ]);
    const path = connectedModuleSvgPath(
      5,
      6,
      connectedRadii(neighbors),
      neighbors,
    );
    expect(path).not.toContain("h1.08v1.08");
  });

  it("rounds only corners that have no orthogonal neighbors", () => {
    expect(
      connectedRadii({
        left: false,
        right: true,
        top: false,
        bottom: true,
      }),
    ).toEqual({ tl: 0.5, tr: 0, br: 0, bl: 0 });
  });

  it("treats logo-hidden cells as missing neighbors", () => {
    const modules = emptyMatrix(21);
    modules[10]![10] = true;
    modules[10]![11] = true;
    const hide = { x: 10, y: 10, width: 1, height: 1 };
    expect(moduleHiddenByLogo(10, 10, 21, 0, hide)).toBe(true);
    expect(neighborsOf(modules, 11, 10, 0, hide)).toEqual({
      left: false,
      right: false,
      top: false,
      bottom: false,
    });
  });

  it("fills the inner junction of a 2x2 rounded block", () => {
    const modules = emptyMatrix(21);
    modules[10]![10] = true;
    modules[10]![11] = true;
    modules[11]![10] = true;
    modules[11]![11] = true;
    const image = rasterizeModules(modules, 0, {
      modulePx: 8,
      moduleStyle: "rounded",
    });
    const junction = ((87 * image.width + 87) * 4);
    expect(image.data[junction]).toBe(24);
  });

  it("does not paint a data module that intersects the logo pad", () => {
    const modules = emptyMatrix(21);
    modules[10]![10] = true;
    const image = rasterizeModules(modules, 0, {
      modulePx: 8,
      hideLogo: { x: 10, y: 10, width: 1, height: 1 },
    });
    const center = ((84 * image.width + 84) * 4);
    expect(image.data[center]).toBe(255);
  });

  it("recovers connected rounded SVG modules and omits the logo pad", () => {
    const encoded = encodeQrPayload("https://example.com/connected-logo", "H");
    const rounded = serializeRestrictedSvg({
      modules: encoded.modules,
      quietZoneModules: 4,
      foreground: "#181818",
      background: "#FFFFFF",
      moduleStyle: "rounded",
      cornerStyle: "rounded",
    });
    expect(rounded.ok).toBe(true);
    if (!rounded.ok) {
      return;
    }
    expect(rounded.value).toContain("h0");
    expect(parseModulesFromRestrictedSvg(rounded.value).modules).toEqual(
      encoded.modules,
    );

    const hide = logoHideRect({
      moduleCount: encoded.moduleCount,
      quietZoneModules: 4,
      logoBoxModules: 5,
      imageWidth: 8,
      imageHeight: 8,
    });
    const withLogo = serializeRestrictedSvg({
      modules: encoded.modules,
      quietZoneModules: 4,
      foreground: "#181818",
      background: "#FFFFFF",
      logo: {
        pngBytes: pngFixture(8, 8),
        widthModules: 5,
        heightModules: 5,
        imageWidth: 8,
        imageHeight: 8,
      },
    });
    expect(withLogo.ok).toBe(true);
    if (!withLogo.ok || !hide) {
      return;
    }
    const recovered = parseModulesFromRestrictedSvg(withLogo.value);
    for (let y = 0; y < encoded.moduleCount; y += 1) {
      for (let x = 0; x < encoded.moduleCount; x += 1) {
        if (
          moduleHiddenByLogo(x, y, encoded.moduleCount, 4, hide) &&
          !isFinderModule(x, y, encoded.moduleCount)
        ) {
          expect(recovered.modules[y]![x]).toBe(false);
        } else {
          expect(recovered.modules[y]![x]).toBe(encoded.modules[y]![x]);
        }
      }
    }
  });
});

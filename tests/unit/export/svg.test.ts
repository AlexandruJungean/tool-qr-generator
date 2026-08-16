import { DOMParser } from "@xmldom/xmldom";
import { describe, expect, it } from "vitest";
import {
  PROHIBITED_SVG_CONTENT,
  SVG_ELEMENT_ALLOWLIST,
  serializeRestrictedSvg,
} from "@/lib/export/serialize-svg";
import { encodePng } from "@/lib/images/png";
import { solidRgba } from "../../helpers/images";

const modules = [
  [true, false, true],
  [false, true, false],
  [true, false, true],
];

function parseSvg(svg: string) {
  return new DOMParser().parseFromString(svg, "image/svg+xml");
}

function elementNames(node: unknown, names: string[] = []): string[] {
  if (!node || typeof node !== "object") {
    return names;
  }
  const current = node as {
    nodeType?: number;
    localName?: string | null;
    childNodes?: ArrayLike<unknown>;
  };
  if (current.nodeType === 1 && current.localName) {
    names.push(current.localName);
  }
  const children = current.childNodes ?? [];
  for (let index = 0; index < children.length; index += 1) {
    elementNames(children[index], names);
  }
  return names;
}

describe("restricted SVG output", () => {
  it("emits only QR geometry from the closed model", () => {
    const result = serializeRestrictedSvg({
      modules,
      quietZoneModules: 4,
      foreground: "#181818",
      background: "#FFFFFF",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    const document = parseSvg(result.value);
    expect(elementNames(document)).toEqual(["svg", "rect", "path"]);
    expect(result.value).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(result.value).toContain('viewBox="0 0 11 11"');
    for (const token of PROHIBITED_SVG_CONTENT) {
      expect(result.value.toLowerCase()).not.toContain(token);
    }
  });

  it("may embed only re-encoded PNG raster data", () => {
    const png = encodePng(solidRgba(1, 1));
    const result = serializeRestrictedSvg({
      modules,
      quietZoneModules: 4,
      foreground: "#181818",
      background: "#FFFFFF",
      logo: { pngBytes: png, widthModules: 1, heightModules: 1 },
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.value).toContain('href="data:image/png;base64,');
    expect(elementNames(parseSvg(result.value))).toEqual([
      "svg",
      "rect",
      "path",
      "image",
    ]);
  });

  it("rejects hostile colors, markup, and non-PNG logos", () => {
    expect(
      serializeRestrictedSvg({
        modules,
        quietZoneModules: 4,
        foreground: `#000"><script>alert(1)</script>`,
        background: "#fff",
      }).ok,
    ).toBe(false);
    expect(
      serializeRestrictedSvg({
        modules,
        quietZoneModules: 4,
        foreground: "#000",
        background: "url(https://evil.example)",
      }).ok,
    ).toBe(false);
    expect(
      serializeRestrictedSvg({
        modules,
        quietZoneModules: 4,
        foreground: "#181818",
        background: "#FFFFFF",
        logo: {
          pngBytes: new TextEncoder().encode("<svg></svg>"),
          widthModules: 1,
          heightModules: 1,
        },
      }).ok,
    ).toBe(false);
  });

  it("cannot introduce prohibited elements or attributes", () => {
    const result = serializeRestrictedSvg({
      modules,
      quietZoneModules: 4,
      foreground: "#181818",
      background: "#FFFFFF",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    const document = parseSvg(result.value);
    const names = elementNames(document);
    expect(names.every((name) => SVG_ELEMENT_ALLOWLIST.includes(name as (typeof SVG_ELEMENT_ALLOWLIST)[number]))).toBe(
      true,
    );
    expect(result.value).not.toMatch(/on[a-z]+=/i);
    expect(result.value).not.toContain("foreignObject");
    expect(result.value).not.toContain("https://");
    expect(result.value).not.toContain("http://evil");
  });
});

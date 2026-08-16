import { describe, expect, it } from "vitest";
import { validateLogoInput } from "@/lib/images/validate";
import {
  avifFixture,
  gifFixture,
  jpegFixture,
  pngFixture,
  svgFixture,
  webpFixture,
} from "../../helpers/images";

describe("logo signatures", () => {
  it("accepts JPEG, PNG, and WebP signatures", () => {
    expect(validateLogoInput(pngFixture()).ok).toBe(true);
    expect(validateLogoInput(jpegFixture()).ok).toBe(true);
    expect(validateLogoInput(webpFixture()).ok).toBe(true);
  });

  it("rejects AVIF, SVG, GIF, and unrecognized bytes", () => {
    const avif = validateLogoInput(avifFixture());
    const svg = validateLogoInput(svgFixture());
    expect(avif.ok ? null : avif.error.code).toBe("AVIF_NOT_ALLOWED");
    expect(svg.ok ? null : svg.error.code).toBe("SVG_NOT_ALLOWED");
    expect(validateLogoInput(gifFixture()).ok).toBe(false);
    expect(validateLogoInput(new Uint8Array([0x00, 0x01, 0x02])).ok).toBe(false);
  });

  it("rejects extension and media-type spoofing", () => {
    const jpeg = jpegFixture();
    const spoofed = validateLogoInput(jpeg, {
      filename: "logo.png",
      mediaType: "image/png",
    });
    const svgName = validateLogoInput(pngFixture(), { filename: "logo.svg" });
    const svgType = validateLogoInput(pngFixture(), {
      mediaType: "image/svg+xml",
    });
    expect(spoofed.ok ? null : spoofed.error.code).toBe("MEDIA_TYPE_MISMATCH");
    expect(svgName.ok ? null : svgName.error.code).toBe("FILENAME_MISMATCH");
    expect(svgType.ok ? null : svgType.error.code).toBe("MEDIA_TYPE_MISMATCH");
  });

  it("rejects polyglot and markup-prefixed input", () => {
    const jpeg = jpegFixture();
    const polyglot = new Uint8Array(jpeg.length + 8);
    polyglot.set(jpeg, 0);
    polyglot.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 16);
    const polyglotResult = validateLogoInput(polyglot);
    expect(polyglotResult.ok ? null : polyglotResult.error.code).toBe("POLYGLOT");

    const prefixed = new TextEncoder().encode("  <?xml version='1.0'?><svg></svg>");
    const prefixedResult = validateLogoInput(prefixed);
    expect(prefixedResult.ok ? null : prefixedResult.error.code).toBe(
      "SVG_NOT_ALLOWED",
    );
  });
});

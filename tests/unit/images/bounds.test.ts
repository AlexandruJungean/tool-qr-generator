import { describe, expect, it } from "vitest";
import { LOGO_LIMITS } from "@/lib/images/limits";
import { validateLogoInput } from "@/lib/images/validate";
import { pngFixture, webpFixture } from "../../helpers/images";

describe("logo bounds", () => {
  it("rejects oversized byte payloads before decode", () => {
    const bytes = new Uint8Array(LOGO_LIMITS.maxBytes + 1);
    bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
    const oversized = validateLogoInput(bytes);
    expect(oversized.ok ? null : oversized.error.code).toBe("TOO_MANY_BYTES");
  });

  it("rejects width, height, and total-pixel overflows from metadata", () => {
    const tooWide = validateLogoInput(webpFixture(LOGO_LIMITS.maxWidth + 1, 10));
    const tooTall = validateLogoInput(webpFixture(10, LOGO_LIMITS.maxHeight + 1));
    const stillTooTall = validateLogoInput(webpFixture(2048, 2049));
    expect(tooWide.ok ? null : tooWide.error.code).toBe("TOO_WIDE");
    expect(tooTall.ok ? null : tooTall.error.code).toBe("TOO_TALL");
    expect(stillTooTall.ok ? null : stillTooTall.error.code).toBe("TOO_TALL");
  });

  it("rejects truncated and malformed headers", () => {
    expect(validateLogoInput(new Uint8Array([0x89, 0x50, 0x4e, 0x47])).ok).toBe(
      false,
    );
    expect(validateLogoInput(new Uint8Array([0xff, 0xd8, 0xff])).ok).toBe(false);
    const truncatedPng = pngFixture().subarray(0, 20);
    expect(validateLogoInput(truncatedPng).ok).toBe(false);
  });
});

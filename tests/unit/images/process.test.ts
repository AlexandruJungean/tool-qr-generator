import { describe, expect, it } from "vitest";
import { decodeJpeg, jpegContainsExif } from "@/lib/images/decode-jpeg";
import { deflate } from "pako";
import { decodePng, inflateBounded, pngContainsAncillary, readPngSize } from "@/lib/images/png";
import { bytesEqual, processLogoBytes } from "@/lib/images/process";
import {
  jpegWithExif,
  pngFixture,
  pngWithTextChunk,
  webpFixture,
} from "../../helpers/images";

describe("logo decode and re-encode", () => {
  it("re-encodes PNG input and drops source metadata chunks", async () => {
    const source = pngWithTextChunk();
    expect(pngContainsAncillary(source)).toBe(true);
    const processed = await processLogoBytes(source, {
      filename: "logo.png",
      mediaType: "image/png",
    });
    expect(processed.ok).toBe(true);
    if (!processed.ok) {
      return;
    }
    expect(processed.value.mediaType).toBe("image/png");
    expect(pngContainsAncillary(processed.value.bytes)).toBe(false);
    expect(bytesEqual(processed.value.bytes, source)).toBe(false);
    expect(new TextDecoder().decode(processed.value.bytes)).not.toContain(
      "secret-metadata",
    );
    const decoded = decodePng(processed.value.bytes);
    expect(decoded.width).toBe(2);
    expect(decoded.height).toBe(2);
    expect(readPngSize(processed.value.bytes)).toEqual({ width: 2, height: 2 });
  });

  it("decodes JPEG, strips EXIF, and emits controlled PNG bytes", async () => {
    const source = jpegWithExif();
    expect(jpegContainsExif(source)).toBe(true);
    const processed = await processLogoBytes(source, {
      filename: "logo.jpg",
      mediaType: "image/jpeg",
    });
    expect(processed.ok).toBe(true);
    if (!processed.ok) {
      return;
    }
    expect(processed.value.format).toBe("png");
    expect(jpegContainsExif(processed.value.bytes)).toBe(false);
    expect(bytesEqual(processed.value.bytes, source)).toBe(false);
    const decoded = decodePng(processed.value.bytes);
    const original = decodeJpeg(source);
    expect(decoded.width).toBe(original.width);
    expect(decoded.height).toBe(original.height);
  });

  it("accepts WebP signatures and re-encodes when a local decoder is provided", async () => {
    const source = webpFixture();
    const unavailable = await processLogoBytes(source, {
      filename: "logo.webp",
      mediaType: "image/webp",
    });
    expect(unavailable.ok).toBe(false);
    expect(unavailable.ok ? null : unavailable.error.code).toBe(
      "WEBP_DECODE_UNAVAILABLE",
    );

    const processed = await processLogoBytes(
      source,
      { filename: "logo.webp", mediaType: "image/webp" },
      async () => ({
        width: 2,
        height: 2,
        data: new Uint8Array(16).fill(255),
      }),
    );
    expect(processed.ok).toBe(true);
    if (!processed.ok) {
      return;
    }
    expect(processed.value.format).toBe("png");
    expect(bytesEqual(processed.value.bytes, source)).toBe(false);
    expect(decodePng(processed.value.bytes).width).toBe(2);
  });

  it("caps PNG inflate output to the expected size", () => {
    const raw = new Uint8Array(1000).fill(7);
    const compressed = deflate(raw);
    expect(() => inflateBounded(compressed, 10)).toThrow(/expected decompressed size/);
    expect(inflateBounded(compressed, raw.length)).toEqual(raw);
  });

  it("still validates a clean PNG happy path", async () => {
    const processed = await processLogoBytes(pngFixture());
    expect(processed.ok).toBe(true);
  });
});

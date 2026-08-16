import jpeg from "jpeg-js";
import { LOGO_LIMITS } from "./limits";
import type { RgbaImage } from "./png";

export function decodeJpeg(bytes: Uint8Array): RgbaImage {
  const decoded = jpeg.decode(Buffer.from(bytes), {
    useTArray: true,
    maxMemoryUsageInMB: 32,
    maxResolutionInMP: LOGO_LIMITS.maxPixels / 1_000_000,
  });
  return {
    width: decoded.width,
    height: decoded.height,
    data: decoded.data instanceof Uint8Array ? decoded.data : new Uint8Array(decoded.data),
  };
}

export function jpegContainsExif(bytes: Uint8Array): boolean {
  let offset = 2;
  while (offset + 4 < bytes.length && bytes[offset] === 0xff) {
    const marker = bytes[offset + 1]!;
    if (marker === 0xda) {
      return false;
    }
    const length = (bytes[offset + 2]! << 8) | bytes[offset + 3]!;
    if (marker === 0xe1) {
      const body = bytes.subarray(offset + 4, offset + 2 + length);
      const header = String.fromCharCode(...body.subarray(0, 4));
      if (header === "Exif") {
        return true;
      }
    }
    offset += 2 + length;
  }
  return false;
}

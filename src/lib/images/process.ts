import { decodeJpeg } from "./decode-jpeg";
import { decodePng, encodePng, type RgbaImage } from "./png";
import { validateLogoInput, type LogoSourceHints, type LogoValidationError } from "./validate";

export type ProcessedLogo = {
  format: "png";
  bytes: Uint8Array;
  width: number;
  height: number;
  mediaType: "image/png";
};

export type ProcessLogoResult =
  | { ok: true; value: ProcessedLogo }
  | { ok: false; error: LogoValidationError };

export type RasterDecoder = (image: {
  bytes: Uint8Array;
  format: "jpeg" | "png" | "webp";
}) => Promise<RgbaImage>;

export async function decodeWithImageBitmap(bytes: Uint8Array): Promise<RgbaImage> {
  if (typeof createImageBitmap !== "function") {
    throw new Error("createImageBitmap is not available.");
  }
  const bitmap = await createImageBitmap(
    new Blob([Uint8Array.from(bytes)]),
  );
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Unable to create a 2D canvas context.");
    }
    context.drawImage(bitmap, 0, 0);
    const imageData = context.getImageData(0, 0, bitmap.width, bitmap.height);
    return {
      width: imageData.width,
      height: imageData.height,
      data: new Uint8Array(imageData.data),
    };
  } finally {
    bitmap.close();
  }
}

export async function decodeRasterFallback(input: {
  bytes: Uint8Array;
  format: "jpeg" | "png" | "webp";
}): Promise<RgbaImage> {
  if (typeof createImageBitmap === "function") {
    return decodeWithImageBitmap(input.bytes);
  }
  if (input.format === "png") {
    return decodePng(input.bytes);
  }
  if (input.format === "jpeg") {
    return decodeJpeg(input.bytes);
  }
  throw Object.assign(new Error("WebP pixel decode requires a browser image decoder."), {
    code: "WEBP_DECODE_UNAVAILABLE",
  });
}

export async function processLogoBytes(
  bytes: Uint8Array,
  hints: LogoSourceHints = {},
  decode: RasterDecoder = decodeRasterFallback,
): Promise<ProcessLogoResult> {
  const validated = validateLogoInput(bytes, hints);
  if (!validated.ok) {
    return validated;
  }

  let decoded: RgbaImage;
  try {
    decoded = await decode({
      bytes: validated.value.bytes,
      format: validated.value.format,
    });
  } catch (error) {
    const code =
      error instanceof Error && "code" in error && typeof error.code === "string"
        ? error.code
        : "DECODE_FAILED";
    return {
      ok: false,
      error: {
        code,
        message:
          error instanceof Error
            ? error.message
            : "Logo could not be decoded.",
      },
    };
  }

  if (
    decoded.width !== validated.value.dimensions.width ||
    decoded.height !== validated.value.dimensions.height
  ) {
    return {
      ok: false,
      error: {
        code: "DIMENSION_MISMATCH",
        message: "Decoded logo dimensions do not match the file metadata.",
      },
    };
  }

  const encoded = encodePng(decoded);
  return {
    ok: true,
    value: {
      format: "png",
      bytes: encoded,
      width: decoded.width,
      height: decoded.height,
      mediaType: "image/png",
    },
  };
}

export function bytesEqual(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) {
    return false;
  }
  return left.every((value, index) => value === right[index]);
}

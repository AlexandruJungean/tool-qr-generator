import { LOGO_LIMITS, type LogoFormat } from "./limits";
import { readRasterDimensions, type RasterDimensions } from "./dimensions";
import {
  declaredFormatFromFilename,
  declaredFormatFromMediaType,
  detectLogoFormat,
  detectUnsupportedImage,
  isPolyglot,
} from "./signatures";

export type LogoValidationError = {
  code: string;
  message: string;
};

export type ValidatedLogo = {
  format: LogoFormat;
  bytes: Uint8Array;
  dimensions: RasterDimensions;
};

export type LogoSourceHints = {
  mediaType?: string;
  filename?: string;
};

export type LogoValidationResult =
  | { ok: true; value: ValidatedLogo }
  | { ok: false; error: LogoValidationError };

function fail(code: string, message: string): LogoValidationResult {
  return { ok: false, error: { code, message } };
}

export function validateLogoInput(
  bytes: Uint8Array,
  hints: LogoSourceHints = {},
): LogoValidationResult {
  if (bytes.byteLength === 0) {
    return fail("EMPTY", "Logo file is empty.");
  }
  if (bytes.byteLength > LOGO_LIMITS.maxBytes) {
    return fail(
      "TOO_MANY_BYTES",
      `Logo exceeds the ${LOGO_LIMITS.maxBytes} byte limit.`,
    );
  }

  const unsupported = detectUnsupportedImage(bytes);
  if (unsupported === "avif") {
    return fail("AVIF_NOT_ALLOWED", "AVIF logo input is not allowed.");
  }
  if (unsupported === "svg-or-markup") {
    return fail("SVG_NOT_ALLOWED", "SVG or markup logo input is not allowed.");
  }
  if (unsupported) {
    return fail("UNSUPPORTED_FORMAT", `Logo format ${unsupported} is not allowed.`);
  }

  const format = detectLogoFormat(bytes);
  if (!format) {
    return fail("UNRECOGNIZED_SIGNATURE", "Logo signature is not JPEG, PNG, or WebP.");
  }

  if (isPolyglot(bytes, format)) {
    return fail("POLYGLOT", "Logo appears to contain more than one format.");
  }

  const mediaFormat = declaredFormatFromMediaType(hints.mediaType);
  if (hints.mediaType && !mediaFormat) {
    return fail(
      "MEDIA_TYPE_MISMATCH",
      "Declared media type is not JPEG, PNG, or WebP.",
    );
  }
  if (mediaFormat && mediaFormat !== format) {
    return fail(
      "MEDIA_TYPE_MISMATCH",
      "Declared media type does not match the file signature.",
    );
  }

  const nameFormat = declaredFormatFromFilename(hints.filename);
  if (hints.filename && !nameFormat) {
    const lower = hints.filename.toLowerCase();
    if (lower.endsWith(".svg") || lower.endsWith(".avif")) {
      return fail(
        "FILENAME_MISMATCH",
        "Filename claims a rejected logo format.",
      );
    }
  }
  if (nameFormat && nameFormat !== format) {
    return fail(
      "FILENAME_MISMATCH",
      "Filename extension does not match the file signature.",
    );
  }

  const dimensions = readRasterDimensions(bytes, format);
  if (!dimensions) {
    return fail("MALFORMED", "Logo dimensions could not be read from the file.");
  }
  if (dimensions.width > LOGO_LIMITS.maxWidth) {
    return fail("TOO_WIDE", `Logo width exceeds ${LOGO_LIMITS.maxWidth}px.`);
  }
  if (dimensions.height > LOGO_LIMITS.maxHeight) {
    return fail("TOO_TALL", `Logo height exceeds ${LOGO_LIMITS.maxHeight}px.`);
  }
  if (dimensions.width * dimensions.height > LOGO_LIMITS.maxPixels) {
    return fail(
      "TOO_MANY_PIXELS",
      `Logo exceeds ${LOGO_LIMITS.maxPixels} total pixels.`,
    );
  }

  return {
    ok: true,
    value: {
      format,
      bytes,
      dimensions,
    },
  };
}

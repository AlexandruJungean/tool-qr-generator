import type { LogoFormat } from "./limits";

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;
const JPEG = [0xff, 0xd8, 0xff] as const;
const GIF87 = [0x47, 0x49, 0x46, 0x38, 0x37, 0x61] as const;
const GIF89 = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61] as const;
const BMP = [0x42, 0x4d] as const;
const TIFF_LE = [0x49, 0x49, 0x2a, 0x00] as const;
const TIFF_BE = [0x4d, 0x4d, 0x00, 0x2a] as const;

function startsWith(bytes: Uint8Array, signature: readonly number[], offset = 0): boolean {
  if (bytes.length < offset + signature.length) {
    return false;
  }
  return signature.every((value, index) => bytes[offset + index] === value);
}

function asciiAt(bytes: Uint8Array, offset: number, length: number): string {
  return String.fromCharCode(...bytes.subarray(offset, offset + length));
}

function leadingContentOffset(bytes: Uint8Array): number {
  let offset = 0;
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    offset = 3;
  }
  while (offset < bytes.length && (bytes[offset] === 0x20 || bytes[offset] === 0x09 || bytes[offset] === 0x0a || bytes[offset] === 0x0d)) {
    offset += 1;
  }
  return offset;
}

export function looksLikeSvgOrXml(bytes: Uint8Array): boolean {
  const offset = leadingContentOffset(bytes);
  const head = asciiAt(bytes, offset, Math.min(512, bytes.length - offset)).toLowerCase();
  return (
    head.startsWith("<svg") ||
    head.startsWith("<!doctype svg") ||
    (head.startsWith("<?xml") && head.includes("<svg")) ||
    head.startsWith("<html") ||
    head.startsWith("<!doctype html")
  );
}

export function looksLikeAvif(bytes: Uint8Array): boolean {
  if (bytes.length < 12) {
    return false;
  }
  if (asciiAt(bytes, 4, 4) !== "ftyp") {
    return false;
  }
  const brands = asciiAt(bytes, 8, Math.min(64, bytes.length - 8)).toLowerCase();
  return brands.includes("avif") || brands.includes("avis");
}

export function detectLogoFormat(bytes: Uint8Array): LogoFormat | null {
  if (startsWith(bytes, PNG)) {
    return "png";
  }
  if (startsWith(bytes, JPEG)) {
    return "jpeg";
  }
  if (
    bytes.length >= 12 &&
    asciiAt(bytes, 0, 4) === "RIFF" &&
    asciiAt(bytes, 8, 4) === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export function detectUnsupportedImage(bytes: Uint8Array): string | null {
  if (looksLikeSvgOrXml(bytes)) {
    return "svg-or-markup";
  }
  if (looksLikeAvif(bytes)) {
    return "avif";
  }
  if (startsWith(bytes, GIF87) || startsWith(bytes, GIF89)) {
    return "gif";
  }
  if (startsWith(bytes, BMP)) {
    return "bmp";
  }
  if (startsWith(bytes, TIFF_LE) || startsWith(bytes, TIFF_BE)) {
    return "tiff";
  }
  if (asciiAt(bytes, 0, 4) === "RIFF" && asciiAt(bytes, 8, 4) !== "WEBP") {
    return "riff-non-webp";
  }
  return null;
}

export function declaredFormatFromMediaType(mediaType: string | undefined): LogoFormat | null {
  switch (mediaType?.toLowerCase()) {
    case "image/jpeg":
    case "image/jpg":
      return "jpeg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    default:
      return null;
  }
}

export function declaredFormatFromFilename(filename: string | undefined): LogoFormat | null {
  if (!filename) {
    return null;
  }
  const lower = filename.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
    return "jpeg";
  }
  if (lower.endsWith(".png")) {
    return "png";
  }
  if (lower.endsWith(".webp")) {
    return "webp";
  }
  return null;
}

export function isPolyglot(bytes: Uint8Array, format: LogoFormat): boolean {
  if (looksLikeSvgOrXml(bytes) || looksLikeAvif(bytes)) {
    return true;
  }
  if (format === "png" && startsWith(bytes, JPEG)) {
    return true;
  }
  if (format === "jpeg" && startsWith(bytes, PNG)) {
    return true;
  }
  if (format !== "webp" && asciiAt(bytes, 0, 4) === "RIFF") {
    return true;
  }
  const secondaryWindow = bytes.subarray(0, Math.min(bytes.length, 64));
  const pngElsewhere =
    format !== "png" &&
    secondaryWindow.findIndex((_, index) => startsWith(secondaryWindow, PNG, index)) !== -1;
  if (pngElsewhere && format === "jpeg") {
    return true;
  }
  return false;
}

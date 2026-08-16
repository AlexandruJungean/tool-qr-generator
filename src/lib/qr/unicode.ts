const CONTROL_OR_BIDI =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/u;

const STRICT_CONTROLS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\uFEFF]/u;

export function normalizeNfc(value: string): string {
  return value.normalize("NFC");
}

export function hasDisallowedControls(value: string): boolean {
  return CONTROL_OR_BIDI.test(value);
}

export function hasStrictControls(value: string): boolean {
  return STRICT_CONTROLS.test(value);
}

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}

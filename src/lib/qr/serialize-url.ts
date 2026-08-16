import { PAYLOAD_LIMITS } from "./limits";
import { fail, ok, type SerializeResult } from "./result";
import { hasDisallowedControls, normalizeNfc, utf8ByteLength } from "./unicode";

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

function explicitScheme(value: string): string | null {
  const match = /^([A-Za-z][A-Za-z0-9+.-]*):/.exec(value);
  return match?.[1]?.toLowerCase() ?? null;
}

export function serializeUrl(input: { url: string }): SerializeResult {
  if (typeof input.url !== "string") {
    return fail("INVALID_TYPE", "URL must be a string.");
  }

  const normalized = normalizeNfc(input.url).trim();
  if (!normalized) {
    return fail("EMPTY", "URL is required.");
  }
  if (hasDisallowedControls(normalized)) {
    return fail(
      "CONTROL_CHARACTERS",
      "URL contains disallowed control or bidi characters.",
    );
  }
  if (utf8ByteLength(normalized) > PAYLOAD_LIMITS.maxTextUtf8Bytes) {
    return fail("TOO_LONG", "URL exceeds the maximum payload size.");
  }

  const scheme = explicitScheme(normalized);
  if (!scheme) {
    return fail(
      "SCHEME_REQUIRED",
      "URL must include an explicit http: or https: scheme.",
    );
  }
  if (scheme !== "http" && scheme !== "https") {
    return fail("SCHEME_NOT_ALLOWED", "Only http and https URLs are allowed.");
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return fail("MALFORMED", "URL could not be parsed.");
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    return fail("SCHEME_NOT_ALLOWED", "Only http and https URLs are allowed.");
  }

  return ok(parsed.href);
}

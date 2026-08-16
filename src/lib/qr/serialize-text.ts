import { PAYLOAD_LIMITS } from "./limits";
import { fail, ok, type SerializeResult } from "./result";
import { normalizeNfc, utf8ByteLength } from "./unicode";

export function serializeText(input: { text: string }): SerializeResult {
  if (typeof input.text !== "string") {
    return fail("INVALID_TYPE", "Text must be a string.");
  }

  const normalized = normalizeNfc(input.text);
  if (normalized.length === 0) {
    return fail("EMPTY", "Text is required.");
  }
  if (utf8ByteLength(normalized) > PAYLOAD_LIMITS.maxTextUtf8Bytes) {
    return fail(
      "TOO_LONG",
      `Text exceeds ${PAYLOAD_LIMITS.maxTextUtf8Bytes} UTF-8 bytes.`,
    );
  }

  return ok(normalized);
}

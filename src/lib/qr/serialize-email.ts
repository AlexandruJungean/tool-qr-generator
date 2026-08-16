import { PAYLOAD_LIMITS } from "./limits";
import {
  crlfNormalize,
  percentEncodeMailtoAddr,
  percentEncodeUtf8,
} from "./percent-encode";
import { fail, ok, type SerializeResult } from "./result";
import { hasDisallowedControls, normalizeNfc, utf8ByteLength } from "./unicode";

export type EmailInput = {
  to: string | readonly string[];
  subject?: string;
  body?: string;
  cc?: string | readonly string[];
  bcc?: string | readonly string[];
};

function asList(value: string | readonly string[] | undefined): string[] {
  if (value === undefined) {
    return [];
  }
  return (Array.isArray(value) ? [...value] : [value]).map((item) =>
    normalizeNfc(item).trim(),
  );
}

/**
 * Conservative addr-spec check after NFC. Quoted strings and comments are
 * rejected so a display name cannot enter the mailto path.
 */
function isAddrSpec(value: string): boolean {
  if (!value || hasDisallowedControls(value) || value.includes("..")) {
    return false;
  }
  const at = value.lastIndexOf("@");
  if (at <= 0 || at === value.length - 1) {
    return false;
  }
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (local.length > 64 || domain.length > 255) {
    return false;
  }
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) {
    return false;
  }
  if (local.startsWith(".") || local.endsWith(".")) {
    return false;
  }
  return /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
    domain,
  );
}

function encodeRecipients(list: string[]): SerializeResult {
  if (list.some((item) => !item)) {
    return fail("EMPTY_RECIPIENT", "Each email address must be non-empty.");
  }
  if (list.some((item) => !isAddrSpec(item))) {
    return fail("INVALID_ADDRESS", "Each email address must be an addr-spec.");
  }
  return ok(list.map(percentEncodeMailtoAddr).join("%2C"));
}

export function serializeEmail(input: EmailInput): SerializeResult {
  const to = asList(input.to);
  if (to.length === 0) {
    return fail("EMPTY", "At least one recipient is required.");
  }

  const encodedTo = encodeRecipients(to);
  if (!encodedTo.ok) {
    return encodedTo;
  }

  const fields: string[] = [];

  if (input.subject !== undefined) {
    const subject = normalizeNfc(input.subject);
    if (hasDisallowedControls(subject)) {
      return fail("CONTROL_CHARACTERS", "Subject contains disallowed characters.");
    }
    if (utf8ByteLength(subject) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
      return fail("TOO_LONG", "Subject exceeds the maximum field size.");
    }
    fields.push(`subject=${percentEncodeUtf8(subject)}`);
  }

  if (input.body !== undefined) {
    const body = crlfNormalize(normalizeNfc(input.body));
    if (hasDisallowedControls(body.replace(/\r\n/g, ""))) {
      return fail("CONTROL_CHARACTERS", "Body contains disallowed characters.");
    }
    if (utf8ByteLength(body) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
      return fail("TOO_LONG", "Body exceeds the maximum field size.");
    }
    fields.push(`body=${percentEncodeUtf8(body)}`);
  }

  for (const [name, raw] of [
    ["cc", input.cc],
    ["bcc", input.bcc],
  ] as const) {
    const list = asList(raw);
    if (list.length === 0) {
      continue;
    }
    const encoded = encodeRecipients(list);
    if (!encoded.ok) {
      return encoded;
    }
    fields.push(`${name}=${encoded.value}`);
  }

  const uri =
    fields.length === 0
      ? `mailto:${encodedTo.value}`
      : `mailto:${encodedTo.value}?${fields.join("&")}`;

  if (utf8ByteLength(uri) > PAYLOAD_LIMITS.maxMailtoUtf8Bytes) {
    return fail("TOO_LONG", "mailto URI exceeds the maximum payload size.");
  }

  return ok(uri);
}

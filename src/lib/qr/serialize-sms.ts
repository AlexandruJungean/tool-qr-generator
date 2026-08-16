import { PAYLOAD_LIMITS } from "./limits";
import { crlfNormalize, percentEncodeUtf8 } from "./percent-encode";
import { fail, ok, type SerializeResult } from "./result";
import { serializePhone } from "./serialize-phone";
import { hasDisallowedControls, normalizeNfc, utf8ByteLength } from "./unicode";

export type SmsInput = {
  recipients: string | readonly string[];
  body?: string;
  phoneContext?: string;
};

function asList(value: string | readonly string[]): string[] {
  return (Array.isArray(value) ? [...value] : [value]).map((item) =>
    normalizeNfc(item).trim(),
  );
}

export function serializeSms(input: SmsInput): SerializeResult {
  const recipients = asList(input.recipients);
  if (recipients.length === 0 || recipients.every((item) => item === "")) {
    return fail("EMPTY", "At least one SMS recipient is required.");
  }

  const encodedRecipients: string[] = [];
  for (const recipient of recipients) {
    const tel = serializePhone({
      number: recipient,
      phoneContext: input.phoneContext,
    });
    if (!tel.ok) {
      return fail(
        tel.error.code,
        tel.error.message,
        tel.error.field === "phoneContext" ? "phoneContext" : "recipients",
      );
    }
    encodedRecipients.push(tel.value.slice("tel:".length));
  }

  let uri = `sms:${encodedRecipients.join(",")}`;

  if (input.body !== undefined) {
    const body = crlfNormalize(normalizeNfc(input.body));
    if (hasDisallowedControls(body.replace(/\r\n/g, ""))) {
      return fail(
        "CONTROL_CHARACTERS",
        "SMS body contains disallowed characters.",
        "body",
      );
    }
    if (utf8ByteLength(body) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
      return fail(
        "TOO_LONG",
        "SMS body exceeds the maximum field size.",
        "body",
      );
    }
    uri += `?body=${percentEncodeUtf8(body)}`;
  }

  if (utf8ByteLength(uri) > PAYLOAD_LIMITS.maxTextUtf8Bytes) {
    return fail("TOO_LONG", "sms URI exceeds the maximum payload size.");
  }

  return ok(uri);
}

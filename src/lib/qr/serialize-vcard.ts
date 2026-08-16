import { PAYLOAD_LIMITS } from "./limits";
import { fail, ok, type SerializeResult } from "./result";
import { hasStrictControls, normalizeNfc, utf8ByteLength } from "./unicode";

export type VCardName = {
  family?: string;
  given?: string;
  additional?: string;
  prefix?: string;
  suffix?: string;
};

export type VCardAddress = {
  street?: string;
  locality?: string;
  region?: string;
  postalCode?: string;
  country?: string;
};

export type VCardInput = {
  formattedName: string;
  name?: VCardName;
  organization?: string;
  title?: string;
  telephone?: string;
  email?: string;
  url?: string;
  address?: VCardAddress;
  note?: string;
};

const MAX_LINE_OCTETS = 75;

function escapeText(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll("\r\n", "\\n")
    .replaceAll("\n", "\\n")
    .replaceAll("\r", "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const bytes = encoder.encode(line);
  if (bytes.length <= MAX_LINE_OCTETS) {
    return line;
  }

  const parts: string[] = [];
  let offset = 0;
  let first = true;

  while (offset < bytes.length) {
    const budget = first ? MAX_LINE_OCTETS : MAX_LINE_OCTETS - 1;
    let end = Math.min(offset + budget, bytes.length);
    while (end > offset && end < bytes.length && (bytes[end]! & 0xc0) === 0x80) {
      end -= 1;
    }
    if (end === offset) {
      throw new Error("Unable to fold vCard line without splitting UTF-8.");
    }
    const slice = decoder.decode(bytes.subarray(offset, end));
    parts.push(first ? slice : ` ${slice}`);
    first = false;
    offset = end;
  }

  return parts.join("\r\n");
}

function textProperty(name: string, raw: string | undefined): string | null {
  if (raw === undefined) {
    return null;
  }
  const value = normalizeNfc(raw);
  if (!value) {
    return null;
  }
  if (hasStrictControls(value.replace(/\r\n|\n|\r/g, ""))) {
    throw new Error("CONTROL");
  }
  if (utf8ByteLength(value) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
    throw new Error("TOO_LONG");
  }
  return foldLine(`${name}:${escapeText(value)}`);
}

function structuredProperty(
  name: string,
  parts: Array<string | undefined>,
): string | null {
  if (parts.every((part) => part === undefined || normalizeNfc(part) === "")) {
    return null;
  }
  const normalized = parts.map((part) => normalizeNfc(part ?? ""));
  for (const value of normalized) {
    if (!value) {
      continue;
    }
    if (hasStrictControls(value.replace(/\r\n|\n|\r/g, ""))) {
      throw new Error("CONTROL");
    }
    if (utf8ByteLength(value) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
      throw new Error("TOO_LONG");
    }
  }
  const escaped = normalized.map((value) => escapeText(value));
  return foldLine(`${name}:${escaped.join(";")}`);
}

export function serializeVCard(input: VCardInput): SerializeResult {
  if (typeof input.formattedName !== "string") {
    return fail("INVALID_TYPE", "Formatted name must be a string.");
  }

  const formattedName = normalizeNfc(input.formattedName);
  if (!formattedName) {
    return fail("EMPTY", "FN is required.");
  }
  if (hasStrictControls(formattedName)) {
    return fail("CONTROL_CHARACTERS", "FN contains disallowed characters.");
  }
  if (utf8ByteLength(formattedName) > PAYLOAD_LIMITS.maxFieldUtf8Bytes) {
    return fail("TOO_LONG", "FN exceeds the maximum field size.");
  }

  try {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:4.0",
      foldLine(`FN:${escapeText(formattedName)}`),
    ];

    if (input.name) {
      const n = structuredProperty("N", [
        input.name.family,
        input.name.given,
        input.name.additional,
        input.name.prefix,
        input.name.suffix,
      ]);
      if (n) {
        lines.push(n);
      }
    }

    for (const [property, value] of [
      ["ORG", input.organization],
      ["TITLE", input.title],
      ["TEL", input.telephone],
      ["EMAIL", input.email],
      ["URL", input.url],
      ["NOTE", input.note],
    ] as const) {
      const line = textProperty(property, value);
      if (line) {
        lines.push(line);
      }
    }

    if (input.address) {
      const adr = structuredProperty("ADR", [
        "",
        "",
        input.address.street,
        input.address.locality,
        input.address.region,
        input.address.postalCode,
        input.address.country,
      ]);
      if (adr) {
        lines.push(adr);
      }
    }

    lines.push("END:VCARD");
    const card = `${lines.join("\r\n")}\r\n`;
    if (utf8ByteLength(card) > PAYLOAD_LIMITS.maxVCardUtf8Bytes) {
      return fail("TOO_LONG", "vCard exceeds the maximum payload size.");
    }
    return ok(card);
  } catch (error) {
    if (error instanceof Error && error.message === "CONTROL") {
      return fail("CONTROL_CHARACTERS", "vCard field contains disallowed characters.");
    }
    if (error instanceof Error && error.message === "TOO_LONG") {
      return fail("TOO_LONG", "vCard field exceeds the maximum field size.");
    }
    throw error;
  }
}

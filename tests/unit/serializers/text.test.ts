import { describe, expect, it } from "vitest";
import { PAYLOAD_LIMITS } from "@/lib/qr/limits";
import { serializeText } from "@/lib/qr/serialize-text";

describe("serializeText", () => {
  it("emits NFC-normalized UTF-8 text exactly", () => {
    const nfd = "cafe\u0301";
    const result = serializeText({ text: nfd });
    expect(result).toEqual({ ok: true, value: "caf\u00e9" });
    if (result.ok) {
      expect([...new TextEncoder().encode(result.value)]).toEqual([
        0x63, 0x61, 0x66, 0xc3, 0xa9,
      ]);
    }
  });

  it("preserves punctuation, percent signs, and non-ASCII", () => {
    const text = "100% ready — 你好";
    expect(serializeText({ text })).toEqual({
      ok: true,
      value: text.normalize("NFC"),
    });
  });

  it("rejects control and bidi characters", () => {
    expect(serializeText({ text: "hello\u0007" }).ok).toBe(false);
    expect(serializeText({ text: "hello\u202Eworld" }).ok).toBe(false);
  });

  it("rejects empty and oversized text", () => {
    expect(serializeText({ text: "" }).ok).toBe(false);
    expect(
      serializeText({ text: "a".repeat(PAYLOAD_LIMITS.maxTextUtf8Bytes + 1) }).ok,
    ).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { normalizeNfc } from "@/lib/qr/unicode";
import { serializePayload } from "@/lib/qr";

describe("NFC normalization", () => {
  it("is applied before every serializer", () => {
    const nfd = "cafe\u0301";
    const nfc = "caf\u00e9";
    expect(normalizeNfc(nfd)).toBe(nfc);
    expect(serializePayload({ type: "text", text: nfd })).toEqual({
      ok: true,
      value: nfc,
    });
    expect(
      serializePayload({ type: "url", url: `https://example.com/${nfd}` }),
    ).toEqual(serializePayload({ type: "url", url: `https://example.com/${nfc}` }));
  });
});

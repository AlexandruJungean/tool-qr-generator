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
    expect(
      serializePayload({ type: "email", to: "user@example.com", subject: nfd }),
    ).toEqual(
      serializePayload({ type: "email", to: "user@example.com", subject: nfc }),
    );
    expect(
      serializePayload({
        type: "wifi",
        ssid: nfd,
        authentication: "WPA",
        password: "secret",
      }),
    ).toEqual(
      serializePayload({
        type: "wifi",
        ssid: nfc,
        authentication: "WPA",
        password: "secret",
      }),
    );
    expect(serializePayload({ type: "vcard", formattedName: nfd })).toEqual(
      serializePayload({ type: "vcard", formattedName: nfc }),
    );
  });
});

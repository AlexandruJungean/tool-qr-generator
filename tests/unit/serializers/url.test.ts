import { describe, expect, it } from "vitest";
import { serializeUrl } from "@/lib/qr/serialize-url";

describe("serializeUrl", () => {
  it("requires an explicit http or https scheme", () => {
    expect(serializeUrl({ url: "example.com" }).ok).toBe(false);
    expect(serializeUrl({ url: "//example.com" }).ok).toBe(false);
    expect(serializeUrl({ url: "https://example.com" })).toEqual({
      ok: true,
      value: "https://example.com/",
    });
    expect(serializeUrl({ url: "http://example.com/path" })).toEqual({
      ok: true,
      value: "http://example.com/path",
    });
  });

  it("emits the canonical WHATWG serialization", () => {
    expect(serializeUrl({ url: "HTTPS://EXAMPLE.COM:443/a/../b" })).toEqual({
      ok: true,
      value: "https://example.com/b",
    });
  });

  it("normalizes Unicode to NFC before parsing", () => {
    const nfc = "https://example.com/caf\u00e9";
    const nfd = "https://example.com/cafe\u0301";
    const a = serializeUrl({ url: nfc });
    const b = serializeUrl({ url: nfd });
    expect(a.ok && b.ok).toBe(true);
    if (a.ok && b.ok) {
      expect(a.value).toBe(b.value);
      expect(a.value).toBe(new URL(nfc.normalize("NFC")).href);
    }
  });

  it("rejects unsupported, obfuscated, malformed, and control-character URLs", () => {
    const rejected = [
      "javascript:alert(1)",
      "data:text/html,hi",
      "ftp://example.com",
      "file:///etc/passwd",
      "https://",
      "https://exa mple.com",
      "https://example.com/\u0000",
      "https://example.com/\u202e",
      "\u0000https://example.com",
    ];
    for (const url of rejected) {
      expect(serializeUrl({ url }).ok, url).toBe(false);
    }
  });
});

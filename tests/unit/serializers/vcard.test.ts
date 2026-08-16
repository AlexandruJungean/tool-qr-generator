import { describe, expect, it } from "vitest";
import { serializeVCard } from "@/lib/qr/serialize-vcard";

function lineOctets(line: string): number {
  return new TextEncoder().encode(line).length;
}

describe("serializeVCard", () => {
  it("emits RFC 6350 UTF-8 with CRLF including the final line ending", () => {
    const result = serializeVCard({ formattedName: "Jane Doe" });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.value).toBe(
      "BEGIN:VCARD\r\nVERSION:4.0\r\nFN:Jane Doe\r\nEND:VCARD\r\n",
    );
    expect(result.value.endsWith("\r\n")).toBe(true);
    expect(result.value.includes("\n") && !result.value.includes("\r\n") ? "lf" : "crlf").toBe(
      "crlf",
    );
  });

  it("escapes backslash, comma, newline, and semicolon in TEXT values", () => {
    const result = serializeVCard({
      formattedName: "Jane",
      note: "a\\b,c;d\nnext",
      name: { family: "Doe;Jr", given: "Jane,A" },
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.value).toContain("NOTE:a\\\\b\\,c\\;d\\nnext");
    expect(result.value).toContain("N:Doe\\;Jr;Jane\\,A;;;");
  });

  it("folds lines at 75 octets with a one-space continuation and no split UTF-8", () => {
    const longName = `Prefix ${"A".repeat(80)} 世界`;
    const result = serializeVCard({ formattedName: longName });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    const lines = result.value.split("\r\n").filter(Boolean);
    const folded = lines.filter((line) => line.startsWith("FN:") || line.startsWith(" "));
    expect(folded.length).toBeGreaterThan(1);
    for (const line of folded) {
      expect(lineOctets(line)).toBeLessThanOrEqual(75);
    }
    expect(folded.slice(1).every((line) => line.startsWith(" "))).toBe(true);
    const reconstructed = folded.map((line, index) =>
      index === 0 ? line.slice(3) : line.slice(1),
    ).join("");
    expect(reconstructed).toBe(longName);
    expect(() => new TextDecoder("utf-8", { fatal: true }).decode(
      new TextEncoder().encode(result.value),
    )).not.toThrow();
  });

  it("rejects oversized FN and control characters in N and ADR", () => {
    expect(
      serializeVCard({ formattedName: "A".repeat(1025) }).ok,
    ).toBe(false);
    expect(
      serializeVCard({
        formattedName: "Jane",
        name: { given: "a\u0007b" },
      }).ok,
    ).toBe(false);
    expect(
      serializeVCard({
        formattedName: "Jane",
        address: { street: "1\u0007 Main" },
      }).ok,
    ).toBe(false);
  });

  it("normalizes fields to NFC", () => {
    const result = serializeVCard({ formattedName: "cafe\u0301" });
    expect(result).toEqual({
      ok: true,
      value: "BEGIN:VCARD\r\nVERSION:4.0\r\nFN:caf\u00e9\r\nEND:VCARD\r\n",
    });
  });
});

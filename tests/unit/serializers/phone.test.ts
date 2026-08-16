import { describe, expect, it } from "vitest";
import { serializePhone } from "@/lib/qr/serialize-phone";

describe("serializePhone", () => {
  it("emits RFC 3966 global tel URIs", () => {
    expect(serializePhone({ number: "+1-212-555-0100" })).toEqual({
      ok: true,
      value: "tel:+1-212-555-0100",
    });
    expect(serializePhone({ number: " +1 212 555 0100 " })).toEqual({
      ok: true,
      value: "tel:+12125550100",
    });
  });

  it("requires phone-context for local numbers", () => {
    expect(serializePhone({ number: "7042" }).ok).toBe(false);
    expect(
      serializePhone({ number: "7042", phoneContext: "+1-212-555" }),
    ).toEqual({
      ok: true,
      value: "tel:7042;phone-context=+1-212-555",
    });
    expect(
      serializePhone({ number: "863-1234", phoneContext: "example.com" }),
    ).toEqual({
      ok: true,
      value: "tel:863-1234;phone-context=example.com",
    });
  });

  it("does not emit phone-context on a global number", () => {
    expect(
      serializePhone({ number: "+14155550100", phoneContext: "example.com" }),
    ).toEqual({
      ok: true,
      value: "tel:+14155550100",
    });
  });

  it("normalizes Unicode and rejects hostile input", () => {
    expect(serializePhone({ number: "+\u0031-212-555-0100" })).toEqual({
      ok: true,
      value: "tel:+1-212-555-0100",
    });
    expect(serializePhone({ number: "+1-212-555-0100\u0007" }).ok).toBe(false);
    expect(serializePhone({ number: "javascript:alert(1)" }).ok).toBe(false);
  });
});

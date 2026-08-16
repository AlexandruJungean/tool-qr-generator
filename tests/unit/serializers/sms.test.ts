import { describe, expect, it } from "vitest";
import { serializeSms } from "@/lib/qr/serialize-sms";

describe("serializeSms", () => {
  it("emits RFC 5724 sms URIs with RFC 3966 recipients", () => {
    expect(serializeSms({ recipients: "+18005551212" })).toEqual({
      ok: true,
      value: "sms:+18005551212",
    });
    expect(
      serializeSms({
        recipients: ["+18005551212", "+18005551213"],
        body: "hello world",
      }),
    ).toEqual({
      ok: true,
      value: "sms:+18005551212,+18005551213?body=hello%20world",
    });
  });

  it("percent-encodes UTF-8 bodies after NFC and CRLF normalization", () => {
    expect(
      serializeSms({
        recipients: "+18005551212",
        body: "cafe\u0301\nnext",
      }),
    ).toEqual({
      ok: true,
      value: "sms:+18005551212?body=caf%C3%A9%0D%0Anext",
    });
  });

  it("requires phone-context for local recipients", () => {
    expect(serializeSms({ recipients: "7042" }).ok).toBe(false);
    expect(
      serializeSms({ recipients: "7042", phoneContext: "+1-212-555" }),
    ).toEqual({
      ok: true,
      value: "sms:7042;phone-context=+1-212-555",
    });
  });
});

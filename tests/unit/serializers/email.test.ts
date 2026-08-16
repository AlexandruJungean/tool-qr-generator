import { describe, expect, it } from "vitest";
import { serializeEmail } from "@/lib/qr/serialize-email";

describe("serializeEmail", () => {
  it("emits RFC 6068 mailto URIs", () => {
    expect(serializeEmail({ to: "chris@example.com" })).toEqual({
      ok: true,
      value: "mailto:chris@example.com",
    });
    expect(
      serializeEmail({ to: "infobot@example.com", subject: "current-issue" }),
    ).toEqual({
      ok: true,
      value: "mailto:infobot@example.com?subject=current-issue",
    });
    expect(
      serializeEmail({
        to: "infobot@example.com",
        body: "send current-issue",
      }),
    ).toEqual({
      ok: true,
      value: "mailto:infobot@example.com?body=send%20current-issue",
    });
    expect(
      serializeEmail({
        to: "infobot@example.com",
        body: "send current-issue\nsend index",
      }),
    ).toEqual({
      ok: true,
      value:
        "mailto:infobot@example.com?body=send%20current-issue%0D%0Asend%20index",
    });
  });

  it("percent-encodes UTF-8 after NFC", () => {
    const result = serializeEmail({
      to: "user@example.com",
      subject: "cafe\u0301",
    });
    expect(result).toEqual({
      ok: true,
      value: "mailto:user@example.com?subject=caf%C3%A9",
    });
  });

  it("encodes multiple recipients as %2C and keeps query field order", () => {
    expect(
      serializeEmail({
        to: ["a@example.com", "b@example.com"],
        subject: "Hi",
        body: "Hello",
        cc: "c@example.com",
      }),
    ).toEqual({
      ok: true,
      value:
        "mailto:a@example.com%2Cb@example.com?subject=Hi&body=Hello&cc=c@example.com",
    });
  });

  it("rejects missing, display-name, and hostile addresses", () => {
    expect(serializeEmail({ to: "" }).ok).toBe(false);
    expect(serializeEmail({ to: "Name <user@example.com>" }).ok).toBe(false);
    expect(serializeEmail({ to: "javascript:alert(1)@example.com" }).ok).toBe(
      false,
    );
    expect(serializeEmail({ to: "user@example.com\u0000" }).ok).toBe(false);
  });
});

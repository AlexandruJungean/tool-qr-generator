import { describe, expect, it } from "vitest";
import { emptyForm, formToPayload, serializeForm } from "@/features/generator/form";

describe("generator form", () => {
  it("starts empty in URL mode and does not serialize", () => {
    const form = emptyForm("url");
    expect(formToPayload(form)).toBeNull();
    expect(serializeForm(form)).toEqual({ kind: "empty" });
  });

  it("requires an explicit URL scheme and does not invent one", () => {
    const form = { ...emptyForm("url"), url: "example.com" };
    const result = serializeForm(form);
    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(result.code).toBe("SCHEME_REQUIRED");
      expect(result.message).toContain("http://");
    }
  });

  it("serializes a valid URL", () => {
    const form = { ...emptyForm("url"), url: "https://example.com" };
    expect(serializeForm(form)).toEqual({
      kind: "valid",
      value: "https://example.com/",
    });
  });

  it("clears incompatible fields when switching types", () => {
    const urlForm = { ...emptyForm("url"), url: "https://secret.example" };
    const next = emptyForm("text");
    expect(next.url).toBe("");
    expect(next.text).toBe("");
    expect(formToPayload(urlForm)).not.toBeNull();
    expect(formToPayload(next)).toBeNull();
  });

  it("requires a Wi-Fi password for WPA", () => {
    const form = { ...emptyForm("wifi"), wifiSsid: "Cafe", wifiAuth: "WPA" as const };
    const result = serializeForm(form);
    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(result.code).toBe("PASSWORD_REQUIRED");
      expect(result.field).toBe("wifiPassword");
    }
  });

  it("requires phone-context for a local number", () => {
    const form = { ...emptyForm("phone"), phoneNumber: "5550100" };
    const result = serializeForm(form);
    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(result.code).toBe("PHONE_CONTEXT_REQUIRED");
      expect(result.field).toBe("phoneContext");
    }
  });
});

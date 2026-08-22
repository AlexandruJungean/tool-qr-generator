import { describe, expect, it } from "vitest";
import {
  emptyForm,
  formToPayload,
  PAYLOAD_TYPES,
  serializeForm,
  type GeneratorForm,
} from "@/features/generator/form";
import { serializePayload, type PayloadInput } from "@/lib/qr";
import type { PayloadType } from "@/types/payload";

const ALL_TYPES: PayloadType[] = [
  "url",
  "text",
  "email",
  "phone",
  "sms",
  "wifi",
  "vcard",
];

const VALID_FORMS: Array<{
  name: string;
  form: GeneratorForm;
  input: PayloadInput;
}> = [
  {
    name: "URL",
    form: { ...emptyForm("url"), url: "https://example.com/path" },
    input: { type: "url", url: "https://example.com/path" },
  },
  {
    name: "Text",
    form: { ...emptyForm("text"), text: "Hello QRMint from the form." },
    input: { type: "text", text: "Hello QRMint from the form." },
  },
  {
    name: "Email with subject and body",
    form: {
      ...emptyForm("email"),
      emailTo: "user@example.com",
      emailSubject: "Hello",
      emailBody: "Hi there",
    },
    input: {
      type: "email",
      to: "user@example.com",
      subject: "Hello",
      body: "Hi there",
    },
  },
  {
    name: "Phone",
    form: { ...emptyForm("phone"), phoneNumber: "+14155550100" },
    input: { type: "phone", number: "+14155550100" },
  },
  {
    name: "Phone with local context",
    form: {
      ...emptyForm("phone"),
      phoneNumber: "5550100",
      phoneContext: "+1-212-555",
    },
    input: {
      type: "phone",
      number: "5550100",
      phoneContext: "+1-212-555",
    },
  },
  {
    name: "SMS with message and multiple recipients",
    form: {
      ...emptyForm("sms"),
      smsRecipients: "+14155550100, +14155550101",
      smsBody: "Hello from SMS",
    },
    input: {
      type: "sms",
      recipients: ["+14155550100", "+14155550101"],
      body: "Hello from SMS",
    },
  },
  {
    name: "SMS with local context",
    form: {
      ...emptyForm("sms"),
      smsRecipients: "5550100",
      phoneContext: "+1-212-555",
    },
    input: {
      type: "sms",
      recipients: ["5550100"],
      phoneContext: "+1-212-555",
    },
  },
  {
    name: "Wi-Fi WPA",
    form: {
      ...emptyForm("wifi"),
      wifiSsid: "CafeNet",
      wifiAuth: "WPA",
      wifiPassword: "secret-pass",
    },
    input: {
      type: "wifi",
      ssid: "CafeNet",
      authentication: "WPA",
      password: "secret-pass",
    },
  },
  {
    name: "Wi-Fi open hidden network",
    form: {
      ...emptyForm("wifi"),
      wifiSsid: "OpenNet",
      wifiAuth: "nopass",
      wifiHidden: true,
    },
    input: {
      type: "wifi",
      ssid: "OpenNet",
      authentication: "nopass",
      hidden: true,
    },
  },
  {
    name: "vCard with optional contact fields",
    form: {
      ...emptyForm("vcard"),
      vcardFn: "Jane Doe",
      vcardGiven: "Jane",
      vcardFamily: "Doe",
      vcardOrg: "Acme",
      vcardTitle: "Engineer",
      vcardTel: "+14155550100",
      vcardEmail: "jane@example.com",
      vcardUrl: "https://example.com",
      vcardStreet: "1 Main",
      vcardLocality: "Springfield",
      vcardRegion: "IL",
      vcardPostal: "62701",
      vcardCountry: "US",
      vcardNote: "Hello",
    },
    input: {
      type: "vcard",
      formattedName: "Jane Doe",
      organization: "Acme",
      title: "Engineer",
      telephone: "+14155550100",
      email: "jane@example.com",
      url: "https://example.com",
      note: "Hello",
      name: { family: "Doe", given: "Jane" },
      address: {
        street: "1 Main",
        locality: "Springfield",
        region: "IL",
        postalCode: "62701",
        country: "US",
      },
    },
  },
];

describe("generator form", () => {
  it("exposes every payload type in the selector list", () => {
    expect(PAYLOAD_TYPES.map((type) => type.id)).toEqual(ALL_TYPES);
  });

  it.each(ALL_TYPES)("does not serialize an empty %s form", (type) => {
    const form = emptyForm(type);
    expect(formToPayload(form)).toBeNull();
    expect(serializeForm(form)).toEqual({ kind: "empty" });
  });

  it.each(VALID_FORMS)("maps and serializes $name", ({ form, input }) => {
    const serialized = serializePayload(input);
    expect(serialized.ok).toBe(true);
    if (!serialized.ok) {
      return;
    }
    expect(formToPayload(form)).toEqual(input);
    expect(serializeForm(form)).toEqual({
      kind: "valid",
      value: serialized.value,
    });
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

  it("requires phone-context for a local SMS recipient", () => {
    const form = { ...emptyForm("sms"), smsRecipients: "5550100" };
    const result = serializeForm(form);
    expect(result.kind).toBe("invalid");
    if (result.kind === "invalid") {
      expect(result.code).toBe("PHONE_CONTEXT_REQUIRED");
      expect(result.field).toBe("phoneContext");
    }
  });
});

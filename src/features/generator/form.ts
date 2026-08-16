import { serializePayload, type PayloadInput } from "@/lib/qr";
import type { WifiAuthentication } from "@/lib/qr/serialize-wifi";
import type { PayloadType } from "@/types/payload";

export const PAYLOAD_TYPES: Array<{ id: PayloadType; label: string }> = [
  { id: "url", label: "URL" },
  { id: "text", label: "Text" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "sms", label: "SMS" },
  { id: "wifi", label: "Wi-Fi" },
  { id: "vcard", label: "vCard" },
];

export type GeneratorForm = {
  type: PayloadType;
  url: string;
  text: string;
  emailTo: string;
  emailSubject: string;
  emailBody: string;
  phoneNumber: string;
  phoneContext: string;
  smsRecipients: string;
  smsBody: string;
  wifiSsid: string;
  wifiAuth: WifiAuthentication;
  wifiPassword: string;
  wifiHidden: boolean;
  vcardFn: string;
  vcardOrg: string;
  vcardTitle: string;
  vcardTel: string;
  vcardEmail: string;
  vcardUrl: string;
  vcardNote: string;
  vcardFamily: string;
  vcardGiven: string;
  vcardStreet: string;
  vcardLocality: string;
  vcardRegion: string;
  vcardPostal: string;
  vcardCountry: string;
};

export function emptyForm(type: PayloadType = "url"): GeneratorForm {
  return {
    type,
    url: "",
    text: "",
    emailTo: "",
    emailSubject: "",
    emailBody: "",
    phoneNumber: "",
    phoneContext: "",
    smsRecipients: "",
    smsBody: "",
    wifiSsid: "",
    wifiAuth: "WPA",
    wifiPassword: "",
    wifiHidden: false,
    vcardFn: "",
    vcardOrg: "",
    vcardTitle: "",
    vcardTel: "",
    vcardEmail: "",
    vcardUrl: "",
    vcardNote: "",
    vcardFamily: "",
    vcardGiven: "",
    vcardStreet: "",
    vcardLocality: "",
    vcardRegion: "",
    vcardPostal: "",
    vcardCountry: "",
  };
}

export function formToPayload(form: GeneratorForm): PayloadInput | null {
  switch (form.type) {
    case "url":
      return form.url.trim() ? { type: "url", url: form.url } : null;
    case "text":
      return form.text ? { type: "text", text: form.text } : null;
    case "email":
      return form.emailTo.trim()
        ? {
            type: "email",
            to: form.emailTo,
            subject: form.emailSubject || undefined,
            body: form.emailBody || undefined,
          }
        : null;
    case "phone":
      return form.phoneNumber.trim()
        ? {
            type: "phone",
            number: form.phoneNumber,
            phoneContext: form.phoneContext || undefined,
          }
        : null;
    case "sms":
      return form.smsRecipients.trim()
        ? {
            type: "sms",
            recipients: form.smsRecipients.split(",").map((item) => item.trim()),
            body: form.smsBody || undefined,
            phoneContext: form.phoneContext || undefined,
          }
        : null;
    case "wifi":
      return form.wifiSsid
        ? ({
            type: "wifi",
            ssid: form.wifiSsid,
            authentication: form.wifiAuth,
            password: form.wifiPassword || undefined,
            hidden: form.wifiHidden || undefined,
          } satisfies PayloadInput)
        : null;
    case "vcard":
      return form.vcardFn.trim()
        ? {
            type: "vcard",
            formattedName: form.vcardFn,
            organization: form.vcardOrg || undefined,
            title: form.vcardTitle || undefined,
            telephone: form.vcardTel || undefined,
            email: form.vcardEmail || undefined,
            url: form.vcardUrl || undefined,
            note: form.vcardNote || undefined,
            name:
              form.vcardFamily || form.vcardGiven
                ? { family: form.vcardFamily || undefined, given: form.vcardGiven || undefined }
                : undefined,
            address:
              form.vcardStreet ||
              form.vcardLocality ||
              form.vcardRegion ||
              form.vcardPostal ||
              form.vcardCountry
                ? {
                    street: form.vcardStreet || undefined,
                    locality: form.vcardLocality || undefined,
                    region: form.vcardRegion || undefined,
                    postalCode: form.vcardPostal || undefined,
                    country: form.vcardCountry || undefined,
                  }
                : undefined,
          }
        : null;
    default:
      return null;
  }
}

export function userMessageFor(code: string): string {
  switch (code) {
    case "SCHEME_REQUIRED":
      return "Add an explicit http:// or https:// scheme. The generator will not add one for you.";
    case "SCHEME_NOT_ALLOWED":
      return "Only http and https URLs are allowed.";
    case "PHONE_CONTEXT_REQUIRED":
      return "Local numbers require a phone-context, such as +1-212-555 or example.com.";
    case "PASSWORD_REQUIRED":
      return "WPA and WEP networks require a password.";
    case "EMPTY":
      return "Enter the required field to create a preview.";
    default:
      return "";
  }
}

function formFieldFor(
  type: PayloadType,
  field: string | undefined,
): string | undefined {
  if (!field) {
    return undefined;
  }
  if (type === "phone" && field === "number") {
    return "phoneNumber";
  }
  if (type === "sms" && field === "recipients") {
    return "smsRecipients";
  }
  if (field === "phoneContext") {
    return "phoneContext";
  }
  if (field === "password") {
    return "wifiPassword";
  }
  if (field === "ssid") {
    return "wifiSsid";
  }
  if (field === "body") {
    return "smsBody";
  }
  return field;
}

export function serializeForm(form: GeneratorForm) {
  const payload = formToPayload(form);
  if (!payload) {
    return { kind: "empty" as const };
  }
  const result = serializePayload(payload);
  if (!result.ok) {
    return {
      kind: "invalid" as const,
      message: userMessageFor(result.error.code) || result.error.message,
      code: result.error.code,
      field: formFieldFor(form.type, result.error.field),
    };
  }
  return { kind: "valid" as const, value: result.value };
}

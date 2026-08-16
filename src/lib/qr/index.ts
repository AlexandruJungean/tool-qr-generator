import { fail, type SerializeResult } from "./result";
import { serializeEmail, type EmailInput } from "./serialize-email";
import { serializePhone, type PhoneInput } from "./serialize-phone";
import { serializeSms, type SmsInput } from "./serialize-sms";
import { serializeText } from "./serialize-text";
import { serializeUrl } from "./serialize-url";
import { serializeVCard, type VCardInput } from "./serialize-vcard";
import { serializeWifi, type WifiInput } from "./serialize-wifi";

export type PayloadInput =
  | { type: "url"; url: string }
  | { type: "text"; text: string }
  | ({ type: "email" } & EmailInput)
  | ({ type: "phone" } & PhoneInput)
  | ({ type: "sms" } & SmsInput)
  | ({ type: "wifi" } & WifiInput)
  | ({ type: "vcard" } & VCardInput);

export function serializePayload(input: PayloadInput): SerializeResult {
  switch (input.type) {
    case "url":
      return serializeUrl(input);
    case "text":
      return serializeText(input);
    case "email":
      return serializeEmail(input);
    case "phone":
      return serializePhone(input);
    case "sms":
      return serializeSms(input);
    case "wifi":
      return serializeWifi(input);
    case "vcard":
      return serializeVCard(input);
    default: {
      const exhaustive: never = input;
      return fail("UNKNOWN_TYPE", `Unsupported payload type: ${String(exhaustive)}`);
    }
  }
}

export { serializeEmail } from "./serialize-email";
export { serializePhone } from "./serialize-phone";
export { serializeSms } from "./serialize-sms";
export { serializeText } from "./serialize-text";
export { serializeUrl } from "./serialize-url";
export { serializeVCard } from "./serialize-vcard";
export { serializeWifi } from "./serialize-wifi";
export { normalizeNfc } from "./unicode";
export type { EmailInput } from "./serialize-email";
export type { PhoneInput } from "./serialize-phone";
export type { SmsInput } from "./serialize-sms";
export type { VCardInput } from "./serialize-vcard";
export type { WifiInput } from "./serialize-wifi";
export type { SerializeResult } from "./result";

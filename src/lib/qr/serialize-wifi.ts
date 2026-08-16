import { PAYLOAD_LIMITS } from "./limits";
import { fail, ok, type SerializeResult } from "./result";
import { hasDisallowedControls, normalizeNfc, utf8ByteLength } from "./unicode";

export const WIFI_AUTHENTICATION = ["WPA", "WEP", "nopass"] as const;
export type WifiAuthentication = (typeof WIFI_AUTHENTICATION)[number];

export type WifiInput = {
  ssid: string;
  authentication: WifiAuthentication;
  password?: string;
  hidden?: boolean;
};

function escapeWifi(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replaceAll('"', '\\"')
    .replaceAll(":", "\\:");
}

export function serializeWifi(input: WifiInput): SerializeResult {
  if (typeof input.ssid !== "string") {
    return fail("INVALID_TYPE", "SSID must be a string.");
  }
  if (
    !WIFI_AUTHENTICATION.includes(input.authentication)
  ) {
    return fail(
      "INVALID_AUTHENTICATION",
      "Wi-Fi authentication must be WPA, WEP, or nopass.",
    );
  }

  const ssid = normalizeNfc(input.ssid);
  if (!ssid) {
    return fail("EMPTY", "SSID is required.", "ssid");
  }
  if (hasDisallowedControls(ssid)) {
    return fail(
      "CONTROL_CHARACTERS",
      "SSID contains disallowed characters.",
      "ssid",
    );
  }
  if (utf8ByteLength(ssid) > PAYLOAD_LIMITS.maxWifiSsidBytes) {
    return fail("TOO_LONG", "SSID exceeds 32 UTF-8 bytes.", "ssid");
  }

  const fields = [`T:${escapeWifi(input.authentication)}`, `S:${escapeWifi(ssid)}`];

  if (input.authentication === "nopass") {
    if (input.password) {
      return fail(
        "PASSWORD_NOT_ALLOWED",
        "nopass networks must not include a password.",
        "password",
      );
    }
  } else {
    if (typeof input.password !== "string" || input.password.length === 0) {
      return fail(
        "PASSWORD_REQUIRED",
        "WPA and WEP networks require a password.",
        "password",
      );
    }
    const password = normalizeNfc(input.password);
    if (hasDisallowedControls(password)) {
      return fail(
        "CONTROL_CHARACTERS",
        "Password contains disallowed characters.",
        "password",
      );
    }
    if (utf8ByteLength(password) > PAYLOAD_LIMITS.maxWifiPasswordBytes) {
      return fail("TOO_LONG", "Password exceeds 63 UTF-8 bytes.", "password");
    }
    fields.push(`P:${escapeWifi(password)}`);
  }

  if (input.hidden === true) {
    fields.push("H:true");
  }

  return ok(`WIFI:${fields.join(";")};;`);
}

import { fail, ok, type SerializeResult } from "./result";
import { hasDisallowedControls, normalizeNfc } from "./unicode";

export type PhoneInput = {
  number: string;
  phoneContext?: string;
};

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function normalizeSubscriber(value: string): string {
  return normalizeNfc(value).trim().replace(/[\u00A0\s]/g, "");
}

function isGlobalNumber(value: string): boolean {
  if (!value.startsWith("+")) {
    return false;
  }
  const rest = value.slice(1);
  if (!/^[\d().-]+$/.test(rest) || digitsOnly(rest).length === 0) {
    return false;
  }
  return digitsOnly(rest).length <= 15;
}

function isLocalNumber(value: string): boolean {
  if (value.startsWith("+")) {
    return false;
  }
  if (!/^[\d().-]+$/.test(value) || digitsOnly(value).length === 0) {
    return false;
  }
  return digitsOnly(value).length <= 15;
}

function isDomainContext(value: string): boolean {
  return /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
    value,
  );
}

function isPhoneContext(value: string): boolean {
  return isGlobalNumber(value) || isDomainContext(value);
}

export function serializePhone(input: PhoneInput): SerializeResult {
  if (typeof input.number !== "string") {
    return fail("INVALID_TYPE", "Phone number must be a string.");
  }

  const number = normalizeSubscriber(input.number);
  if (!number) {
    return fail("EMPTY", "Phone number is required.", "number");
  }
  if (hasDisallowedControls(number)) {
    return fail(
      "CONTROL_CHARACTERS",
      "Phone number contains disallowed characters.",
      "number",
    );
  }

  if (isGlobalNumber(number)) {
    return ok(`tel:${number}`);
  }

  if (!isLocalNumber(number)) {
    return fail(
      "INVALID_NUMBER",
      "Phone number must be a global +number or a local number.",
      "number",
    );
  }

  if (input.phoneContext === undefined || input.phoneContext === "") {
    return fail(
      "PHONE_CONTEXT_REQUIRED",
      "Local numbers require phone-context.",
      "phoneContext",
    );
  }

  const context = normalizeNfc(input.phoneContext).trim();
  if (hasDisallowedControls(context) || !isPhoneContext(context)) {
    return fail(
      "INVALID_PHONE_CONTEXT",
      "phone-context is not valid.",
      "phoneContext",
    );
  }

  return ok(`tel:${number};phone-context=${context}`);
}

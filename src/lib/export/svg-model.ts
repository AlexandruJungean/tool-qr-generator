import type { CornerStyle, ModuleStyle } from "@/lib/qr/defaults";
import { createQrGeometry, type QrGeometry } from "@/lib/qr/geometry";
import { parseHexColor } from "@/lib/qr/warnings";

export const SVG_XMLNS = "http://www.w3.org/2000/svg";

export type RestrictedLogo = {
  pngBytes: Uint8Array;
  widthModules: number;
  heightModules: number;
};

export type RestrictedSvgInput = {
  modules: readonly (readonly boolean[])[];
  quietZoneModules: number;
  foreground: string;
  background: string;
  moduleStyle?: ModuleStyle;
  cornerStyle?: CornerStyle;
  logo?: RestrictedLogo;
};

export type RestrictedSvgModel = {
  geometry: QrGeometry;
  foreground: string;
  background: string;
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  logo?: {
    dataUrl: string;
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

export type SvgModelResult =
  | { ok: true; value: RestrictedSvgModel }
  | { ok: false; error: { code: string; message: string } };

const PNG_DATA_URL = /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/;

function fail(code: string, message: string): SvgModelResult {
  return { ok: false, error: { code, message } };
}

export function normalizeHexColor(value: string): string | null {
  const parsed = parseHexColor(value);
  if (!parsed) {
    return null;
  }
  const hex = [parsed.r, parsed.g, parsed.b]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("");
  return `#${hex}`;
}

export function bytesToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function isReencodedPng(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  );
}

export function createRestrictedSvgModel(input: RestrictedSvgInput): SvgModelResult {
  const geometry = createQrGeometry(input.modules, input.quietZoneModules);
  if (!geometry.ok) {
    return geometry;
  }

  const foreground = normalizeHexColor(input.foreground);
  const background = normalizeHexColor(input.background);
  if (!foreground || !background) {
    return fail("INVALID_COLOR", "Colors must be #RGB or #RRGGBB.");
  }

  let logo: RestrictedSvgModel["logo"];
  if (input.logo) {
    if (!isReencodedPng(input.logo.pngBytes)) {
      return fail("LOGO_NOT_PNG", "Embedded logo must be re-encoded PNG bytes.");
    }
    if (input.logo.widthModules <= 0 || input.logo.heightModules <= 0) {
      return fail("INVALID_LOGO_SIZE", "Logo module size must be positive.");
    }
    if (
      input.logo.widthModules > geometry.value.moduleCount ||
      input.logo.heightModules > geometry.value.moduleCount
    ) {
      return fail("LOGO_TOO_LARGE", "Logo cannot exceed the QR module matrix.");
    }
    const dataUrl = `data:image/png;base64,${bytesToBase64(input.logo.pngBytes)}`;
    if (!PNG_DATA_URL.test(dataUrl)) {
      return fail("INVALID_LOGO_DATA", "Logo data URL is not a PNG data URL.");
    }
    logo = {
      dataUrl,
      x:
        geometry.value.quietZoneModules +
        (geometry.value.moduleCount - input.logo.widthModules) / 2,
      y:
        geometry.value.quietZoneModules +
        (geometry.value.moduleCount - input.logo.heightModules) / 2,
      width: input.logo.widthModules,
      height: input.logo.heightModules,
    };
  }

  return {
    ok: true,
    value: {
      geometry: geometry.value,
      foreground,
      background,
      moduleStyle: input.moduleStyle ?? "square",
      cornerStyle: input.cornerStyle ?? "square",
      logo,
    },
  };
}

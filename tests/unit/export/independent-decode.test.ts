import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { exportPngFromModules } from "@/lib/export/png-from-modules";
import { serializeRestrictedSvg } from "@/lib/export/serialize-svg";
import { decodePng } from "@/lib/images/png";
import { serializePayload, type PayloadInput } from "@/lib/qr";
import { GENERATOR_DEFAULTS } from "@/lib/qr/defaults";
import { encodeQrPayload } from "@/lib/qr/encode";
import { overlayCenterCover, rasterizeModules } from "@/lib/qr/raster";
import { pngFixture } from "../../helpers/images";
import { parseModulesFromRestrictedSvg } from "../../helpers/svg-modules";

const FIXTURES: Array<{ name: string; input: PayloadInput }> = [
  { name: "URL", input: { type: "url", url: "https://example.com/qr" } },
  { name: "Text", input: { type: "text", text: "Caf\u00e9 QRMint" } },
  {
    name: "Email",
    input: {
      type: "email",
      to: "user@example.com",
      subject: "Hello",
      body: "Hi there",
    },
  },
  { name: "Phone", input: { type: "phone", number: "+14155550100" } },
  {
    name: "SMS",
    input: { type: "sms", recipients: "+14155550100", body: "Hello" },
  },
  {
    name: "Wi-Fi",
    input: {
      type: "wifi",
      ssid: "Cafe;Net",
      authentication: "WPA",
      password: "p:ass,word",
    },
  },
  { name: "vCard 4.0", input: { type: "vcard", formattedName: "Jane Doe" } },
];

function decodeRaster(data: Uint8ClampedArray, width: number, height: number) {
  return jsQR(data, width, height, { inversionAttempts: "attemptBoth" });
}

function encodeFixture(input: PayloadInput) {
  const serialized = serializePayload(input);
  expect(serialized.ok, serialized.ok ? "" : serialized.error.message).toBe(true);
  if (!serialized.ok) {
    throw new Error(serialized.error.message);
  }
  return {
    payload: serialized.value,
    encoded: encodeQrPayload(serialized.value, GENERATOR_DEFAULTS.errorCorrection),
  };
}

describe("independent decoder recovery", () => {
  it.each(FIXTURES)(
    "recovers $name from PNG export bytes",
    ({ input }) => {
      const { payload, encoded } = encodeFixture(input);
      const png = exportPngFromModules(
        encoded.modules,
        GENERATOR_DEFAULTS.quietZoneModules,
      );
      const image = decodePng(png);
      const decoded = decodeRaster(
        new Uint8ClampedArray(image.data),
        image.width,
        image.height,
      );
      expect(decoded?.data).toBe(payload);
    },
  );

  it.each(FIXTURES)(
    "recovers $name from restricted SVG export markup",
    ({ input }) => {
      const { payload, encoded } = encodeFixture(input);
      const svg = serializeRestrictedSvg({
        modules: encoded.modules,
        quietZoneModules: GENERATOR_DEFAULTS.quietZoneModules,
        foreground: GENERATOR_DEFAULTS.foreground,
        background: GENERATOR_DEFAULTS.background,
      });
      expect(svg.ok).toBe(true);
      if (!svg.ok) {
        return;
      }
      const recovered = parseModulesFromRestrictedSvg(svg.value);
      expect(recovered.quietZoneModules).toBeGreaterThanOrEqual(4);
      const image = rasterizeModules(
        recovered.modules,
        recovered.quietZoneModules,
      );
      const decoded = decodeRaster(image.data, image.width, image.height);
      expect(decoded?.data).toBe(payload);
    },
  );

  it("recovers a URL from rounded PNG raster", () => {
    const { payload, encoded } = encodeFixture({
      type: "url",
      url: "https://example.com/rounded-png",
    });
    const png = exportPngFromModules(
      encoded.modules,
      GENERATOR_DEFAULTS.quietZoneModules,
      { moduleStyle: "rounded", cornerStyle: "rounded" },
    );
    const image = decodePng(png);
    expect(
      decodeRaster(
        new Uint8ClampedArray(image.data),
        image.width,
        image.height,
      )?.data,
    ).toBe(payload);
  });

  it("recovers a URL from rounded SVG geometry", () => {
    const { payload, encoded } = encodeFixture({
      type: "url",
      url: "https://example.com/rounded",
    });
    const svg = serializeRestrictedSvg({
      modules: encoded.modules,
      quietZoneModules: GENERATOR_DEFAULTS.quietZoneModules,
      foreground: GENERATOR_DEFAULTS.foreground,
      background: GENERATOR_DEFAULTS.background,
      moduleStyle: "rounded",
      cornerStyle: "rounded",
    });
    expect(svg.ok).toBe(true);
    if (!svg.ok) {
      return;
    }
    const recovered = parseModulesFromRestrictedSvg(svg.value);
    const image = rasterizeModules(
      recovered.modules,
      recovered.quietZoneModules,
    );
    expect(decodeRaster(image.data, image.width, image.height)?.data).toBe(
      payload,
    );
  });

  it("recovers a URL from SVG that embeds a re-encoded logo", () => {
    const serialized = serializePayload({
      type: "url",
      url: "https://example.com/logo",
    });
    expect(serialized.ok).toBe(true);
    if (!serialized.ok) {
      return;
    }
    const payload = serialized.value;
    const encoded = encodeQrPayload(
      payload,
      GENERATOR_DEFAULTS.errorCorrectionWithLogo,
    );
    const svg = serializeRestrictedSvg({
      modules: encoded.modules,
      quietZoneModules: GENERATOR_DEFAULTS.quietZoneModules,
      foreground: GENERATOR_DEFAULTS.foreground,
      background: GENERATOR_DEFAULTS.background,
      logo: {
        pngBytes: pngFixture(8, 8),
        widthModules: 5,
        heightModules: 5,
      },
    });
    expect(svg.ok).toBe(true);
    if (!svg.ok) {
      return;
    }
    expect(svg.value).toContain("data:image/png;base64,");
    const recovered = parseModulesFromRestrictedSvg(svg.value);
    const image = rasterizeModules(
      recovered.modules,
      recovered.quietZoneModules,
    );
    expect(decodeRaster(image.data, image.width, image.height)?.data).toBe(
      payload,
    );
  });

  it("recovers a URL after a center-logo coverage overlay at the proposed ratio", () => {
    const { payload, encoded } = encodeFixture({
      type: "url",
      url: "https://example.com/covered",
    });
    const high = encodeQrPayload(payload, GENERATOR_DEFAULTS.errorCorrectionWithLogo);
    const image = rasterizeModules(
      high.modules,
      GENERATOR_DEFAULTS.quietZoneModules,
    );
    overlayCenterCover(image, GENERATOR_DEFAULTS.logoSideRatio);
    expect(decodeRaster(image.data, image.width, image.height)?.data).toBe(
      payload,
    );
    expect(high.modules).not.toEqual(encoded.modules);
  });
});

import { decodePng, encodePng } from "@/lib/images/png";
import { serializePayload, type PayloadInput } from "@/lib/qr";
import { GENERATOR_DEFAULTS } from "@/lib/qr/defaults";
import { encodeQrPayload } from "@/lib/qr/encode";
import { overlayCenterRaster, rasterizeToPixelSize } from "@/lib/qr/raster";

function solidRgba(
  width: number,
  height: number,
  rgba: readonly [number, number, number, number],
): Uint8Array {
  const data = new Uint8Array(width * height * 4);
  for (let index = 0; index < width * height; index += 1) {
    data.set(rgba, index * 4);
  }
  return data;
}

export const PHYSICAL_FIXTURES: Array<{
  id: string;
  name: string;
  input: PayloadInput;
}> = [
  { id: "url", name: "URL", input: { type: "url", url: "https://example.com/qr" } },
  { id: "text", name: "Text", input: { type: "text", text: "Caf\u00e9 QRMint" } },
  {
    id: "email",
    name: "Email",
    input: {
      type: "email",
      to: "user@example.com",
      subject: "Hello",
      body: "Hi there",
    },
  },
  { id: "phone", name: "Phone", input: { type: "phone", number: "+14155550100" } },
  {
    id: "sms",
    name: "SMS",
    input: { type: "sms", recipients: "+14155550100", body: "Hello" },
  },
  {
    id: "wifi",
    name: "Wi-Fi",
    input: {
      type: "wifi",
      ssid: "Cafe;Net",
      authentication: "WPA",
      password: "p:ass,word",
    },
  },
  {
    id: "vcard",
    name: "vCard 4.0",
    input: { type: "vcard", formattedName: "Jane Doe" },
  },
];

export function preparePhysicalFixture(
  input: PayloadInput,
  options: { errorCorrection?: "L" | "M" | "Q" | "H"; logo?: boolean } = {},
): { payload: string; bytes: Uint8Array } {
  const serialized = serializePayload(input);
  if (!serialized.ok) {
    throw new Error(serialized.error.message);
  }
  const encoded = encodeQrPayload(
    serialized.value,
    options.errorCorrection ?? GENERATOR_DEFAULTS.errorCorrection,
  );
  const image = rasterizeToPixelSize(
    encoded.modules,
    GENERATOR_DEFAULTS.quietZoneModules,
    GENERATOR_DEFAULTS.exportSize,
  );
  if (options.logo) {
    const mark = encodePng({
      width: 16,
      height: 16,
      data: solidRgba(16, 16, [241, 244, 244, 255]),
    });
    overlayCenterRaster(
      image,
      decodePng(mark),
      GENERATOR_DEFAULTS.logoSideRatio,
    );
  }
  return {
    payload: serialized.value,
    bytes: encodePng({
      width: image.width,
      height: image.height,
      data: Uint8Array.from(image.data),
    }),
  };
}

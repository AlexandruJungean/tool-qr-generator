import { encodePng } from "@/lib/images/png";
import { encodeQrPayload } from "@/lib/qr/encode";
import { rasterizeModules } from "@/lib/qr/raster";

export const OG_IMAGE = {
  width: 1200,
  height: 630,
  payload: "https://qr.alexjungean.com/",
  background: [34, 34, 34] as const,
} as const;

export function createOgImagePng(): Uint8Array {
  const encoded = encodeQrPayload(OG_IMAGE.payload, "M");
  const qr = rasterizeModules(encoded.modules, 4, { modulePx: 14 });
  const data = new Uint8Array(OG_IMAGE.width * OG_IMAGE.height * 4);
  for (let index = 0; index < OG_IMAGE.width * OG_IMAGE.height; index += 1) {
    const offset = index * 4;
    data[offset] = OG_IMAGE.background[0];
    data[offset + 1] = OG_IMAGE.background[1];
    data[offset + 2] = OG_IMAGE.background[2];
    data[offset + 3] = 255;
  }
  const originX = Math.floor((OG_IMAGE.width - qr.width) / 2);
  const originY = Math.floor((OG_IMAGE.height - qr.height) / 2);
  for (let y = 0; y < qr.height; y += 1) {
    for (let x = 0; x < qr.width; x += 1) {
      const source = (y * qr.width + x) * 4;
      const dest = ((originY + y) * OG_IMAGE.width + (originX + x)) * 4;
      data[dest] = qr.data[source]!;
      data[dest + 1] = qr.data[source + 1]!;
      data[dest + 2] = qr.data[source + 2]!;
      data[dest + 3] = 255;
    }
  }
  return encodePng({
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
    data,
  });
}

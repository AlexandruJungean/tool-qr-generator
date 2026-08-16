import jpeg from "jpeg-js";
import { encodePng, type RgbaImage } from "@/lib/images/png";

export function solidRgba(
  width: number,
  height: number,
  rgba: [number, number, number, number] = [16, 32, 48, 255],
): RgbaImage {
  const data = new Uint8Array(width * height * 4);
  for (let index = 0; index < width * height; index += 1) {
    data.set(rgba, index * 4);
  }
  return { width, height, data };
}

export function pngFixture(width = 2, height = 2): Uint8Array {
  return encodePng(solidRgba(width, height));
}

export function pngWithTextChunk(width = 2, height = 2): Uint8Array {
  const png = pngFixture(width, height);
  const keyword = new TextEncoder().encode("Comment");
  const text = new TextEncoder().encode("secret-metadata");
  const data = new Uint8Array(keyword.length + 1 + text.length);
  data.set(keyword, 0);
  data[keyword.length] = 0;
  data.set(text, keyword.length + 1);

  const type = new TextEncoder().encode("tEXt");
  const chunk = new Uint8Array(8 + data.length + 4);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length);
  chunk.set(type, 4);
  chunk.set(data, 8);
  view.setUint32(8 + data.length, 0);

  const iend = png.byteLength - 12;
  const out = new Uint8Array(png.length + chunk.length);
  out.set(png.subarray(0, iend), 0);
  out.set(chunk, iend);
  out.set(png.subarray(iend), iend + chunk.length);
  return out;
}

export function jpegFixture(width = 2, height = 2): Uint8Array {
  const image = solidRgba(width, height, [200, 10, 10, 255]);
  const encoded = jpeg.encode(
    { data: Buffer.from(image.data), width, height },
    80,
  );
  return new Uint8Array(encoded.data);
}

export function jpegWithExif(width = 2, height = 2): Uint8Array {
  const jpegBytes = jpegFixture(width, height);
  const payload = Uint8Array.from([
    0x45, 0x78, 0x69, 0x66, 0x00, 0x00, 0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00,
    0x00, 0x08,
  ]);
  const length = payload.length + 2;
  const exif = new Uint8Array(4 + payload.length);
  exif[0] = 0xff;
  exif[1] = 0xe1;
  exif[2] = (length >> 8) & 0xff;
  exif[3] = length & 0xff;
  exif.set(payload, 4);
  const out = new Uint8Array(jpegBytes.length + exif.length);
  out.set(jpegBytes.subarray(0, 2), 0);
  out.set(exif, 2);
  out.set(jpegBytes.subarray(2), 2 + exif.length);
  return out;
}

export function webpFixture(width = 2, height = 2): Uint8Array {
  const bytes = new Uint8Array(30);
  bytes.set([0x52, 0x49, 0x46, 0x46], 0);
  bytes[4] = 22;
  bytes.set([0x57, 0x45, 0x42, 0x50], 8);
  bytes.set([0x56, 0x50, 0x38, 0x4c], 12);
  bytes[16] = 10;
  bytes[20] = 0x2f;
  const bits = (width - 1) | ((height - 1) << 14);
  bytes[21] = bits & 0xff;
  bytes[22] = (bits >> 8) & 0xff;
  bytes[23] = (bits >> 16) & 0xff;
  bytes[24] = (bits >> 24) & 0xff;
  return bytes;
}

export function avifFixture(): Uint8Array {
  return Uint8Array.from([
    0x00, 0x00, 0x00, 0x1c, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66,
    0x00, 0x00, 0x00, 0x00, 0x61, 0x76, 0x69, 0x66, 0x6d, 0x69, 0x66, 0x31,
  ]);
}

export function svgFixture(): Uint8Array {
  return new TextEncoder().encode(
    '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
  );
}

export function gifFixture(): Uint8Array {
  return Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00]);
}

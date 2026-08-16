import { deflate, Inflate } from "pako";
import { LOGO_LIMITS } from "./limits";

export type RgbaImage = {
  width: number;
  height: number;
  data: Uint8Array;
};

const PNG_SIGNATURE = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < 256; index += 1) {
    let crc = index;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
    table[index] = crc >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff]! ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeU32(target: Uint8Array, offset: number, value: number): void {
  target[offset] = (value >>> 24) & 0xff;
  target[offset + 1] = (value >>> 16) & 0xff;
  target[offset + 2] = (value >>> 8) & 0xff;
  target[offset + 3] = value & 0xff;
}

function readU32(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset]! << 24) |
      (bytes[offset + 1]! << 16) |
      (bytes[offset + 2]! << 8) |
      bytes[offset + 3]!) >>>
    0
  );
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const payload = new Uint8Array(4 + type.length + data.length + 4);
  writeU32(payload, 0, data.length);
  payload.set(new TextEncoder().encode(type), 4);
  payload.set(data, 8);
  const crcInput = payload.subarray(4, 8 + data.length);
  writeU32(payload, 8 + data.length, crc32(crcInput));
  return payload;
}

function paeth(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) {
    return a;
  }
  if (pb <= pc) {
    return b;
  }
  return c;
}

export function readPngSize(bytes: Uint8Array): { width: number; height: number } {
  if (
    bytes.length < 24 ||
    ![...PNG_SIGNATURE].every((value, index) => bytes[index] === value)
  ) {
    throw new Error("Not a PNG file.");
  }
  return {
    width: readU32(bytes, 16),
    height: readU32(bytes, 20),
  };
}

export function encodePng(image: RgbaImage): Uint8Array {
  if (image.data.length !== image.width * image.height * 4) {
    throw new Error("RGBA buffer length does not match dimensions.");
  }

  const raw = new Uint8Array((image.width * 4 + 1) * image.height);
  for (let y = 0; y < image.height; y += 1) {
    const rowStart = y * (image.width * 4 + 1);
    raw[rowStart] = 0;
    raw.set(
      image.data.subarray(y * image.width * 4, (y + 1) * image.width * 4),
      rowStart + 1,
    );
  }

  const ihdr = new Uint8Array(13);
  writeU32(ihdr, 0, image.width);
  writeU32(ihdr, 4, image.height);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = deflate(raw);
  const bytes = new Uint8Array(
    PNG_SIGNATURE.length +
      25 +
      12 +
      compressed.length +
      12,
  );
  let offset = 0;
  bytes.set(PNG_SIGNATURE, offset);
  offset += PNG_SIGNATURE.length;
  const ihdrChunk = chunk("IHDR", ihdr);
  bytes.set(ihdrChunk, offset);
  offset += ihdrChunk.length;
  const idatChunk = chunk("IDAT", compressed);
  bytes.set(idatChunk, offset);
  offset += idatChunk.length;
  bytes.set(chunk("IEND", new Uint8Array(0)), offset);
  return bytes;
}

export function inflateBounded(data: Uint8Array, maxBytes: number): Uint8Array {
  const inflator = new Inflate();
  let produced = 0;
  const originalOnData = inflator.onData.bind(inflator);
  inflator.onData = (chunk) => {
    const length =
      chunk instanceof Uint8Array
        ? chunk.byteLength
        : chunk instanceof ArrayBuffer
          ? chunk.byteLength
          : 0;
    produced += length;
    if (produced > maxBytes) {
      throw new Error("PNG IDAT exceeds the expected decompressed size.");
    }
    originalOnData(chunk);
  };
  inflator.push(data, true);
  if (inflator.err) {
    throw new Error(inflator.msg || "PNG inflate failed.");
  }
  if (!(inflator.result instanceof Uint8Array)) {
    throw new Error("PNG inflate failed.");
  }
  return inflator.result;
}

export function decodePng(bytes: Uint8Array): RgbaImage {
  if (bytes.length < 8 || ![...PNG_SIGNATURE].every((value, index) => bytes[index] === value)) {
    throw new Error("Not a PNG file.");
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idatChunks: Uint8Array[] = [];

  while (offset + 12 <= bytes.length) {
    const length = readU32(bytes, offset);
    const type = String.fromCharCode(
      bytes[offset + 4]!,
      bytes[offset + 5]!,
      bytes[offset + 6]!,
      bytes[offset + 7]!,
    );
    const data = bytes.subarray(offset + 8, offset + 8 + length);
    if (offset + 12 + length > bytes.length) {
      throw new Error("Truncated PNG chunk.");
    }
    if (type === "IHDR") {
      width = readU32(data, 0);
      height = readU32(data, 4);
      bitDepth = data[8]!;
      colorType = data[9]!;
      interlace = data[12]!;
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }

  if (bitDepth !== 8 || interlace !== 0 || (colorType !== 2 && colorType !== 6)) {
    throw new Error("Unsupported PNG color type or interlacing.");
  }
  if (
    width <= 0 ||
    height <= 0 ||
    width > LOGO_LIMITS.maxWidth ||
    height > LOGO_LIMITS.maxHeight ||
    width * height > LOGO_LIMITS.maxPixels
  ) {
    throw new Error("PNG dimensions exceed decode limits.");
  }

  const idatLength = idatChunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const idat = new Uint8Array(idatLength);
  let idatOffset = 0;
  for (const chunk of idatChunks) {
    idat.set(chunk, idatOffset);
    idatOffset += chunk.length;
  }
  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const expected = (stride + 1) * height;
  const inflated = inflateBounded(idat, expected);
  if (inflated.length < expected) {
    throw new Error("PNG IDAT is truncated.");
  }

  const rgba = new Uint8Array(width * height * 4);
  let source = 0;
  const prior = new Uint8Array(stride);

  for (let y = 0; y < height; y += 1) {
    const filter = inflated[source]!;
    source += 1;
    const row = inflated.subarray(source, source + stride);
    source += stride;
    const recon = new Uint8Array(stride);
    for (let x = 0; x < stride; x += 1) {
      const left = x >= channels ? recon[x - channels]! : 0;
      const up = prior[x]!;
      const upLeft = x >= channels ? prior[x - channels]! : 0;
      const raw = row[x]!;
      let value = raw;
      if (filter === 1) {
        value = (raw + left) & 0xff;
      } else if (filter === 2) {
        value = (raw + up) & 0xff;
      } else if (filter === 3) {
        value = (raw + Math.floor((left + up) / 2)) & 0xff;
      } else if (filter === 4) {
        value = (raw + paeth(left, up, upLeft)) & 0xff;
      } else if (filter !== 0) {
        throw new Error("Unsupported PNG filter.");
      }
      recon[x] = value;
    }
    prior.set(recon);
    for (let x = 0; x < width; x += 1) {
      const dest = (y * width + x) * 4;
      const src = x * channels;
      rgba[dest] = recon[src]!;
      rgba[dest + 1] = recon[src + 1]!;
      rgba[dest + 2] = recon[src + 2]!;
      rgba[dest + 3] = channels === 4 ? recon[src + 3]! : 255;
    }
  }

  return { width, height, data: rgba };
}

export function pngContainsAncillary(bytes: Uint8Array): boolean {
  let offset = 8;
  while (offset + 12 <= bytes.length) {
    const length = readU32(bytes, offset);
    const type = String.fromCharCode(
      bytes[offset + 4]!,
      bytes[offset + 5]!,
      bytes[offset + 6]!,
      bytes[offset + 7]!,
    );
    if (type !== "IHDR" && type !== "IDAT" && type !== "IEND") {
      return true;
    }
    if (type === "IEND") {
      return false;
    }
    offset += 12 + length;
  }
  return false;
}

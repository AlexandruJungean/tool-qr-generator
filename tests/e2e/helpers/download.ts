import { readFile } from "node:fs/promises";
import type { Download } from "@playwright/test";
import jsQR from "jsqr";
import { decodePng } from "@/lib/images/png";

export async function downloadBytes(download: Download): Promise<Uint8Array> {
  const path = await download.path();
  if (!path) {
    throw new Error("Download path is missing.");
  }
  return new Uint8Array(await readFile(path));
}

export function decodePngQr(bytes: Uint8Array): string | null {
  const image = decodePng(bytes);
  return (
    jsQR(new Uint8ClampedArray(image.data), image.width, image.height, {
      inversionAttempts: "attemptBoth",
    })?.data ?? null
  );
}

import type { Page } from "@playwright/test";

export async function browserWebpBytes(page: Page, size = 16): Promise<Buffer> {
  const base64 = await page.evaluate(async (side) => {
    const canvas = document.createElement("canvas");
    canvas.width = side;
    canvas.height = side;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("2D canvas context is unavailable.");
    }
    context.fillStyle = "#102030";
    context.fillRect(0, 0, side, side);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (value) =>
          value ? resolve(value) : reject(new Error("WebP encoding failed.")),
        "image/webp",
      );
    });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary);
  }, size);
  return Buffer.from(base64, "base64");
}

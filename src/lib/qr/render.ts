import type { CornerStyle, ModuleStyle } from "./defaults";
import { enforcedQuietZone } from "./raster";

export type RenderQrInput = {
  modules: readonly (readonly boolean[])[];
  quietZoneModules: number;
  foreground: string;
  background: string;
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  pixelSize: number;
};

function isFinder(x: number, y: number, count: number): boolean {
  return (
    (x < 7 && y < 7) ||
    (x >= count - 7 && y < 7) ||
    (x < 7 && y >= count - 7)
  );
}

export function paintQr(
  context: CanvasRenderingContext2D,
  input: RenderQrInput,
): void {
  const count = input.modules.length;
  const quietZoneModules = enforcedQuietZone(input.quietZoneModules);
  const sizeModules = count + quietZoneModules * 2;
  const modulePx = input.pixelSize / sizeModules;
  context.fillStyle = input.background;
  context.fillRect(0, 0, input.pixelSize, input.pixelSize);

  for (let y = 0; y < count; y += 1) {
    const row = input.modules[y]!;
    for (let x = 0; x < count; x += 1) {
      if (!row[x]) {
        continue;
      }
      const px = (x + quietZoneModules) * modulePx;
      const py = (y + quietZoneModules) * modulePx;
      const rounded = isFinder(x, y, count)
        ? input.cornerStyle === "rounded"
        : input.moduleStyle === "rounded";
      context.fillStyle = input.foreground;
      if (rounded && typeof context.roundRect === "function") {
        const radius = modulePx * 0.35;
        context.beginPath();
        context.roundRect(px, py, modulePx, modulePx, radius);
        context.fill();
      } else {
        context.fillRect(px, py, modulePx, modulePx);
      }
    }
  }
}

export async function paintLogo(
  context: CanvasRenderingContext2D,
  input: {
    pngBytes: Uint8Array;
    moduleCount: number;
    quietZoneModules: number;
    logoModules: number;
    pixelSize: number;
  },
  isCancelled?: () => boolean,
): Promise<void> {
  const bitmap = await createImageBitmap(
    new Blob([Uint8Array.from(input.pngBytes)], { type: "image/png" }),
  );
  try {
    if (isCancelled?.()) {
      return;
    }
    const quietZoneModules = enforcedQuietZone(input.quietZoneModules);
    const sizeModules = input.moduleCount + quietZoneModules * 2;
    const modulePx = input.pixelSize / sizeModules;
    const width = input.logoModules * modulePx;
    const x =
      (quietZoneModules + (input.moduleCount - input.logoModules) / 2) *
      modulePx;
    context.drawImage(bitmap, x, x, width, width);
  } finally {
    bitmap.close();
  }
}

import {
  isTransparentBackground,
  type CornerStyle,
  type ModuleStyle,
} from "./defaults";
import {
  CONNECTED_MODULE_RADIUS,
  MODULE_SEAM_OVERLAP,
  connectedRadii,
  edgeOverlapRects,
  moduleHiddenByLogo,
  neighborsOf,
  radiiArray,
} from "./connected-modules";
import {
  FINDER_SIZE,
  finderOrigins,
  finderTightness,
  isFinderModule,
  roundedRectRadius,
  usesUnifiedFinders,
} from "./finders";
import { layoutCenterLogo, type LogoRect } from "./logo-layout";
import { enforcedQuietZone } from "./raster";

export type RenderQrInput = {
  modules: readonly (readonly boolean[])[];
  quietZoneModules: number;
  foreground: string;
  background: string;
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  finderRadius?: number;
  pixelSize: number;
  hideLogo?: LogoRect | null;
};

function fillRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  radius: number,
  fill: string,
): void {
  context.fillStyle = fill;
  if (radius > 0 && typeof context.roundRect === "function") {
    context.beginPath();
    context.roundRect(x, y, size, size, radius);
    context.fill();
    return;
  }
  context.fillRect(x, y, size, size);
}

function paintUnifiedFinder(
  context: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  modulePx: number,
  foreground: string,
  background: string,
  tightness: number,
): void {
  const outer = FINDER_SIZE * modulePx;
  const inner = 5 * modulePx;
  const center = 3 * modulePx;
  fillRoundedRect(
    context,
    originX,
    originY,
    outer,
    roundedRectRadius(outer, tightness),
    foreground,
  );
  if (isTransparentBackground(background)) {
    context.save();
    context.globalCompositeOperation = "destination-out";
    fillRoundedRect(
      context,
      originX + modulePx,
      originY + modulePx,
      inner,
      roundedRectRadius(inner, tightness),
      "#000000",
    );
    context.restore();
  } else {
    fillRoundedRect(
      context,
      originX + modulePx,
      originY + modulePx,
      inner,
      roundedRectRadius(inner, tightness),
      background,
    );
  }
  fillRoundedRect(
    context,
    originX + 2 * modulePx,
    originY + 2 * modulePx,
    center,
    roundedRectRadius(center, tightness),
    foreground,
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
  const unified = usesUnifiedFinders(count);
  const finderRadius = finderTightness(
    input.cornerStyle,
    input.finderRadius ?? 0.5,
  );
  context.clearRect(0, 0, input.pixelSize, input.pixelSize);
  const opaqueBackground = !isTransparentBackground(input.background);
  if (opaqueBackground) {
    context.fillStyle = input.background;
    context.fillRect(0, 0, input.pixelSize, input.pixelSize);
  }

  const overlapPx = modulePx * MODULE_SEAM_OVERLAP;
  context.fillStyle = input.foreground;
  context.beginPath();
  for (let y = 0; y < count; y += 1) {
    const row = input.modules[y]!;
    for (let x = 0; x < count; x += 1) {
      if (!row[x]) {
        continue;
      }
      if (unified && isFinderModule(x, y, count)) {
        continue;
      }
      if (
        moduleHiddenByLogo(
          x,
          y,
          count,
          quietZoneModules,
          input.hideLogo ?? null,
        )
      ) {
        continue;
      }
      const neighbors = neighborsOf(
        input.modules,
        x,
        y,
        quietZoneModules,
        input.hideLogo ?? null,
      );
      const moduleX = (x + quietZoneModules) * modulePx;
      const moduleY = (y + quietZoneModules) * modulePx;
      const finder = isFinderModule(x, y, count);
      const connected = !finder && input.moduleStyle === "rounded";
      const rounded = finder
        ? input.cornerStyle === "rounded"
        : input.moduleStyle === "rounded";
      if (connected && typeof context.roundRect === "function") {
        context.roundRect(
          moduleX,
          moduleY,
          modulePx,
          modulePx,
          radiiArray(
            connectedRadii(neighbors, modulePx * CONNECTED_MODULE_RADIUS),
          ),
        );
      } else if (rounded && typeof context.roundRect === "function") {
        context.roundRect(
          moduleX,
          moduleY,
          modulePx,
          modulePx,
          modulePx * 0.35,
        );
      } else {
        context.rect(moduleX, moduleY, modulePx, modulePx);
      }
      for (const box of edgeOverlapRects(
        moduleX,
        moduleY,
        modulePx,
        neighbors,
        overlapPx,
      )) {
        context.rect(box.x, box.y, box.width, box.height);
      }
    }
  }
  context.fill();

  if (unified) {
    for (const origin of finderOrigins(count)) {
      paintUnifiedFinder(
        context,
        (origin.x + quietZoneModules) * modulePx,
        (origin.y + quietZoneModules) * modulePx,
        modulePx,
        input.foreground,
        input.background,
        finderRadius,
      );
    }
  }

  if (opaqueBackground) {
    context.save();
    context.globalCompositeOperation = "destination-over";
    context.fillStyle = input.background;
    context.fillRect(0, 0, input.pixelSize, input.pixelSize);
    context.restore();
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
    background: string;
    imageWidth: number;
    imageHeight: number;
    cornerRadius?: number;
    padModules?: number;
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
    const layout = layoutCenterLogo({
      moduleCount: input.moduleCount,
      quietZoneModules,
      logoBoxModules: input.logoModules,
      imageWidth: input.imageWidth,
      imageHeight: input.imageHeight,
      padModules: input.padModules,
      cornerRadius: input.cornerRadius,
    });

    const padX = layout.pad.x * modulePx;
    const padY = layout.pad.y * modulePx;
    const padW = layout.pad.width * modulePx;
    const padH = layout.pad.height * modulePx;
    const imageX = layout.image.x * modulePx;
    const imageY = layout.image.y * modulePx;
    const imageW = layout.image.width * modulePx;
    const imageH = layout.image.height * modulePx;
    const padRadius = layout.padRadius * modulePx;
    const imageRadius = layout.imageRadius * modulePx;

    if (!isTransparentBackground(input.background)) {
      context.fillStyle = input.background;
      if (padRadius > 0 && typeof context.roundRect === "function") {
        context.beginPath();
        context.roundRect(padX, padY, padW, padH, padRadius);
        context.fill();
      } else {
        context.fillRect(padX, padY, padW, padH);
      }
    }

    context.save();
    if (imageRadius > 0 && typeof context.roundRect === "function") {
      context.beginPath();
      context.roundRect(imageX, imageY, imageW, imageH, imageRadius);
      context.clip();
    }
    context.drawImage(bitmap, imageX, imageY, imageW, imageH);
    context.restore();
  } finally {
    bitmap.close();
  }
}

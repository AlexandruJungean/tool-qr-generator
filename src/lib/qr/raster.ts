import type { CornerStyle, ModuleStyle } from "./defaults";
import { MIN_QUIET_ZONE_MODULES, resolveQuietZone } from "./quiet-zone";

export type Rgb = readonly [number, number, number];

export const DEFAULT_RASTER_FOREGROUND: Rgb = [24, 24, 24];
export const DEFAULT_RASTER_BACKGROUND: Rgb = [255, 255, 255];

export function isFinderModule(x: number, y: number, count: number): boolean {
  return (
    (x < 7 && y < 7) ||
    (x >= count - 7 && y < 7) ||
    (x < 7 && y >= count - 7)
  );
}

function moduleIsRounded(
  x: number,
  y: number,
  count: number,
  moduleStyle: ModuleStyle,
  cornerStyle: CornerStyle,
): boolean {
  return isFinderModule(x, y, count)
    ? cornerStyle === "rounded"
    : moduleStyle === "rounded";
}

function inRoundedModule(
  px: number,
  py: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): boolean {
  const radius = Math.min(x1 - x0, y1 - y0) * 0.35;
  if (px >= x0 + radius && px < x1 - radius) {
    return py >= y0 && py < y1;
  }
  if (py >= y0 + radius && py < y1 - radius) {
    return px >= x0 && px < x1;
  }
  const cx = px < x0 + radius ? x0 + radius : x1 - radius;
  const cy = py < y0 + radius ? y0 + radius : y1 - radius;
  const dx = px + 0.5 - cx;
  const dy = py + 0.5 - cy;
  return dx * dx + dy * dy <= radius * radius;
}

export function enforcedQuietZone(requested: number): number {
  const resolved = resolveQuietZone(
    Number.isInteger(requested) ? requested : MIN_QUIET_ZONE_MODULES,
  );
  return resolved.ok ? resolved.value : MIN_QUIET_ZONE_MODULES;
}

export function rasterizeModules(
  modules: readonly (readonly boolean[])[],
  quietZoneModules: number,
  options: {
    modulePx?: number;
    foreground?: Rgb;
    background?: Rgb;
    moduleStyle?: ModuleStyle;
    cornerStyle?: CornerStyle;
  } = {},
): { data: Uint8ClampedArray; width: number; height: number } {
  const quietZone = enforcedQuietZone(quietZoneModules);
  const modulePx = options.modulePx ?? 8;
  const foreground = options.foreground ?? DEFAULT_RASTER_FOREGROUND;
  const background = options.background ?? DEFAULT_RASTER_BACKGROUND;
  const moduleStyle = options.moduleStyle ?? "square";
  const cornerStyle = options.cornerStyle ?? "square";
  const count = modules.length + quietZone * 2;
  const width = count * modulePx;
  const data = new Uint8ClampedArray(width * width * 4);
  for (let index = 0; index < width * width; index += 1) {
    const offset = index * 4;
    data[offset] = background[0];
    data[offset + 1] = background[1];
    data[offset + 2] = background[2];
    data[offset + 3] = 255;
  }
  for (let y = 0; y < modules.length; y += 1) {
    for (let x = 0; x < modules[y]!.length; x += 1) {
      if (!modules[y]![x]) {
        continue;
      }
      const rounded = moduleIsRounded(x, y, modules.length, moduleStyle, cornerStyle);
      const x0 = (x + quietZone) * modulePx;
      const y0 = (y + quietZone) * modulePx;
      const x1 = x0 + modulePx;
      const y1 = y0 + modulePx;
      for (let py = 0; py < modulePx; py += 1) {
        for (let px = 0; px < modulePx; px += 1) {
          const ix = x0 + px;
          const iy = y0 + py;
          if (rounded && !inRoundedModule(ix, iy, x0, y0, x1, y1)) {
            continue;
          }
          const offset = (iy * width + ix) * 4;
          data[offset] = foreground[0];
          data[offset + 1] = foreground[1];
          data[offset + 2] = foreground[2];
          data[offset + 3] = 255;
        }
      }
    }
  }
  return { data, width, height: width };
}

export function rasterizeToPixelSize(
  modules: readonly (readonly boolean[])[],
  quietZoneModules: number,
  pixelSize: number,
  options: {
    foreground?: Rgb;
    background?: Rgb;
    moduleStyle?: ModuleStyle;
    cornerStyle?: CornerStyle;
  } = {},
): { data: Uint8ClampedArray; width: number; height: number } {
  const quietZone = enforcedQuietZone(quietZoneModules);
  const foreground = options.foreground ?? DEFAULT_RASTER_FOREGROUND;
  const background = options.background ?? DEFAULT_RASTER_BACKGROUND;
  const moduleStyle = options.moduleStyle ?? "square";
  const cornerStyle = options.cornerStyle ?? "square";
  const sizeModules = modules.length + quietZone * 2;
  const modulePx = pixelSize / sizeModules;
  const data = new Uint8ClampedArray(pixelSize * pixelSize * 4);
  for (let index = 0; index < pixelSize * pixelSize; index += 1) {
    const offset = index * 4;
    data[offset] = background[0];
    data[offset + 1] = background[1];
    data[offset + 2] = background[2];
    data[offset + 3] = 255;
  }
  for (let y = 0; y < modules.length; y += 1) {
    for (let x = 0; x < modules[y]!.length; x += 1) {
      if (!modules[y]![x]) {
        continue;
      }
      const rounded = moduleIsRounded(x, y, modules.length, moduleStyle, cornerStyle);
      const x0 = Math.round((x + quietZone) * modulePx);
      const y0 = Math.round((y + quietZone) * modulePx);
      const x1 = Math.round((x + quietZone + 1) * modulePx);
      const y1 = Math.round((y + quietZone + 1) * modulePx);
      for (let py = y0; py < y1; py += 1) {
        for (let px = x0; px < x1; px += 1) {
          if (rounded && !inRoundedModule(px, py, x0, y0, x1, y1)) {
            continue;
          }
          const offset = (py * pixelSize + px) * 4;
          data[offset] = foreground[0];
          data[offset + 1] = foreground[1];
          data[offset + 2] = foreground[2];
          data[offset + 3] = 255;
        }
      }
    }
  }
  return { data, width: pixelSize, height: pixelSize };
}

export function overlayCenterCover(
  image: { data: Uint8ClampedArray; width: number; height: number },
  sideRatio: number,
  fill: Rgb = [255, 255, 255],
): void {
  const side = Math.max(1, Math.round(image.width * sideRatio));
  const origin = Math.floor((image.width - side) / 2);
  for (let y = 0; y < side; y += 1) {
    for (let x = 0; x < side; x += 1) {
      const offset = ((origin + y) * image.width + (origin + x)) * 4;
      image.data[offset] = fill[0];
      image.data[offset + 1] = fill[1];
      image.data[offset + 2] = fill[2];
      image.data[offset + 3] = 255;
    }
  }
}

export function overlayCenterRaster(
  image: { data: Uint8ClampedArray; width: number; height: number },
  logo: { data: Uint8Array; width: number; height: number },
  sideRatio: number,
): void {
  const side = Math.max(1, Math.round(image.width * sideRatio));
  const origin = Math.floor((image.width - side) / 2);
  for (let y = 0; y < side; y += 1) {
    for (let x = 0; x < side; x += 1) {
      const sx = Math.min(logo.width - 1, Math.floor((x / side) * logo.width));
      const sy = Math.min(logo.height - 1, Math.floor((y / side) * logo.height));
      const src = (sy * logo.width + sx) * 4;
      const dest = ((origin + y) * image.width + (origin + x)) * 4;
      image.data[dest] = logo.data[src]!;
      image.data[dest + 1] = logo.data[src + 1]!;
      image.data[dest + 2] = logo.data[src + 2]!;
      image.data[dest + 3] = logo.data[src + 3] ?? 255;
    }
  }
}

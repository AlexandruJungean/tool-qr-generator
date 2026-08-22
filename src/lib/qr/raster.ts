import type { CornerStyle, ModuleStyle } from "./defaults";
import {
  CONNECTED_MODULE_RADIUS,
  connectedRadii,
  moduleHiddenByLogo,
  neighborsOf,
  pointInConnectedModule,
} from "./connected-modules";
import {
  FINDER_SIZE,
  finderOrigins,
  finderTightness,
  isFinderModule,
  pointInRoundedRect,
  pointInUnifiedFinder,
  usesUnifiedFinders,
} from "./finders";
import type { LogoLayout, LogoRect } from "./logo-layout";
import {
  RECOMMENDED_QUIET_ZONE_MODULES,
  resolveQuietZone,
} from "./quiet-zone";

export type Rgb = readonly [number, number, number];

export const DEFAULT_RASTER_FOREGROUND: Rgb = [24, 24, 24];
export const DEFAULT_RASTER_BACKGROUND: Rgb = [255, 255, 255];

export { isFinderModule };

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
  return pointInRoundedRect(
    px,
    py,
    x0,
    y0,
    x1 - x0,
    y1 - y0,
    Math.min(x1 - x0, y1 - y0) * 0.35,
  );
}

export function enforcedQuietZone(requested: number): number {
  const resolved = resolveQuietZone(
    Number.isInteger(requested) ? requested : RECOMMENDED_QUIET_ZONE_MODULES,
  );
  return resolved.ok ? resolved.value : RECOMMENDED_QUIET_ZONE_MODULES;
}

type RasterStyle = {
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  finderRadius: number;
  hideLogo: LogoRect | null;
};

function paintModules(
  modules: readonly (readonly boolean[])[],
  quietZone: number,
  paintModule: (
    rounded: boolean,
    x0: number,
    y0: number,
    connected: boolean,
    neighbors: ReturnType<typeof neighborsOf>,
  ) => void,
  paintFinder: (originX: number, originY: number) => void,
  style: RasterStyle,
): void {
  const unified = usesUnifiedFinders(modules.length);
  for (let y = 0; y < modules.length; y += 1) {
    for (let x = 0; x < modules[y]!.length; x += 1) {
      if (!modules[y]![x]) {
        continue;
      }
      if (unified && isFinderModule(x, y, modules.length)) {
        continue;
      }
      if (
        moduleHiddenByLogo(x, y, modules.length, quietZone, style.hideLogo)
      ) {
        continue;
      }
      const finder = isFinderModule(x, y, modules.length);
      paintModule(
        moduleIsRounded(
          x,
          y,
          modules.length,
          style.moduleStyle,
          style.cornerStyle,
        ),
        x + quietZone,
        y + quietZone,
        !finder && style.moduleStyle === "rounded",
        neighborsOf(modules, x, y, quietZone, style.hideLogo),
      );
    }
  }
  if (unified) {
    for (const origin of finderOrigins(modules.length)) {
      paintFinder(origin.x + quietZone, origin.y + quietZone);
    }
  }
}

function fillRgb(
  data: Uint8ClampedArray,
  offset: number,
  color: Rgb,
  alpha = 255,
): void {
  data[offset] = color[0];
  data[offset + 1] = color[1];
  data[offset + 2] = color[2];
  data[offset + 3] = alpha;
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
    finderRadius?: number;
    hideLogo?: LogoRect | null;
  } = {},
): { data: Uint8ClampedArray; width: number; height: number } {
  const quietZone = enforcedQuietZone(quietZoneModules);
  const modulePx = options.modulePx ?? 8;
  const foreground = options.foreground ?? DEFAULT_RASTER_FOREGROUND;
  const background = options.background ?? DEFAULT_RASTER_BACKGROUND;
  const style: RasterStyle = {
    moduleStyle: options.moduleStyle ?? "square",
    cornerStyle: options.cornerStyle ?? "square",
    finderRadius: options.finderRadius ?? 0.5,
    hideLogo: options.hideLogo ?? null,
  };
  const count = modules.length + quietZone * 2;
  const width = count * modulePx;
  const data = new Uint8ClampedArray(width * width * 4);
  for (let index = 0; index < width * width; index += 1) {
    fillRgb(data, index * 4, background);
  }
  paintModules(
    modules,
    quietZone,
    (rounded, mx0, my0, connected, neighbors) => {
      const x0 = mx0 * modulePx;
      const y0 = my0 * modulePx;
      const x1 = x0 + modulePx;
      const y1 = y0 + modulePx;
      const radii = connected
        ? connectedRadii(neighbors, modulePx * CONNECTED_MODULE_RADIUS)
        : null;
      for (let py = 0; py < modulePx; py += 1) {
        for (let px = 0; px < modulePx; px += 1) {
          const ix = x0 + px;
          const iy = y0 + py;
          if (radii) {
            if (!pointInConnectedModule(ix, iy, x0, y0, x1, y1, radii)) {
              continue;
            }
          } else if (rounded && !inRoundedModule(ix, iy, x0, y0, x1, y1)) {
            continue;
          }
          fillRgb(data, (iy * width + ix) * 4, foreground);
        }
      }
    },
    (originX, originY) => {
      const x0 = originX * modulePx;
      const y0 = originY * modulePx;
      const extent = FINDER_SIZE * modulePx;
      for (let py = 0; py < extent; py += 1) {
        for (let px = 0; px < extent; px += 1) {
          if (
            pointInUnifiedFinder(
              x0 + px,
              y0 + py,
              x0,
              y0,
              modulePx,
              finderTightness(style.cornerStyle, style.finderRadius),
            )
          ) {
            fillRgb(data, ((y0 + py) * width + (x0 + px)) * 4, foreground);
          }
        }
      }
    },
    style,
  );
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
    finderRadius?: number;
    hideLogo?: LogoRect | null;
  } = {},
): { data: Uint8ClampedArray; width: number; height: number } {
  const quietZone = enforcedQuietZone(quietZoneModules);
  const foreground = options.foreground ?? DEFAULT_RASTER_FOREGROUND;
  const background = options.background ?? DEFAULT_RASTER_BACKGROUND;
  const style: RasterStyle = {
    moduleStyle: options.moduleStyle ?? "square",
    cornerStyle: options.cornerStyle ?? "square",
    finderRadius: options.finderRadius ?? 0.5,
    hideLogo: options.hideLogo ?? null,
  };
  const sizeModules = modules.length + quietZone * 2;
  const modulePx = pixelSize / sizeModules;
  const data = new Uint8ClampedArray(pixelSize * pixelSize * 4);
  for (let index = 0; index < pixelSize * pixelSize; index += 1) {
    fillRgb(data, index * 4, background);
  }
  paintModules(
    modules,
    quietZone,
    (rounded, mx0, my0, connected, neighbors) => {
      const x0 = Math.round(mx0 * modulePx);
      const y0 = Math.round(my0 * modulePx);
      const x1 = Math.round((mx0 + 1) * modulePx);
      const y1 = Math.round((my0 + 1) * modulePx);
      const radii = connected
        ? connectedRadii(
            neighbors,
            Math.min(x1 - x0, y1 - y0) * CONNECTED_MODULE_RADIUS,
          )
        : null;
      for (let py = y0; py < y1; py += 1) {
        for (let px = x0; px < x1; px += 1) {
          if (radii) {
            if (!pointInConnectedModule(px, py, x0, y0, x1, y1, radii)) {
              continue;
            }
          } else if (rounded && !inRoundedModule(px, py, x0, y0, x1, y1)) {
            continue;
          }
          fillRgb(data, (py * pixelSize + px) * 4, foreground);
        }
      }
    },
    (originX, originY) => {
      const x0 = Math.round(originX * modulePx);
      const y0 = Math.round(originY * modulePx);
      const x1 = Math.round((originX + FINDER_SIZE) * modulePx);
      const y1 = Math.round((originY + FINDER_SIZE) * modulePx);
      for (let py = y0; py < y1; py += 1) {
        for (let px = x0; px < x1; px += 1) {
          if (
            pointInUnifiedFinder(
              px,
              py,
              x0,
              y0,
              (x1 - x0) / FINDER_SIZE,
              finderTightness(style.cornerStyle, style.finderRadius),
            )
          ) {
            fillRgb(data, (py * pixelSize + px) * 4, foreground);
          }
        }
      }
    },
    style,
  );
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
      fillRgb(image.data, ((origin + y) * image.width + (origin + x)) * 4, fill);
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

function scaleRect(
  rect: { x: number; y: number; width: number; height: number },
  scale: number,
): { x: number; y: number; width: number; height: number } {
  return {
    x: rect.x * scale,
    y: rect.y * scale,
    width: rect.width * scale,
    height: rect.height * scale,
  };
}

export function overlayFittedLogo(
  image: { data: Uint8ClampedArray; width: number; height: number },
  logo: { data: Uint8Array; width: number; height: number },
  layout: LogoLayout,
  modulePx: number,
  padFill: Rgb,
): void {
  const pad = scaleRect(layout.pad, modulePx);
  const dest = scaleRect(layout.image, modulePx);
  const padRadius = layout.padRadius * modulePx;
  const imageRadius = layout.imageRadius * modulePx;

  const x0 = Math.max(0, Math.floor(pad.x));
  const y0 = Math.max(0, Math.floor(pad.y));
  const x1 = Math.min(image.width, Math.ceil(pad.x + pad.width));
  const y1 = Math.min(image.height, Math.ceil(pad.y + pad.height));

  for (let py = y0; py < y1; py += 1) {
    for (let px = x0; px < x1; px += 1) {
      if (
        pointInRoundedRect(px, py, pad.x, pad.y, pad.width, pad.height, padRadius)
      ) {
        fillRgb(image.data, (py * image.width + px) * 4, padFill);
      }
    }
  }

  const ix0 = Math.max(0, Math.floor(dest.x));
  const iy0 = Math.max(0, Math.floor(dest.y));
  const ix1 = Math.min(image.width, Math.ceil(dest.x + dest.width));
  const iy1 = Math.min(image.height, Math.ceil(dest.y + dest.height));
  for (let py = iy0; py < iy1; py += 1) {
    for (let px = ix0; px < ix1; px += 1) {
      if (
        !pointInRoundedRect(
          px,
          py,
          dest.x,
          dest.y,
          dest.width,
          dest.height,
          imageRadius,
        )
      ) {
        continue;
      }
      const sx = Math.min(
        logo.width - 1,
        Math.floor(((px - dest.x) / dest.width) * logo.width),
      );
      const sy = Math.min(
        logo.height - 1,
        Math.floor(((py - dest.y) / dest.height) * logo.height),
      );
      const src = (sy * logo.width + sx) * 4;
      const destOffset = (py * image.width + px) * 4;
      const alpha = (logo.data[src + 3] ?? 255) / 255;
      if (alpha >= 1) {
        image.data[destOffset] = logo.data[src]!;
        image.data[destOffset + 1] = logo.data[src + 1]!;
        image.data[destOffset + 2] = logo.data[src + 2]!;
        image.data[destOffset + 3] = 255;
        continue;
      }
      if (alpha <= 0) {
        continue;
      }
      image.data[destOffset] = Math.round(
        logo.data[src]! * alpha + image.data[destOffset]! * (1 - alpha),
      );
      image.data[destOffset + 1] = Math.round(
        logo.data[src + 1]! * alpha + image.data[destOffset + 1]! * (1 - alpha),
      );
      image.data[destOffset + 2] = Math.round(
        logo.data[src + 2]! * alpha + image.data[destOffset + 2]! * (1 - alpha),
      );
      image.data[destOffset + 3] = 255;
    }
  }
}

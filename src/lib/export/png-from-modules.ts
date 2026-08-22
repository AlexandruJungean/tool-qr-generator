import { encodePng } from "@/lib/images/png";
import type { CornerStyle, ModuleStyle } from "@/lib/qr/defaults";
import type { LogoRect } from "@/lib/qr/logo-layout";
import {
  rasterizeModules,
  type Rgb,
} from "@/lib/qr/raster";

/** Offline PNG for tests and fixtures. Uses the same module/corner style rules as `paintQr`. */
export function exportPngFromModules(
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
): Uint8Array {
  const image = rasterizeModules(modules, quietZoneModules, options);
  return encodePng({
    width: image.width,
    height: image.height,
    data: Uint8Array.from(image.data),
  });
}

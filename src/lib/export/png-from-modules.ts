import { encodePng } from "@/lib/images/png";
import {
  rasterizeModules,
  type Rgb,
} from "@/lib/qr/raster";

/** Square-module raster for tests and fixtures. The UI exports via canvas `paintQr`. */
export function exportPngFromModules(
  modules: readonly (readonly boolean[])[],
  quietZoneModules: number,
  options: {
    modulePx?: number;
    foreground?: Rgb;
    background?: Rgb;
  } = {},
): Uint8Array {
  const image = rasterizeModules(modules, quietZoneModules, options);
  return encodePng({
    width: image.width,
    height: image.height,
    data: Uint8Array.from(image.data),
  });
}

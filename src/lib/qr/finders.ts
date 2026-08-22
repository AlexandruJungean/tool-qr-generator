import { clampUnit, type CornerStyle } from "./defaults";

export const FINDER_SIZE = 7;
export const MIN_UNIFIED_FINDER_MODULES = 21;

export type FinderOrigin = {
  x: number;
  y: number;
};

export function finderOrigins(moduleCount: number): readonly FinderOrigin[] {
  if (moduleCount < FINDER_SIZE) {
    return [];
  }
  return [
    { x: 0, y: 0 },
    { x: moduleCount - FINDER_SIZE, y: 0 },
    { x: 0, y: moduleCount - FINDER_SIZE },
  ];
}

export function isFinderModule(x: number, y: number, count: number): boolean {
  return (
    (x < FINDER_SIZE && y < FINDER_SIZE) ||
    (x >= count - FINDER_SIZE && y < FINDER_SIZE) ||
    (x < FINDER_SIZE && y >= count - FINDER_SIZE)
  );
}

export function usesUnifiedFinders(moduleCount: number): boolean {
  return moduleCount >= MIN_UNIFIED_FINDER_MODULES;
}

export function finderTightness(
  cornerStyle: CornerStyle,
  finderRadius: number,
): number {
  return cornerStyle === "rounded" ? clampUnit(finderRadius) : 0;
}

export function finderCellIsDark(localX: number, localY: number): boolean {
  return (
    localX === 0 ||
    localY === 0 ||
    localX === FINDER_SIZE - 1 ||
    localY === FINDER_SIZE - 1 ||
    (localX >= 2 && localX <= 4 && localY >= 2 && localY <= 4)
  );
}

export function roundedRectRadius(size: number, tightness: number): number {
  return (size / 2) * clampUnit(tightness);
}

export function pointInRoundedRect(
  px: number,
  py: number,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): boolean {
  if (px < x || py < y || px >= x + width || py >= y + height) {
    return false;
  }
  const limited = Math.min(Math.max(0, radius), width / 2, height / 2);
  if (limited <= 0) {
    return true;
  }
  const x1 = x + width;
  const y1 = y + height;
  if (px >= x + limited && px < x1 - limited) {
    return true;
  }
  if (py >= y + limited && py < y1 - limited) {
    return true;
  }
  const cx = px < x + limited ? x + limited : x1 - limited;
  const cy = py < y + limited ? y + limited : y1 - limited;
  const dx = px + 0.5 - cx;
  const dy = py + 0.5 - cy;
  return dx * dx + dy * dy <= limited * limited;
}

export function pointInUnifiedFinder(
  px: number,
  py: number,
  originX: number,
  originY: number,
  modulePx: number,
  tightness: number,
): boolean {
  const outer = FINDER_SIZE * modulePx;
  const inner = 5 * modulePx;
  const center = 3 * modulePx;
  const t = clampUnit(tightness);
  return (
    (pointInRoundedRect(
      px,
      py,
      originX,
      originY,
      outer,
      outer,
      roundedRectRadius(outer, t),
    ) &&
      !pointInRoundedRect(
        px,
        py,
        originX + modulePx,
        originY + modulePx,
        inner,
        inner,
        roundedRectRadius(inner, t),
      )) ||
    pointInRoundedRect(
      px,
      py,
      originX + 2 * modulePx,
      originY + 2 * modulePx,
      center,
      center,
      roundedRectRadius(center, t),
    )
  );
}

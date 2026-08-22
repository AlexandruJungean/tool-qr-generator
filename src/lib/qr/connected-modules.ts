import { isFinderModule } from "./finders";
import type { LogoRect } from "./logo-layout";

export const CONNECTED_MODULE_RADIUS = 0.5;
export const MODULE_SEAM_OVERLAP = 0.08;

export type Neighbors = {
  left: boolean;
  right: boolean;
  top: boolean;
  bottom: boolean;
};

export type CornerRadii = {
  tl: number;
  tr: number;
  br: number;
  bl: number;
};

export function rectsOverlap(
  left: LogoRect,
  right: LogoRect,
): boolean {
  return (
    left.x < right.x + right.width &&
    left.x + left.width > right.x &&
    left.y < right.y + right.height &&
    left.y + left.height > right.y
  );
}

export function moduleHiddenByLogo(
  x: number,
  y: number,
  moduleCount: number,
  quietZoneModules: number,
  hideRect: LogoRect | null,
): boolean {
  if (!hideRect || isFinderModule(x, y, moduleCount)) {
    return false;
  }
  return rectsOverlap(
    {
      x: x + quietZoneModules,
      y: y + quietZoneModules,
      width: 1,
      height: 1,
    },
    hideRect,
  );
}

export function moduleIsPresent(
  modules: readonly (readonly boolean[])[],
  x: number,
  y: number,
  quietZoneModules: number,
  hideRect: LogoRect | null,
): boolean {
  if (y < 0 || x < 0 || y >= modules.length || x >= (modules[y]?.length ?? 0)) {
    return false;
  }
  if (!modules[y]![x]) {
    return false;
  }
  return !moduleHiddenByLogo(x, y, modules.length, quietZoneModules, hideRect);
}

export function neighborsOf(
  modules: readonly (readonly boolean[])[],
  x: number,
  y: number,
  quietZoneModules: number,
  hideRect: LogoRect | null,
): Neighbors {
  return {
    left: moduleIsPresent(modules, x - 1, y, quietZoneModules, hideRect),
    right: moduleIsPresent(modules, x + 1, y, quietZoneModules, hideRect),
    top: moduleIsPresent(modules, x, y - 1, quietZoneModules, hideRect),
    bottom: moduleIsPresent(modules, x, y + 1, quietZoneModules, hideRect),
  };
}

export function connectedRadii(
  neighbors: Neighbors,
  radius = CONNECTED_MODULE_RADIUS,
): CornerRadii {
  return {
    tl: !neighbors.top && !neighbors.left ? radius : 0,
    tr: !neighbors.top && !neighbors.right ? radius : 0,
    br: !neighbors.bottom && !neighbors.right ? radius : 0,
    bl: !neighbors.bottom && !neighbors.left ? radius : 0,
  };
}

export function radiiArray(radii: CornerRadii): [number, number, number, number] {
  return [radii.tl, radii.tr, radii.br, radii.bl];
}

export function expandModuleRect(
  x: number,
  y: number,
  size: number,
  neighbors: Neighbors,
  overlap: number,
): { x: number; y: number; width: number; height: number } {
  const extra = Math.max(0, overlap);
  return {
    x: neighbors.left ? x - extra : x,
    y: neighbors.top ? y - extra : y,
    width: size + (neighbors.left ? extra : 0) + (neighbors.right ? extra : 0),
    height: size + (neighbors.top ? extra : 0) + (neighbors.bottom ? extra : 0),
  };
}

export function pointInConnectedModule(
  px: number,
  py: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  radii: CornerRadii,
): boolean {
  if (px < x0 || py < y0 || px >= x1 || py >= y1) {
    return false;
  }
  const corners = [
    {
      active: radii.tl > 0 && px < x0 + radii.tl && py < y0 + radii.tl,
      cx: x0 + radii.tl,
      cy: y0 + radii.tl,
      r: radii.tl,
    },
    {
      active: radii.tr > 0 && px >= x1 - radii.tr && py < y0 + radii.tr,
      cx: x1 - radii.tr,
      cy: y0 + radii.tr,
      r: radii.tr,
    },
    {
      active: radii.br > 0 && px >= x1 - radii.br && py >= y1 - radii.br,
      cx: x1 - radii.br,
      cy: y1 - radii.br,
      r: radii.br,
    },
    {
      active: radii.bl > 0 && px < x0 + radii.bl && py >= y1 - radii.bl,
      cx: x0 + radii.bl,
      cy: y1 - radii.bl,
      r: radii.bl,
    },
  ];
  for (const corner of corners) {
    if (!corner.active) {
      continue;
    }
    const dx = px + 0.5 - corner.cx;
    const dy = py + 0.5 - corner.cy;
    return dx * dx + dy * dy <= corner.r * corner.r;
  }
  return true;
}

function svgNum(value: number): string {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return String(Math.round(value * 1000) / 1000);
}

export function connectedModuleSvgPath(
  x: number,
  y: number,
  radii: CornerRadii,
  neighbors: Neighbors = {
    left: false,
    right: false,
    top: false,
    bottom: false,
  },
): string {
  const box = expandModuleRect(x, y, 1, neighbors, MODULE_SEAM_OVERLAP);
  const x0 = box.x;
  const y0 = box.y;
  const x1 = box.x + box.width;
  const y1 = box.y + box.height;
  if (radii.tl === 0 && radii.tr === 0 && radii.br === 0 && radii.bl === 0) {
    if (box.width === 1 && box.height === 1) {
      return `M${x} ${y}h1v1h-1z`;
    }
    return `M${x} ${y}h0M${svgNum(x0)} ${svgNum(y0)}h${svgNum(box.width)}v${svgNum(box.height)}h${svgNum(-box.width)}z`;
  }
  const { tl, tr, br, bl } = radii;
  const arc = (radius: number, toX: number, toY: number) =>
    `A${svgNum(radius)} ${svgNum(radius)} 0 0 1 ${svgNum(toX)} ${svgNum(toY)}`;
  return [
    `M${x} ${y}h0`,
    `M${svgNum(x0 + tl)} ${svgNum(y0)}`,
    `H${svgNum(x1 - tr)}`,
    tr > 0 ? arc(tr, x1, y0 + tr) : `L${svgNum(x1)} ${svgNum(y0)}`,
    `V${svgNum(y1 - br)}`,
    br > 0 ? arc(br, x1 - br, y1) : `L${svgNum(x1)} ${svgNum(y1)}`,
    `H${svgNum(x0 + bl)}`,
    bl > 0 ? arc(bl, x0, y1 - bl) : `L${svgNum(x0)} ${svgNum(y1)}`,
    `V${svgNum(y0 + tl)}`,
    tl > 0 ? arc(tl, x0 + tl, y0) : `L${svgNum(x0)} ${svgNum(y0)}`,
    "z",
  ].join("");
}

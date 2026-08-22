import {
  SVG_LOGO_CLIP_ID,
  SVG_XMLNS,
  createRestrictedSvgModel,
  type RestrictedSvgInput,
  type RestrictedSvgModel,
} from "./svg-model";
import {
  connectedModuleSvgPath,
  connectedRadii,
  moduleHiddenByLogo,
  neighborsOf,
} from "@/lib/qr/connected-modules";
import {
  FINDER_SIZE,
  finderOrigins,
  isFinderModule,
  roundedRectRadius,
  usesUnifiedFinders,
} from "@/lib/qr/finders";
import type { LogoRect } from "@/lib/qr/logo-layout";

export const SVG_ELEMENT_ALLOWLIST = [
  "svg",
  "rect",
  "path",
  "image",
  "defs",
  "clipPath",
] as const;
export const SVG_ATTRIBUTE_ALLOWLIST = {
  svg: [
    "xmlns",
    "viewBox",
    "width",
    "height",
    "shape-rendering",
    "role",
  ],
  rect: ["x", "y", "width", "height", "fill", "rx", "ry"],
  path: ["d", "fill", "fill-rule"],
  image: ["href", "x", "y", "width", "height", "preserveAspectRatio", "clip-path"],
  defs: [],
  clipPath: ["id"],
} as const;

function svgNumber(value: number): string {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return String(Math.round(value * 1000) / 1000);
}

function radiusAttr(radius: number): string {
  if (radius <= 0) {
    return "";
  }
  const value = svgNumber(radius);
  return ` rx="${value}" ry="${value}"`;
}

function hideRectFromModel(model: RestrictedSvgModel): LogoRect | null {
  if (!model.logo) {
    return null;
  }
  return {
    x: model.logo.pad.x,
    y: model.logo.pad.y,
    width: model.logo.pad.width,
    height: model.logo.pad.height,
  };
}

function moduleMarkup(
  model: RestrictedSvgModel,
  skipFinders: boolean,
): string[] {
  const { modules, quietZoneModules, moduleCount } = model.geometry;
  const hideRect = hideRectFromModel(model);
  const squareParts: string[] = [];
  const connectedParts: string[] = [];
  const roundedFinderRects: string[] = [];
  for (let y = 0; y < modules.length; y += 1) {
    const row = modules[y]!;
    for (let x = 0; x < row.length; x += 1) {
      if (!row[x]) {
        continue;
      }
      if (skipFinders && isFinderModule(x, y, moduleCount)) {
        continue;
      }
      if (
        moduleHiddenByLogo(x, y, moduleCount, quietZoneModules, hideRect)
      ) {
        continue;
      }
      const finder = isFinderModule(x, y, moduleCount);
      if (!finder && model.moduleStyle === "rounded") {
        const neighbors = neighborsOf(
          modules,
          x,
          y,
          quietZoneModules,
          hideRect,
        );
        connectedParts.push(
          connectedModuleSvgPath(
            x + quietZoneModules,
            y + quietZoneModules,
            connectedRadii(neighbors),
            neighbors,
          ),
        );
        continue;
      }
      if (finder && model.cornerStyle === "rounded") {
        roundedFinderRects.push(
          `<rect x="${x + quietZoneModules}" y="${y + quietZoneModules}" width="1" height="1" fill="${model.foreground}" rx="0.35" ry="0.35"/>`,
        );
        continue;
      }
      squareParts.push(`M${x + quietZoneModules} ${y + quietZoneModules}h1v1h-1z`);
    }
  }
  const parts: string[] = [];
  if (squareParts.length > 0) {
    parts.push(`<path d="${squareParts.join("")}" fill="${model.foreground}"/>`);
  }
  if (connectedParts.length > 0) {
    parts.push(
      `<path d="${connectedParts.join("")}" fill="${model.foreground}"/>`,
    );
  }
  parts.push(...roundedFinderRects);
  return parts;
}

function roundedRectPath(
  x: number,
  y: number,
  size: number,
  radius: number,
): string {
  const limited = Math.min(Math.max(0, radius), size / 2);
  if (limited <= 0) {
    return `M${svgNumber(x)} ${svgNumber(y)}h${svgNumber(size)}v${svgNumber(size)}h${svgNumber(-size)}z`;
  }
  const x1 = x + size;
  const y1 = y + size;
  const r = svgNumber(limited);
  return [
    `M${svgNumber(x + limited)} ${svgNumber(y)}`,
    `H${svgNumber(x1 - limited)}`,
    `A${r} ${r} 0 0 1 ${svgNumber(x1)} ${svgNumber(y + limited)}`,
    `V${svgNumber(y1 - limited)}`,
    `A${r} ${r} 0 0 1 ${svgNumber(x1 - limited)} ${svgNumber(y1)}`,
    `H${svgNumber(x + limited)}`,
    `A${r} ${r} 0 0 1 ${svgNumber(x)} ${svgNumber(y1 - limited)}`,
    `V${svgNumber(y + limited)}`,
    `A${r} ${r} 0 0 1 ${svgNumber(x + limited)} ${svgNumber(y)}`,
    "z",
  ].join("");
}

function unifiedFinderRects(model: RestrictedSvgModel): string[] {
  const { quietZoneModules, moduleCount } = model.geometry;
  const rects: string[] = [];
  for (const origin of finderOrigins(moduleCount)) {
    const x = origin.x + quietZoneModules;
    const y = origin.y + quietZoneModules;
    const outerR = roundedRectRadius(FINDER_SIZE, model.finderRadius);
    const innerR = roundedRectRadius(5, model.finderRadius);
    const centerR = roundedRectRadius(3, model.finderRadius);
    if (model.background === "none") {
      rects.push(
        `<rect x="${x}" y="${y}" width="${FINDER_SIZE}" height="${FINDER_SIZE}" fill="none"/>`,
        `<path fill="${model.foreground}" fill-rule="evenodd" d="${roundedRectPath(x, y, FINDER_SIZE, outerR)}${roundedRectPath(x + 1, y + 1, 5, innerR)}"/>`,
        `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${model.foreground}"${radiusAttr(centerR)}/>`,
      );
      continue;
    }
    rects.push(
      `<rect x="${x}" y="${y}" width="${FINDER_SIZE}" height="${FINDER_SIZE}" fill="${model.foreground}"${radiusAttr(outerR)}/>`,
      `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="${model.background}"${radiusAttr(innerR)}/>`,
      `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${model.foreground}"${radiusAttr(centerR)}/>`,
    );
  }
  return rects;
}

function logoMarkup(model: RestrictedSvgModel): string[] {
  const { logo, background } = model;
  if (!logo) {
    return [];
  }
  const parts =
    background === "none"
      ? []
      : [
          `<rect x="${svgNumber(logo.pad.x)}" y="${svgNumber(logo.pad.y)}" width="${svgNumber(logo.pad.width)}" height="${svgNumber(logo.pad.height)}" fill="${background}"${radiusAttr(logo.pad.radius)}/>`,
        ];
  const image = `<image href="${logo.dataUrl}" x="${svgNumber(logo.x)}" y="${svgNumber(logo.y)}" width="${svgNumber(logo.width)}" height="${svgNumber(logo.height)}" preserveAspectRatio="xMidYMid meet"${logo.radius > 0 ? ` clip-path="url(#${SVG_LOGO_CLIP_ID})"` : ""}/>`;
  if (logo.radius > 0) {
    parts.push(
      `<defs><clipPath id="${SVG_LOGO_CLIP_ID}"><rect x="${svgNumber(logo.x)}" y="${svgNumber(logo.y)}" width="${svgNumber(logo.width)}" height="${svgNumber(logo.height)}"${radiusAttr(logo.radius)}/></clipPath></defs>`,
    );
  }
  parts.push(image);
  return parts;
}

export function serializeRestrictedSvg(input: RestrictedSvgInput): {
  ok: true;
  value: string;
} | {
  ok: false;
  error: { code: string; message: string };
} {
  const model = createRestrictedSvgModel(input);
  if (!model.ok) {
    return model;
  }

  const { geometry, background, moduleStyle, cornerStyle } = model.value;
  const size = geometry.sizeModules;
  const unified = usesUnifiedFinders(geometry.moduleCount, cornerStyle);
  const crisp = moduleStyle === "square" && cornerStyle === "square";
  const parts = [
    `<svg xmlns="${SVG_XMLNS}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="${crisp ? "crispEdges" : "geometricPrecision"}" role="img">`,
  ];
  if (background !== "none") {
    parts.push(
      `<rect x="0" y="0" width="${size}" height="${size}" fill="${background}"/>`,
    );
  }
  parts.push(...moduleMarkup(model.value, unified));
  if (unified) {
    parts.push(...unifiedFinderRects(model.value));
  }
  parts.push(...logoMarkup(model.value));
  parts.push("</svg>");
  return { ok: true, value: parts.join("") };
}

export const PROHIBITED_SVG_CONTENT = [
  "script",
  "foreignObject",
  "foreignobject",
  "onload",
  "onclick",
  "onerror",
  "onmouseover",
  "xlink:href",
  "javascript:",
  "<style",
  "<iframe",
  "<use",
] as const;

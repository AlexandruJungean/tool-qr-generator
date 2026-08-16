import {
  SVG_XMLNS,
  createRestrictedSvgModel,
  type RestrictedSvgInput,
  type RestrictedSvgModel,
} from "./svg-model";

export const SVG_ELEMENT_ALLOWLIST = ["svg", "rect", "path", "image"] as const;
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
  path: ["d", "fill"],
  image: ["href", "x", "y", "width", "height", "preserveAspectRatio"],
} as const;

function isFinder(x: number, y: number, count: number): boolean {
  return (
    (x < 7 && y < 7) ||
    (x >= count - 7 && y < 7) ||
    (x < 7 && y >= count - 7)
  );
}

function modulePath(model: RestrictedSvgModel): string {
  const { modules, quietZoneModules } = model.geometry;
  const parts: string[] = [];
  for (let y = 0; y < modules.length; y += 1) {
    const row = modules[y]!;
    for (let x = 0; x < row.length; x += 1) {
      if (row[x]) {
        parts.push(`M${x + quietZoneModules} ${y + quietZoneModules}h1v1h-1z`);
      }
    }
  }
  return parts.join("");
}

function roundedModuleRects(model: RestrictedSvgModel): string[] {
  const { modules, quietZoneModules, moduleCount } = model.geometry;
  const rects: string[] = [];
  for (let y = 0; y < modules.length; y += 1) {
    const row = modules[y]!;
    for (let x = 0; x < row.length; x += 1) {
      if (!row[x]) {
        continue;
      }
      const rounded = isFinder(x, y, moduleCount)
        ? model.cornerStyle === "rounded"
        : model.moduleStyle === "rounded";
      const rx = rounded ? " rx=\"0.35\" ry=\"0.35\"" : "";
      rects.push(
        `<rect x="${x + quietZoneModules}" y="${y + quietZoneModules}" width="1" height="1" fill="${model.foreground}"${rx}/>`,
      );
    }
  }
  return rects;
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

  const { geometry, foreground, background, logo, moduleStyle, cornerStyle } =
    model.value;
  const size = geometry.sizeModules;
  const styled = moduleStyle === "rounded" || cornerStyle === "rounded";
  const parts = [
    `<svg xmlns="${SVG_XMLNS}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges" role="img">`,
    `<rect x="0" y="0" width="${size}" height="${size}" fill="${background}"/>`,
  ];
  if (styled) {
    parts.push(...roundedModuleRects(model.value));
  } else {
    const path = modulePath(model.value);
    if (path) {
      parts.push(`<path d="${path}" fill="${foreground}"/>`);
    }
  }
  if (logo) {
    parts.push(
      `<image href="${logo.dataUrl}" x="${logo.x}" y="${logo.y}" width="${logo.width}" height="${logo.height}" preserveAspectRatio="xMidYMid meet"/>`,
    );
  }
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

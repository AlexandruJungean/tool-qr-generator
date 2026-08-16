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
  rect: ["x", "y", "width", "height", "fill"],
  path: ["d", "fill"],
  image: ["href", "x", "y", "width", "height", "preserveAspectRatio"],
} as const;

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

  const { geometry, foreground, background, logo } = model.value;
  const size = geometry.sizeModules;
  const path = modulePath(model.value);
  const parts = [
    `<svg xmlns="${SVG_XMLNS}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges" role="img">`,
    `<rect x="0" y="0" width="${size}" height="${size}" fill="${background}"/>`,
  ];
  if (path) {
    parts.push(`<path d="${path}" fill="${foreground}"/>`);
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

export const CONTRAST_HEURISTIC = {
  version: 1,
  warnBelow: 4.5,
} as const;

export const LOGO_COVERAGE_HEURISTIC = {
  version: 1,
  warnAbove: 0.2,
} as const;

export const WARNING_COPY = {
  contrast:
    "Foreground and background contrast may be hard to scan. This warning is a heuristic, not proof that a scan will succeed or fail.",
  logoCoverage:
    "The logo covers a large part of the code. This warning is a heuristic, not proof that a scan will succeed or fail.",
} as const;

export type WarningKind = "contrast" | "logoCoverage";

export type CompatibilityWarning = {
  kind: WarningKind;
  version: number;
  message: string;
  heuristic: true;
};

const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function parseHexColor(
  value: string,
): { r: number; g: number; b: number } | null {
  if (!HEX.test(value)) {
    return null;
  }
  const hex =
    value.length === 4
      ? `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`
      : value;
  return {
    r: Number.parseInt(hex.slice(1, 3), 16),
    g: Number.parseInt(hex.slice(3, 5), 16),
    b: Number.parseInt(hex.slice(5, 7), 16),
  };
}

function channel(value: number): number {
  const srgb = value / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(color: { r: number; g: number; b: number }): number {
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

export function contrastRatio(foreground: string, background: string): number | null {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);
  if (!fg || !bg) {
    return null;
  }
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function logoCoverageRatio(input: {
  logoWidthModules: number;
  logoHeightModules: number;
  moduleCount: number;
}): number {
  if (input.moduleCount <= 0) {
    return 0;
  }
  return (
    (input.logoWidthModules * input.logoHeightModules) /
    (input.moduleCount * input.moduleCount)
  );
}

export function evaluateCompatibilityWarnings(input: {
  foreground: string;
  background: string;
  logo?: { widthModules: number; heightModules: number; moduleCount: number };
}): CompatibilityWarning[] {
  const warnings: CompatibilityWarning[] = [];
  const contrast = contrastRatio(input.foreground, input.background);
  if (contrast !== null && contrast < CONTRAST_HEURISTIC.warnBelow) {
    warnings.push({
      kind: "contrast",
      version: CONTRAST_HEURISTIC.version,
      message: WARNING_COPY.contrast,
      heuristic: true,
    });
  }
  if (input.logo) {
    const coverage = logoCoverageRatio({
      logoWidthModules: input.logo.widthModules,
      logoHeightModules: input.logo.heightModules,
      moduleCount: input.logo.moduleCount,
    });
    if (coverage > LOGO_COVERAGE_HEURISTIC.warnAbove) {
      warnings.push({
        kind: "logoCoverage",
        version: LOGO_COVERAGE_HEURISTIC.version,
        message: WARNING_COPY.logoCoverage,
        heuristic: true,
      });
    }
  }
  return warnings;
}

export const ERROR_CORRECTION_LEVELS = ["L", "M", "Q", "H"] as const;
export type ErrorCorrectionLevel = (typeof ERROR_CORRECTION_LEVELS)[number];

export const MODULE_STYLES = ["square", "rounded"] as const;
export type ModuleStyle = (typeof MODULE_STYLES)[number];

export const CORNER_STYLES = ["square", "rounded"] as const;
export type CornerStyle = (typeof CORNER_STYLES)[number];

export const EXPORT_SIZES = [512, 1024, 2048] as const;
export type ExportSize = (typeof EXPORT_SIZES)[number];

export const GENERATOR_DEFAULTS = {
  foreground: "#181818",
  background: "#FFFFFF",
  moduleStyle: "square" as ModuleStyle,
  cornerStyle: "square" as CornerStyle,
  quietZoneModules: 4,
  errorCorrection: "M" as ErrorCorrectionLevel,
  errorCorrectionWithLogo: "H" as ErrorCorrectionLevel,
  exportSize: 1024 as ExportSize,
  debounceMs: 250,
  logoSideRatio: 0.28,
  minLogoSideRatio: 0.16,
  maxLogoSideRatio: 0.5,
} as const;

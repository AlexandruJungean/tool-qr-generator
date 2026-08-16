/**
 * Centralized logo resource limits. Enforced before decode/render.
 * These are security bounds, not product marketing claims.
 */
export const LOGO_LIMITS = {
  maxBytes: 2 * 1024 * 1024,
  maxWidth: 2048,
  maxHeight: 2048,
  maxPixels: 2048 * 2048,
} as const;

export const LOGO_FORMATS = ["jpeg", "png", "webp"] as const;
export type LogoFormat = (typeof LOGO_FORMATS)[number];

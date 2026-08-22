export const MIN_QUIET_ZONE_MODULES = 0;
export const RECOMMENDED_QUIET_ZONE_MODULES = 4;
export const MAX_QUIET_ZONE_MODULES = 16;

export type QuietZoneResult =
  | { ok: true; value: number }
  | { ok: false; error: { code: string; message: string } };

export function resolveQuietZone(requested: number): QuietZoneResult {
  if (!Number.isInteger(requested)) {
    return {
      ok: false,
      error: {
        code: "QUIET_ZONE_NOT_INTEGER",
        message: "Quiet zone must be an integer number of modules.",
      },
    };
  }
  if (requested < MIN_QUIET_ZONE_MODULES) {
    return {
      ok: false,
      error: {
        code: "QUIET_ZONE_TOO_SMALL",
        message: `Quiet zone cannot be reduced below ${MIN_QUIET_ZONE_MODULES} modules.`,
      },
    };
  }
  if (requested > MAX_QUIET_ZONE_MODULES) {
    return {
      ok: false,
      error: {
        code: "QUIET_ZONE_TOO_LARGE",
        message: `Quiet zone cannot exceed ${MAX_QUIET_ZONE_MODULES} modules.`,
      },
    };
  }
  return { ok: true, value: requested };
}

import { resolveQuietZone } from "./quiet-zone";

export type QrGeometry = {
  modules: readonly (readonly boolean[])[];
  moduleCount: number;
  quietZoneModules: number;
  sizeModules: number;
};

export type GeometryResult =
  | { ok: true; value: QrGeometry }
  | { ok: false; error: { code: string; message: string } };

export function createQrGeometry(
  modules: readonly (readonly boolean[])[],
  quietZoneModules: number,
): GeometryResult {
  if (modules.length === 0) {
    return {
      ok: false,
      error: { code: "EMPTY_MATRIX", message: "QR module matrix is empty." },
    };
  }
  const moduleCount = modules.length;
  if (modules.some((row) => row.length !== moduleCount)) {
    return {
      ok: false,
      error: { code: "NON_SQUARE", message: "QR module matrix must be square." },
    };
  }

  const quietZone = resolveQuietZone(quietZoneModules);
  if (!quietZone.ok) {
    return quietZone;
  }

  return {
    ok: true,
    value: {
      modules: modules.map((row) => [...row]),
      moduleCount,
      quietZoneModules: quietZone.value,
      sizeModules: moduleCount + quietZone.value * 2,
    },
  };
}

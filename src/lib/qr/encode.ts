import { encode } from "uqr";
import type { ErrorCorrectionLevel } from "./defaults";

export type EncodedQr = {
  modules: boolean[][];
  moduleCount: number;
  version: number;
};

export function encodeQrPayload(
  payload: string,
  errorCorrection: ErrorCorrectionLevel,
): EncodedQr {
  const result = encode(payload, {
    ecc: errorCorrection,
    border: 0,
  });
  return {
    modules: result.data,
    moduleCount: result.size,
    version: result.version,
  };
}

export function logoModuleSize(moduleCount: number, sideRatio: number): number {
  return Math.max(1, Math.round(moduleCount * sideRatio));
}

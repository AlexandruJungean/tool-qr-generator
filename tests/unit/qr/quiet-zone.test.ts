import { describe, expect, it } from "vitest";
import { createQrGeometry } from "@/lib/qr/geometry";
import {
  MAX_QUIET_ZONE_MODULES,
  MIN_QUIET_ZONE_MODULES,
  RECOMMENDED_QUIET_ZONE_MODULES,
  resolveQuietZone,
} from "@/lib/qr/quiet-zone";

const sample = [
  [true, false],
  [false, true],
];

describe("quiet zone", () => {
  it("allows zero and keeps four as the recommended default", () => {
    expect(MIN_QUIET_ZONE_MODULES).toBe(0);
    expect(RECOMMENDED_QUIET_ZONE_MODULES).toBe(4);
    expect(resolveQuietZone(0)).toEqual({ ok: true, value: 0 });
    expect(resolveQuietZone(2)).toEqual({ ok: true, value: 2 });
    expect(resolveQuietZone(4)).toEqual({ ok: true, value: 4 });
    expect(resolveQuietZone(3.5).ok).toBe(false);
    expect(resolveQuietZone(-1).ok).toBe(false);
    expect(resolveQuietZone(MAX_QUIET_ZONE_MODULES + 1).ok).toBe(false);
  });

  it("builds geometry for a reduced quiet zone", () => {
    const tight = createQrGeometry(sample, 1);
    expect(tight.ok).toBe(true);
    if (tight.ok) {
      expect(tight.value.sizeModules).toBe(4);
    }
    const recommended = createQrGeometry(sample, 4);
    expect(recommended.ok).toBe(true);
    if (recommended.ok) {
      expect(recommended.value.sizeModules).toBe(10);
    }
  });
});

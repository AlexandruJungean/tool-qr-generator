import { describe, expect, it } from "vitest";
import { createQrGeometry } from "@/lib/qr/geometry";
import { MIN_QUIET_ZONE_MODULES, resolveQuietZone } from "@/lib/qr/quiet-zone";

describe("quiet zone", () => {
  it("cannot be reduced below four modules", () => {
    expect(MIN_QUIET_ZONE_MODULES).toBe(4);
    expect(resolveQuietZone(3).ok).toBe(false);
    expect(resolveQuietZone(3.5).ok).toBe(false);
    expect(resolveQuietZone(4)).toEqual({ ok: true, value: 4 });
    expect(
      createQrGeometry(
        [
          [true, false],
          [false, true],
        ],
        3,
      ).ok,
    ).toBe(false);
    const geometry = createQrGeometry(
      [
        [true, false],
        [false, true],
      ],
      4,
    );
    expect(geometry.ok).toBe(true);
    if (geometry.ok) {
      expect(geometry.value.sizeModules).toBe(10);
    }
  });
});

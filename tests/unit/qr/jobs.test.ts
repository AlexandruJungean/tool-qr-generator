import { describe, expect, it } from "vitest";
import { createJobGate } from "@/lib/qr/jobs";

describe("job gate", () => {
  it("prevents a stale job from winning", () => {
    const gate = createJobGate();
    const first = gate.next();
    const second = gate.next();
    expect(gate.isCurrent(first)).toBe(false);
    expect(gate.isCurrent(second)).toBe(true);
  });

  it("rapid successive jobs invalidate every earlier id", () => {
    const gate = createJobGate();
    const ids = Array.from({ length: 8 }, () => gate.next());
    for (const [index, id] of ids.entries()) {
      expect(gate.isCurrent(id)).toBe(index === ids.length - 1);
    }
    expect(gate.current()).toBe(ids[ids.length - 1]);
  });
});

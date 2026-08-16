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
});

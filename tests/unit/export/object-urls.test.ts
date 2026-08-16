import { afterEach, describe, expect, it, vi } from "vitest";
import { revokeObjectUrl } from "@/lib/export/object-urls";

describe("object URL cleanup", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("revokes blob URLs and ignores other values", () => {
    const revoke = vi.fn();
    vi.stubGlobal("URL", { revokeObjectURL: revoke });
    revokeObjectUrl("blob:http://127.0.0.1/test");
    revokeObjectUrl("https://example.com/x.png");
    revokeObjectUrl(null);
    expect(revoke).toHaveBeenCalledTimes(1);
    expect(revoke).toHaveBeenCalledWith("blob:http://127.0.0.1/test");
  });
});

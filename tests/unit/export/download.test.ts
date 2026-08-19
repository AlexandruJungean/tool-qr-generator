import { afterEach, describe, expect, it, vi } from "vitest";
import { downloadBlob } from "@/lib/export/download";

describe("downloadBlob", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("revokes the object URL after one second", () => {
    vi.useFakeTimers();
    const create = vi.fn(() => "blob:http://127.0.0.1/dl");
    const revoke = vi.fn();
    const click = vi.fn();
    const remove = vi.fn();
    const append = vi.fn();
    const anchor = {
      href: "",
      download: "",
      rel: "",
      click,
      remove,
    };
    vi.stubGlobal("URL", {
      createObjectURL: create,
      revokeObjectURL: revoke,
    });
    vi.stubGlobal("document", {
      createElement: () => anchor,
      body: { append },
    });

    downloadBlob(new Blob(["qr"]), "qr-generator.png");

    expect(create).toHaveBeenCalledOnce();
    expect(anchor.download).toBe("qr-generator.png");
    expect(anchor.rel).toBe("noopener");
    expect(append).toHaveBeenCalledWith(anchor);
    expect(click).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledOnce();
    expect(revoke).not.toHaveBeenCalled();

    vi.advanceTimersByTime(999);
    expect(revoke).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(revoke).toHaveBeenCalledWith("blob:http://127.0.0.1/dl");
  });
});

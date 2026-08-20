/** @vitest-environment happy-dom */

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/Footer";

describe("Footer", () => {
  it("renders the required attribution contract", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain("Developed by Alexandru Jungean");
    const link = container.querySelector('a[href="https://alexjungean.com"]');
    expect(link).not.toBeNull();
    expect(link?.textContent).toBe("Alexandru Jungean");
    expect(link?.getAttribute("target")).toBe("_blank");
    expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
    expect(container.textContent).toContain("Privacy");
    expect(container.textContent).toContain("Terms");
    expect(container.textContent).toContain("Cookies");
    expect(container.textContent).toContain("Legal notice");
  });
});

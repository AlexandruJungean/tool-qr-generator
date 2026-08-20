import { describe, expect, it } from "vitest";
import {
  ALL_LEGAL_PATHS,
  E2E_SHELL_ROUTES,
  FOOTER_LEGAL_LINKS,
  LEGAL_DOCUMENT_IDS,
  legalPath,
  PUBLIC_DOCUMENT_ROUTES,
} from "@/lib/legal";

describe("legal routes", () => {
  it("exposes English and Romanian paths for every document", () => {
    expect(LEGAL_DOCUMENT_IDS).toHaveLength(7);
    expect(ALL_LEGAL_PATHS).toHaveLength(14);
    expect(legalPath("privacy", "en")).toBe("/privacy");
    expect(legalPath("privacy", "ro")).toBe("/ro/privacy");
    expect(legalPath("acceptable-use", "ro")).toBe("/ro/acceptable-use");
    expect(PUBLIC_DOCUMENT_ROUTES[0]).toBe("/");
    expect(PUBLIC_DOCUMENT_ROUTES).toContain("/licenses");
    expect(PUBLIC_DOCUMENT_ROUTES).toContain("/ro/accessibility");
    expect(E2E_SHELL_ROUTES).toContain("/");
    expect(E2E_SHELL_ROUTES).toContain("/privacy");
    expect(E2E_SHELL_ROUTES).toContain("/ro/privacy");
  });

  it("keeps the footer on the four primary English legal links", () => {
    expect(FOOTER_LEGAL_LINKS.map((item) => item.href)).toEqual([
      "/privacy",
      "/terms",
      "/cookies",
      "/legal",
    ]);
  });
});

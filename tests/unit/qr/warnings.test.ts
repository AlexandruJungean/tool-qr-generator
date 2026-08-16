import { describe, expect, it } from "vitest";
import { GENERATOR_DEFAULTS } from "@/lib/qr/defaults";
import { logoModuleSize } from "@/lib/qr/encode";
import {
  CONTRAST_HEURISTIC,
  LOGO_COVERAGE_HEURISTIC,
  WARNING_COPY,
  contrastRatio,
  evaluateCompatibilityWarnings,
  logoCoverageRatio,
} from "@/lib/qr/warnings";

describe("compatibility warning heuristics", () => {
  it("uses versioned deterministic contrast thresholds", () => {
    expect(CONTRAST_HEURISTIC.version).toBe(1);
    expect(contrastRatio("#181818", "#FFFFFF")).toBeGreaterThan(
      CONTRAST_HEURISTIC.warnBelow,
    );
    expect(contrastRatio("#777777", "#888888")).toBeLessThan(
      CONTRAST_HEURISTIC.warnBelow,
    );
    const warnings = evaluateCompatibilityWarnings({
      foreground: "#777777",
      background: "#888888",
    });
    expect(warnings).toEqual([
      {
        kind: "contrast",
        version: 1,
        message: WARNING_COPY.contrast,
        heuristic: true,
      },
    ]);
  });

  it("uses versioned deterministic logo-coverage thresholds", () => {
    expect(LOGO_COVERAGE_HEURISTIC.version).toBe(1);
    expect(
      logoCoverageRatio({
        logoWidthModules: 2,
        logoHeightModules: 2,
        moduleCount: 10,
      }),
    ).toBe(0.04);
    const warnings = evaluateCompatibilityWarnings({
      foreground: "#181818",
      background: "#FFFFFF",
      logo: { widthModules: 5, heightModules: 5, moduleCount: 10 },
    });
    expect(warnings).toEqual([
      {
        kind: "logoCoverage",
        version: 1,
        message: WARNING_COPY.logoCoverage,
        heuristic: true,
      },
    ]);
  });

  it("keeps the default logo ratio under the coverage warning and allows the maximum to exceed it", () => {
    const moduleCount = 25;
    const defaultModules = logoModuleSize(
      moduleCount,
      GENERATOR_DEFAULTS.logoSideRatio,
    );
    const maxModules = logoModuleSize(
      moduleCount,
      GENERATOR_DEFAULTS.maxLogoSideRatio,
    );
    expect(
      logoCoverageRatio({
        logoWidthModules: defaultModules,
        logoHeightModules: defaultModules,
        moduleCount,
      }),
    ).toBeLessThanOrEqual(LOGO_COVERAGE_HEURISTIC.warnAbove);
    expect(
      logoCoverageRatio({
        logoWidthModules: maxModules,
        logoHeightModules: maxModules,
        moduleCount,
      }),
    ).toBeGreaterThan(LOGO_COVERAGE_HEURISTIC.warnAbove);
  });

  it("labels warnings as heuristics and never claims scan success or failure", () => {
    for (const message of Object.values(WARNING_COPY)) {
      expect(message.toLowerCase()).toContain("heuristic");
      expect(message.toLowerCase()).not.toMatch(
        /guaranteed|will scan|will not scan|certain (success|failure)/,
      );
    }
    expect(
      evaluateCompatibilityWarnings({
        foreground: "#181818",
        background: "#FFFFFF",
      }),
    ).toEqual([]);
  });
});

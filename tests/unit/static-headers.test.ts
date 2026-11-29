import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const source = readFileSync(path.resolve(__dirname, "../../public/_headers"), "utf8");

function block(pattern: string): string {
  const start = source.indexOf(`\n${pattern}\n`);
  expect(start).toBeGreaterThanOrEqual(0);
  const rest = source.slice(start + pattern.length + 2);
  const end = rest.search(/\n\S/);
  return end === -1 ? rest : rest.slice(0, end);
}

describe("static export headers (public/_headers)", () => {
  it("keeps the production security baseline on every route", () => {
    const all = block("/*");
    expect(all).toContain("Content-Security-Policy: default-src 'self';");
    for (const directive of [
      "connect-src 'none'",
      "base-uri 'none'",
      "frame-src 'none'",
      "frame-ancestors 'none'",
      "media-src 'none'",
      "object-src 'none'",
    ]) {
      expect(all).toContain(directive);
    }
    expect(all).not.toContain("unsafe-eval");
    expect(all).toContain("Referrer-Policy: no-referrer");
    expect(all).toContain("X-Content-Type-Options: nosniff");
    expect(all).toContain("X-Frame-Options: DENY");
    expect(all).toContain("Strict-Transport-Security: max-age=31536000");
    expect(all).toContain("Cache-Control: public, max-age=0, must-revalidate");
  });

  it("caches hashed Next assets immutably", () => {
    expect(block("/_next/static/*")).toContain("Cache-Control: public, max-age=31536000, immutable");
  });
});

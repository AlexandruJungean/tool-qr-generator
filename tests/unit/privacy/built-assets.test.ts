import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const htmlDir = path.resolve(process.cwd(), ".next/server/app");

describe("production HTML privacy boundary", () => {
  it.skipIf(!fs.existsSync(htmlDir))(
    "does not reference third-party scripts, fonts, or collectors",
    () => {
      const files = ["index.html", "privacy.html", "terms.html"];
      for (const file of files) {
        const html = fs.readFileSync(path.join(htmlDir, file), "utf8");
        expect(html).toContain("Developed by");
        expect(html).toContain("https://alexjungean.com");
        expect(html).not.toMatch(/googletagmanager|google-analytics|plausible|segment\.com|sentry\.io|cdn\.fontshare|fonts\.googleapis|fonts\.gstatic/i);
        expect(html).not.toMatch(/https?:\/\/(?!qr\.alexjungean\.com|alexjungean\.com)[^"'>\s]+/);
        const remoteScripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(
          (match) => match[1],
        );
        expect(remoteScripts.every((src) => src.startsWith("/"))).toBe(true);
      }
    },
  );
});

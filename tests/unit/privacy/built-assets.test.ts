import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const htmlDir = path.resolve(process.cwd(), ".next/server/app");
const allowedHosts = new Set(["qr.alexjungean.com", "alexjungean.com"]);

function attributeUrls(html: string): string[] {
  return [...html.matchAll(/\s(?:src|href)="(https?:\/\/[^"]+)"/g)].map(
    (match) => match[1]!,
  );
}

describe("production HTML privacy boundary", () => {
  it.skipIf(!fs.existsSync(htmlDir))(
    "does not reference third-party scripts, fonts, or collectors",
    () => {
      const files = ["index.html", "privacy.html", "terms.html"];
      for (const file of files) {
        const html = fs.readFileSync(path.join(htmlDir, file), "utf8");
        expect(html).toContain("Developed by");
        expect(html).toContain("https://alexjungean.com");
        expect(html).not.toMatch(
          /googletagmanager|google-analytics|plausible|segment\.com|sentry\.io|cdn\.fontshare|fonts\.googleapis|fonts\.gstatic/i,
        );
        const remoteScripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(
          (match) => match[1],
        );
        expect(remoteScripts.every((src) => src?.startsWith("/"))).toBe(true);
        for (const url of attributeUrls(html)) {
          expect(allowedHosts.has(new URL(url).host), url).toBe(true);
        }
      }
    },
  );
});

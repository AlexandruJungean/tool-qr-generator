import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const htmlDir = path.resolve(process.cwd(), ".next/server/app");
const chromeHosts = new Set(["qr.alexjungean.com", "alexjungean.com"]);
const legalReferenceHosts = new Set([
  ...chromeHosts,
  "www.netlify.com",
  "www.dataprotection.ro",
  "anpc.ro",
  "ec.europa.eu",
  "www.fontshare.com",
  "github.com",
]);

const files = [
  "index.html",
  "privacy.html",
  "terms.html",
  "cookies.html",
  "legal.html",
  "acceptable-use.html",
  "licenses.html",
  "accessibility.html",
  "ro/privacy.html",
  "ro/terms.html",
  "ro/cookies.html",
  "ro/legal.html",
  "ro/acceptable-use.html",
  "ro/licenses.html",
  "ro/accessibility.html",
];

function attributeUrls(html: string): string[] {
  return [...html.matchAll(/\s(?:src|href)="(https?:\/\/[^"]+)"/g)].map(
    (match) => match[1]!,
  );
}

const allPresent =
  fs.existsSync(htmlDir) &&
  files.every((file) => fs.existsSync(path.join(htmlDir, file)));

describe("production HTML privacy boundary", () => {
  it.skipIf(!allPresent)(
    "does not reference third-party scripts, fonts, or collectors",
    () => {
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
        const allowed =
          file === "index.html" ? chromeHosts : legalReferenceHosts;
        for (const url of attributeUrls(html)) {
          expect(allowed.has(new URL(url).host), url).toBe(true);
        }
      }
    },
  );
});

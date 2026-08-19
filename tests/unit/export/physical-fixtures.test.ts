import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import {
  PHYSICAL_FIXTURES,
  preparePhysicalFixture,
} from "@/lib/export/physical-fixtures";
import { decodePng, readPngSize } from "@/lib/images/png";
import { GENERATOR_DEFAULTS } from "@/lib/qr/defaults";

const outputDir = resolve("artifacts/physical-checks");

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

describe("physical-check fixtures", () => {
  it("writes 1024×1024 PNGs that jsQR can read and a local scan gallery", () => {
    mkdirSync(outputDir, { recursive: true });
    const records = PHYSICAL_FIXTURES.map((fixture) => {
      const prepared = preparePhysicalFixture(fixture.input);
      const filename = `${fixture.id}.png`;
      writeFileSync(join(outputDir, filename), prepared.bytes);
      expect(readPngSize(prepared.bytes)).toEqual({
        width: GENERATOR_DEFAULTS.exportSize,
        height: GENERATOR_DEFAULTS.exportSize,
      });
      const image = decodePng(prepared.bytes);
      const decoded = jsQR(
        new Uint8ClampedArray(image.data),
        image.width,
        image.height,
        { inversionAttempts: "attemptBoth" },
      );
      expect(decoded?.data, fixture.name).toBe(prepared.payload);
      return {
        id: fixture.id,
        name: fixture.name,
        payload: prepared.payload,
        filename,
      };
    });

    const logo = preparePhysicalFixture(PHYSICAL_FIXTURES[0]!.input, {
      errorCorrection: GENERATOR_DEFAULTS.errorCorrectionWithLogo,
      logo: true,
    });
    writeFileSync(join(outputDir, "url-logo-h.png"), logo.bytes);
    const logoImage = decodePng(logo.bytes);
    expect(
      jsQR(
        new Uint8ClampedArray(logoImage.data),
        logoImage.width,
        logoImage.height,
        { inversionAttempts: "attemptBoth" },
      )?.data,
    ).toBe(logo.payload);
    records.push({
      id: "url-logo-h",
      name: "URL with logo (H)",
      payload: logo.payload,
      filename: "url-logo-h.png",
    });

    writeFileSync(join(outputDir, "expected.json"), `${JSON.stringify(records, null, 2)}\n`);
    writeFileSync(join(outputDir, "index.html"), galleryHtml(records));
  });
});

function galleryHtml(
  fixtures: Array<{ id: string; name: string; payload: string; filename: string }>,
): string {
  const cards = fixtures
    .map(
      (fixture) => `
    <article class="card" id="${escapeHtml(fixture.id)}">
      <h2>${escapeHtml(fixture.name)}</h2>
      <img src="${escapeHtml(fixture.filename)}" width="1024" height="1024" alt="${escapeHtml(fixture.name)} QR">
      <pre>${escapeHtml(fixture.payload)}</pre>
    </article>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>QR Generator physical-check fixtures</title>
  <style>
    :root { color-scheme: dark; }
    body { margin: 0; font-family: sans-serif; background: #222; color: #f1f4f4; }
    main { max-width: 72rem; margin: 0 auto; padding: 1.5rem; }
    .card { margin: 2rem 0; padding: 1rem; background: #181818; border-radius: 0.5rem; }
    img { display: block; width: min(100%, 32rem); height: auto; background: #fff; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; }
    .print-sheet { display: none; }
    @media print {
      body { background: #fff; color: #000; }
      main, .screen-only { display: none; }
      .print-sheet { display: block; page-break-after: always; padding: 12mm; }
      .print-sheet img { background: #fff; }
      .mm-40 { width: 40mm; height: 40mm; }
      .mm-80 { width: 80mm; height: 80mm; }
    }
  </style>
</head>
<body>
  <main class="screen-only">
    <h1>QR Generator physical-check fixtures</h1>
    <p>Open a PNG full-screen and scan it with a phone. Print this page to get the URL code at 40 mm and 80 mm. Local helper files only — not a scan guarantee.</p>
    ${cards}
  </main>
  <section class="print-sheet">
    <p>URL · 40 mm · do not crop the quiet zone</p>
    <img class="mm-40" src="url.png" alt="URL QR 40mm">
  </section>
  <section class="print-sheet">
    <p>URL · 80 mm · do not crop the quiet zone</p>
    <img class="mm-80" src="url.png" alt="URL QR 80mm">
  </section>
</body>
</html>
`;
}

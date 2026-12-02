# QR Generator

Create static QR codes in the browser, style them, and export PNG or SVG. No account, no watermark, and
nothing you type or upload leaves your device.

**Live:** <https://qr.alexjungean.com>

![QR Generator](public/og.png)

## What it does

- Builds QR payloads for URL, text, email, phone, SMS, Wi-Fi, and vCard 4.0.
- Updates a large preview as the content or the style changes.
- Styles colors (including a transparent background), error correction, module and corner shapes, finder
  rounding, and the quiet zone (four modules by default).
- Accepts an optional JPEG, PNG, or WebP center logo, with control over fit and corner rounding. Data modules
  under the logo are left out.
- Warns about low contrast, heavy logo coverage, a small quiet zone, and transparent backgrounds.
- Exports PNG and SVG.

## How it works

```text
form data (NFC-normalized)
-> typed payload serializer
-> QR encoder
-> quiet-zone, contrast, and logo-coverage checks
-> canvas/SVG preview
-> local PNG or SVG export
```

- Each payload type has its own pure serializer with golden fixtures and no DOM, storage, or network
  dependency.
- A logo is checked by file signature and by byte, dimension, and pixel limits, then decoded and re-encoded
  locally before it is used. AVIF, SVG, and every other input format are rejected.
- The exported SVG contains only generated QR geometry and the re-encoded logo.
- The generator loads same-origin bundled assets only: no analytics, telemetry, third-party scripts, runtime
  API calls, database, auth, or storage. Payloads, logos, previews, and exports stay in browser memory.

## Stack

Next.js App Router, TypeScript, and Tailwind CSS, hosted on Netlify as a static shell. Tests use Vitest for
units and components and Playwright with axe for end-to-end and accessibility checks.

## Run locally

Requires Node 24 or newer.

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

`npm run verify` runs all of them in order.

## Documentation

| Doc | What it covers |
|---|---|
| [Product spec](docs/PRODUCT-SPEC.md) | Scope and the exact serializer rules |
| [Architecture](docs/ARCHITECTURE.md) | Runtime flow and repository layout |
| [Security and privacy](docs/SECURITY-AND-PRIVACY.md) | Trust boundary and threat model |
| [Testing](docs/TESTING-AND-QUALITY.md) | Quality matrices and release checks |
| [Physical checks](docs/PHYSICAL-CHECKS.md) | Phone and print runbook |

## Limits

No QR generator can guarantee a successful scan across every camera, app, screen, print process, material,
damage level, or lighting condition. The warnings are heuristics, not scan guarantees.

Not included: dynamic QR codes, accounts, saved templates, batch CSV, API access, and PDF export.

## Related tools

Part of a set of free browser tools listed at [alexjungean.com/tools](https://alexjungean.com/tools):

- [File Compression](https://compress.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-compression))
- [File Conversion](https://convert.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-conversion))
- [Password Generator](https://password.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-password-generator))
- [Internet Speed Test](https://speed.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-internet-speed))

## License

Proprietary. The source is public so it can be read and reviewed; copying, modifying, or reusing it needs
written permission. See [LICENSE](LICENSE).

Built by [Alexandru Jungean](https://alexjungean.com).

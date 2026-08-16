# Current state

**Date:** 2026-08-16
**Stage:** Phase 0 trust-boundary gate implemented and locally verified
**Next action:** Phase 1 vertical MVP (generator UI). Do not deploy, enable
CI, activate `netlify.toml`, commit, or push unless separately authorized.

## Pre-existing tree

Before this Phase 0 work the working tree was clean: documentation and
comment-only `netlify.toml` only. No application source, `package.json`,
lockfile, or tests existed. `.github` remains absent.

## Local environment

| Item | Value |
|---|---|
| Node | `v24.19.0` |
| npm | `11.17.0` |
| OS | Ubuntu 24.04.4 LTS on WSL2 |

## Exact installed versions

From `package-lock.json` (lockfileVersion 3) after `npm install`:

| Package | Version |
|---|---|
| next | 16.3.1 |
| react / react-dom | 19.2.8 |
| jpeg-js | 0.4.4 |
| pako | 2.2.0 |
| typescript | 5.9.3 |
| eslint | 9.39.5 |
| eslint-config-next | 16.3.1 |
| tailwindcss / @tailwindcss/postcss | 4.3.3 |
| vitest | 4.1.10 |
| @playwright/test | 1.62.1 |
| @types/node | 24.13.3 |

`package.json` `engines.node` is `>=24`. npm reported one pending install
script (`unrs-resolver@1.12.2` postinstall) that was not approved; lint and
the production build still succeeded.

## Commands and results

```text
npm install                 # 420 packages, 0 vulnerabilities
npm run lint                # eslint ., exit 0
npm run typecheck           # tsc --noEmit, exit 0
npm test                    # vitest run, 17 files / 47 tests passed
npm run build               # next build (Turbopack), exit 0
npm run test:e2e            # playwright test, 12 passed (Chromium + Firefox)
```

Production build routes (all static):

```text
/  /privacy  /terms  /robots.txt  /sitemap.xml  /_not-found
```

Artifact path: `.next/` from the locked `next build`. This is not assumed to
be a Netlify publish directory.

## Phase 0 decisions now implemented

- NFC normalization before every serializer.
- URL, Text, Email (RFC 6068), Phone (RFC 3966), SMS (RFC 5724), ZXing
  `WIFI:` (all five escapes, `T`/`S`/`P`/`H` order, terminal `;;`), and
  vCard 4.0 (UTF-8, CRLF, TEXT escaping, 75-octet folding).
- Logo signature/byte/width/height/pixel bounds. Accept JPEG/PNG/WebP;
  reject AVIF, SVG/markup, GIF, spoofed types, polyglot, and malformed
  input. Accepted rasters are decoded and re-encoded to controlled PNG.
- Restricted SVG model: QR geometry plus optional embedded re-encoded PNG
  only. Hostile colors, scripts, event handlers, `foreignObject`, and
  external references are rejected by construction and tests.
- Quiet zone cannot go below 4 modules. Contrast (`version` 1, warn below
  4.5:1) and logo-coverage (`version` 1, warn above 20%) are deterministic
  heuristics; copy never claims scan success or failure.
- Logo limits: 2 MiB, 2048×2048, 4,194,304 pixels
  (`src/lib/images/limits.ts`).
- Payload limit: 2953 UTF-8 bytes for text/mailto/vCard
  (`src/lib/qr/limits.ts`).

## Privacy / security evidence

- Chromium and Firefox interception on `/`, `/privacy`, and `/terms`:
  same-origin document/script/style/font/image assets only. Same-origin
  `fetch`/`xhr` is allowed only when the path is not `/api` (Next.js RSC
  hydration; no application API exists). WebSocket, ping, EventSource,
  cookies, `localStorage`, `sessionStorage`, and IndexedDB stay empty.
- Built HTML contains no analytics, telemetry, font CDN, or third-party
  script hosts. Fonts are self-hosted under `public/fonts/`.
- Footer contract is asserted in unit and e2e tests.

## Known limitations

- The full generator UI is not implemented. `/` is an honest Phase 0 shell.
- Independent decoder recovery of PNG/SVG payloads and physical
  phone/print checks remain later release gates. Nothing here is a scan
  guarantee.
- WebP pixel decode uses `createImageBitmap` in the browser. In Node, the
  fallback returns `WEBP_DECODE_UNAVAILABLE`; signature/bounds still pass,
  and re-encode is proven with an injected local decoder plus PNG/JPEG
  pipelines.
- WebKit e2e is configured but skipped on this host: GTK 4 / GStreamer /
  related libraries are missing, and `playwright install-deps` needs sudo.
  Chromium needed user-extracted `libnspr4`, `libnss3`, and `libasound2`
  on this WSL image.
- The portfolio project was not present; Clash Display and Inter woff2
  files were copied from Fontshare and the official Inter 4.1 web
  distribution for same-origin self-hosting.
- Proposed defaults (`#181818`/`#FFFFFF`, `M`/`H`, 1024×1024 PNG) are
  still subject to decoder/physical gates.

## Still blocked

CI, `.github`, Netlify linking, `netlify.toml` activation, DNS, deploy,
commit, and push remain unauthorized.

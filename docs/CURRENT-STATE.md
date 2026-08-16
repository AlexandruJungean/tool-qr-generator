# Current state

**Date:** 2026-08-16
**Stage:** Phase 1 vertical MVP implemented and locally verified
**Next action:** Phase 2 hardening (accessibility matrix, independent decode of
all representative payloads, physical phone/print checks, Netlify preview).
Do not deploy, enable CI, activate `netlify.toml`, commit, or push unless
separately authorized.

## Pre-existing tree

Before Phase 0 the working tree was clean: documentation and comment-only
`netlify.toml` only. Phase 0 added the scaffold, serializers, logo pipeline,
restricted SVG model, and privacy-boundary shell. Phase 1 added the live
generator UI on `/`. `.github` remains absent.

## Local environment

| Item | Value |
|---|---|
| Node | `v24.19.0` |
| npm | `11.17.0` |
| OS | Ubuntu 24.04.4 LTS on WSL2 |

## Exact installed versions

From `package-lock.json` (lockfileVersion 3):

| Package | Version |
|---|---|
| next | 16.3.1 |
| react / react-dom | 19.2.8 |
| uqr | 0.1.3 |
| jpeg-js | 0.4.4 |
| pako | 2.2.0 |
| typescript | 5.9.3 |
| eslint | 9.39.5 |
| eslint-config-next | 16.3.1 |
| tailwindcss / @tailwindcss/postcss | 4.3.3 |
| vitest | 4.1.10 |
| @playwright/test | 1.62.1 |
| jsqr | 1.4.0 |
| @types/node | 24.13.3 |

`package.json` `engines.node` is `>=24`.

## Commands and results

```text
npm run lint                # eslint ., exit 0
npm run typecheck           # tsc --noEmit, exit 0
npm test                    # vitest run, 20 files / 54 tests passed
npm run build               # next build (Turbopack), exit 0
npm run test:e2e            # playwright test, 18 passed (Chromium + Firefox)
```

Production build routes (all static):

```text
/  /privacy  /terms  /robots.txt  /sitemap.xml  /_not-found
```

Artifact path: `.next/` from the locked `next build`. This is not assumed to
be a Netlify publish directory.

## Phase 1 decisions now implemented

- `/` is a URL-first live generator. The URL field is focused on load. A valid
  typed or pasted value produces a 250 ms debounced preview. There is no
  Generate button.
- Payload types: URL, Text, Email, Phone, SMS, Wi-Fi, and vCard 4.0. Switching
  types clears payload fields. Optional Wi-Fi and vCard fields stay collapsed.
- Customize is closed by default. It exposes colors, module/corner style, and
  local JPEG/PNG/WebP logo processing. Expert error-correction and quiet-zone
  controls cannot reduce the quiet zone below 4 modules.
- Defaults: `#181818` / `#FFFFFF`, square modules and corners, quiet zone 4,
  error correction `M` without a logo and `H` with a logo plus a visible
  notice. These remain proposed defaults pending decoder and physical gates.
- Download PNG is primary (1024 default; 512 and 2048 available). SVG uses the
  restricted geometry model, not `uqr`'s `renderSVG`. Filenames are
  `qrmint.png` / `qrmint.svg`.
- Invalid current input clears export eligibility immediately so the last
  valid payload cannot be downloaded. Stale encode jobs lose via a job gate.
- Encoder is `uqr` with `border: 0`. Quiet zone is applied by the renderer.

## Privacy / security evidence

- Chromium and Firefox interception on `/`, `/privacy`, and `/terms`:
  same-origin document/script/style/font/image assets only. Same-origin
  `fetch`/`xhr` is allowed only when the path is not `/api` (Next.js RSC
  hydration; no application API exists). WebSocket, ping, EventSource,
  cookies, `localStorage`, `sessionStorage`, and IndexedDB stay empty.
- After typing a URL payload on `/` and waiting for a preview, the payload
  does not appear in subsequent request URLs or bodies, and storage stays
  empty.
- Built HTML contains no analytics, telemetry, font CDN, or third-party
  script hosts. Fonts are self-hosted under `public/fonts/`.
- Footer contract is asserted in unit and e2e tests.

## Known limitations

- Independent decoder recovery is proven only for one representative HTTPS
  URL raster (jsQR on a locally painted module matrix). PNG/SVG export
  decode for all seven payload types, and physical phone/print checks, remain
  later release gates. Nothing here is a scan guarantee.
- WebP pixel decode uses `createImageBitmap` in the browser. In Node, the
  fallback returns `WEBP_DECODE_UNAVAILABLE`; signature/bounds still pass,
  and re-encode is proven with an injected local decoder plus PNG/JPEG
  pipelines.
- WebKit e2e is configured but skipped on this host: GTK 4 / GStreamer /
  related libraries are missing, and `playwright install-deps` needs sudo.
  Chromium needed user-extracted `libnspr4`, `libnss3`, and `libasound2`
  on this WSL image.
- Proposed defaults (`#181818`/`#FFFFFF`, `M`/`H`, 1024×1024 PNG) are
  still subject to decoder/physical gates.

## Still blocked

CI, `.github`, Netlify linking, `netlify.toml` activation, DNS, deploy,
commit, and push remain unauthorized.

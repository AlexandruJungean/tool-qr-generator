# Current state

**Date:** 2026-08-16
**Stage:** Phase 2 local hardening implemented and verified
**Next action:** Remaining Phase 2/release gates that this host cannot finish:
WebKit privacy, representative physical phone/print checks, and a Netlify
preview. Do not deploy, enable CI, activate `netlify.toml`, commit, or push
unless separately authorized.

## Pre-existing tree

Phase 0 added the scaffold, serializers, logo pipeline, restricted SVG model,
and privacy-boundary shell. Phase 1 added the live generator UI on `/`. Phase 2
added independent decode coverage, accessibility/keyboard/responsive checks,
failure-path tests, and security headers. `.github` remains absent.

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
| @axe-core/playwright | 4.13.0 |
| @types/node | 24.13.3 |

`package.json` `engines.node` is `>=24`.

## Commands and results

```text
npm run lint                # eslint ., exit 0
npm run typecheck           # tsc --noEmit, exit 0
npm test                    # vitest run, 22 files / 74 tests passed
npm run build               # next build (Turbopack), exit 0
npm run test:e2e            # playwright test, 32 passed (Chromium + Firefox)
```

Production build routes (all static):

```text
/  /privacy  /terms  /robots.txt  /sitemap.xml  /_not-found
```

Artifact path: `.next/` from the locked `next build`. This is not assumed to
be a Netlify publish directory.

## Phase 2 decisions now implemented

- jsQR recovers representative URL, Text, Email, Phone, SMS, Wi-Fi, and
  vCard 4.0 payloads from PNG export bytes (encode → decode PNG → jsQR) and
  from restricted SVG markup (parse geometry independently → raster → jsQR).
- The same URL payload also recovers from rounded SVG geometry, SVG with an
  embedded re-encoded logo, and a center overlay at the proposed 0.28 side
  ratio with error correction `H`. This is decoder evidence, not a scan
  guarantee.
- Payload type uses a keyboard-operable radiogroup. Reset and type changes
  refocus the first payload field.
- Automated axe (WCAG 2 A/AA and 2.2 AA tags) finds no serious/critical
  violations on `/`, `/privacy`, and `/terms`. The suite label uses
  `text-brand-light` so small brand text meets 4.5:1 on `#222222`.
- Failure paths: type switch and reset cannot export a stale payload; SVG
  logo input is rejected in the UI; quiet zone cannot be set below 4;
  low-contrast colors surface the heuristic warning.
- Responsive checks cover 360×800 and 1366×768.
- Tool routes send `Content-Security-Policy` (same-origin, no `report-uri`),
  `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY`, and related browser isolation headers.
  `X-Powered-By` is disabled.

## Privacy / security evidence

- Chromium and Firefox interception on `/`, `/privacy`, and `/terms` still
  allows only same-origin bundled assets. After typing a URL payload on `/`,
  the payload does not appear in request URLs or bodies, and storage stays
  empty.
- Built HTML script `src` values are same-origin. Remote `src`/`href`
  attributes may only point at `qr.alexjungean.com` or `alexjungean.com`.
  Placeholder text such as `https://example.com` is not treated as a network
  endpoint.

## Known limitations

- Independent decode uses jsQR on locally produced PNG bytes and SVG
  geometry. It is not a phone camera, print process, or universal scan
  guarantee.
- WebP pixel decode uses `createImageBitmap` in the browser. In Node, the
  fallback returns `WEBP_DECODE_UNAVAILABLE`.
- WebKit e2e is configured but skipped on this host: GTK 4 / GStreamer /
  related libraries are missing, and `playwright install-deps` needs sudo.
- The full manual accessibility matrix and representative physical
  phone/print checks are not done.
- Proposed defaults now have jsQR evidence; physical confirmation remains.

## Still blocked

CI, `.github`, Netlify linking, `netlify.toml` activation, DNS, deploy,
commit, and push remain unauthorized.

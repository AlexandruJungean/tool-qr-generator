# Current state

**Date:** 2026-08-16
**Stage:** Phase 2 local hardening plus a published Netlify deploy on
`https://qr.alexjungean.com`
**Next action:** Remaining gates this host cannot finish: WebKit privacy and
representative physical phone/print checks (`docs/PHYSICAL-CHECKS.md`). Do not
enable CI, pin the Next.js adapter, commit, or push unless separately
authorized.

## Pre-existing tree

Phase 0–2 delivered the local generator, serializers, privacy boundary,
independent decode, accessibility, and security headers. This increment added
FAQ/JSON-LD/`llms.txt`/OG image, UI coverage for every payload type, download
decode, a physical-check runbook, and a recorded local artifact identity.
`.github` remains absent.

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
npm test                    # vitest run, 23 files / 75 tests passed
npm run build               # next build (Turbopack), exit 0
npm run test:e2e            # playwright test, 56 passed (Chromium + Firefox)
npm run artifact:record     # wrote docs/ARTIFACT-LOCAL.json (gitignored)
```

Production build routes (all static):

```text
/  /privacy  /terms  /robots.txt  /sitemap.xml  /_not-found
```

`public/llms.txt` and `public/og.png` are same-origin static files.

## Local artifact identity

Recorded from the production `.next` that the e2e suite started with
`npm run start`:

| Item | SHA-256 |
|---|---|
| `package-lock.json` | `cec894cf6ecbe53bfde37982699ab59b9dc485eefd08bd76eb2873acd870c758` |
| `.next/` tree | `1b2a99f1d8991b6fd59b5a4e7efe48245b2b5b7753d4a65ce5d6e38d5bab648e` |
| Recorded at | 2026-08-16T13:34:39.421Z |
| Node | v24.19.0 |

This is a local identity only. The first Netlify publish used a CLI draft
build of the same commit, then official `restoreSiteDeploy` without a second
build.

## What this increment added

- Homepage FAQ after the generator. Copy matches tested behavior only.
- JSON-LD `WebApplication` + `FAQPage` for implemented facts. No ratings or
  invented usage numbers.
- `public/llms.txt` summarizing public functionality.
- Static 1200×630 `public/og.png`: a QR of `https://qr.alexjungean.com/` on
  `#222222`. jsQR recovers that site URL. No user payload.
- E2E for all seven payload types, collapsed Wi-Fi/vCard optionals, PNG/SVG
  download recovery (`qr-generator.png` / `qr-generator.svg`), and logo → EC `H` notice.
- PNG decoder concatenates IDAT chunks without `push(...bytes)`, so large
  browser-exported PNGs can be decoded.
- `docs/PHYSICAL-CHECKS.md` runbook. Checks are not executed.
- `npm run artifact:record` writes gitignored `docs/ARTIFACT-LOCAL.json`.

## Privacy / security evidence

Unchanged invariant: Chromium and Firefox interception on `/`, `/privacy`,
and `/terms` allows only same-origin bundled assets. Typed payloads do not
appear in request URLs or bodies. `llms.txt` is same-origin text.

## Known limitations

- Independent decode and UI export recovery use jsQR. They are not phone
  cameras, print processes, or scan guarantees.
- WebKit e2e is still skipped (missing GTK 4 / GStreamer).
- Physical phone/print checks are documented, not run.
- `netlify.toml` stays comment-only. Official Next.js Runtime v5.15.13 was
  applied automatically. Do not pin `@netlify/plugin-nextjs`.
- The site is not Git-linked. Production auto-publish from `main` is off.
- CI, `.github`, commit, and push remain unauthorized.

## Netlify identity

Reviewed 2026-08-16: [Next.js on Netlify](https://docs.netlify.com/integrations/frameworks/next-js/overview/)
is zero-config via the OpenNext adapter. Suggested UI values were
`npm run build` and `.next`. `.next` is not a raw static publish folder; the
adapter provisions the server handler. Official no-rebuild publish is
[Publish Deploy / `restoreSiteDeploy`](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).
Do not use `netlify deploy --prod` for a release (it rebuilds).

| Item | Value |
|---|---|
| Account | alex-jungean’s team (`alex-jungean`) |
| Site name | `qrmint-134` |
| Site ID | `985b39ce-5552-4d1f-902a-154d9808316f` |
| Admin | https://app.netlify.com/projects/qrmint-134 |
| Default hostname | `qrmint-134.netlify.app` |
| Custom domain | `qr.alexjungean.com` |
| Draft URL | https://6a81c9d178a7e7479d7dba78--qrmint-134.netlify.app |
| Published deploy | `6a81c9d178a7e7479d7dba78` |
| Published at | 2026-08-16T14:34:26.469Z |
| Runtime | Next.js Runtime v5.15.13 (unpinned, automatic) |
| Node | site env `NODE_VERSION=24` (team default 24) |
| Source commit | `c92aeba6583235cd1c92cec1ed62646b5310fa43` |

`alexjungean.com` already uses Netlify DNS (NS1 `dns1.p01.nsone.net`–
`dns4.p01.nsone.net`) with a wildcard certificate for `*.alexjungean.com`.
Adding the custom domain created a managed `NETLIFY` record
`qr.alexjungean.com` → `qrmint-134.netlify.app`. No Cloudflare change is
required while those nameservers remain authoritative.

Production `https://qr.alexjungean.com/` returned HTTP 200 with the tested
CSP/frame/referrer headers and title `QR Generator - Tool - by Alexandru Jungean`.

## Still blocked

CI, `.github`, Git-linked auto-publish, adapter pinning, commit, and push
remain unauthorized.

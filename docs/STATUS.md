# Current state

**Date:** 2026-08-16 (evidence below); docs consolidated 2026-08-20  
**Stage:** Phase 2 local hardening plus a published Netlify deploy on
`https://qr.alexjungean.com`  
**Next action:** Remaining gates this host cannot finish: WebKit privacy and
representative physical phone/print checks ([PHYSICAL-CHECKS.md](PHYSICAL-CHECKS.md)).
Do not enable CI, pin the Next.js adapter, commit, or push unless separately
authorized.

## Remaining work

- [ ] Re-run privacy interception on WebKit once host libraries are installed.
- [ ] Representative physical phones and print outputs pass documented checks.
- [ ] Complete the remaining manual accessibility review beyond automated axe
      and the keyboard happy path.
- [ ] Confirm proposed defaults through those physical checks.
- [ ] CI, `.github`, Git-linked auto-publish, and adapter pinning remain
      unauthorized.

Warnings, decoder results, and physical checks reduce known compatibility
risk; none guarantees a scan.

## Local environment

| Item | Value |
|---|---|
| Node | `v24.19.0` |
| npm | `11.17.0` |
| OS | Ubuntu 24.04.4 LTS on WSL2 |

`package.json` `engines.node` is `>=24`. Exact lockfile versions are in
`package-lock.json`. Notable resolved versions at the recorded artifact:
next 16.3.1, react 19.2.8, uqr 0.1.3, typescript 5.9.3, vitest 4.1.10,
@playwright/test 1.62.1.

## Commands and results

```text
npm run lint                # eslint ., exit 0
npm run typecheck           # tsc --noEmit, exit 0
npm test                    # vitest run, 23 files / 75 tests passed
npm run build               # next build (Turbopack), exit 0
npm run test:e2e            # playwright test, 56 passed (Chromium + Firefox)
npm run artifact:record     # wrote docs/ARTIFACT-LOCAL.json (gitignored)
```

Production build routes (all static): `/`, `/privacy`, `/terms`, `/cookies`,
`/legal`, `/acceptable-use`, `/licenses`, `/accessibility`, matching `/ro/…`
legal routes, `/robots.txt`, `/sitemap.xml`, `/_not-found`. `public/llms.txt`
and `public/og.png` are same-origin static files.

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

## Privacy / security evidence

Chromium and Firefox interception on `/` and the public legal routes allows
only same-origin bundled assets. Typed payloads do not appear in request URLs
or bodies. `llms.txt` is same-origin text.

## Known limitations

- Independent decode and UI export recovery use jsQR. They are not phone
  cameras, print processes, or scan guarantees.
- WebKit e2e is still skipped (missing GTK 4 / GStreamer).
- Physical phone/print checks are documented, not run.
- `netlify.toml` stays comment-only. Official Next.js Runtime v5.15.13 was
  applied automatically. Do not pin `@netlify/plugin-nextjs`.
- The site is not Git-linked. Production auto-publish from `main` is off.

## Netlify identity

Reviewed 2026-08-16: [Next.js on Netlify](https://docs.netlify.com/integrations/frameworks/next-js/overview/)
is zero-config via the OpenNext adapter. Suggested UI values were
`npm run build` and `.next`. `.next` is not a raw static publish folder.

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

`alexjungean.com` already uses Netlify DNS with a wildcard certificate for
`*.alexjungean.com`. Adding the custom domain created a managed `NETLIFY`
record `qr.alexjungean.com` → `qrmint-134.netlify.app`.

Production `https://qr.alexjungean.com/` returned HTTP 200 with the tested
CSP/frame/referrer headers and title `QR Generator - Tool - by Alexandru Jungean`.

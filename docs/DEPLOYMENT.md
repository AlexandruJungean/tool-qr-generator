# Deployment

## Current status

Production is `https://qr.alexjungean.com` on the Netlify site `qrmint-134`.

**Static export (2026-11-26).** `next.config.ts` sets `output: "export"`;
`npm run build` writes the complete site to `out/`. There is no server
handler and no Netlify Function, so page views never invoke a function and
are served from the CDN (before this change every page view hit
`___netlify-server-handler`, with ~3 s cold starts). Security headers ship in
`public/_headers` → `out/_headers`; `tests/unit/static-headers.test.ts` and the
e2e header check guard them. CI, `.github`, and Git-linked auto-publish remain
absent. Site identity and deploy hashes are in [STATUS.md](STATUS.md).

Local development uses `npm run dev`. `npm start` serves the built `out/`
with Netlify-style clean URLs and `_headers` (used by Playwright). The MVP has
no runtime environment variables, credentials, analytics, telemetry,
database, auth, object storage, Supabase, Cloudflare R2, dynamic
destinations, or server generation. Do not provision remote services or add
dormant credentials.

## Artifact rule

`out/` is the publishable artifact. Each release must:

1. build once from the reviewed commit (`npm run build`);
2. run lint, typecheck, unit/integration, browser, accessibility, privacy,
   hostile-input, export, and independent decode checks against that exact
   `out/` directory;
3. record the commit, lockfile digest, artifact digest, and Netlify deploy
   identity without recording credential values;
4. upload a draft deploy of exactly those bytes:
   `netlify deploy --dir=out --no-build --site qrmint-134`; and
5. promote the same deploy ID to production without rebuilding
   (`POST /api/v1/sites/{site_id}/deploys/{deploy_id}/restore`).

`netlify deploy --prod` without `--no-build` is prohibited because it
rebuilds. After the first static deploy, confirm in Netlify observability
that page requests show no `___netlify-server-handler` invocations.

## DNS

`alexjungean.com` is already on Netlify DNS (NS1). The `qr` hostname is a
managed `NETLIFY` record pointing at `qrmint-134.netlify.app`. Do not add a
parallel Cloudflare CNAME unless nameservers leave Netlify. TLS uses the
existing `*.alexjungean.com` certificate.

## Rollback

Rollback republishes the last known-good immutable Netlify deploy identity
without rebuilding, then repeats production smoke, independent decode, and
representative physical checks.

## CI — intentionally absent

Do not create `.github`, workflow files, Dependabot, branch checks, deploy
hooks, or release automation yet. This is not authorization to enable CI, link
the GitHub repo to Netlify, or auto-publish from `main`.

Automation must preserve the product invariants in
[PRODUCT-SPEC.md](PRODUCT-SPEC.md) and
[SECURITY-AND-PRIVACY.md](SECURITY-AND-PRIVACY.md).

Future non-deploying CI may be added only after WebKit coverage, recorded
physical checks, and a redacted secret scan exist. Start with minimal read
permissions, locked installs, and cancellation of superseded runs. The pipeline
should run lint, typecheck, unit/security/decode tests, production build,
Chromium e2e on pull requests (Firefox/WebKit at the protected-branch gate),
accessibility, privacy interception, dependency review, CodeQL, and secret
scanning.

Pin GitHub Actions to reviewed commit SHAs at activation. Do not copy action
major-version guidance from this document.

Before making a check required, prove on a test pull request that it fails for
lint/type errors, serializer regressions, hostile images, prohibited SVG,
decode mismatch, quiet-zone violations, guarantee-like warning copy, network
egress, and lockfile drift. Remove intentional failures before merging.

After non-deploying CI is stable, a separate approved change may enable
Deploy Previews. Production auto-publish from `main` stays disabled until
exact-artifact promotion and rollback have both been verified manually.

Fork pull requests must receive no production credential.

## Git remote

```text
https://github.com/AlexandruJungean/tool-qr-generator.git
```

Remote is HTTPS. Use GitHub CLI (`gh auth login` / `gh auth setup-git`) if
push asks for credentials. Do not switch `origin` back to SSH.

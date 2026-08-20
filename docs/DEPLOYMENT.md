# Deployment

## Current status

Production is `https://qr.alexjungean.com` on the Netlify site `qrmint-134`.
`netlify.toml` remains comment-only; the official Next.js Runtime applied
automatically. Promotion without rebuild was rehearsed with
`restoreSiteDeploy`. CI, `.github`, and Git-linked auto-publish remain absent.
Site identity and deploy hashes are in [STATUS.md](STATUS.md).

Local development uses `npm run dev`. The MVP has no runtime environment
variables, credentials, analytics, telemetry, database, auth, object storage,
Supabase, Cloudflare R2, dynamic destinations, or server generation. Do not
provision remote services or add dormant credentials.

## Artifact rule

Do not assume `.next` is a directly publishable Netlify folder. The OpenNext
adapter provisions the server handler. Use a locked install and the Node
version recorded in `package.json` (`engines.node` is `>=24`; the site env is
`NODE_VERSION=24`).

Each release must:

1. build once from the reviewed commit;
2. run lint, typecheck, unit/integration, browser, accessibility, privacy,
   hostile-input, export, and independent decode checks against that exact
   immutable artifact;
3. record the commit, lockfile digest, artifact digest, and Netlify deploy
   identity without recording credential values;
4. create or verify a non-production deploy from that exact artifact without
   rebuilding; and
5. promote the same tested deploy identity to production without rebuilding.

Do not use a release command that rebuilds while publishing. In particular,
`netlify deploy --prod` is prohibited because it rebuilds. Official no-rebuild
publish is Netlify Publish Deploy / `restoreSiteDeploy`.

Do not activate `netlify.toml` (headers, plugins, redirects) until the built
application and a deployed preview prove the exact policy. Keep every line
commented until then.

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

## SSH repository

```text
git@github.com:AlexandruJungean/tool-qr-generator.git
```

In a fresh WSL session, unlock the existing passphrase-protected key before Git:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Do not replace the saved `origin` URL with HTTPS.

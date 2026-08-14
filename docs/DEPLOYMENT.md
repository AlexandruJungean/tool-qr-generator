# Deployment

## Current status

Deployment is blocked. There is no application source, package manifest,
lockfile, build, test suite, linked Netlify site, or verified promotion
procedure. `netlify.toml` is comment-only and intentionally non-runnable. CI
and deployment workflows are intentionally absent.

## Environments

- Local development will use the port selected by the future scaffold.
- Preview will use a Netlify Deploy Preview only after activation gates pass.
- Production is planned for `https://qr.alexjungean.com`; it is not deployed.

## Activation gates

Do not activate `netlify.toml`, link a site, or create deployment automation
until all of these are true:

- Next.js source, `package.json`, and a committed lockfile exist;
- locked install, lint, typecheck, tests, and production build pass locally;
- URL, Text, Email, Phone, SMS, Wi-Fi, and vCard 4.0 serializers meet the
  documented standards and NFC rules;
- JPEG/PNG/WebP signature/bounds/decode/re-encode and restricted SVG-output
  tests pass;
- the minimum four-module quiet zone, deterministic warning heuristics,
  independent decode tests, and strict tool-route network tests pass; and
- current official Netlify Next.js adapter and artifact-layout guidance has
  been reviewed and recorded.

## Netlify build and artifact rule

Use a locked install and a documented Node version selected from the actual
scaffold's supported versions. Do not assume `.next` is a directly publishable
Netlify artifact; verify the current adapter output and deployment method.

Each release must:

1. build once from the reviewed commit;
2. run lint, typecheck, unit/integration, browser, accessibility, privacy,
   hostile-input, export, and independent decode checks against that exact
   immutable artifact;
3. record the commit, lockfile digest, artifact digest, and Netlify deploy
   identity without recording credential values;
4. create/verify a non-production deploy from that exact artifact without
   rebuilding; and
5. promote the same tested deploy identity to production without rebuilding.

Do not use a release command that rebuilds while publishing. In particular, a
production command combining build and deploy is prohibited because the tested
artifact could differ from the published artifact.

Production automation remains blocked until current Netlify documentation and a
non-production rehearsal prove an exact-artifact promotion mechanism. Do not
invent a CLI flag, API call, publish directory, or promotion procedure.

## MVP runtime configuration

The browser-local MVP has no runtime environment variables, credentials,
analytics, telemetry, database, auth, object storage, Supabase, Cloudflare R2,
dynamic destinations, or server generation. Tool routes use
same-origin bundled assets only and make no runtime network request.

Do not provision remote services or add dormant credentials/placeholders.

## DNS

Add the `qr` subdomain in Cloudflare only after the
exact-artifact promotion procedure and production site are verified. Follow
Netlify's current custom-domain target; do not guess a CNAME. Obtain explicit
authorization before changing DNS, then verify TLS and canonical redirects
after propagation.

## Release and rollback evidence

Before production, independent decoders must recover representative URL, Text,
Email, Phone, SMS, Wi-Fi, and vCard 4.0 payloads from the exact artifact's PNG
and SVG exports. Representative physical phone and print checks must also pass.
Neither result guarantees every future scan.

Rollback republishes the last known-good immutable Netlify deploy identity
without rebuilding, followed by production smoke, independent decode, and
representative physical checks. The rollback method must be rehearsed before
the first automated release.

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

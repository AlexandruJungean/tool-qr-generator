# Current state

**Date:** 2026-08-14
**Stage:** corrected documentation/configuration scaffold; no application code
**Next action:** open this repository in Cursor and use `START-PROMPT.md` for
Phase 0 only

Verified repository facts:

- The private repository is `AlexandruJungean/tool-qr-generator` at
  `~/projects/tool-qr-generator`, with the SSH `origin` retained.
- No Next.js source, `package.json`, lockfile, build output, automated tests, or
  test configuration exists.
- `.github` is intentionally absent; CI/CD is intentionally not configured.
- `netlify.toml` is comment-only and intentionally non-runnable until the
  package manifest, lockfile, production build, and required tests exist.
- No Netlify site is linked and the planned production domain is not deployed.
- The MVP has no environment-variable requirement and no analytics, telemetry,
  database, auth, object storage, Supabase, or Cloudflare R2 resource. AVIF/SVG
  logo input, dynamic destinations, and server generation are outside the MVP.
- URL, Text, Email, Phone, SMS, Wi-Fi, and vCard 4.0 serializer decisions are
  documented but not implemented or tested.
- JPEG/PNG/WebP signature validation, image bounds, local decode/re-encode,
  restricted SVG export, a minimum four-module quiet zone, warning heuristics,
  independent decode checks, and physical device/print checks are documented
  but not implemented or verified.

`START-PROMPT.md` must remain Phase-0-only until the serializer and security
boundaries are implemented and all Phase 0 checks pass. Documentation
completion does not mean the MVP is implemented or that any generated code is
guaranteed to scan.

## Interaction contract status

URL-first live generation, proposed safe defaults, payload switching, and
progressive customization are documented in
`docs/UX-AND-INTERACTION.md`. Proposed defaults remain subject to the
existing independent decode and physical release gates. No full UI exists.

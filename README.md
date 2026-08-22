# QR Generator

A customizable static QR generator with a fully local, account-free creation path.

**URL:** <https://qr.alexjungean.com>

> Create a QR code with standards-aware formatting and verification guidance.

No QR generator can guarantee successful scanning across every camera, app,
screen, print process, material, damage level, or lighting condition.

## MVP

- Generate static QR payloads for URL, Text, Email, Phone, SMS, Wi-Fi, and
  vCard 4.0. The exact serializer rules live in
  [`docs/PRODUCT-SPEC.md`](docs/PRODUCT-SPEC.md).
- Update a large preview as content or style changes.
- Configure colors (including a transparent background), error correction,
  module/corner style (rounded modules join neighbors), finder rounding, logo
  fit and corner rounding, and a quiet zone (default four modules). A center
  logo omits overlapping data modules.
- Accept an optional JPEG, PNG, or WebP center logo. Validate the file
  signature, enforce byte/dimension/pixel bounds, then decode and re-encode
  locally. Reject AVIF, SVG, and every other input format.
- Show deterministic contrast, logo-coverage, quiet-zone, and transparent-
  background warnings. These are heuristics, not scan guarantees.
- Export PNG and restricted SVG without an account or watermark. SVG may
  contain only generated QR geometry and embedded re-encoded raster data.
- Keep payloads, logos, previews, and exports in browser memory only.

## Stack and boundary

Next.js App Router, TypeScript, and Tailwind CSS. Netlify hosts the static
shell. Tool routes load same-origin bundled assets only: no analytics,
telemetry, third-party scripts, runtime API calls, database, auth, or object
storage.

## Local commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Node `>=24`. Physical phone/print fixtures: `npm run physical:fixtures` (see
[`docs/PHYSICAL-CHECKS.md`](docs/PHYSICAL-CHECKS.md)).

## Remaining gates

WebKit privacy e2e, representative physical phone/print checks, and the rest of
the manual accessibility review. CI and Git-linked auto-publish stay off until
explicitly authorized. Status and evidence:
[`docs/STATUS.md`](docs/STATUS.md).

## Documentation

| Doc | Role |
|---|---|
| [Product spec](docs/PRODUCT-SPEC.md) | Scope, serializers, completion criteria |
| [Architecture](docs/ARCHITECTURE.md) | Runtime flow and repository layout |
| [Security and privacy](docs/SECURITY-AND-PRIVACY.md) | Trust boundary and threat model |
| [UX](docs/UX-AND-INTERACTION.md) | First-page workflow and states |
| [Branding](docs/BRANDING-AND-DESIGN-SYSTEM.md) | Tokens, typography, footer |
| [SEO](docs/SEO-AND-CONTENT.md) | Metadata and content rules |
| [Testing](docs/TESTING-AND-QUALITY.md) | Quality matrices and release checks |
| [Deployment](docs/DEPLOYMENT.md) | Netlify artifact rule and future CI |
| [Physical checks](docs/PHYSICAL-CHECKS.md) | Phone and print runbook |
| [Status](docs/STATUS.md) | Current evidence and open work |

## Footer

Every public page renders `Developed by Alexandru Jungean` linking to
<https://alexjungean.com>. Markup and tests are in
[`docs/BRANDING-AND-DESIGN-SYSTEM.md`](docs/BRANDING-AND-DESIGN-SYSTEM.md).

## Outside the MVP

AVIF or SVG logo input, analytics, telemetry, storage, Supabase, Cloudflare R2,
dynamic destinations, server-side generation, accounts, saved templates, batch
CSV, API access, and PDF export.

# QRMint — QR Generator

A customizable static QR generator with a fully local, account-free creation path.

**Planned URL:** <https://qr.alexjungean.com>
**Local WSL path:** `~/projects/tool-qr-generator`
**GitHub:** `git@github.com:AlexandruJungean/tool-qr-generator.git`
**Status:** Phase 2 local hardening and release-prep complete; WebKit, physical checks, and Netlify remain

> Create a QR code with standards-aware formatting and verification guidance.

No QR generator can guarantee successful scanning across every camera, app,
screen, print process, material, damage level, or lighting condition.

## Approved MVP boundary

- Next.js App Router + TypeScript + Tailwind CSS
- Netlify for previews and production deployment
- Dark visual system aligned with [alexjungean.com](https://alexjungean.com)
- Anonymous browser-local workflow with no database, auth, or object storage
- Same-origin bundled assets only on tool routes
- No analytics, telemetry, third-party scripts, runtime API calls, or other
  network egress from tool routes

## MVP

- Generate static QR payloads for URL, Text, Email, Phone, SMS, Wi-Fi, and
  vCard 4.0.
- Update a large preview immediately as content or style changes.
- Configure foreground/background colors, error correction, dot/corner style,
  and a quiet zone of at least four modules.
- Accept an optional JPEG, PNG, or WebP center logo; validate the file
  signature, enforce byte/dimension/pixel bounds, and locally decode and
  re-encode it. Reject AVIF, SVG, and every other input format.
- Show deterministic contrast and logo-coverage warnings. These warnings are
  heuristics, not scan guarantees.
- Export PNG and safe SVG without an account or watermark. Exported SVG may
  contain only generated QR geometry and embedded re-encoded raster data—no
  scripts, event handlers, external references, `foreignObject`, or user
  markup.
- Keep payloads, logos, previews, and exports in browser memory only.

## Canonical serializer contract

Normalize every user-provided Unicode string to NFC before serializer-specific
validation, canonicalization, and escaping.

- **URL** — require an explicit scheme, allow only `https:` and `http:`, and
  emit the canonical serialization produced by the browser's WHATWG `URL`
  parser.
- **Text** — encode normalized plain text as UTF-8.
- **Email** — emit an RFC 6068 `mailto:` URI with UTF-8 percent-encoding where
  required.
- **Phone** — emit an RFC 3966 `tel:` URI; global numbers are preferred and a
  local number requires `phone-context`.
- **SMS** — emit an RFC 5724 `sms:` URI; recipients follow RFC 3966 and the
  optional body is UTF-8 percent-encoded.
- **Wi-Fi** — emit the documented de-facto ZXing `WIFI:` dialect, which is not
  an RFC. Escape literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`,
  `\"`, and `\:`; emit applicable fields deterministically in `T`, `S`, `P`,
  `H` order and terminate with `;;`.
- **vCard 4.0** — emit RFC 6350 UTF-8 with CRLF line endings, required value
  escaping, and lines folded to at most 75 octets without splitting a UTF-8
  sequence; continuation lines begin with one space.

## Release evidence

Independent decode tests must read representative preview/export payloads.
Physical checks on representative phones and print outputs remain release
gates. Passing tests and warnings reduce known risks but never guarantee a scan.

## Outside the MVP

AVIF or SVG logo input, analytics, telemetry, storage, Supabase, Cloudflare R2,
dynamic destinations, server-side generation, accounts, saved templates, batch
CSV, API access, and PDF export are not part of the MVP.

## Read before implementation

1. [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)
2. [START-PROMPT.md](START-PROMPT.md)
3. [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md)
4. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
5. [docs/SECURITY-AND-PRIVACY.md](docs/SECURITY-AND-PRIVACY.md)
6. [docs/BRANDING-AND-DESIGN-SYSTEM.md](docs/BRANDING-AND-DESIGN-SYSTEM.md)
7. [docs/FOOTER-REQUIREMENT.md](docs/FOOTER-REQUIREMENT.md)
8. [docs/SEO-AND-CONTENT.md](docs/SEO-AND-CONTENT.md)
9. [docs/TESTING-AND-QUALITY.md](docs/TESTING-AND-QUALITY.md)
10. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
11. [docs/CI-CD-IMPLEMENTATION-GUIDE.md](docs/CI-CD-IMPLEMENTATION-GUIDE.md)
12. [docs/ROADMAP.md](docs/ROADMAP.md)
13. [docs/CURRENT-STATE.md](docs/CURRENT-STATE.md)

## Open in Cursor

```bash
cd ~/projects/tool-qr-generator
cursor .
```

Start a dedicated AI conversation by pasting the contents of `START-PROMPT.md`.

## Required footer attribution

Every public page must render:

> Developed by [Alexandru Jungean](https://alexjungean.com)

The exact implementation contract is in `docs/FOOTER-REQUIREMENT.md`.

## First-page efficiency contract

`/` opens with the URL field focused and a high-contrast QR preview beside
it (below it on mobile). Typing or pasting a valid URL updates the preview
automatically. **Download PNG** is the primary action. **Customize** opens
colors, style, logo, and expert controls without leaving the page.

Payload-type switching remains compact and immediately available. The full
normative contract is in
[`docs/UX-AND-INTERACTION.md`](docs/UX-AND-INTERACTION.md).

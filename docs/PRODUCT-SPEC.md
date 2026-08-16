# Product specification

## Product

**Working name:** QRMint
**Category:** QR Generator
**Domain:** `https://qr.alexjungean.com`

A customizable static QR generator with a fully local, account-free creation path.

## User promise

> Create a QR code with standards-aware formatting and verification guidance.

Copy must describe only behavior that is implemented and tested. Never invent
traffic, user counts, testimonials, security certifications, file limits, or guarantees.
Never state or imply that a code is certain to scan in every camera, app,
screen, print, material, damage, or lighting condition.

## Primary users

- A visitor who needs the core task immediately without creating an account.
- A small business owner or developer who values a clean, understandable workflow.
- A mobile visitor who must complete the task without a desktop-only control.

## Required MVP behavior

1. Generate static QR payloads for URL, Text, Email, Phone, SMS, Wi-Fi, and
   vCard 4.0.
2. Update a large preview immediately as content or style changes.
3. Configure foreground/background colors, error correction, dot/corner style,
   and a quiet zone that cannot be reduced below four modules.
4. Accept an optional JPEG, PNG, or WebP center logo and process it locally.
5. Show deterministic contrast and logo-coverage warning heuristics.
6. Export PNG and restricted SVG without an account or watermark.
7. Keep payloads, logos, previews, and exports in browser memory only.

## Canonical serializer contract

Normalize every user-provided Unicode string to NFC before serializer-specific
validation, canonicalization, and escaping.

- **URL** — require an explicit scheme; allow only `https:` and `http:`; parse
  and emit the canonical serialization from the browser's WHATWG `URL` parser.
- **Text** — normalized plain text encoded as UTF-8.
- **Email** — RFC 6068 `mailto:` with UTF-8 percent-encoding where required.
- **Phone** — RFC 3966 `tel:`; prefer global numbers and require
  `phone-context` for local numbers.
- **SMS** — RFC 5724 `sms:`; recipients use RFC 3966 syntax and the optional
  body is UTF-8 percent-encoded.
- **Wi-Fi** — the documented de-facto ZXing `WIFI:` dialect, not an RFC. Escape
  literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`, and `\:`;
  emit applicable fields deterministically in `T`, `S`, `P`, `H` order and
  terminate with `;;`.
- **vCard 4.0** — RFC 6350 UTF-8 with CRLF line endings; escape backslashes,
  commas, newlines, and semicolons where required by the property grammar; fold
  lines at no more than 75 octets without splitting a UTF-8 sequence and begin
  each continuation line with one space.

## Local processing and export contract

- The generator is 100% browser-local.
- Tool routes load only same-origin bundled assets and make no analytics,
  telemetry, third-party-script, upload, storage, API, or other runtime network
  request.
- Logo validation uses the file signature rather than trusting the extension or
  declared media type. Byte, width, height, and total-pixel bounds are enforced
  before use; accepted images are locally decoded and re-encoded.
- AVIF, SVG, malformed, signature/type-mismatched, and oversized logo inputs
  are rejected.
- Exported SVG contains only generated QR geometry and embedded re-encoded
  raster data. Scripts, event handlers, external references, `foreignObject`,
  user markup, and uploaded SVG content are prohibited.

## Scan-compatibility guidance

- A quiet zone of at least four modules is mandatory.
- Contrast and logo-coverage warnings use deterministic documented thresholds.
- Warnings are heuristics; they do not prove success or failure.
- Independent decode tests and representative physical device/print checks are
  release gates, not scan guarantees.

## Out of scope

- AVIF or SVG logo input.
- Analytics, telemetry, storage, Supabase, Cloudflare R2, dynamic destinations,
  server generation, accounts, saved templates, batch CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Any scanability guarantee.

## UX principles

- The homepage is the tool; do not bury it below a generic marketing hero.
- One dominant action per state.
- Explain privacy at the point where users select sensitive data/files.
- Preserve user input through recoverable errors, but clear sensitive data when required.
- Show exact, actionable errors instead of generic “Something went wrong.”
- Do not require login for the MVP primary workflow.
- Explain that compatibility warnings are limited heuristics.

## Required routes

- `/` — complete static QR generator
- `/privacy` — local payload/logo processing disclosure
- `/terms` — acceptable use and qualified scan-compatibility limitations

## Completion criteria

- Every canonical serializer matches the exact standard/dialect and NFC rule
  above.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Automated tests cover URL scheme/canonicalization; RFC URI encoding; all five
  ZXing Wi-Fi escapes; and RFC 6350 UTF-8, CRLF, escaping, and octet-safe
  folding.
- Automated hostile-input tests cover signature checks, resource bounds, local
  re-encoding, rejected AVIF/SVG, and prohibited SVG-output constructs.
- The quiet zone stays at or above four modules. Contrast and logo-coverage
  warnings are visible, deterministic, and labeled as heuristics.
- Browser tests prove same-origin bundled assets only and no runtime network
  egress on tool routes.
- Independent decode and representative physical device/print release gates
  pass without being described as guarantees.

## First-page efficiency contract

Default quick path: **focus URL field → type/paste an explicit HTTP(S) URL →
live QR preview → Download PNG**. There is no Generate button for valid
input. Missing/unsupported schemes show an inline correction instead of
silently rewriting the payload.

The payload selector is visible but compact. **Customize** is closed by
default and contains color, style, and logo controls; advanced error
correction and quiet-zone controls are secondary. vCard/Wi-Fi show required
fields first and optional fields through progressive disclosure.

Proposed defaults (`#181818`/`#FFFFFF`, four-module quiet zone, `M` without
logo, `H` with logo, 1024×1024 PNG) must pass the documented independent
decode and physical release gates. Warnings remain heuristics.

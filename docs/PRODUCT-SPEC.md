# Product specification

**Name:** QR Generator  
**Category:** Tool  
**Domain:** `https://qr.alexjungean.com`

A customizable static QR generator with a fully local, account-free creation path.

## User promise

> Create a QR code with standards-aware formatting and verification guidance.

Copy must describe only behavior that is implemented and tested. Never invent
traffic, user counts, testimonials, security certifications, file limits, or
guarantees. Never state or imply that a code is certain to scan in every
camera, app, screen, print, material, damage, or lighting condition.

## Required MVP behavior

1. Generate static QR payloads for URL, Text, Email, Phone, SMS, Wi-Fi, and
   vCard 4.0.
2. Update a large preview immediately as content or style changes.
3. Configure foreground/background colors (including a transparent
   background), error correction, dot/corner style (rounded modules join
   neighbors without seam lines), a quiet zone (default four modules),
   finder-pattern rounding, and logo fit/padding/corner rounding. Center-logo
   modules are omitted rather than clipped.
4. Accept an optional JPEG, PNG, or WebP center logo and process it locally.
5. Show deterministic contrast, logo-coverage, quiet-zone, and transparent-
   background warning heuristics.
6. Export PNG and restricted SVG without an account or watermark.
7. Keep payloads, logos, previews, and exports in browser memory only.

Interaction details are in [UX-AND-INTERACTION.md](UX-AND-INTERACTION.md).
Trust-boundary details are in
[SECURITY-AND-PRIVACY.md](SECURITY-AND-PRIVACY.md).

## Canonical serializer contract

This is the only full copy of the serializer rules. Other docs link here.

Normalize every user-provided Unicode string to NFC before serializer-specific
validation, canonicalization, and escaping. Presentation controls must not
construct payload strings directly.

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

## Local processing and export

- The generator is 100% browser-local. Tool routes load only same-origin
  bundled assets and make no analytics, telemetry, third-party-script, upload,
  storage, API, or other runtime network request.
- Logo validation uses the file signature, not the extension or declared media
  type. Byte, width, height, and total-pixel bounds are enforced; accepted
  images are locally decoded and re-encoded. Limits live in
  `src/lib/images/limits.ts`.
- AVIF, SVG, malformed, signature/type-mismatched, and oversized logo inputs
  are rejected.
- Exported SVG contains only generated QR geometry and embedded re-encoded
  raster data. Scripts, event handlers, external references, `foreignObject`,
  user markup, and uploaded SVG content are prohibited.

## Scan-compatibility guidance

- Four quiet-zone modules is the proposed default. Smaller values are allowed
  and raise a warning heuristic.
- Contrast, logo-coverage, and transparent-background warnings use
  deterministic documented thresholds.
- Warnings are heuristics; they do not prove success or failure.
- Independent decode tests and representative physical device/print checks are
  release gates, not scan guarantees.

## Routes

- `/` — complete static QR generator
- `/privacy` — privacy policy (GDPR; local payloads vs hosting logs)
- `/terms` — terms of use, including scan-compatibility limitations
- `/cookies` — cookie and storage disclosure
- `/legal` — provider identification (Law no. 365/2002)
- `/acceptable-use` — prohibited encodings and enforcement
- `/licenses` — copyright, fonts, and runtime notices
- `/accessibility` — accessibility statement and known gaps
- `/ro/…` — Romanian versions of the legal documents above

## Out of scope

- AVIF or SVG logo input.
- Analytics, telemetry, storage, Supabase, Cloudflare R2, dynamic destinations,
  server generation, accounts, saved templates, batch CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Any scanability guarantee.

## Completion criteria

- Every canonical serializer matches the exact standard/dialect and NFC rule
  above.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Automated tests cover the serializer, logo, SVG-output, quiet-zone, warning,
  privacy, and independent-decode matrices in
  [TESTING-AND-QUALITY.md](TESTING-AND-QUALITY.md).
- Representative physical device/print checks in
  [PHYSICAL-CHECKS.md](PHYSICAL-CHECKS.md) pass.
- None of those gates is described as a universal scan guarantee.

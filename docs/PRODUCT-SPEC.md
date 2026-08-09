# Product specification

## Product

**Working name:** QRMint
**Category:** QR Generator
**Domain:** `https://qr.alexjungean.com`

A customizable static QR generator with a fully local, account-free creation path.

## User promise

> Create a QR code you can trust to scan.

Copy must describe only behavior that is implemented and tested. Never invent
traffic, user counts, testimonials, security certifications, file limits, or guarantees.

## Primary users

- A visitor who needs the core task immediately without creating an account.
- A small business owner or developer who values a clean, understandable workflow.
- A mobile visitor who must complete the task without a desktop-only control.

## Required MVP behavior

1. Generate static QR payloads for URL, text, email, phone, SMS, Wi-Fi, and vCard.
2. Update a large preview immediately as content or style changes.
3. Configure foreground/background colors, error correction, dot/corner style, and quiet zone.
4. Add an optional center logo and process it locally.
5. Warn about low contrast, excessive logo coverage, or missing quiet zone.
6. Export PNG and SVG without an account or watermark.
7. Keep payloads and logos in browser memory only.

## Out of scope

- Dynamic redirects, scan analytics, accounts, saved templates, batch CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Guaranteeing scanability under every print, camera, damage, or lighting condition.

## UX principles

- The homepage is the tool; do not bury it below a generic marketing hero.
- One dominant action per state.
- Explain privacy at the point where users select sensitive data/files.
- Preserve user input through recoverable errors, but clear sensitive data when required.
- Show exact, actionable errors instead of generic “Something went wrong.”
- Do not require login for the MVP primary workflow.

## Required routes

- `/` — complete static QR generator
- `/privacy` — local payload/logo processing disclosure
- `/terms` — acceptable use and no scanability guarantee

## Completion criteria

- Each payload serializer creates a standards-compatible string.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Automated tests cover Wi-Fi escaping and vCard line formatting.
- Contrast and logo-size warnings are visible but do not falsely guarantee failure/success.
- Payload and logo data remain local in static mode.

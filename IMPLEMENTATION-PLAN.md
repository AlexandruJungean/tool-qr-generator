# QR Generator — implementation plan

**Repository:** `tool-qr-generator`
**Production domain:** `https://qr.alexjungean.com`
**Status:** Phase 2 local hardening and first Netlify publish complete; WebKit and physical checks remain
**Last updated:** 2026-08-16

## 1. Product decision

A customizable static QR generator with a fully local, account-free creation path.

Public tagline:

> Create a QR code with standards-aware formatting and verification guidance.

The product is independently implemented. Similar products may establish the
category, but their code, brand, copy, and interface are not implementation sources.
The product never promises that a generated code will scan in every environment.

## 2. MVP scope

- Generate static QR payloads for URL, Text, Email, Phone, SMS, Wi-Fi, and
  vCard 4.0.
- Update a large preview immediately as content or style changes.
- Configure foreground/background colors, error correction, dot/corner style,
  and a quiet zone of at least four modules.
- Accept an optional raster center logo in JPEG, PNG, or WebP only and process
  it entirely in the browser.
- Show deterministic contrast and logo-coverage warnings as heuristics, never
  guarantees.
- Export PNG and restricted SVG without an account or watermark.
- Keep payloads, logos, previews, and exports in browser memory only.

## 3. Explicit non-goals

- AVIF or SVG logo input.
- Analytics, telemetry, third-party scripts, storage, Supabase, Cloudflare R2,
  dynamic destinations, server generation, accounts, saved templates, batch
  CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Any promise or guarantee of scanability.

## 4. Routes

- `/` — complete static QR generator
- `/privacy` — local payload/logo processing disclosure
- `/terms` — acceptable use and qualified scan-compatibility limitations

## 5. Technical boundaries

- **Application:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **Runtime:** The generator is 100% browser-local. Tool routes load only
  same-origin bundled assets and make no analytics, telemetry, third-party,
  API, storage, or other runtime network requests.
- **Persistence:** No database, auth, object storage, cookies, local storage, or
  server persistence is required for the MVP.
- **Hosting:** Netlify serves the application; QR serialization, image
  processing, preview, and export remain client-side.
- **Dependencies:** use package managers to install current stable releases; never invent versions.
- **Environment:** the MVP requires no runtime environment variables or service
  credentials.

## 6. Serializer source of truth

Normalize every user-provided Unicode string to NFC before serializer-specific
validation, canonicalization, and escaping.

- **URL** — require an explicit scheme, allow only `https:` and `http:`, and
  emit the canonical serialization from the browser's WHATWG `URL` parser.
- **Text** — encode normalized plain text as UTF-8.
- **Email** — RFC 6068 `mailto:` with UTF-8 percent-encoding where required.
- **Phone** — RFC 3966 `tel:`; prefer global numbers and require
  `phone-context` for local numbers.
- **SMS** — RFC 5724 `sms:`; recipients follow RFC 3966 and an optional body is
  UTF-8 percent-encoded.
- **Wi-Fi** — the documented de-facto ZXing `WIFI:` dialect, explicitly not an
  RFC. Escape literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`,
  and `\:`; emit applicable fields deterministically in `T`, `S`, `P`, `H`
  order and terminate with `;;`.
- **vCard 4.0** — RFC 6350 UTF-8 with CRLF line endings, required value
  escaping, and folding at no more than 75 octets without splitting a UTF-8
  sequence; prefix each continuation line with one space.

## 7. Delivery phases

### Phase 0 — foundation and trust-boundary gate

1. Scaffold Next.js with strict TypeScript, Tailwind, ESLint, and local test
   tooling; create a package manifest and committed lockfile.
2. Implement portfolio-aligned tokens, shared layout, responsive footer, metadata, sitemap, and robots rules.
3. Implement the typed serializer contract independently of the feature UI and
   prove it with golden and round-trip tests.
4. Implement signature-validated, byte/dimension/pixel-bounded JPEG/PNG/WebP
   logo decode and re-encode primitives. Reject AVIF, SVG, malformed,
   mismatched, and oversized inputs.
5. Implement a safe SVG export model that can contain only generated QR
   geometry and embedded re-encoded raster data; test that scripts, event
   handlers, external references, `foreignObject`, and user markup cannot
   enter the output.
6. Add deterministic warning calculations, enforce a minimum four-module quiet
   zone, and label warning results as heuristics.
7. Add privacy-boundary tests for tool routes and record exact installed
   versions and commands in `docs/CURRENT-STATE.md`.

`START-PROMPT.md` authorizes Phase 0 only. Do not begin Phase 1 until the
serializer and security decisions above are implemented, their tests pass, and
the evidence is recorded.

### Phase 1 — vertical MVP

1. Implement one complete happy path from input to result.
2. Add validation, errors, cancellation/retry where relevant, and loading states.
3. Complete the generator UI while preserving the tested trust boundaries.
4. Verify privacy claims using automated interception and browser network
   inspection.

### Phase 2 — hardening

1. Complete the approved MVP scope.
2. Run accessibility, responsive, security, independent decode, and
   failure-path tests.
3. Deploy a Netlify preview and verify headers/metadata.
4. Run representative physical phone and print checks.
5. Update docs with evidence; do not mark unimplemented features complete.

### Phase 3 — production release

1. Verify a Netlify mechanism that promotes the exact already-built and tested
   immutable artifact without rebuilding; release automation remains blocked
   until this is proven.
2. Configure `https://qr.alexjungean.com` and DNS only with explicit user
   authorization.
3. Run the release checklist and a real production smoke test.

## 8. Security/privacy requirements

- Treat imported logos as untrusted. Validate file signatures before locally
  decoding; enforce byte, dimension, and total-pixel bounds; then re-encode.
- Accept JPEG, PNG, and WebP only. Reject SVG and AVIF input regardless of file
  extension or declared media type.
- Never parse or inject user-provided SVG/HTML markup.
- Escape displayed payload text, bound all payload fields, generate exports
  locally, and revoke temporary object URLs.
- Tool routes use same-origin bundled assets only and contain no analytics,
  telemetry, third-party scripts, logging, uploads, or runtime network egress.

## 9. Definition of done

- Every canonical serializer above matches its documented standard/dialect and
  NFC normalization rule.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Golden tests cover URL scheme/canonicalization; RFC 6068, RFC 3966, and RFC
  5724 URI encoding; all five ZXing Wi-Fi escapes; and RFC 6350 UTF-8, CRLF,
  escaping, and octet-safe folding.
- The quiet zone never falls below four modules. Contrast and logo-coverage
  warnings are deterministic, visible, and clearly described as heuristics.
- Logo signature/bounds/re-encoding and SVG-output restrictions have hostile
  input tests.
- Payload and logo data remain browser-local with no tool-route network egress.
- Independent decoders read representative exported payloads, and
  representative physical phone/print checks pass. Neither gate is described
  as a scan guarantee.

Additional release requirements:

- `npm run lint`, `npm run typecheck`, tests, and production build all pass.
- WCAG 2.2 AA basics: keyboard workflow, visible focus, labels, contrast, and reduced motion.
- Every public page includes the exact footer attribution from `docs/FOOTER-REQUIREMENT.md`.
- No secrets, generated output, user files, or local environment values are committed.
- CI remains intentionally absent until the activation gates in
  `docs/CI-CD-IMPLEMENTATION-GUIDE.md` are satisfied.

## 10. First-page interaction contract

- `/` defaults to URL mode and focuses its URL field. A valid typed/pasted
  value produces a debounced live preview without a Generate click.
- The payload-type selector remains compact and accessible so URL, Text,
  Email, Phone, SMS, Wi-Fi, and vCard can be changed directly.
- Default design is high contrast: `#181818` foreground, `#FFFFFF`
  background, square modules/corners, and a four-module quiet zone.
- Error correction starts at `M` without a logo. Adding a logo raises the
  proposed setting to `H` with an explicit visible notice; decode/physical
  evidence remains the release gate.
- **Download PNG** uses a 1024×1024 proposed default. SVG and alternate
  resolution are available from the export control.
- **Customize** is closed by default and opens color, module/corner style,
  and logo controls. Expert error-correction/quiet-zone controls remain
  secondary and cannot reduce the quiet zone below four modules.

See `docs/UX-AND-INTERACTION.md` for invalid-state, mobile, keyboard, reset,
warning, and performance behavior.

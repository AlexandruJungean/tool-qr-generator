# Testing and quality

## Current status

Local quality scripts are runnable. Phase 0–2 unit, independent-decode, axe,
keyboard, responsive, failure-path, payload-type, export-download, and
Chromium/Firefox privacy tests are recorded in `docs/CURRENT-STATE.md`, along
with local lockfile and `.next` hashes. CI is intentionally absent. The
physical-check procedure is in `docs/PHYSICAL-CHECKS.md` and has not been run.

## Phase 0 script contract

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "build": "next build"
  }
}
```

Install current stable tools through npm; the snippet defines command names, not versions.

## Canonical serializer matrix

Every user-provided string is normalized to NFC before
serializer-specific validation, canonicalization, and escaping. Golden and
negative tests cover:

- **URL** — an explicit scheme is required; only `https:` and `http:` pass;
  canonical WHATWG `URL` serialization is exact; unsupported, obfuscated,
  malformed, and control-character cases fail.
- **Text** — normalized UTF-8 content is preserved exactly.
- **Email** — RFC 6068 `mailto:` recipient, subject, and body encoding.
- **Phone** — RFC 3966 `tel:` global form and local form with required
  `phone-context`.
- **SMS** — RFC 5724 `sms:` recipient syntax and optional percent-encoded UTF-8
  body.
- **Wi-Fi** — the de-facto ZXing `WIFI:` dialect, explicitly not an RFC.
  Fixtures separately exercise literal `\`, `;`, `,`, `"`, and `:` escaping as
  `\\`, `\;`, `\,`, `\"`, and `\:`, deterministic `T`, `S`, `P`, `H` order,
  optional fields, and terminal `;;`.
- **vCard 4.0** — RFC 6350 `BEGIN`/`VERSION:4.0`/`END` framing, UTF-8, CRLF
  including the final line ending, property-aware backslash/comma/newline/
  semicolon escaping, and folding at no more than 75 octets with one-space
  continuation and no split UTF-8 sequence.

Use composed/decomposed Unicode pairs, non-ASCII multi-byte boundary cases,
empty values, size limits, delimiters, percent signs, CR/LF, and bidi/control
characters where relevant.

## Logo and export security matrix

- Accept valid JPEG, PNG, and WebP signatures only.
- Reject extension/media-type spoofing, malformed/truncated files,
  multi-format/polyglot cases, AVIF, SVG, and every unsupported format.
- Enforce byte bounds before decode and width, height, and total-pixel bounds
  before rendering.
- Prove accepted files are locally decoded and re-encoded and source metadata
  and untrusted original bytes are not copied into output.
- Prove preview, PNG, and SVG encode the same normalized payload and selected
  style.
- Parse generated SVG independently and allow only generated QR geometry plus
  embedded re-encoded raster data.
- Fail on scripts, event handlers, external references, `foreignObject`, user
  markup, uploaded SVG content, or an unexpected element/attribute.
- Revoke temporary object URLs and release large buffers.

## Warning and scan-compatibility matrix

- A quiet zone below four modules is impossible in models, controls, previews,
  and exports.
- Contrast and logo-coverage warning thresholds are deterministic, boundary
  tested, and versioned with their fixtures.
- Warning copy identifies the result as a heuristic and never claims certain
  success or failure.
- An independent decoder—not the encoder under test—recovers representative
  URL, Text, Email, Phone, SMS, Wi-Fi, and vCard 4.0 payloads from PNG and SVG.
- Representative physical phones and print outputs pass a documented manual
  matrix before release.

Independent decode and physical checks are release gates, not universal scan
guarantees.

## Privacy and network matrix

- Tool routes load only same-origin bundled document, script, style, font, and
  image assets.
- Browser interception fails every analytics, telemetry, error-reporting,
  third-party-script, API, upload, storage, beacon, WebSocket, EventSource, or
  other runtime request.
- Assert that payloads, logo bytes, derived fingerprints/metadata, previews,
  and exports never appear in URLs, headers, bodies, beacons, console output,
  or logs.
- Assert reset/navigation releases in-memory data as designed and no cookie,
  local/session storage, or IndexedDB persistence is introduced.

## Test layers

- Unit: normalizers, serializers, validators, limits, warning calculations,
  geometry, and safe SVG model/serialization.
- Integration: local image decode/re-encode, encoder/independent decoder, and
  PNG/SVG parity with safe fixtures.
- Component: inputs, exact errors, warning copy, keyboard flow, result state,
  and footer contract.
- E2E: representative happy/failure paths, browser memory behavior, and strict
  network interception.

## Release checks

- Chromium, Firefox, and WebKit coverage for browser-dependent features.
- Mobile viewport and keyboard-only workflow.
- Automated accessibility scan plus manual focus/order review.
- No unexpected console errors, hydration errors, or failed network calls.
- Build once, run automated checks against that exact immutable artifact, and
  retain its identity through preview and production promotion.
- Do not automate production until a verified Netlify mechanism promotes the
  exact tested artifact without rebuilding.
- Security headers and indexing directives match route sensitivity.
- Footer link contract passes.
- Independent decoder and representative physical phone/print gates pass.

## First-page efficiency acceptance suite

- URL input is the first useful focus and remains visible above the fold on
  360×800 and 1366×768 viewports.
- Pasting a valid explicit HTTP(S) URL creates one debounced preview without
  a Generate click or network request.
- Invalid input never exports the last valid payload as if it were current.
- Customize is closed initially, keyboard operable, and preserves preview.
- Proposed default design/EC/export settings pass independent decoder tests;
  logo insertion surfaces the `H` change and heuristic warning.
- Payload-type switching, Wi-Fi/vCard progressive fields, reset, PNG/SVG
  export, and the mobile sticky export action are keyboard/screen-reader tested.
- Rapid input proves stale encode jobs cannot win.

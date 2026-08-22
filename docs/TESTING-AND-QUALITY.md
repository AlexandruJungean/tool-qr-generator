# Testing and quality

Local scripts: `npm run lint`, `npm run typecheck`, `npm test`,
`npm run test:e2e`, `npm run build`. CI is intentionally absent. Recorded
results and artifact hashes are in [STATUS.md](STATUS.md). The physical-check
procedure is in [PHYSICAL-CHECKS.md](PHYSICAL-CHECKS.md) and has not been run.

Serializer rules under test are in [PRODUCT-SPEC.md](PRODUCT-SPEC.md).

## Serializer matrix

Golden and negative tests cover every serializer after NFC normalization,
including composed/decomposed Unicode pairs, non-ASCII multi-byte boundary
cases, empty values, size limits, delimiters, percent signs, CR/LF, and
bidi/control characters where relevant.

- **URL** — unsupported, obfuscated, malformed, and control-character cases
  fail; canonical WHATWG serialization is exact.
- **Wi-Fi** — fixtures separately exercise each of the five required escapes,
  optional fields, field order, and terminal `;;`.
- **vCard 4.0** — `BEGIN` / `VERSION:4.0` / `END` framing, CRLF including the
  final line ending, property-aware escaping, and octet-safe folding.

## Logo and export security matrix

- Accept valid JPEG, PNG, and WebP signatures only.
- Reject extension/media-type spoofing, malformed/truncated files,
  multi-format/polyglot cases, AVIF, SVG, and every unsupported format.
- Enforce the limits in `src/lib/images/limits.ts`.
- Prove accepted files are locally decoded and re-encoded and that source
  metadata and untrusted original bytes are not copied into output.
- Prove preview, PNG, and SVG encode the same normalized payload and selected
  style.
- Parse generated SVG independently and allow only generated QR geometry plus
  embedded re-encoded raster data.
- Fail on scripts, event handlers, external references, `foreignObject`, user
  markup, uploaded SVG content, or an unexpected element/attribute.
- Revoke temporary object URLs and release large buffers.

## Warning and scan-compatibility matrix

- A quiet zone below four modules is allowed and raises a versioned warning
  heuristic in models, controls, previews, and exports.
- Contrast, logo-coverage, and transparent-background warning thresholds are
  deterministic, boundary tested, and versioned with their fixtures. Copy
  never claims certain success or failure.
- An independent decoder—not the encoder under test—recovers representative
  payloads for every type from PNG and SVG.
- Representative physical phones and print outputs pass the documented manual
  matrix before release.

Independent decode and physical checks are release gates, not universal scan
guarantees.

## Privacy and network matrix

- Tool routes load only same-origin bundled document, script, style, font, and
  image assets.
- Browser interception fails every analytics, telemetry, error-reporting,
  third-party-script, API, upload, storage, beacon, WebSocket, EventSource, or
  other runtime request.
- Payloads, logo bytes, derived fingerprints/metadata, previews, and exports
  never appear in URLs, headers, bodies, beacons, console output, or logs.
- Reset/navigation releases in-memory data as designed. No cookie,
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
- Security headers and indexing directives match route sensitivity.
- Footer link contract passes.

## First-page efficiency suite

- URL input is the first useful focus and remains visible above the fold on
  360×800 and 1366×768 viewports.
- Pasting a valid explicit HTTP(S) URL creates one debounced preview without a
  Generate click or network request.
- Invalid input never exports the last valid payload as if it were current.
- Customize is closed initially, keyboard operable, and preserves preview.
- Proposed default design/EC/export settings pass independent decoder tests;
  logo insertion surfaces the `H` change and heuristic warning.
- Payload-type switching, Wi-Fi/vCard progressive fields, reset, PNG/SVG
  export, and the mobile sticky export action are keyboard/screen-reader tested.
- Rapid input proves stale encode jobs cannot win.

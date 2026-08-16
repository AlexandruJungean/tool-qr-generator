# Architecture

## Runtime boundary

The generator route is 100% browser-local. Its document, scripts, styles,
fonts, and other assets are bundled and served from the same origin. After
those assets load, QR work causes no request to an API, analytics/telemetry
collector, third-party script, storage service, image service, or server-side
generator.

Payloads, logos, previews, and exports live in ephemeral browser memory. The MVP
does not use cookies, local/session storage, IndexedDB, a database, auth, object
storage, Supabase, or Cloudflare R2.

## Browser flow

```text
NFC-normalized form data
-> typed payload serializer
-> QR encoder
-> deterministic quiet-zone/contrast/logo-coverage evaluation
-> generated QR geometry

Optional JPEG/PNG/WebP logo bytes
-> signature and byte-bound validation
-> local metadata decode and dimension/pixel-bound validation
-> local raster decode
-> local re-encode
-> embedded raster data

Generated QR geometry + optional re-encoded raster
-> style compositor
-> canvas/SVG preview
-> local PNG or SVG export

Nothing is persisted, uploaded, or sent over the network.
```

The implementation may use a bundled same-origin Web Worker for expensive
processing; it must not load worker code or dependencies from another origin.

## Serializer modules

All user-provided strings are normalized to NFC before validation,
canonicalization, and escaping. Presentation controls must not construct
payload strings directly.

- **URL** — explicit `https:`/`http:` allowlist plus canonical WHATWG `URL`
  serialization.
- **Text** — normalized UTF-8 plain text.
- **Email** — RFC 6068 `mailto:`.
- **Phone** — RFC 3966 `tel:`.
- **SMS** — RFC 5724 `sms:`.
- **Wi-Fi** — de-facto ZXing `WIFI:` (not an RFC), escaping literal `\`, `;`,
  `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`, and `\:`, with deterministic
  `T`, `S`, `P`, `H` field order and terminal `;;`.
- **vCard 4.0** — RFC 6350 UTF-8, CRLF, grammar-aware value escaping, and
  folding at no more than 75 octets without splitting a UTF-8 sequence.

Each serializer is a pure typed module with golden fixtures and no DOM,
storage, or network dependency.

## Logo and SVG boundaries

- Accept only signature-validated JPEG, PNG, and WebP.
- Enforce byte limits before decode and width, height, and total-pixel limits
  from locally decoded metadata before rendering.
- Re-encode accepted raster input locally; never preserve arbitrary source
  metadata or byte streams in an export.
- Reject AVIF, SVG, malformed, mismatched, and oversized input.
- Build SVG output from generated QR geometry and embedded re-encoded raster
  data only. Do not parse, interpolate, or inject user markup.
- Prohibit scripts, event handlers, external references, `foreignObject`, and
  every user-controlled SVG element or attribute.

## Compatibility evaluation

- Rendering enforces at least four modules of quiet zone.
- Contrast and logo-coverage calculations are deterministic and versioned with
  their tests.
- Their warnings are heuristics and never claim guaranteed scan success or
  failure.
- Independent decode tests validate representative output separately from the
  encoder. Physical phone/print checks remain release gates.

## Repository target

```text
src/
  app/              # routes and metadata; no QR server endpoint
  components/       # accessible reusable UI
  features/         # product-specific UI + domain orchestration
  lib/
    qr/              # pure serializers, encoding, geometry, warnings
    images/          # bounded raster validation/decode/re-encode
    export/          # PNG and restricted SVG output
  types/            # stable shared types only
tests/              # serializer, security, decode, browser-boundary tests
public/
  fonts/            # licensed/self-hosted Clash Display + Inter assets
```

Adapt the structure to the actual scaffold; do not add empty abstraction layers.

## Engineering rules

- No server endpoint, external-service adapter, environment credential, or
  persistence layer is needed for the MVP.
- User-provided content is untrusted at every boundary.
- Resource limits are centralized, documented, and covered by boundary tests.
- Object URLs and large buffers are revoked/released promptly.
- Tool-route network tests fail closed on any request other than initial
  same-origin bundled assets.
- No shared service across the five tools until two implemented products prove the same stable need.

Analytics, telemetry, storage, Supabase, R2, dynamic destinations, server
generation, AVIF/SVG input, and remote font/script/CDN assets are outside the
MVP architecture.

## Interaction performance boundary

Serializer modules remain independent of React controls. URL/text input is
debounced before encoding so keystrokes do not queue unbounded work. A stale
encode result may never replace a newer payload. The default serializer and
preview load with the tool; logo decoding and customization/export helpers
may load only when their controls are opened.

The URL fragment, payload, logo, preview, and exports stay local. Changing
type clears incompatible fields according to the UX contract, revokes logo/
export object URLs when discarded, and never triggers a network request.

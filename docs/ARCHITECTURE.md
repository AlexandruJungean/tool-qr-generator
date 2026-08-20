# Architecture

## Runtime boundary

The generator route is 100% browser-local. Its document, scripts, styles,
fonts, and other assets are bundled and served from the same origin. After
those assets load, QR work causes no request to an API, analytics/telemetry
collector, third-party script, storage service, image service, or server-side
generator.

Payloads, logos, previews, and exports live in ephemeral browser memory. The
MVP does not use cookies, local/session storage, IndexedDB, a database, auth,
object storage, Supabase, or Cloudflare R2.

## Browser flow

```text
NFC-normalized form data
-> typed payload serializer
-> QR encoder
-> deterministic quiet-zone/contrast/logo-coverage evaluation
-> generated QR geometry

Optional JPEG, PNG, or WebP logo bytes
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

A bundled same-origin Web Worker may be used for expensive processing. It must
not load worker code or dependencies from another origin.

Serializer rules are in [PRODUCT-SPEC.md](PRODUCT-SPEC.md). Each serializer is
a pure typed module with golden fixtures and no DOM, storage, or network
dependency. Presentation controls must not construct payload strings directly.

## Repository layout

```text
src/
  app/              # routes and metadata; no QR server endpoint
  components/       # accessible reusable UI
  features/         # product-specific UI + domain orchestration
  lib/
    qr/             # pure serializers, encoding, geometry, warnings
    images/         # bounded raster validation/decode/re-encode
    export/         # PNG and restricted SVG output
  types/            # stable shared types only
tests/              # serializer, security, decode, browser-boundary tests
public/
  fonts/            # licensed/self-hosted Clash Display + Inter assets
```

Do not add empty abstraction layers or a shared service across tools until two
implemented products prove the same stable need.

## Engineering rules

- No server endpoint, external-service adapter, environment credential, or
  persistence layer is needed for the MVP.
- User-provided content is untrusted at every boundary.
- Resource limits are centralized in `src/lib/images/limits.ts` and covered by
  boundary tests.
- Object URLs and large buffers are revoked/released promptly.
- Tool-route network tests fail closed on any request other than initial
  same-origin bundled assets.

## Interaction performance

Serializer modules remain independent of React controls. URL/text input is
debounced before encoding so keystrokes do not queue unbounded work. A stale
encode result may never replace a newer payload. The default serializer and
preview load with the tool; logo decoding and customization/export helpers may
load only when their controls are opened.

Changing payload type clears incompatible fields, revokes discarded logo/export
object URLs, and never triggers a network request.

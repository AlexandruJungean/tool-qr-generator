# Security and privacy

## Privacy invariant

The generator is 100% browser-local. Tool routes load same-origin bundled
assets only and include no analytics, telemetry, error-reporting SDK,
third-party script, remote font, CDN asset, upload, storage call, runtime API
call, or server-side QR generation. QR payloads, logo bytes, derived metadata,
previews, and exports must never leave browser memory.

Initial navigation and same-origin bundled-asset requests are the only expected
network activity. Automated browser tests fail on every other request and on
payload-derived data appearing in a URL, header, body, beacon, log, or report.

## Threat model

Protect against:

- accidental disclosure through URLs, referrers, logs, analytics/telemetry,
  network requests, image metadata, or generated files;
- malformed, spoofed, polyglot, decompression-bomb, and resource-exhaustion
  inputs;
- URI injection, ambiguous serializer output, and Unicode-equivalence errors;
- executable or externally referencing SVG output;
- misleading privacy/security claims.

The application cannot protect a user from a compromised device, malicious browser
extension, recipient screenshots, or a link voluntarily forwarded to another person.

## Serializer controls

Normalize every user-provided Unicode string to NFC before validation,
canonicalization, and escaping.

- **URL** requires an explicit scheme, permits only `https:` and `http:`, and
  emits the canonical serialization from the browser's WHATWG `URL` parser.
- **Text** emits normalized UTF-8 text.
- **Email** emits RFC 6068 `mailto:`.
- **Phone** emits RFC 3966 `tel:`.
- **SMS** emits RFC 5724 `sms:`.
- **Wi-Fi** uses the documented de-facto ZXing `WIFI:` dialect, not an RFC.
  Escape literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`, and
  `\:`; use deterministic `T`, `S`, `P`, `H` field order and terminal `;;`.
- **vCard 4.0** emits RFC 6350 UTF-8 with CRLF lines, grammar-aware escaping,
  and folding at no more than 75 octets without splitting a UTF-8 sequence.

Serializers receive structured fields and return strings; they never accept
prebuilt markup or execute a URI.

## Logo input controls

- Accept only JPEG, PNG, and WebP.
- Verify magic bytes and parsed structure independently of the filename,
  extension, and declared media type.
- Enforce a documented byte limit before decode and documented width, height,
  and total-pixel limits before rendering.
- Decode in the browser and re-encode to a controlled raster output. Strip
  source metadata and never embed untrusted original bytes.
- Reject AVIF, SVG, malformed, truncated, signature/type-mismatched,
  multi-format/polyglot, and oversized input.
- Release image buffers and revoke temporary object URLs when no longer needed.

The numeric limits must be centralized and documented when implementation
begins. They are not claims until tests prove enforcement.

## Export controls

- Generate PNG and SVG locally.
- SVG is produced from a closed internal model containing only generated QR
  geometry and optional embedded re-encoded raster data.
- SVG output must contain no `script`, event-handler attribute,
  `foreignObject`, external URL/reference, imported element/attribute, user
  markup, or uploaded SVG content.
- Serialize user-visible text as text, never through raw HTML/SVG insertion.
- Use intended download media types and filenames; revoke object URLs.

## Scan-compatibility claims

- Enforce at least four modules of quiet zone.
- Contrast and logo-coverage warnings use deterministic tested calculations.
- Warnings are explicitly labeled as heuristics, not success/failure
  guarantees.
- Independent decode tests and representative physical device/print checks are
  release gates. Passing them does not guarantee all future scans.

## Data, services, and configuration

The MVP has no analytics, telemetry, logging sink, runtime environment
variables, secrets, database, auth, object storage, Supabase, Cloudflare R2,
dynamic destinations, or server-generation service. Do not provision or add
configuration placeholders for them.

AVIF/SVG logo input and every remote processing path are outside the MVP.

## Release gate

Do not publish a privacy, security, compatibility, or format-support claim until
tests provide evidence for it. Required evidence includes serializer goldens,
hostile image/SVG tests, network interception, independent decode tests, and
representative physical device/print checks. None is a universal scan
guarantee.

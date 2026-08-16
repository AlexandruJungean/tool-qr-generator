# Roadmap

## Now — documentation/configuration foundation

- [x] Private GitHub repository `AlexandruJungean/tool-qr-generator`
- [x] WSL folder `~/projects/tool-qr-generator`
- [x] SSH `origin`
- [x] Product, architecture, security, branding, SEO, testing, and deployment plans
- [x] Canonical URL, Text, Email, Phone, SMS, Wi-Fi, and vCard 4.0 serializer
      standards documented
- [x] Browser-local, logo-input, SVG-output, quiet-zone, warning, and release
      boundaries documented
- [x] Phase-0-only `START-PROMPT.md`
- [x] Comment-only, intentionally non-runnable `netlify.toml`
- [x] CI intentionally absent; no `.github` directory

## Next — Phase 0 trust-boundary gate

- [ ] Add the Next.js/TypeScript/Tailwind scaffold, package manifest, lockfile,
      and local quality scripts.
- [ ] Implement NFC normalization and the seven canonical serializers:
      URL (`https:`/`http:` allowlist plus canonicalization), Text, RFC 6068
      Email, RFC 3966 Phone, RFC 5724 SMS, de-facto ZXing Wi-Fi, and RFC 6350
      vCard 4.0.
- [ ] Implement all five ZXing Wi-Fi escapes and RFC 6350 UTF-8, CRLF,
      escaping, and octet-safe folding.
- [ ] Implement signature-validated, byte/dimension/pixel-bounded local
      JPEG/PNG/WebP decode and re-encode; reject AVIF and SVG input.
- [ ] Restrict generated SVG to QR geometry and embedded re-encoded raster data.
- [ ] Enforce a quiet zone of at least four modules and implement deterministic
      contrast/logo-coverage warning heuristics.
- [ ] Prove that tool routes use same-origin bundled assets only with no
      analytics, telemetry, third-party scripts, or runtime network egress.
- [ ] Pass all Phase 0 tests, lint, typecheck, and production build and record
      the evidence.

Do not begin the full MVP until every Phase 0 item above passes.

## Then — browser-local MVP

- [ ] Build the generator UI for URL, Text, Email, Phone, SMS, Wi-Fi, and
      vCard 4.0.
- [ ] Update the preview immediately as content or style changes.
- [ ] Configure colors, error correction, dot/corner style, and the enforced
      quiet zone.
- [ ] Add optional locally processed JPEG/PNG/WebP center logos.
- [ ] Export PNG and restricted SVG without an account or watermark.
- [ ] Keep all user data and generated output in browser memory.

## Release gates

- [ ] Independent decoders recover every representative payload from PNG and
      SVG exports.
- [ ] Representative physical phones and print outputs pass documented checks.
- [ ] Accessibility, responsive, hostile-input, privacy, and browser matrices
      pass.
- [ ] Build once, test the exact immutable artifact, and record its identity.
- [ ] Verify a current Netlify mechanism can promote that exact tested artifact
      without rebuilding; automation remains blocked until this is proven.
- [ ] Validate a Netlify preview, then configure production DNS/TLS only with
      explicit approval.

Warnings, decoder results, and physical checks reduce known compatibility risk;
none guarantees a scan.

## Outside the MVP

- AVIF/SVG logo input, analytics, telemetry, storage, Supabase, Cloudflare R2,
  dynamic destinations, server generation, accounts, saved templates, batch
  CSV, API access, and PDF export.

## Interaction-efficiency gates

- [x] Document URL-first live generation and progressive customization.
- [ ] Validate proposed default colors, error correction, logo behavior, and
  1024×1024 export through decoder/physical gates.
- [ ] Prove above-fold input, debounce/stale-job handling, mobile export,
  keyboard flow, and customization disclosure.

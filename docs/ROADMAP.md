# Roadmap

## Done — Phase 0 trust-boundary gate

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
- [x] Next.js/TypeScript/Tailwind scaffold, package manifest, lockfile, and
      local quality scripts
- [x] NFC normalization and the seven canonical serializers
- [x] All five ZXing Wi-Fi escapes and RFC 6350 UTF-8, CRLF, escaping, and
      octet-safe folding
- [x] Signature-validated, byte/dimension/pixel-bounded local JPEG/PNG/WebP
      decode and re-encode; AVIF and SVG input rejected
- [x] Generated SVG restricted to QR geometry and embedded re-encoded raster
      data
- [x] Quiet zone of at least four modules and deterministic contrast /
      logo-coverage warning heuristics
- [x] Tool-route same-origin / no-egress proof on Chromium and Firefox
- [x] Phase 0 lint, typecheck, unit tests, and production build passed and
      recorded in `docs/CURRENT-STATE.md`

## Done — Phase 1 vertical MVP

- [x] Build the generator UI for URL, Text, Email, Phone, SMS, Wi-Fi, and
      vCard 4.0.
- [x] Update the preview immediately as content or style changes.
- [x] Configure colors, error correction, dot/corner style, and the enforced
      quiet zone.
- [x] Add optional locally processed JPEG/PNG/WebP center logos.
- [x] Export PNG and restricted SVG without an account or watermark.
- [x] Keep all user data and generated output in browser memory.
- [x] Re-run privacy interception against the working generator on Chromium
      and Firefox, including after typing a payload.

## Done — Phase 2 local hardening

- [x] Independent decoders recover every representative payload from PNG and
      SVG exports (jsQR; not a scan guarantee).
- [x] Accessibility, responsive, hostile-input, and Chromium/Firefox matrices
      for the implemented UI.
- [x] Security headers on tool routes, with no report collector.

## Done — release-prep content and local artifact identity

- [x] FAQ, JSON-LD, `llms.txt`, and a static OG image with no user data.
- [x] UI coverage for every payload type, PNG/SVG download recovery, and
      logo → `H` notice.
- [x] Physical-check runbook (`docs/PHYSICAL-CHECKS.md`).
- [x] Build once, run the local suite against that `.next`, and record
      lockfile / artifact hashes in `docs/CURRENT-STATE.md`.

## Next — remaining Phase 2 / release work

- [ ] Re-run privacy interception on WebKit once host libraries are installed.
- [ ] Representative physical phones and print outputs pass documented checks.
- [ ] Deploy a Netlify preview and verify headers/metadata only with explicit
      approval.
- [ ] Complete the remaining manual accessibility review beyond automated axe
      and the keyboard happy path.

## Release gates

- [x] Independent decoders recover every representative payload from PNG and
      SVG exports.
- [ ] Representative physical phones and print outputs pass documented checks.
- [ ] Accessibility, responsive, hostile-input, privacy, and browser matrices
      pass, including WebKit.
- [x] Build once, test the exact immutable local artifact, and record its
      identity. Netlify deploy identity is still missing.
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
- [x] Prove above-fold input, debounce/stale-job handling, mobile export,
      first-focus URL, and customization disclosure.
- [x] Validate proposed default colors, error correction, logo behavior, and
      1024-class export through an independent decoder.
- [ ] Confirm those same defaults through physical phone/print checks.
- [ ] Complete the full keyboard and accessibility matrix.

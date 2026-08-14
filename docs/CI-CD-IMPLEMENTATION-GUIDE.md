# CI/CD implementation guide

## Current status: intentionally absent

Do not create `.github`, workflow files, Dependabot configuration, branch
checks, deploy hooks, or release automation yet. The current tree has no
application source, package manifest, lockfile, build, test configuration, or
test suite. `netlify.toml` is comment-only and intentionally non-runnable.

This guide defines activation gates only. It is not authorization to enable CI,
link Netlify, provision remote resources, deploy, commit, or push.

## Product invariants automation must preserve

- The generator is 100% browser-local.
- Tool routes load same-origin bundled assets only and have no analytics,
  telemetry, error-reporting SDK, third-party script, upload, storage call,
  runtime API call, server generation, or other network egress.
- Payloads, logos, previews, and exports remain in browser memory.
- The MVP has no environment credentials, Supabase, Cloudflare R2, storage,
  dynamic destinations, or server-side QR service.
- Logo input is signature-validated, bounded JPEG/PNG/WebP only; AVIF and SVG
  input are rejected; accepted images are locally decoded and re-encoded.
- Generated SVG contains only generated QR geometry and embedded re-encoded
  raster data, with no scripts, event handlers, external references,
  `foreignObject`, or user markup.
- The quiet zone is at least four modules. Contrast and logo-coverage warnings
  are deterministic heuristics, never scan guarantees.

## Serializer source of truth

Normalize every user-provided Unicode string to NFC before
serializer-specific validation, canonicalization, and escaping.

- **URL** — explicit scheme; only `https:` and `http:`; canonical browser
  WHATWG `URL` serialization.
- **Text** — normalized UTF-8 plain text.
- **Email** — RFC 6068 `mailto:` with required UTF-8 percent-encoding.
- **Phone** — RFC 3966 `tel:`; prefer global numbers and require
  `phone-context` for local numbers.
- **SMS** — RFC 5724 `sms:`; RFC 3966 recipients and an optional
  percent-encoded UTF-8 body.
- **Wi-Fi** — documented de-facto ZXing `WIFI:` dialect, explicitly not an RFC.
  Escape literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`, and
  `\:`; emit applicable fields deterministically in `T`, `S`, `P`, `H` order
  and terminate with `;;`.
- **vCard 4.0** — RFC 6350 UTF-8, CRLF, grammar-aware value escaping, and lines
  folded at no more than 75 octets without splitting a UTF-8 sequence; each
  continuation begins with one space.

## Automation activation gates

### Gate A — testable local application

- Next.js/TypeScript source exists.
- `package.json` and a committed npm lockfile exist and agree.
- The package metadata records the supported Node version.
- Locked install, lint, typecheck, unit/integration tests, browser tests,
  accessibility tests, and production build scripts exist.
- The current stable dependency set and any necessary install-script exception
  have been reviewed and documented.

### Gate B — implemented trust boundaries

- All seven canonical serializers and NFC normalization are implemented.
- Golden and negative fixtures cover URL allowlisting/canonicalization, RFC
  URI encoding, all five ZXing Wi-Fi escapes, and RFC 6350 UTF-8/CRLF/
  escaping/octet-safe folding.
- JPEG/PNG/WebP signature, byte, width, height, total-pixel, local decode, and
  re-encode controls are implemented and tested.
- AVIF, SVG, malformed, mismatched, polyglot, and oversized image inputs are
  rejected by tests.
- Generated SVG is independently parsed and prohibited elements, attributes,
  markup, and external references fail tests.
- The four-module quiet-zone minimum and deterministic contrast/logo-coverage
  thresholds have boundary tests and heuristic-only copy checks.
- An independent decoder recovers representative payloads from PNG and SVG.
- Browser interception proves the tool-route network boundary.

### Gate C — local evidence

- A clean locked install succeeds.
- Lint, typecheck, all tests, and production build pass locally.
- Chromium, Firefox, and WebKit cover browser-dependent behavior.
- Representative physical phone and print checks are recorded.
- A redacted current-tree secret scan passes.
- `docs/CURRENT-STATE.md` records exact versions, commands, results, known
  limitations, and the artifact path without exposing credential values.

None of these checks guarantees scan success in every environment.

### Gate D — verified Netlify artifact promotion

Before any deployment automation is written:

1. review current official Netlify and Next.js adapter documentation;
2. determine the actual immutable publish artifact—never assume `.next`;
3. build once and run all automated checks against that exact artifact;
4. deploy the same bytes to a non-production Netlify deploy without rebuilding;
5. record and compare the commit, lockfile digest, artifact digest, and Netlify
   deploy identity; and
6. rehearse promoting that exact tested deploy identity to production without
   rebuilding.

Automation remains blocked until step 6 is proven. Do not invent a CLI flag,
API endpoint, publish directory, or promotion sequence. A release command that
builds while publishing is prohibited.

## Future non-deploying CI

Only after Gates A through C pass may a reviewed pull request add non-deploying
CI. Start with minimal read permissions, locked installs, cancellation of
superseded runs, and observed check names before branch protection requires
them.

The future pipeline must run these logical checks:

- lint;
- typecheck;
- serializer/unit tests;
- image and SVG-output security tests;
- production build;
- independent decode and PNG/SVG parity tests;
- Chromium E2E on pull requests, with Firefox/WebKit at the protected-branch
  gate until all-browser pull-request coverage is practical;
- accessibility;
- strict tool-route network/privacy tests;
- dependency review, CodeQL, and redacted secret scanning.

Action releases must be verified against current official metadata at
activation and pinned to reviewed commit SHAs. Do not copy action major-version
guidance from this document. This project has no Python/uv workflow requirement.

## Required failure injection

Before making a status required, demonstrate on a test pull request that the
observed check fails for:

- lint and type errors;
- each serializer's malformed or noncanonical fixture;
- NFC, Wi-Fi escape, and vCard 4.0 CRLF/folding regressions;
- a spoofed/oversized image and an SVG/AVIF upload;
- prohibited generated-SVG content;
- PNG/SVG payload mismatch or independent decode failure;
- a quiet zone below four modules;
- incorrect warning thresholds or guarantee-like warning copy;
- payload/logo network egress or an unexpected third-party request;
- accessibility and browser failures; and
- manifest/lockfile drift or a secret-scan fixture.

Remove all intentional failures before merging.

## Future preview gate

After non-deploying CI is stable, a separate approved change may link a
dedicated Netlify site and enable previews. Production auto-publish must remain
disabled. Preview verification includes:

- exact artifact identity and no rebuild after tests;
- same-origin bundled assets only;
- every serializer and both export formats;
- hostile logo/SVG cases;
- security headers, metadata, indexing, footer, accessibility, mobile, and
  keyboard behavior;
- independent decoding; and
- no production credential or unused service configuration.

## Future production release design

The release design is build-once/test-the-exact-artifact:

1. select a reviewed commit on protected `main`;
2. perform one locked production build;
3. run the full automated matrix against the immutable output;
4. create a non-production Netlify deploy from those exact bytes without a
   build step;
5. verify commit, lockfile, artifact, and deploy identities;
6. pause for manual production approval;
7. promote that same deploy identity using the previously rehearsed Netlify
   mechanism, without rebuilding;
8. run production smoke and independent decode checks; and
9. record representative physical device/print results before release notes.

Do not create a production workflow until exact-artifact promotion and rollback
have both been verified manually. Production auto-publish from `main` remains
disabled.

Rollback republishes the last known-good immutable deploy identity without
rebuilding, then repeats production smoke, independent decode, and
representative physical checks.

## Secrets and external resources

Do not add environment placeholders or provision analytics, telemetry,
Supabase, R2, storage, dynamic destinations, server generation, or other remote
resources for the MVP. If Netlify credentials become necessary after all gates
and explicit approval, record names and scopes only; never record values.

Fork pull requests must receive no production credential. Default workflow
permissions stay read-only and are narrowed or expanded only for a documented
job requirement.

## Final guard

CI is intentionally absent now. Keep `.github` absent and `netlify.toml`
non-runnable until the application, package/lock, trust-boundary
implementation, tests, build, and local evidence exist. Keep deployment
automation absent until verified Netlify exact-artifact promotion exists.

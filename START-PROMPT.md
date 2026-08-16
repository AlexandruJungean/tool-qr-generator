# Prompt for a dedicated implementation conversation

Copy everything below the separator into a new Cursor conversation opened from
`~/projects/tool-qr-generator`.

---

You are implementing **QRMint (QR Generator)** in the private repository
`tool-qr-generator`, located at `~/projects/tool-qr-generator` in Ubuntu/WSL.

Goal: complete **Phase 0 only**. Establish and test the serializer and security
boundaries; do not build the complete generator UI or begin a deployment phase.

Before changing files, read in full:

1. `README.md`
2. `IMPLEMENTATION-PLAN.md`
3. every file under `docs/`

Treat them as the approved source of truth. Inspect and report pre-existing
changes before editing. If code and docs diverge, show the evidence and make the
smallest defensible correction; do not silently broaden the product.

Non-negotiable runtime contract:

- The generator is 100% browser-local and uses same-origin bundled assets only.
- Tool routes have no analytics, telemetry, third-party scripts, uploads,
  storage calls, server generation, runtime API calls, or other network egress.
- Payloads, logos, previews, and exports remain in browser memory only.
- Supabase, Cloudflare R2, storage, dynamic destinations, accounts, and server
  generation are outside the MVP.

Canonical serializer names and rules:

- Normalize every user-provided Unicode string to NFC before
  serializer-specific validation, canonicalization, and escaping.
- **URL** requires an explicit scheme, allows only `https:` and `http:`, and
  emits the canonical serialization from the browser's WHATWG `URL` parser.
- **Text** emits normalized plain text as UTF-8.
- **Email** emits an RFC 6068 `mailto:` URI with UTF-8 percent-encoding where
  required.
- **Phone** emits an RFC 3966 `tel:` URI; prefer global numbers and require
  `phone-context` for local numbers.
- **SMS** emits an RFC 5724 `sms:` URI; recipients follow RFC 3966 and the
  optional body is UTF-8 percent-encoded.
- **Wi-Fi** emits the documented de-facto ZXing `WIFI:` dialect, not an RFC.
  Escape literal `\`, `;`, `,`, `"`, and `:` as `\\`, `\;`, `\,`, `\"`, and
  `\:`; emit applicable fields deterministically in `T`, `S`, `P`, `H` order
  and terminate with `;;`.
- **vCard 4.0** emits RFC 6350 UTF-8 with CRLF line endings, required value
  escaping, and lines folded at no more than 75 octets without splitting a
  UTF-8 sequence; continuation lines begin with one space.

Logo and SVG boundary:

- Logo input is raster-only JPEG, PNG, or WebP.
- Validate the file signature independently of extension and declared media
  type; enforce documented byte, width, height, and total-pixel limits; decode
  locally; then re-encode before use.
- Reject AVIF, SVG, malformed, mismatched, and oversized input.
- Generated SVG may contain only QR geometry and embedded re-encoded raster
  data. It must contain no script, event handler, external reference,
  `foreignObject`, user markup, or uploaded SVG content.

Scan-compatibility contract:

- Enforce a quiet zone of at least four modules.
- Contrast and logo-coverage warnings are deterministic heuristics, not proof
  of success or failure.
- Never promise scanability. Independent decode tests and representative
  physical device/print checks remain later release gates.

Phase 0 authorized work:

1. Scaffold the local Next.js App Router + React + strict TypeScript + Tailwind
   foundation using current stable npm dependencies. Create `package-lock.json`
   and verify it matches `package.json`; do not stage, commit, or push it
   without explicit user authorization.
2. Add local lint, typecheck, unit/integration test, browser-test, and production
   build scripts. Do not add CI or workflow files.
3. Implement typed serializers independently of presentation controls and add
   golden tests for every rule above, including NFC normalization and hostile
   inputs.
4. Implement the signature/bounds/decode/re-encode logo boundary and hostile
   input tests.
5. Implement the restricted SVG output model and tests proving prohibited
   content cannot enter generated output.
6. Implement and test the minimum quiet zone plus deterministic contrast and
   logo-coverage calculations.
7. Add a minimal testable tool-route boundary sufficient to prove that only
   same-origin bundled assets load and no runtime network egress occurs; do not
   proceed to the full generator experience.
8. Run every available local check and production build, then update
   `docs/CURRENT-STATE.md` and `docs/ROADMAP.md` with exact evidence and the
   remaining Phase 1 gate.

Phase 0 exit gate:

- All serializer, Unicode, logo, SVG-output, warning, and privacy-boundary
  decisions are implemented rather than left as TODOs.
- Their tests, lint, typecheck, and production build pass.
- The evidence and exact installed versions are recorded.

Stop after that gate. Do not implement the full MVP UI, activate
`netlify.toml`, add `.github`, create CI/CD or deployment automation, link
Netlify, provision remote resources, alter DNS, deploy, commit, or push unless
the user gives a separate explicit instruction.

Branding that applies to any Phase 0 shell:

- Match alexjungean.com: backgrounds `#222222` / `#181818`, primary brand
  `#678b9e`, Clash Display headings, Inter body text, and restrained product
  accent `#F43F5E`.
- Use self-hosted same-origin font assets only.
- Be responsive and keyboard-accessible; target WCAG 2.2 AA.
- Every public page must satisfy `docs/FOOTER-REQUIREMENT.md`.

Do not add AVIF/SVG input, analytics, telemetry, storage, Supabase, R2, dynamic
destinations, server generation, premium features, payments, fake claims,
unimplemented SEO claims, or unrelated refactors. Do not commit secrets,
environment values, generated output, or user data.

At completion, summarize changed files, local commands and results,
privacy/security evidence, and blockers. Do not create a Git commit unless the
user explicitly asks for one in that conversation.

First-page efficiency contract to preserve while completing Phase 0:

- Phase 1 `/` will focus URL input, create a debounced live preview without a
  Generate click, and expose Download PNG as the primary action.
- Payload type remains directly changeable. Customize is closed by default
  and contains color/style/logo; expert correction/quiet-zone controls stay
  secondary and cannot reduce the four-module minimum.
- Treat `#181818`/`#FFFFFF`, `M` without logo, `H` with logo, and 1024×1024
  PNG as proposed defaults that must pass Phase 0/physical decode evidence,
  not guarantees.
- Do not build the complete Phase 1 UI in this prompt. Keep
  `docs/UX-AND-INTERACTION.md`, serializers, warnings, and tests consistent.

---

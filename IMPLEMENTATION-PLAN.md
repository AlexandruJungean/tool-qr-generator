# QRMint — implementation plan

**Repository:** `tool-qr-generator`
**Production domain:** `https://qr.alexjungean.com`
**Status:** approved plan; implementation not started
**Last updated:** 2026-08-09

## 1. Product decision

A customizable static QR generator with a fully local, account-free creation path.

Public tagline:

> Create a QR code you can trust to scan.

The product is independently implemented. Similar products may establish the
category, but their code, brand, copy, and interface are not implementation sources.

## 2. MVP scope

- Generate static QR payloads for URL, text, email, phone, SMS, Wi-Fi, and vCard.
- Update a large preview immediately as content or style changes.
- Configure foreground/background colors, error correction, dot/corner style, and quiet zone.
- Add an optional center logo and process it locally.
- Warn about low contrast, excessive logo coverage, or missing quiet zone.
- Export PNG and SVG without an account or watermark.
- Keep payloads and logos in browser memory only.

## 3. Explicit non-goals

- Dynamic redirects, scan analytics, accounts, saved templates, batch CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Guaranteeing scanability under every print, camera, damage, or lighting condition.

## 4. Routes

- `/` — complete static QR generator
- `/privacy` — local payload/logo processing disclosure
- `/terms` — acceptable use and no scanability guarantee

## 5. Technical boundaries

- **Application:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **Database/Auth:** Not required for static codes. Later, store dynamic destinations, ownership, and aggregate analytics with RLS.
- **Object storage:** Not required for the MVP. Later, store user-owned logos/templates privately when accounts exist.
- **Hosting:** Hosts the Next.js application; static QR generation stays client-side.
- **Dependencies:** use package managers to install current stable releases; never invent versions.
- **Secrets:** server-only keys must never use a `NEXT_PUBLIC_` prefix.
- **Supabase:** enable RLS for every exposed table and never expose the secret/service key.

## 6. Delivery phases

### Phase 0 — foundation

1. Scaffold Next.js with strict TypeScript, Tailwind, ESLint, tests, and Netlify config.
2. Implement portfolio-aligned tokens, shared layout, responsive footer, metadata, sitemap, and robots rules.
3. Create typed domain models and adapters before the feature UI.
4. Add `.env.example`; validate required variables at the server boundary.
5. Record exact installed versions and commands in `docs/CURRENT-STATE.md`.

### Phase 1 — vertical MVP

1. Implement one complete happy path from input to result.
2. Add validation, errors, cancellation/retry where relevant, and loading states.
3. Add unit/integration tests around the trust boundary.
4. Verify privacy claims using browser network inspection.

### Phase 2 — hardening

1. Complete the approved MVP scope.
2. Run accessibility, responsive, security, and failure-path tests.
3. Deploy a Netlify preview and verify headers/metadata.
4. Update docs with evidence; do not mark unimplemented features complete.

### Phase 3 — production release

1. Provision/attach production services only with explicit user authorization.
2. Configure `https://qr.alexjungean.com`, DNS, environment variables, and monitoring.
3. Run the release checklist and a real production smoke test.

## 7. Security/privacy requirements

- Treat imported logos as untrusted; decode as images and never inject uploaded SVG markup.
- Escape/sanitize displayed payload text and cap payload/logo sizes.
- Do not log or send QR payloads to analytics.
- Generate exports locally and revoke temporary object URLs.
- If dynamic codes are added, prevent open-redirect abuse and prohibit raw IP retention by default.

## 8. Definition of done

- Each payload serializer creates a standards-compatible string.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Automated tests cover Wi-Fi escaping and vCard line formatting.
- Contrast and logo-size warnings are visible but do not falsely guarantee failure/success.
- Payload and logo data remain local in static mode.

Additional release requirements:

- `npm run lint`, `npm run typecheck`, tests, and production build all pass.
- WCAG 2.2 AA basics: keyboard workflow, visible focus, labels, contrast, and reduced motion.
- Every public page includes the exact footer attribution from `docs/FOOTER-REQUIREMENT.md`.
- No secrets, generated output, user files, or local environment values are committed.

# Prompt for a dedicated implementation conversation

Copy everything below the separator into a new Cursor conversation opened from
`~/projects/tool-qr-generator`.

---

You are implementing **QRMint (QR Generator)** in the private repository
`tool-qr-generator`, located at `~/projects/tool-qr-generator` in Ubuntu/WSL.

Goal: Build the complete static QR generator MVP with local payload/logo handling and trustworthy exports.

Before changing files, read in full:

1. `README.md`
2. `IMPLEMENTATION-PLAN.md`
3. every file under `docs/`

Treat them as the approved scope and source of truth. If code and docs diverge,
identify the evidence and make the smallest defensible correction; do not silently
broaden the product.

Hard platform constraints:

- Next.js App Router + React + TypeScript + Tailwind CSS
- Netlify for deploy/previews
- Supabase for database/auth only where this MVP plan requires it
- Cloudflare R2 for object storage only where this MVP plan requires it
- Git origin remains SSH: `git@github.com:AlexandruJungean/tool-qr-generator.git`
- Production domain: `https://qr.alexjungean.com`
- Use current stable dependencies installed through npm; do not invent versions
- Before implementing Supabase behavior, verify current official Supabase docs
- RLS on every table in an exposed schema; secret/service keys remain server-only
- Do not provision paid resources, alter DNS, or mutate a remote Supabase project
  without explicit user authorization

Branding requirements:

- Match alexjungean.com: backgrounds `#222222` / `#181818`, primary brand `#678b9e`,
  Clash Display headings, Inter body text, restrained product accent `#F43F5E`
- The homepage is the tool—not a generic marketing page
- Responsive and keyboard-accessible; target WCAG 2.2 AA
- Every public page must show exactly “Developed by Alexandru Jungean”, with
  “Alexandru Jungean” linked to `https://alexjungean.com`, opening in a new tab
  with `rel="noopener noreferrer"`; copy the required JSX from
  `docs/FOOTER-REQUIREMENT.md` and test it

Approved MVP:

- Generate static QR payloads for URL, text, email, phone, SMS, Wi-Fi, and vCard.
- Update a large preview immediately as content or style changes.
- Configure foreground/background colors, error correction, dot/corner style, and quiet zone.
- Add an optional center logo and process it locally.
- Warn about low contrast, excessive logo coverage, or missing quiet zone.
- Export PNG and SVG without an account or watermark.
- Keep payloads and logos in browser memory only.

Explicitly out of scope:

- Dynamic redirects, scan analytics, accounts, saved templates, batch CSV, or API access.
- PDF export until print sizing and SVG embedding are tested.
- Guaranteeing scanability under every print, camera, damage, or lighting condition.



Work autonomously through the local MVP while staying inside this scope:

1. Inspect the repository and report any pre-existing changes before editing.
2. Scaffold the app with strict TypeScript, lint, typecheck, Vitest, Playwright,
   Tailwind, metadata, robots/sitemap, environment validation, and Netlify support.
3. Implement the shared portfolio-aligned shell and mandatory footer.
4. Build one end-to-end vertical path first, then complete the approved MVP.
5. Add product-specific validation, safe error handling, loading/progress states,
   unit/component tests, and at least one relevant E2E happy path plus failure path.
6. Verify privacy/security claims with tests and browser/network evidence.
7. Run lint, typecheck, tests, E2E where environment permits, and production build.
8. Update `docs/CURRENT-STATE.md` and `docs/ROADMAP.md` with exact evidence,
   remaining limitations, setup commands, and next step.

Do not add premium features, payments, fake testimonials/statistics, unimplemented
SEO claims, or unrelated refactors. Do not commit secrets or user-generated data.
If credentials are unavailable, implement local adapters/migrations and document the
exact blocked remote step instead of faking it.

At completion, summarize changed files, commands and results, privacy/security
evidence, and any remaining blocker. Do not create a Git commit unless I explicitly
ask for one in that conversation.

---

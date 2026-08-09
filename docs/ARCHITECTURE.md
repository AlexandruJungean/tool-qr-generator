# Architecture

## Runtime flow

```text
Form data + optional local logo
-> payload serializer
-> QR encoder + style renderer
-> contrast/quiet-zone warnings
-> canvas/SVG preview
-> local PNG or SVG export

Nothing is persisted or uploaded in the static MVP.
```

## Platform responsibilities

| Platform | Responsibility |
|---|---|
| Next.js / Netlify | UI, SEO, validation, and bounded control-plane endpoints |
| Supabase | Not required for static codes. Later, store dynamic destinations, ownership, and aggregate analytics with RLS. |
| Cloudflare R2 | Not required for the MVP. Later, store user-owned logos/templates privately when accounts exist. |

## Repository target

```text
src/
  app/              # routes, metadata, server boundaries
  components/       # accessible reusable UI
  features/         # product-specific UI + domain orchestration
  lib/              # env, security, external clients, utilities
  types/            # stable shared types only
tests/              # integration/e2e where separation is useful
supabase/
  migrations/       # only when the product requires persistence
public/
  fonts/            # licensed/self-hosted Clash Display + Inter assets
```

Adapt the structure to the actual scaffold; do not add empty abstraction layers.

## Engineering rules

- Server-only modules use clear boundaries and never enter client bundles.
- Environment validation fails early with safe messages.
- External APIs/storage are behind small typed adapters.
- User-provided content is untrusted at every boundary.
- Expensive browser work uses Web Workers where practical.
- Feature flags/limits are configured, documented, and enforced server-side when security-relevant.
- No shared service across the five tools until two implemented products prove the same stable need.

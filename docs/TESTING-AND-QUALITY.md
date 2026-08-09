# Testing and quality

## Required scripts

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "build": "next build"
  }
}
```

Install current stable tools through npm; the snippet defines command names, not versions.

## Test pyramid

- Unit: serializers, validators, token/crypto helpers, calculations, and registries.
- Component: inputs, errors, keyboard flow, result state, and footer contract.
- Integration: browser/server/storage/database boundaries with safe test fixtures.
- E2E: one happy path plus expired/invalid/failure behavior appropriate to the product.

## Product acceptance cases

- Each payload serializer creates a standards-compatible string.
- Exported PNG and SVG represent the same payload and styling as the preview.
- Automated tests cover Wi-Fi escaping and vCard line formatting.
- Contrast and logo-size warnings are visible but do not falsely guarantee failure/success.
- Payload and logo data remain local in static mode.

## Cross-project release checks

- Chromium, Firefox, and WebKit coverage for browser-dependent features.
- Mobile viewport and keyboard-only workflow.
- Automated accessibility scan plus manual focus/order review.
- No unexpected console errors, hydration errors, or failed network calls.
- Production build and Netlify preview succeed.
- Security headers and indexing directives match route sensitivity.
- Footer link contract passes.

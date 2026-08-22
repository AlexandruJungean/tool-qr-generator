# Branding and design system

The products form a visually related **Jungean Tools** suite. The portfolio at
[alexjungean.com](https://alexjungean.com) is the source for the shared shell.

## Tokens

| Token | Value | Purpose |
|---|---:|---|
| `--color-brand` | `#678b9e` | suite CTA, focus, links |
| `--color-brand-light` | `#8aacbb` | hover/highlight |
| `--background` | `#222222` | default page |
| `--background-deep` | `#181818` | hero/footer |
| `--text` | `#f1f4f4` | primary text |
| `--text-secondary` | `#bfbfbf` | supporting copy |
| `--text-muted` | `#8f8f8f` | metadata/hints |
| `--error` | `#d66f6f` | validation/destructive state |
| `--product-accent` | `#F43F5E` | restrained product-specific state |

The product accent is secondary. Navigation, typography, surfaces, footer, and
focus behavior must still be recognizably aligned with the portfolio.

## Typography

- Headings/display: **Clash Display**, weights 500 and 600.
- Body/UI: **Inter**, weights 400 and 600.
- Self-host the licensed `.woff2` files. See `public/fonts/README.md`.
- Use system fallbacks and `font-display: swap`.

## Visual rules

- Dark-first (`color-scheme: dark`).
- Rounded controls around `0.5rem`; avoid excessive pill styling.
- Subtle panels: `rgba(255,255,255,0.03)`.
- Brand wash: `rgba(103,139,158,0.06)`.
- Clear focus rings, strong contrast, and visible errors.
- Motion is functional and honors `prefers-reduced-motion`.
- Avoid generic purple AI gradients, decorative dashboard clutter, and card
  grids where a single focused tool surface is clearer.
- High-contrast QR defaults take precedence over dark-theme visual consistency
  inside the code itself.

Desktop uses input left / preview right; mobile uses input, preview, then a
visible export action. **Customize** opens beside or under the preview without
hiding it. The homepage is a tool surface, not an article.

## Voice

Direct, calm, technical, and precise. Use sentence case. Explain limitations
near the relevant control. Never use fear-based privacy copy.

## Footer

Every public page must render this visible attribution:

> Developed by [Alexandru Jungean](https://alexjungean.com)

The rendered text is exactly `Developed by Alexandru Jungean`. The name is
spelled and capitalized exactly **Alexandru Jungean**. The anchor opens
`https://alexjungean.com` in a new tab with `rel="noopener noreferrer"`. Do not
add `nofollow` or replace the link with plain text. If localization is
introduced, `developedBy` still renders exactly “Developed by” in English.

Put the attribution in the shared root-layout footer so it appears on every
public page, including the homepage tool surface and mobile. Unit and e2e tests
must assert the exact text, destination, `_blank`, and `rel`.

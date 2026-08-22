# UX and interaction contract

Default path: **type/paste an explicit HTTP(S) URL → live preview → Download
PNG**. No Generate button is needed for valid input. Customization is optional
and progressively disclosed without replacing the preview.

## First viewport

Desktop (`lg` and up): three equal columns.

```text
Compact header
Payload type + input | Live preview + export | Customize
```

Tablet (`md`): two equal columns. Payload and Customize stack on the left;
preview and export stay sticky on the right. Phone: payload → preview →
export → Customize. Opening Customize on a phone keeps a compact sticky
preview. The homepage is the tool surface; legal pages hold policy copy.

## Quick path and defaults

- URL is the initial payload type and its field receives first useful focus.
- Input uses a short debounce and versioned job ID; stale jobs cannot replace a
  newer preview.
- Require explicit `https:` or `http:`. Offer an inline correction when
  missing; never silently encode a different string.
- Proposed visual defaults: `#181818` foreground, `#FFFFFF` background, square
  modules/corners, four-module quiet zone, no logo.
- Proposed error correction: `M` without logo. Adding a logo proposes `H`,
  shows the change, and reruns warnings/preview.
- Primary export is 1024×1024 PNG. SVG and alternate resolution are available
  from the export control.

Proposed defaults must pass independent decode and representative physical
checks. They are not a scan guarantee.

## Direct switching and progressive customization

A compact accessible payload selector exposes URL, Text, Email, Phone, SMS,
Wi-Fi, and vCard. Required fields appear first; optional vCard/Wi-Fi fields are
collapsed. Switching types clears incompatible sensitive fields and invalidates
stale preview/export state.

**Customize** is closed initially and contains foreground/background colors,
an optional transparent background, module and corner styles, finder
rounding, quiet zone, and raster logo add/remove with size and corner
rounding. Rounded modules join adjacent neighbors without visible seam
lines. A center logo omits overlapping data modules instead of clipping
them. Error correction sits with the other Customize fields. Four quiet-zone modules is the
proposed default; smaller values are allowed and raise a warning heuristic.
Contrast/logo/quiet-zone/transparent-background warnings remain visible
heuristics.

## States

`empty → editing → valid → preview ready → exported`, with inline invalid and
warning states. Invalid current input disables export and cannot silently
export the last valid payload. Reset removes payload/logo, revokes URLs, and
restores URL defaults.

## Mobile, keyboard, and performance

Input precedes preview on mobile and export remains reachable without leaving
the tool surface. Style changes must stay visible on the live preview without
scrolling the code off-screen. All tabs, disclosures, and color controls are
labeled and keyboard usable. Core serializer/preview loads first;
logo/customization helpers load on demand. No payload, logo, preview, or export
leaves the browser.

## Release acceptance

First-focus URL; debounced no-click preview; Customize closed; safe proposed
defaults pass decode gates; stale jobs blocked; invalid state cannot export;
mobile/keyboard workflow complete; no runtime egress.

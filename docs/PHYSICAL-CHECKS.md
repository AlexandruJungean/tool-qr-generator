# Physical phone and print checks

**Status:** runbook only. These checks have not been executed yet.
Passing them reduces known compatibility risk. They do not guarantee a
future scan.

Do not mark this document complete until a human records device, print,
lighting, and pass/fail evidence below.

## Purpose

Independent jsQR tests already recover representative payloads from PNG and
SVG exports. This runbook is the remaining release gate for cameras and
print.

## Materials

- The exact production build recorded in `docs/CURRENT-STATE.md` (lockfile
  and `.next` hashes).
- Exported `qrmint.png` at 1024×1024 with default colors
  (`#181818` / `#FFFFFF`), square modules, quiet zone 4, error correction `M`,
  no logo.
- The same payload exported again with a JPEG/PNG/WebP logo and error
  correction `H`.
- A second 1024×1024 PNG printed on matte paper. Do not crop into the quiet
  zone.

## Payload set

Use the same representative strings as the automated decoder suite:

| Type | Input |
|---|---|
| URL | `https://example.com/qr` |
| Text | `Café QRMint` |
| Email | `user@example.com` / subject `Hello` / body `Hi there` |
| Phone | `+14155550100` |
| SMS | `+14155550100` / body `Hello` |
| Wi-Fi | SSID `Cafe;Net`, WPA, password `p:ass,word` |
| vCard 4.0 | formatted name `Jane Doe` |

## Screen checks

For each payload, open the exported PNG full-screen on a calibrated monitor
and scan with at least two phones (one iOS, one Android) using the built-in
camera and one third-party reader.

Record: device model, OS version, reader app, lighting (daylight / indoor),
distance, and whether the recovered string matches the serialized payload
exactly.

## Print checks

Print the default URL PNG at approximately 40 mm and 80 mm module-area
width on matte paper. Scan each print with the same two phones under indoor
and daylight lighting. Do not count a pass if the recovered string differs
from the serialized payload.

## Recording

Copy the table into the session notes. Leave failures visible. Do not
rewrite a failure as a scan guarantee elsewhere in the product.

| Date | Payload | Medium | Device | Reader | Result | Notes |
|---|---|---|---|---|---|---|
| | | | | | pending | |

## Out of scope

AVIF/SVG logos, damaged prints, exotic materials, and every possible camera
are outside this gate. PDF export stays out of the MVP until print sizing
and SVG embedding are tested separately.

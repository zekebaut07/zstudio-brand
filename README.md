# @zstudio/brand

Z.STUDIO's shared brand pieces for the studio app and its tools (Spaces first), so each app stops keeping its own copy. Plain React and SVG: no app imports, no fonts, no styles. Each app passes its own classes and, where it has a words editor, its own words.

## What's in it (v0.1)

- `StudioTile`: the Z in its square (rx 2.75, 5% fill, 12% hairline, 0.25 gap), drawn in the text's color.
- `StudioLogo`: the horizontal logo, the tile and then the name.
- `SignInSupport`: "Can't sign in? Email zeke@zekestudio.com".
- `ToolCredit`: "A Z.STUDIO tool".
- `TopLinks`: the quiet links at the top right.
- `brandColors`: the neutrals, light and dark.
- `STUDIO_NAME`, `STUDIO_APP`, `STUDIO_SITE`, `STUDIO_EMAIL`: for the studio's own tools only. The studio app reads each studio's details from Settings.

Next: the animated mark (v0.2).

## Install

```bash
npm install github:zekebaut07/zstudio-brand#v0.1.0
```

An app picks up a change when it moves to a new tag.

## Changing it

Edit `src/`, then run `npm run build && npm test`, and commit `dist/` too, since apps install the built files. Bump `version` in package.json, then tag it (`git tag v0.1.1`) and push the tag.

It holds only Z.STUDIO's own brand, never client work: the repo is public.

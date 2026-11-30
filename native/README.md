# Filmin native Code Connect demo

These are small native demo counterparts, not ports of the whole React app.
The React implementation and its existing connections are unchanged.

## Connection status

Native implementations and templates are created. Figma local master sets are ready:

- Film card: https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5428
- CTA: https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22018-5355

**Published and verified.** Eight executable templates are live: card and CTA for
React, SwiftUI, Flutter and Compose. All six Filmin film-card instances now reference
local variant `22018:5478`, with their nested CTAs referencing `22018:5356`.
Film title, synopsis, artwork, CTA label, responsive widths and themes are preserved.
The original Dev Recipes Web components and mappings were not changed.

Validation completed: template TypeScript checks; CLI server validation and publication
for all eight templates; 24 dynamic text/visibility cases plus three missing-child cases;
Swift package build; live Figma snippets for all four labels, including the nested CTA;
and visual review of all six responsive/theme combinations. Flutter and Kotlin SDKs
were unavailable, so those native builds remain unverified.

## Published mappings

- `FilminCard.figma.ts` maps the existing **Image / Stroke / Vertical** card
  local set (`22018:5428`, variant `22018:5478`) used by all six Filmin screens.
- `FilminCTA.figma.ts` targets its local **Primary / Default / Medium** button
  set (`22018:5355`, variant `22018:5356`). Its label is read from the nested button rather than hardcoded.
- Labels in Dev Mode: **SwiftUI**, **Flutter**, **Compose**, plus existing **React**.
- Heading, Body, Asset visibility, Button visibility, and nested CTA label are dynamic.
- Other directions, borders, icon assets, button states/sizes and icon decorations are
  outside these variant-specific demo counterparts. No new connection is claimed for them.
- Theme colors inherit from the native environment. The artwork and layout numbers are
  demo constants, not an automated token pipeline. Playback callbacks are intentionally empty.

Select the card at:
https://www.figma.com/design/7D4zBvPR1PAx193kd4I4N6?node-id=22009-5292&m=dev

## Source layout

- Swift: a buildable Swift package, with the original artwork bundled as a resource.
- Flutter: a package importing Material widgets, with the artwork declared in `pubspec.yaml`.
- Kotlin: Compose Material 3 source plus `src/main/res/drawable/filmin_artwork.png`.
  Add these to an Android Compose library whose namespace is `com.filmin.demo`,
  or change the package/resource import to your application's namespace. This is not a
  standalone Gradle application.

Native packages are deliberately separate from the Vite app. Give Flutter cards a bounded
parent width, as with the Figma auto-layout frames. Use normal SwiftUI/Material theme settings
to compare light/dark. Screen breakpoints remain a host-application concern.

## Validate and republish

Run from the repository root, using the installed Code Connect CLI:

```sh
npx tsc -p native/tsconfig.json
npx figma connect parse --dir native/swift --config native/swift/figma.config.json
npx figma connect parse --dir native/flutter --config native/flutter/figma.config.json
npx figma connect parse --dir native/kotlin --config native/kotlin/figma.config.json
npx figma connect parse --dir native/react --config native/react/figma.config.json
```

To publish using the token in the repository's `.env`, run, for example:

```sh
node --env-file=.env node_modules/@figma/code-connect/dist/cli.js connect publish --dir native/swift --config native/swift/figma.config.json --skip-update-check --force
```

Substitute `react`, `flutter`, or `kotlin` for the other platforms. `--force` replaces
source-link-only mappings with the executable templates for these exact local sets.
The four separate configs retain each language and framework label.
The root React config excludes `native/**` to prevent accidental publication as React.

Code Connect templates are `.figma.ts` files for all languages; the native implementation
files are `.swift`, `.dart`, and `.kt`. Source locations use repository-relative paths,
so they do not pretend these uncommitted files already exist on GitHub.

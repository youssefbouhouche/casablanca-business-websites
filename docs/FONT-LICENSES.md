# Font licences — self-hosted fonts in this project

Verified during D1 (2026-12-24) for the curated font registry
(`src/config/font-registry.ts`, decision D-9). All four families below
are licensed under the **SIL Open Font License, Version 1.1** (full
text: https://openfontlicense.org). The OFL permits self-hosting,
commercial use, modification and redistribution, provided the fonts
are not sold by themselves and the copyright notice and licence
accompany the font files — this document is that accompanying notice
for the files in `public/fonts/`, and must be kept with them.

Files are used unmodified (Fontsource subset builds), so no Reserved
Font Name restriction is engaged; in particular IBM Plex Sans Arabic
reserves the name "Plex" for modified versions, which we do not
produce.

| Family               | Copyright                                     | Source                                    | Files shipped (`public/fonts/`)                                                                                                                                                                                | Subsets / weights            |
| -------------------- | --------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Inter                | Copyright 2016 The Inter Project Authors      | https://github.com/rsms/inter             | `inter-latin-{400,500,600}-normal.woff2` (23,664 / 24,272 / 24,452 bytes) — not currently referenced; rendered Inter is self-hosted at build time by the Astro fonts API (Fontsource, latin, variable 100–900) | latin; 400/500/600 on disk   |
| Fraunces             | Copyright 2020 The Fraunces Project Authors   | https://github.com/undercasetype/Fraunces | `fraunces-latin-400-normal.woff2` (17,968), `fraunces-latin-600-normal.woff2` (18,096), `fraunces-latin-400-italic.woff2` (22,864)                                                                             | latin; 400/600 + 400 slanted |
| IBM Plex Sans Arabic | Copyright 2019 IBM Corp.                      | https://github.com/IBM/plex               | arabic 400 (42,848) / 500 (45,296) / 600 (45,688); latin 400 (19,164) / 600 (20,500)                                                                                                                           | arabic + latin; 400/500/600  |
| Amiri                | Copyright 2010–2022 The Amiri Project Authors | https://github.com/aliftype/amiri         | arabic 400 (108,560) / 700 (99,968) / 400 slanted (111,720); latin 400 (19,544)                                                                                                                                | arabic + latin; 400/700      |

Performance notes:

- Arabic subsets are the heavy files: IBM Plex Sans Arabic ≈ 43–46 KB
  per weight; Amiri ≈ 100–112 KB per weight. Load only the weights a
  direction uses (400 + 600 is the current beauty pattern); Amiri is
  for display/headings, not body text.
- `font-display: swap` is set on existing `@font-face` rules
  (`src/templates/beauty/styles/beauty.css`, currently the only
  template loading Fraunces / IBM Plex Sans Arabic / Amiri).
- Some shipped files are not loaded by any `@font-face` today
  (Inter public copies, IBM Plex Sans Arabic 500, Amiri slanted and
  latin). They are recorded in the registry as `loadedBy: null` and
  kept — deletion requires individual owner approval (D-8).
- No other font family may be referenced by a design direction until
  its files ship in the project and its licence, subsets, weights and
  sizes are recorded here and in `src/config/font-registry.ts`.
  System font stacks (Georgia, Segoe UI, Tahoma…) in legacy token
  presets are not shipped fonts and are not approved pairings for new
  directions.

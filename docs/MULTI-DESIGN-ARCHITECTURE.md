# D0 — Multi-Design Architecture: Audit & Implementation Proposal

Status: **APPROVED by owner (D0 approval, 2026-12-24) with decisions
D-1 to D-10 recorded in §10. This document authorises no implementation
by itself: D1 starts only on a separate owner instruction, and each
milestone stops for owner review (§7).**
Audited baseline: branch `feat/casablanca-business-sites`,
commit `3ec64acd7511121bbe354995827db68263bef101` (M2.1).
Scope: D0 read-only audit, plus the 2026-12-24 owner-approval
documentation update recording decisions D-1 to D-10. No source,
profile, entitlement, Cloudflare, `main` or `backup` change; D1 not
implemented; nothing pushed.

## Executive summary

The factory today has a **token theme system**, not a design-direction
system. A client picks one of five variants and one of nine palettes;
`resolveTheme()` turns that into CSS variables (colours, font names,
radius, button radius, section spacing). No component changes its markup,
layout, section order or mobile behaviour based on the variant. Three
dental clinics on three different variants render the identical page
structure with different colours and corner radius.

The good news: the foundations needed for real directions mostly exist
and should be evolved, not replaced:

- one palette registry with contrast tooling (`src/config/color-palettes.ts`);
- one variant registry + resolver (`src/config/design-variants.ts`);
- one template registry and one section registry
  (`src/config/template-registry.ts`, `src/config/section-registry.ts`);
- one shared `ThemeConfig` type used by both profile models
  (`BusinessProfile.theme` and `WebsiteConfig.design`);
- dental already decomposed into section components — the right pilot;
- feature entitlements already centralised (`src/config/features.ts`)
  and independent of design.

Recommendation in one paragraph: **promote the existing "design variant"
into a "design direction"** in the same registry file. A direction keeps
today's tokens and adds a _composition_: which layout each section uses
(header, hero, services, gallery, footer…), default section order,
mobile navigation/action pattern, typography scale and image treatment.
Section components accept a `layout` prop and render genuinely different
markup per layout, sharing data props and small primitives. Legacy
variant ids map to a direction whose composition is exactly today's
layout, so every existing site renders unchanged. Preview is a
studio-only route that re-renders the _same profile object_ with the
direction overridden in memory — no duplicated content, no CMS
dependency. Family Smile pilots three dental directions; Atlas and
Lumière reuse the mechanism afterwards.

### Mandatory requirements (owner-approved, binding on every milestone)

1. **Commercial design quality is an acceptance criterion.** Each
   direction must become a convincing, complete website design — not
   simply a different hero or a recolouring. A direction that is not
   sellable as a finished design for a real Moroccan business in its
   niche is not done, however correct its code (§8.11).
2. **Classic preserves the existing implementation.** The old Classic
   rendering path is retained, available and selectable until the new
   implementation passes screenshot, structural, content, SEO, RTL,
   links and entitlement regression checks (§8). D1 must not change
   existing rendered output at all.
3. **Design direction and commercial package entitlement are
   completely independent.** A direction never enables, disables or
   implies a package/feature; entitlement never selects a direction.
4. **No direction may bypass safeguards.** Demo/concept labelling,
   dental content compliance, privacy, entitlement gating and
   publication rules apply identically in every direction and preview.
5. **Family Smile is pilot data, not a design constraint.** All three
   dental directions must be reusable for other Moroccan dental
   clinics with different assets, brand identity and positioning;
   nothing in a direction may be hardcoded to Family Smile's name,
   copy, imagery or content volume.

---

## 1. Current architecture audit

### 1.1 Verified observations from the brief

| Brief observation                                                                  | Verdict at `3ec64ac`                                                                                                                                                                   |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nine colour palettes exist                                                         | ✅ `paletteIds` in `color-palettes.ts`: ivory-forest, porcelain-navy, sage-champagne, midnight-gold, deep-teal-sand, burgundy-pearl, slate-platinum, atlas-ochre, lumiere-quiet-luxury |
| Five design variants exist                                                         | ✅ `designVariants` in `design-variants.ts`: ivory-clinical-luxury, modern-clinical, family-dental-care, restaurant-editorial, beauty-modern                                           |
| Variants mostly control typography, radius, button style, spacing, image treatment | ✅ Exactly those fields (`DesignVariantConfig`). In practice even less: see §1.3                                                                                                       |
| Each niche exposes only one variant via template registry                          | ✅ `designCapabilities.variants` has one entry per template — but this is **not enforced** and is already contradicted by real profiles (§1.4)                                         |
| Section registry defines reusable section types                                    | ⚠️ It defines section _metadata_ only; nothing renders from it (§1.5)                                                                                                                  |
| Architecture does not provide structural variation                                 | ✅ Confirmed. Layout is hardcoded per niche template                                                                                                                                   |

### 1.2 How a client selects a design, and how it reaches the page

There are **two parallel profile models**, and design selection differs
between them:

- **Dental** — `BusinessProfile` (`src/data/businesses/types.ts`), profiles
  in `src/data/businesses/clients/*.ts`, rendered by `DentalTemplate.astro`
  via `src/pages/[client]/…` (studio) and `src/pages/[...path].astro`
  (per-client `CLIENT_SLUG` build). Design = `profile.theme: ThemeConfig`.
- **Restaurant / beauty** — `WebsiteConfig`
  (`src/data/businesses/factory-types.ts`), profiles in
  `src/data/businesses/factory/*.ts`, rendered by `TemplateRenderer.astro`
  via `src/pages/factory/[client]/…`. Design = `config.design: ThemeConfig`
  (same type — a useful reuse point). `TemplateRenderer` does **not**
  render dental; it returns "Template not available" for `dental-clinic`.

In all three templates the flow is identical and ends at CSS variables:

```
profile.theme / config.design  { variant, palette, overrides? }
  → resolveTheme()             (design-variants.ts)
  → themeCssVariables()        → inline style="--d-bg:…;--d-primary:…"
  → data-variant / data-palette attributes on the root element
```

No component receives the variant as a prop. No stylesheet contains a
`[data-variant=…]` selector. The variant therefore cannot change layout,
composition, section order, navigation or mobile behaviour — by
construction, not by omission in one place.

Current assignments: Family Smile = ivory-clinical-luxury / ivory-forest;
Centre Dentaire Oum Rabii = family-dental-care / sage-champagne; Demo
Dental = modern-clinical / porcelain-navy; Atlas =
restaurant-editorial / atlas-ochre; Lumière (beauty-salon-demo) =
beauty-modern / lumiere-quiet-luxury.

### 1.3 What a variant actually changes today

Less than its type promises:

- **Typography is largely nominal.** Four of five variants use the same
  heading stack (`Georgia, 'Times New Roman', serif`) and the same body
  stack. The Arabic stack names `'Noto Naskh Arabic'`, which is **never
  loaded** — the only self-hosted fonts are Inter (Astro fonts API,
  `astro.config.ts`) and Fraunces + IBM Plex Sans Arabic (declared inside
  `beauty.css`, so unavailable to dental/restaurant). Arabic rendering
  currently falls back to system fonts on dental and restaurant.
- **`imageTreatment` is dead.** It is resolved in `resolveTheme()` but
  never emitted as a CSS variable and never read by any component or
  stylesheet. Atlas even sets `imageTreatment: 'warm'` in its profile;
  it does nothing.
- **Radius / button style / spacing** work where the CSS consumes
  `--d-radius`, `--d-button-radius`, `--d-section-spacing`. Dental CSS
  is disciplined (139 `var(--d-…)` uses, 0 hardcoded hex). Beauty CSS is
  not (6 variable uses, 44 hardcoded hex values, inline styles in the
  template, e.g. `background:#EDE3D6`), so palette/variant changes only
  partially reach Lumière. Restaurant sits in between (flagship CSS:
  29 variable uses, 35 hardcoded hex).
- Beauty does not even emit `data-variant` (only `data-template` /
  `data-palette`); dental and restaurant emit both.

### 1.4 Registry vs reality: compatibility is descriptive, not enforced

- `templateRegistry['dental-clinic'].designCapabilities.variants` lists
  only `ivory-clinical-luxury`, yet two of three dental profiles use
  `modern-clinical` / `family-dental-care` and build fine.
- `designCapabilities.palettes` does not include `atlas-ochre`
  (restaurant) or `lumiere-quiet-luxury` (beauty) — the exact palettes
  Atlas and Lumière use.
- `validateFactoryConfig()` (`src/utils/factory-validation.ts`) checks
  slug, names, template/category and section compatibility — it never
  checks variant or palette compatibility. Dental profile validation
  likewise does not.
- Consequence: the **admin would reject the factory's own flagship
  configurations**. `ClientForm.tsx` builds its variant/palette options
  from `designCapabilities` and validates the selection against them; an
  Atlas- or Lumière-shaped config cannot be represented or saved there.
- `src/config/niches.ts` is stale (claims only dental is implemented,
  restaurant `implemented: false`) and should be deleted or regenerated
  from the template registry — it is a second, wrong source of truth.

### 1.5 Sections: order and composition

- **Restaurant home** (`RestaurantFlagship.astro`, ~426 lines, one file)
  is the only place section order is honoured: it filters
  `config.sections` by `enabled`, sorts by `order`, and renders each
  type with hardcoded markup in a long conditional chain. Subpages use
  `getSection()` lookups in fixed compositions.
- **Beauty** (`BeautyTemplate.astro`, 516 lines, one file) looks sections
  up by type and renders them in a fixed order. `enabled` and `order`
  are ignored — a disabled beauty section would still render.
- **Dental** has no section instances at all: `DentalTemplate.astro`
  hardcodes the composition per page (home = Hero → About → Treatments →
  Team → Gallery → Why/Testimonials → Appointment → Location/Footer)
  from the fixed `DentalContent` shape. Its section _components_
  (`sections/Header|Hero|About|Treatments|Team|Gallery|…`) are clean,
  single-purpose and data-driven — the best substrate for directions.
- **Section registry** (`section-registry.ts`) is metadata: scope,
  supported templates, required/optional fields, a `componentKey`
  string. Nothing binds `componentKey` to a component; several keys name
  components that do not exist (`RestaurantExperiences`,
  `RestaurantSignatureDishes`, `RestaurantMenu`, …), and `gallery`
  claims support for restaurant/beauty only while the dental template
  registry lists gallery as compatible and dental renders one.
- **Apparently dead code (to be audited individually, D-8)**:
  `src/templates/shared/Shared*.astro` (9 components),
  `BeautyServices/Team/Appointment/Promotion.astro` and
  `RestaurantEditorial.astro` (+ its CSS) are imported nowhere. The
  registry's `componentKey`s point at this dead layer, which makes the
  architecture look more composable than it is.

### 1.6 Client-specific overrides and brand identity

Supported today, via `ThemeConfig`: font stacks, radius, button style,
section spacing, image treatment — token overrides only. Not supported:

- **Brand colours.** Palette choice is limited to the nine presets; a
  client with an existing brand colour cannot be matched. The contrast
  machinery to do this safely already exists (`contrastRatio`,
  `contrastingText`, `accessibleAccent`, `validatePaletteContrast`).
- **Logo.** Dental supports `logo.src` or initials in a fixed square
  mark. Restaurant renders the first letter of the name. Beauty renders
  a text wordmark with a hardcoded `<span>beauty</span>`. There is no
  light/dark logo variant, no aspect/orientation handling, no
  placement rules per design.
- **Imagery direction.** Images carry `src/alt/width/height/isDemo`
  (plus gallery category on dental). No focal point, orientation or
  crop guidance, so a direction cannot safely use full-bleed or
  portrait crops of client photos.
- **Template-level hardcoding that blocks reuse**: Lumière's "rituals"
  block (images under `/images/lumiere/…` and FR/AR copy) is hardcoded
  inside `BeautyTemplate.astro`, not in the profile. Any second beauty
  client would inherit Lumière's rituals. This must move into profile
  data before beauty gets directions.

### 1.7 CMS / admin

`apps/admin` (React + Supabase) can select category → template → variant
→ palette → package, with palette swatches as the only visual preview.
Limits that matter for multi-design:

- Its `ClientConfiguration` is a **subset** (name, template, design
  variant+palette, contact, languages, commercial). It is not a
  `WebsiteConfig` or `BusinessProfile`, and **the public site never
  reads Supabase** (no Supabase reference under `src/`). Selecting a
  design in the CMS today changes nothing on any rendered site; real
  sites are built from code profiles.
- The admin parser/serializer (`apps/admin/src/lib/clients.ts`) keeps
  only `variant` + `palette` and **silently drops** token overrides
  (fonts/radius/…) and any future fields. Saving a client in admin is
  lossy for design configuration.
- No site preview, no direction comparison, `templateRegistry.preview`
  is empty for all three templates.

### 1.8 Mobile and Arabic RTL

- Mobile behaviour is per-template CSS media queries (3–4 breakpoints
  each) plus template-specific patterns: dental WhatsApp float,
  restaurant mobile action bar + lightbox, beauty burger menu + lightbox.
  None of it varies by variant, and there is no mechanism for a
  direction to choose e.g. bottom-bar vs drawer navigation.
- RTL: `dir="rtl"` on the root for Arabic, logical CSS properties used
  widely in dental/restaurant (`margin-inline`, `inset-inline`, …),
  less consistently in beauty. Arabic font swap via `[dir='rtl']`
  rules. Directional arrows are flipped manually in places
  (`{ar ? '←' : '→'}`). This is a sound base: new layouts must use
  logical properties and be screenshot-tested in AR, not mirrored by
  hand. The missing piece is a loaded Arabic font pairing per direction
  (§1.3).

### 1.9 Entitlements interaction

`features.ts` is the single registry (30 features, essential/business/
premium, `resolveEntitlements`, suspended/cancelled → essential-only).
Only dental consumes it at render time (`treatment-detail-pages`,
`reviews-integration`); restaurant/beauty sections are not
entitlement-gated in templates. Design directions must remain
**orthogonal** to entitlements: a direction may _present_ a feature
differently, never _enable_ one. This needs an explicit rule + test,
because "premium editorial" naming will otherwise be confused with the
Premium package.

### 1.10 What to reuse, what to redesign

**Reuse as-is:** palette registry + contrast validation; `ThemeConfig`
as the shared config shape; template registry as the compatibility
authority (once corrected); section registry as the section catalogue
(once bound to real layouts); dental section components; entitlement
resolver; `CLIENT_SLUG` build isolation (A8); FR/AR authored content
model; demo/compliance safeguards (`isDemo`, demo banner, M2.1 rules).

**Redesign / fix:** variant → direction (composition, not just tokens);
registry accuracy + build-time compatibility validation; beauty and
restaurant monoliths decomposed into section components (as dental
already is); Lumière hardcoding moved to data; admin lossy serializer;
font loading (real Arabic pairing per direction); apparently-dead code
audited individually and deleted only with owner approval per item
(D-8) — no speculative deletion.

---

## 2. The design-direction concept: five layers

| Layer                               | Owns                                                                                                                                                                                                                     | Does not own                                                    | Lives in                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **A. Niche template**               | Content model & capabilities: which sections/pages exist, required data, compliance rules (dental safeguards), SEO/structured-data shape, entitlement gates                                                              | Look, order, brand                                              | `template-registry.ts` + niche template component                                       |
| **B. Design direction**             | Structural & visual composition: header/nav pattern, hero composition, typography hierarchy & scale, section layouts + default order, image positioning/treatment, card/grid systems, footer composition, mobile pattern | Client facts, colours of a specific brand, feature availability | `design-variants.ts` evolved into the direction registry (same file/registry, §4)       |
| **C. Client brand identity**        | Logo (+ light/dark variants, initials fallback), brand colours (palette choice or validated custom colours), typography preference within the direction's allowlist, photography + focal points                          | Layout structure                                                | Profile `brand` block (§4.3)                                                            |
| **D. Page & section configuration** | Which sections/pages are enabled, client-specific order overrides, section content                                                                                                                                       | How a section looks (that's B's layout choice)                  | Profile `sections[]` (factory) / page composition (dental); direction supplies defaults |
| **E. Feature entitlements**         | Whether a capability exists at all (detail pages, reviews, booking form…)                                                                                                                                                | Presentation                                                    | `features.ts` — unchanged, orthogonal to B                                              |

Rules that keep the layers clean:

1. A direction is bound to exactly one template (niche). "Premium
   Editorial" dental ≠ a restaurant direction; cross-niche reuse happens
   at the primitive level (grids, buttons, type scale), not by sharing
   direction ids.
2. Direction chooses a **layout per section** from the layouts that
   section declares in the section registry. It cannot invent sections
   or bypass entitlement/compliance gates inside a section.
3. Brand identity adapts _within_ the direction: logo placement/size
   rules, colour tokens, font pairing and image crops come from the
   direction; the actual logo, colours and photos come from the client.
   If brand assets cannot support a direction (e.g. no usable
   photography for an editorial hero), that is a _suitability warning_
   at selection/preview time, not a silent broken layout (§5).
4. Client overrides are deliberately narrow (D-3, approved):
   palette/brand colours, font pairing choice, content, section
   visibility and permitted ordering within the direction's rules,
   token tweaks already supported. No arbitrary per-section layout
   mixing — that combinatorial space is untestable and destroys the
   "direction" as a designed whole.
5. Every direction must render the full FR/AR, RTL, mobile, demo-banner
   and compliance behaviour of its template. A direction is not done
   until it passes the same gates as the current design (§8).

What a direction controls (minimum): header composition, navigation
style, hero composition, typography hierarchy/scale, section layouts
and default ordering, image positioning/aspect/treatment, service /
menu / team / gallery presentation, card & grid system, footer
composition, mobile navigation + sticky action pattern, motion level
(none/subtle — respecting `prefers-reduced-motion`, already handled in
beauty B1.1).

---

## 3. Three directions per niche — art direction

Selection principle first: **the client's assets and positioning choose
the direction, not taste alone.** Inputs to assess before recommending:
photography (quantity, quality, orientation, people vs interiors),
logo form (horizontal wordmark / stacked / icon-only / none),
existing brand colours and their contrast behaviour, content volume
(menu length, service count, team size, gallery depth), price
positioning and audience, and how much Arabic-first vs French-first
the clientele is. Each direction below states what it needs; §5 turns
this into suitability checks. Moroccan-heritage directions must be
built from the client's real materials, patterns and photography —
never generic "oriental" clip-art, stock clichés or invented history.

### 3.1 Dental clinics

**Dental — Classic Professional** _(evolution of today's layout; the
legacy default)_

- Positioning: established neighbourhood/family clinic; trust,
  clarity, reassurance. The safe default for most prospects.
- Character: calm clinical, generous white space, restrained colour,
  information before decoration.
- Typography: humanist sans headings or soft serif, large readable
  body, clear hierarchy; Arabic pairing with matching weight.
- Layout/hero: top bar (phone/hours) + standard header; split hero —
  copy and CTAs one side, clinic photo other side, trust indicators
  strip below. Treatments as icon/number cards in a 3-col grid; team
  cards with portrait + role; gallery grid; appointment split with
  form. Footer: structured columns.
- Images: natural treatment, consistent 4:3/3:2 crops, rounded-soft
  corners.
- Mobile: burger + sticky call/WhatsApp bar; cards stack; form first
  class.
- Needs: at least one decent interior/team photo; works with initials
  logo; any palette. Tolerates thin content gracefully.

**Dental — Modern Minimal**

- Positioning: younger, urban, tech-forward clinic; orthodontics,
  implants, aesthetic dentistry; Instagram-native audience.
- Character: stark, lots of negative space, one accent colour used
  sparingly, oversized numerals, thin rules instead of boxes.
- Typography: geometric/grotesque sans at large scale, tight
  headings, uppercase micro-labels; Arabic geometric sans pairing.
- Layout/hero: minimal header (logo left, CTA pill right, overlay
  menu); full-viewport typographic hero — huge headline, small photo
  inset or none, stats row (only if verified). Treatments as a
  numbered list with hairline dividers and hover/expand detail, not
  cards. Team as horizontal scroll strip. Gallery as asymmetric
  masonry. Footer: single-line minimal with big wordmark.
- Images: cool/neutral treatment, duotone option on secondary images,
  sharp corners.
- Mobile: bottom action bar (Call / WhatsApp / Directions), list-first
  treatments, swipeable team/gallery.
- Needs: strong short copy (headlines carry it); works with _few_
  photos — the fallback when photography is weak; needs a clean
  wordmark or confident initials; brand colour must survive as a
  single accent.

**Dental — Premium Editorial**

- Positioning: premium/aesthetic clinic, high-value treatments,
  discretion and craft; price-insensitive segment.
- Character: magazine-like, serif display type, ivory/deep tones,
  slow rhythm, photography-led.
- Typography: high-contrast serif display + quiet sans body; elegant
  Arabic serif (Naskh-style, actually loaded) for headings.
- Layout/hero: centred wordmark header with split navigation;
  full-bleed photographic hero with headline overlaid low, or
  editorial split with oversized serif and portrait image bleeding to
  edge. About as long-form editorial with pull-quote (only real,
  approved quotes). Treatments as alternating editorial rows with
  large imagery. Team as large portraits with biography. Gallery as
  full-width sequence. Footer: centred, sparse, large wordmark.
- Images: warm treatment, portrait crops, full-bleed moments; demands
  real, high-quality photography.
- Mobile: full-screen menu overlay, stacked editorial rows, sticky
  discreet CTA; imagery keeps priority but text never over busy photo
  areas.
- Needs: excellent photography (interiors, practitioner portraits),
  a refined logo/wordmark, longer approved copy. **Not** suitable with
  demo/stock imagery for a paying client, thin content, or a loud
  multi-colour brand.

### 3.2 Restaurants

**Restaurant — Fine Dining**

- Positioning: gastronomic, tasting-menu, special-occasion.
- Character: dark or ivory restraint, serif elegance, ceremony.
- Typography: refined serif display, letterspaced small caps labels;
  Arabic serif pairing.
- Layout/hero: centred logo, split nav, reservation CTA; full-bleed
  cinematic hero, minimal copy. Story/editorial section, signature
  dishes as large alternating plates, menu as typographic list
  (course headings, dotted leaders, prices), gallery full-bleed
  sequence, private dining, reservation block. Footer sparse centred.
- Images: moody, warm, shallow crops; few but large.
- Mobile: overlay menu, sticky Reserve/Call, menu list optimised for
  scanning.
- Needs: professional food/interior photography, concise menu,
  confident wordmark. Fails with phone snapshots or a 120-item menu.

**Restaurant — Modern Casual**

- Positioning: café, brunch, burger/pizza, fast-casual, family.
- Character: bright, energetic, colour-forward, friendly.
- Typography: bold rounded/grotesque sans, big prices, playful scale;
  Arabic sans with matching energy.
- Layout/hero: compact header with order/reserve CTA; hero split with
  dish photo cut-out style or bold colour block + photo card. Category
  chips, menu as cards with photos and prices, popular badges,
  gallery grid, hours/location prominent, reviews strip. Footer
  practical columns.
- Images: bright, saturated, square crops; many small photos work.
- Mobile: bottom bar (Menu / Call / Directions / WhatsApp), sticky
  category chips on menu page, card list.
- Needs: many dish photos (or icon-led fallback), brand colour that
  can carry large surfaces, short punchy copy. Best default for
  high-volume menus.

**Restaurant — Moroccan Heritage**

- Positioning: traditional Moroccan cuisine, riad dining, heritage
  and hospitality as the story.
- Character: warm earth palette drawn from the client's own interior
  (zellige, tadelakt, wood, brass), geometric pattern used as a
  _structural_ device — borders, section dividers, menu frames —
  derived from real motifs, restrained.
- Typography: serif with character for Latin display; Arabic display
  pairing given equal prominence (often Arabic-first clientele);
  bilingual lockups treated as design, not translation afterthought.
- Layout/hero: header with pattern rule; hero as framed composition
  (arch-shaped image mask echoing the architecture, if the client's
  space supports it), story section on house/family history (only
  verified facts), signature dishes in framed cards, menu in bordered
  panels by course, gallery with arch crops, tea/hospitality ritual
  section if real. Footer with pattern band.
- Images: warm treatment, architectural details, hands/tea/service
  moments.
- Mobile: pattern simplifies to rules/bands (no heavy textures),
  sticky reserve bar, menu panels stack.
- Needs: a space/story that genuinely carries heritage, interior
  photography, willingness to feature Arabic typographically. Not a
  costume for a generic snack bar.

### 3.3 Beauty salons

**Beauty — Quiet Luxury** _(formalises the current Lumière direction)_

- Positioning: premium spa/salon, calm, discretion, ritual.
- Character: ivory/sand restraint, arches, soft light, slow spacing.
- Typography: elegant serif (Fraunces-class) + light sans; IBM Plex
  Sans Arabic-class pairing (already loaded for beauty).
- Layout/hero: topbar + quiet header; split hero with arch-masked
  portrait image; rituals as alternating editorial rows; services as
  dotted-leader price list by category; team portraits; gallery with
  lightbox; appointment block. Footer calm columns.
- Images: warm, soft, portrait crops, arch masks.
- Mobile: burger + sticky Book on WhatsApp; price list scannable.
- Needs: serene interior/treatment photography, refined wordmark,
  price list the owner is willing to publish.

**Beauty — Contemporary Studio**

- Positioning: urban salon, hair/nails/lashes, younger clientele,
  trend-led, social-first.
- Character: bold type, black/white or vivid brand colour, grid
  energy, before/after and reels-style imagery.
- Typography: condensed/grotesque display uppercase, tight; Arabic
  bold sans pairing.
- Layout/hero: compact header, Book CTA always visible; hero as
  bold typographic block + image collage/grid. Services as cards by
  category with duration/price and per-service WhatsApp booking;
  stylists as profile cards with specialties and Instagram links;
  gallery as dense grid; promotions band (entitlement-gated). Footer
  compact with socials prominent.
- Images: high-contrast, square crops, many small images; works with
  phone photography if consistent.
- Mobile: bottom bar (Book / Call / Instagram / Directions), sticky
  category chips, card lists.
- Needs: active social content, many service photos, confident brand
  colour. Weak fit for a discreet spa positioning.

**Beauty — Moroccan Ritual**

- Positioning: hammam, argan, traditional care elevated; wellness
  destination, locals + visitors.
- Character: earth/clay/olive tones from the client's materials,
  pattern rules, arch forms, sensory copy grounded in real rituals
  offered.
- Typography: character serif + warm sans; Arabic display given
  first-class treatment.
- Layout/hero: header with pattern rule; hero framed/arch image with
  ritual headline; journey section (the ritual steps, only as
  actually offered); services grouped as rituals with duration and
  what is included; ingredients/materials section (argan, ghassoul —
  only if truly used); team; gallery; appointment. Footer with
  pattern band.
- Images: warm, textural close-ups (hands, steam, oils, tiles) plus
  space.
- Mobile: journey becomes vertical steps, sticky booking, pattern
  reduced to bands.
- Needs: a real hammam/ritual offer and space photography; copy the
  owner can substantiate. Not suitable as decoration for a standard
  hair salon.

### 3.4 Direction × asset suitability (summary)

| Direction                    | Photography need           | Logo need             | Content need       | Weak-asset fallback? |
| ---------------------------- | -------------------------- | --------------------- | ------------------ | -------------------- |
| Dental Classic               | Medium (1–3 good)          | Any / initials        | Standard           | ✅ default           |
| Dental Modern Minimal        | Low                        | Clean wordmark        | Short, sharp copy  | ✅                   |
| Dental Premium Editorial     | **High**                   | Refined wordmark      | Long approved copy | ❌                   |
| Restaurant Fine Dining       | **High**                   | Refined wordmark      | Concise menu       | ❌                   |
| Restaurant Modern Casual     | Medium-many                | Any, colour-forward   | Full menu + prices | ⚠️ icon-led          |
| Restaurant Moroccan Heritage | Medium-high (space)        | Any; bilingual lockup | Verified story     | ❌                   |
| Beauty Quiet Luxury          | Medium-high                | Refined wordmark      | Published prices   | ⚠️                   |
| Beauty Contemporary Studio   | Medium-many                | Bold wordmark         | Services + socials | ✅                   |
| Beauty Moroccan Ritual       | Medium-high (space/ritual) | Any; bilingual lockup | Real ritual offer  | ❌                   |

---

## 4. Implementation architecture

### 4.1 Evolve the existing registries — no parallel models

- `src/config/design-variants.ts` becomes the **design-direction
  registry** (file may be renamed `design-directions.ts` with a
  re-export shim during migration; the registry itself is the same
  one). `DesignVariantConfig` gains composition; legacy ids remain as
  direction ids with today's composition.
- `src/config/template-registry.ts`: `designCapabilities.variants` →
  `designCapabilities.directions: DesignDirectionId[]`, corrected to
  reality (including the palettes actually used, or `palettes: 'any'`
  with contrast validation — D-4, approved: curated lists). This registry stays
  the compatibility authority and validation starts enforcing it.
- `src/config/section-registry.ts`: each section declares
  `layouts: string[]` (e.g. hero: `['split','typographic','full-bleed']`)
  and the registry is corrected (gallery/dental, dead componentKeys).
  `componentKey` is replaced by the layout list; binding to components
  happens in each niche template's section map (§4.4).
- `src/config/color-palettes.ts`: unchanged registry; add brand-colour
  derivation using existing contrast helpers (§4.3).
- `src/config/features.ts`: unchanged. Directions never gate features.
- Apparently-dead code (`src/config/niches.ts`, `templates/shared/*`,
  unused beauty subcomponents, `RestaurantEditorial*`): **audited
  individually, item by item, with evidence of non-use; deletion of
  each item requires explicit owner approval (D-8).** No speculative
  or bulk deletion during D1. Items the owner keeps are documented as
  kept, so the audit does not repeat.

### 4.2 Data model

```ts
// design-directions.ts (evolved from design-variants.ts)

export type DesignDirectionId =
  // dental
  | 'dental-classic-professional'
  | 'dental-modern-minimal'
  | 'dental-premium-editorial'
  // restaurant
  | 'restaurant-fine-dining'
  | 'restaurant-modern-casual'
  | 'restaurant-moroccan-heritage'
  // beauty
  | 'beauty-quiet-luxury'
  | 'beauty-contemporary-studio'
  | 'beauty-moroccan-ritual'
  // legacy ids — retained, composition = today's layout
  | 'ivory-clinical-luxury'
  | 'modern-clinical'
  | 'family-dental-care'
  | 'restaurant-editorial'
  | 'beauty-modern';

export interface DesignDirection {
  id: DesignDirectionId;
  templateId: TemplateId; // bound to one niche
  name: { fr: string; ar: string }; // for admin/preview UI
  status: 'stable' | 'pilot' | 'legacy';
  /** Today's token layer, unchanged in spirit. */
  tokens: {
    fonts: { heading: FontId; body: FontId; arabic: FontId };
    radius: string;
    buttonStyle: 'square' | 'soft' | 'pill';
    sectionSpacing: 'compact' | 'regular' | 'spacious';
    imageTreatment: 'natural' | 'warm' | 'cool'; // now actually applied
  };
  typography: { scale: 'standard' | 'display' | 'editorial' };
  /** Structural composition — the new layer. Values must exist in
   *  section-registry layouts for that section. */
  composition: Partial<Record<SectionId, string>> & {
    header: string;
    hero: string;
    footer: string;
  };
  /** Default home section order; profile may override (layer D). */
  homeSections: SectionId[];
  mobile: {
    nav: 'drawer' | 'overlay' | 'bottom-bar';
    stickyAction?: 'call-whatsapp' | 'book' | 'reserve' | 'none';
  };
  image: {
    heroAspect: string; // e.g. '4/5' portrait, '16/9' bleed
    galleryAspect: string;
    mask?: 'none' | 'arch' | 'rounded';
  };
  compatiblePalettes: PaletteId[] | 'any-validated';
  /** Suitability inputs for preview warnings (§5), not hard gates. */
  requires?: {
    minGalleryImages?: number;
    heroOrientation?: 'portrait' | 'landscape' | 'any';
    wordmarkLogo?: boolean;
  };
}
```

Client-side config extends the existing `ThemeConfig` (both profile
models keep sharing it):

```ts
export interface ThemeConfig {
  /** New: design direction. Takes precedence over `variant`. */
  direction?: DesignDirectionId;
  /** Legacy token variant. Still honoured; mapped per §4.5. */
  variant: DesignVariant; // becomes optional in phase 2
  palette: PaletteId;
  brand?: BrandIdentity; // §4.3
  fonts?: { heading: string; body: string; arabic: string };
  radius?: string;
  buttonStyle?: 'square' | 'soft' | 'pill';
  sectionSpacing?: 'compact' | 'regular' | 'spacious';
  imageTreatment?: 'natural' | 'warm' | 'cool';
  /** Layer-D overrides; validated against template + entitlements. */
  sectionOrder?: SectionId[];
  hiddenSections?: SectionId[];
}
```

Resolution is one function used by all three templates:

```ts
export interface ResolvedDesign {
  direction: DesignDirection;
  theme: ResolvedTheme; // existing token resolution + brand
  composition: DesignDirection['composition'];
  homeSections: SectionId[]; // direction default ± profile override
  warnings: string[]; // suitability, for preview/admin
}
export function resolveDesign(
  templateId: TemplateId,
  config: ThemeConfig,
  assets?: { galleryCount: number; heroOrientation?: string; hasWordmark: boolean }
): ResolvedDesign;
```

Templates emit `data-direction={direction.id}` (all three, beauty
included) alongside existing `data-variant`/`data-palette` during
migration, and pass `layout={composition.hero}` etc. to sections.

### 4.3 Brand identity layer

```ts
export interface BrandIdentity {
  logo?: {
    src?: string; // primary (on light)
    srcOnDark?: string; // for dark headers/footers/heroes
    initials?: string; // fallback mark (existing dental behaviour)
    alt: LocalizedText;
    aspect?: 'horizontal' | 'stacked' | 'icon';
  };
  /** Client brand colours. Derived into a full token set and
   *  contrast-validated; invalid combinations fall back to the
   *  selected palette with a warning — never silently unreadable. */
  colors?: { primary: string; accent?: string; background?: string };
  fontPairing?: FontPairingId; // allowlist only; each pairing
  // includes a loaded Arabic face
}
```

- Font handling (D-9, approved): a curated self-hosted font registry
  (`FontId` → family stack + self-hosted files). Only fonts actually
  shipped may be referenced — this fixes the phantom
  `'Noto Naskh Arabic'` today. Before a pairing enters the registry,
  its licensing (self-hosting/commercial use), subsets (Latin +
  Arabic), weights and file-weight/performance are verified and
  recorded in the registry entry.
  Each direction names a default pairing; brand may choose another
  pairing from the direction's allowlist. Arabic face is mandatory in
  every pairing; a Latin-only brand font never leaves Arabic to
  fallback.
- Colour derivation reuses `contrastingText` / `accessibleAccent` /
  `validatePaletteContrast`. Brand colour is _input_, the token set is
  _derived and validated_; raw client hex never reaches CSS unchecked.
  No automatic colour extraction from logo files without owner/client
  approval.
- Imagery: extend `ImageRef`/`AssetRef` with optional
  `focalPoint?: { x: number; y: number }` and rely on existing
  width/height for orientation. Directions crop via `object-position`
  from the focal point; absent focal point = centre, with suitability
  warning for aggressive crops.

### 4.4 Component variants without duplicating templates

The niche template remains the orchestrator (metadata, SEO, gates,
page composition). Sections gain a `layout` prop:

```
src/templates/dental/
  DentalTemplate.astro            ← resolves design, passes layouts
  sections/
    Hero.astro                    ← switch on layout, shared data prep
    hero/HeroSplit.astro          ← classic (today's markup, moved)
    hero/HeroTypographic.astro    ← modern minimal
    hero/HeroEditorial.astro      ← premium editorial
    Treatments.astro + treatments/{Cards,List,EditorialRows}.astro
    Header.astro + header/{Standard,Minimal,Centred}.astro
    …
  styles/
    dental.css                    ← shared primitives + classic
    dental-modern.css             ← scoped [data-direction=…] or
    dental-editorial.css             layout classes only
```

Principles:

- **Same props, different markup.** Layout components receive the
  identical data view-model (profile slice + lang + helpers). Content,
  compliance text, demo labelling and entitlement checks live in the
  section wrapper / shared code — a layout cannot drop the demo banner,
  the "request ≠ confirmed appointment" disclaimer, or price rules,
  because it never owns that logic.
- **Extract, don't rewrite, the current layout.** Classic/legacy layout
  components start as today's markup moved verbatim; visual-diff tests
  prove existing sites unchanged (§8).
- **Primitives shared, composition distinct.** Buttons, eyebrow,
  container widths, focus styles, price formatting, WhatsApp hrefs are
  shared. Grids, hero structure, nav pattern, card systems are per
  direction. CSS is scoped by layout class / `data-direction`, loaded
  per template; a client build ships only its niche CSS (direction CSS
  for the other two dental directions is small; splitting per direction
  is an optimisation only if measured necessary).
- Restaurant/beauty first need the decomposition dental already has:
  `RestaurantFlagship` and `BeautyTemplate` monoliths split into
  section components with today's markup as the legacy layout, and
  Lumière's hardcoded rituals moved into profile data. That refactor is
  a prerequisite milestone for those niches, not part of the dental
  pilot.
- Dental's fixed `DentalContent` vs factory `sections[]`: **do not
  unify the profile models in this programme.** Direction config
  (`ThemeConfig`) is already shared; composition defaults come from
  the direction, dental page composition stays template-owned with
  direction layouts per section. Unification is a separate owner
  decision (D-6) with its own migration cost.

### 4.5 Compatibility and fallback

Fallback chain in `resolveDesign()` — a site must never break because
of design config:

1. `direction` present and belongs to the template → use it.
2. `direction` present but belongs to another template / unknown id →
   **studio build fails**; a client build uses the safe explicit
   fallback (template default direction) with a **visible build
   warning** naming the invalid value and the fallback used — never
   a silent substitution, never a broken page (D-5, approved).
3. No `direction`, legacy `variant` present → mapped direction:
   `ivory-clinical-luxury`, `modern-clinical`, `family-dental-care` →
   dental Classic composition with their existing token presets
   preserved (so Family Smile, Oum Rabii and Demo Dental render
   byte-for-byte the same layout, colours, radius as today);
   `restaurant-editorial` → Atlas's current flagship composition;
   `beauty-modern` → Lumière's current composition (formalised as
   Quiet Luxury once extracted, with legacy id retained as alias).
4. Neither → template default direction + default palette.
5. Palette incompatible with direction (curated lists, D-4) → studio
   build fails; client build falls back explicitly with a visible
   build warning (D-5). Brand colours failing contrast → validated
   derivation adjusts or falls back to the selected palette, with a
   visible warning (§4.3) — never silently unreadable, never silent
   at all.
6. Admin-stored configs: parser must preserve unknown fields
   (forward-compatible) instead of dropping them; old records without
   `direction` resolve via rule 3.

Existing-output guarantee: milestones D1–D2 (§7) are accepted only if
Family Smile, Oum Rabii, Demo Dental, Atlas and Lumière builds are
visually identical (screenshot diff) and structurally identical apart
from added `data-direction` attributes.

---

## 5. Design preview: same content, three directions

**Recommendation: studio preview first; CMS integration second, and
only as selection — live CMS preview last, if ever.**

Why: the public build does not read the CMS (§1.7). A CMS "preview"
today could only show screenshots or a mock, which would mislead.
The studio build already renders every profile under its slug with
noindex; extending it is small, honest and immediately useful for
sales conversations ("here is _your_ clinic in three designs").

### 5.1 Studio preview routes (pilot scope)

- Route shape: `/preview/{slug}/{direction}/` and
  `/preview/{slug}/{direction}/ar/`, plus the direction's subpages
  where the template has them (dental: soins, equipe, …). Generated
  **only** in studio builds (no `CLIENT_SLUG`), never in a per-client
  build — enforced by the existing build-target mechanism and an
  isolation test asserting preview routes are absent from client
  builds and other clients' content never appears.
- Implementation: `getStaticPaths` over (profile × directions for its
  template); the profile object is passed through with
  `theme: { ...profile.theme, direction }` overridden **in memory**.
  Content, logo, photos, FR/AR copy, services, prices, hours — all
  identical; only the direction changes. Palette/brand stay as
  configured, so the comparison isolates structure; an optional
  `?palette=`-style build-time variant is out of scope for the pilot.
- Safety: `noindex, nofollow`, canonical pointing at the real client
  URL (or self-canonical in studio), excluded from sitemap, demo
  banner rules unchanged (a concept profile stays labelled concept in
  every direction — preview never launders demo content into looking
  like a real published clinic). Preview URLs are unlisted studio
  links, consistent with current prospect-demo practice; they are not
  sent to a business without owner approval, same as today.
- Comparison index: `/preview/{slug}/` listing the three directions
  with FR/AR links and suitability warnings from `resolveDesign()`
  (e.g. "Premium Editorial: hero image is landscape, direction prefers
  portrait; gallery has 4 images, direction works best with 6+").
  Warnings inform the recommendation; they do not block previewing.
- Screenshots: generated from the preview routes (desktop + mobile,
  FR + AR) for proposals — a script, not a manual step, once the
  pilot is validated.

### 5.2 CMS phase (after pilot validation)

- Admin gains: direction picker (cards with name, positioning line,
  preview thumbnail), palette options filtered by direction
  compatibility, brand colour inputs with live contrast feedback,
  and links to the studio preview routes for that client/direction.
- Admin serializer/parser fixed to round-trip the full design config
  (direction, brand, overrides, unknown fields preserved).
- **Honesty boundary:** until a config→build bridge exists (public
  build reading CMS config, or a generated profile file committed from
  CMS), the CMS records the _chosen_ direction; it does not publish
  it. The UI must say so. Building that bridge is a separate decision
  (D-7) — it changes the deployment model for every client, not just
  design selection.
- If the bridge is later approved, preview becomes: save draft config
  → preview build (same routes as §5.1, fed from CMS) → approve →
  production build. The route design above already supports that;
  nothing in the pilot is thrown away.

---

## 6. Pilot strategy — Family Smile, three dental directions

Family Smile is the right pilot: dental sections are already
componentised, M2/M2.1 safeguards are fresh and tested, the profile is
a concept/demo (no real clinic is misrepresented), and its current
design becomes the Classic baseline for regression comparison.

Pilot rules:

- Same `family-smile.ts` profile, unmodified content. The three
  directions are compared via §5.1 preview routes. No invented clinic
  information in any direction; demo labelling identical in all three;
  M2.1 content-integrity/compliance rules (no unapproved testimonials,
  prices only as supplied, appointment request ≠ confirmation,
  patient-info page behaviour) verified per direction by tests (§8).
- Classic Professional = today's rendering (legacy mapping proof).
  Modern Minimal and Premium Editorial are new compositions using the
  same treatments/team/gallery/appointment data. Where a direction
  wants content the profile does not have (e.g. editorial pull-quote,
  stats), it renders without it — the pilot must prove graceful
  degradation, not prompt content invention.
- Entitlements unchanged: Family Smile is business/trial; treatment
  detail pages and review gating behave identically in all directions.
- Success criteria (§8) include FR + AR screenshots at mobile/tablet/
  desktop for all three, and an owner review of whether the three are
  _genuinely_ distinct — if Modern Minimal reads as "Classic with
  different radius", the pilot has failed its purpose and layouts get
  reworked before Atlas/Lumière investment.
- After validation: Atlas (restaurant) and Lumière (beauty) each need
  their decomposition milestone first (§4.4), then their three
  directions reusing the registry, resolver, preview routes and admin
  picker. No direction work for those niches before the dental pilot
  is accepted.

---

## 7. Implementation milestones (proposed sequence)

Each milestone stops for owner approval, per current working practice.
No milestone deploys or changes Cloudflare without separate approval;
previews remain studio/noindex until the owner says otherwise.

**D1 must not change existing rendered output** — not visually,
structurally, or in content, SEO metadata, links, RTL behaviour or
entitlement gating. It is registry/resolver/validation plumbing behind
the current rendering. **The old Classic rendering path remains
available and selectable** through D2 and beyond, and is retired only
after the new Classic implementation passes every regression check in
§8.3 and the owner approves retirement. If any check fails, sites stay
on the old path; the new path does not ship by default.

| #   | Milestone                                               | Contents                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Exit proof                                                                                                                                                                                              |
| --- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Foundation, **zero change to existing rendered output** | Direction registry in `design-variants.ts`; legacy mapping; `resolveDesign()`; template/section registry corrections; compatibility validation (studio fail / client-build explicit fallback + visible warning, D-5); `data-direction` on all templates; curated self-hosted font registry, every pairing with a real loaded Arabic font, licensing/subsets/weights/performance verified (D-9); individual dead-code audit report — **no deletion without per-item owner approval (D-8)**; admin parser round-trip fix | All five existing sites screenshot-, structure-, content-, SEO-, RTL-, link- and entitlement-identical; test suite green incl. new registry/validation tests; old Classic path still the rendering path |
| D2  | Dental composition plumbing                             | Section `layout` props; today's markup extracted verbatim as Classic layouts **alongside the retained old rendering path**; direction CSS scoping; `imageTreatment` actually applied                                                                                                                                                                                                                                                                                                                                   | Family Smile / Oum Rabii / Demo Dental identical output in new Classic vs old path across §8.3 checks; old path retired only on owner approval after all checks pass                                    |
| D3  | Dental Modern Minimal                                   | New header/hero/treatments/team/gallery/footer layouts + mobile bottom bar                                                                                                                                                                                                                                                                                                                                                                                                                                             | Preview route renders Family Smile FR/AR; §8 gates                                                                                                                                                      |
| D4  | Dental Premium Editorial                                | Editorial layouts, arch/full-bleed imagery, centred header/footer                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Same; suitability warnings demonstrated                                                                                                                                                                 |
| D5  | Studio preview & comparison                             | `/preview/{slug}/…` routes, comparison index, warnings, isolation tests, screenshot script                                                                                                                                                                                                                                                                                                                                                                                                                             | Same profile in 3 directions, FR/AR; absent from `CLIENT_SLUG` builds                                                                                                                                   |
| D6  | Admin direction selection                               | Direction cards, compatibility-filtered palettes, brand colours w/ contrast feedback, preview links; honest "records choice, does not publish" copy                                                                                                                                                                                                                                                                                                                                                                    | Admin check/build green; config round-trips                                                                                                                                                             |
| D7  | Restaurant directions                                   | Decompose `RestaurantFlagship`; Atlas legacy layout; Fine Dining / Modern Casual / Moroccan Heritage                                                                                                                                                                                                                                                                                                                                                                                                                   | Atlas identical in legacy; 3-direction preview                                                                                                                                                          |
| D8  | Beauty directions                                       | Decompose `BeautyTemplate`; Lumière rituals → profile data; Quiet Luxury formalised; Contemporary Studio / Moroccan Ritual                                                                                                                                                                                                                                                                                                                                                                                             | Lumière identical in Quiet Luxury; 3-direction preview                                                                                                                                                  |

Brand-identity features (§4.3) land incrementally: logo variants +
focal point in D2 (dental needs them for editorial crops), brand
colours + font pairings in D6 (admin-facing) with resolver support in
D1. Section order/hide overrides (layer D) land with D5 if the pilot
shows need; dental composition order per direction is direction-owned
until then.

---

## 8. Testing and acceptance criteria

Automated (extend existing `scripts/test-*.mjs` chain; no new framework):

1. **Registry integrity**: every direction's template exists; every
   composition layout exists in the section registry for that section;
   every template's `directions` list matches directions bound to it;
   legacy ids resolve; unknown direction/palette handling per §4.5.
2. **Compatibility validation**: direction↔template, palette↔direction,
   brand-colour contrast (reuse `validatePaletteContrast`), font
   pairing has Arabic face. Atlas/Lumière-shaped configs validate —
   regression test for §1.4.
3. **No-regression (Classic gate)**: existing five profiles build;
   Classic/legacy output is identical to baseline across **screenshot
   (desktop/mobile, FR/AR), structure (sections, heading order),
   content, SEO metadata/canonical/hreflang, RTL behaviour, links
   (incl. phone/WhatsApp hrefs) and entitlement gating**, plus demo
   banner state. D1 changes none of these. The old Classic rendering
   path remains available until every one of these checks passes on
   the new implementation and the owner approves retiring it.
4. **Per-direction content parity**: for Family Smile × 3 directions ×
   FR/AR — same business name, treatments, team, hours, contact,
   prices-as-supplied; no direction invents or drops facts; single
   `<h1>`; heading order valid; alt text present; demo labelling
   present; appointment disclaimer present; entitlement-gated content
   (treatment detail links, testimonials) identical across directions.
5. **SEO/canonical**: preview routes noindex + excluded from sitemap;
   production routes, canonicals, hreflang unchanged by direction;
   direction never changes URLs.
6. **Build isolation**: `CLIENT_SLUG` build contains only that client,
   no preview routes, no other direction's client content; studio
   build contains previews. (Extends existing A8 isolation tests.)
7. **Admin**: config round-trip preserves direction/brand/overrides/
   unknown fields; incompatible direction/palette cannot be saved;
   `check:admin` green.

Manual / owner-reviewed per direction:

8. Screenshots 360 / 768 / 1280 px, FR and AR (RTL checked visually:
   nav order, arrows, dotted leaders, arch masks, sticky bars).
9. Accessibility pass: contrast on real brand/palette combos, focus
   visible, touch targets ≥44px, `prefers-reduced-motion`, keyboard
   path through menus/lightboxes/forms, skip link present.
10. Performance: hero image weight per direction (full-bleed editorial
    must not ship desktop-weight images to mobile — responsive
    `srcset`/sizes required), font files subset and preloaded only
    for the active pairing, no layout shift from image masks.
11. **Commercial design-quality review (mandatory requirement 1)**:
    owner confirms each direction is a convincing, complete,
    sellable website design for a real Moroccan business in its
    niche — structurally distinct from the other directions, not a
    different hero or a recolouring — judged on the full page set
    (home + subpages, FR + AR, mobile + desktop), with realistic
    content volume and with weaker-asset variants (few photos, no
    wordmark logo) where §3.4 claims the direction tolerates them.
    A direction failing this review is reworked, not shipped.
12. **Reusability review (mandatory requirement 5)**: each dental
    direction is checked against a second, different clinic profile
    (different name length, logo form, palette/brand colours, photo
    set, treatment/team counts) before acceptance, proving Family
    Smile was pilot data, not a design constraint. No Family Smile
    name, copy, image or content-volume assumption may exist in
    direction code.

---

## 9. Risks and trade-offs

| Risk                                                           | Impact                                                             | Mitigation in this proposal                                                                                                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing sites change visually during refactor                 | Client trust; prospect demos already shared                        | Legacy mapping + verbatim extraction (D1–D2) gated on screenshot-identical proof before any new direction                                         |
| Direction × palette × brand-colour combinatorics               | Unreadable combos, untestable matrix                               | Compatibility lists or contrast-validated derivation; warnings; no per-section layout picking by clients                                          |
| Editorial/heritage directions with weak client assets          | Beautiful demo, broken real site; pressure to use stock as if real | Suitability warnings (§5.1), asset table (§3.4), demo imagery rules unchanged; direction recommended only when assets support it                  |
| SEO / canonical damage from preview routes                     | Duplicate content, indexed demos                                   | Studio-only generation, noindex, sitemap exclusion, canonical to real URL, isolation tests (§8.5–8.6)                                             |
| RTL regressions in new layouts                                 | Arabic experience breaks silently                                  | Logical CSS properties mandatory; AR screenshots in acceptance (§8.8); loaded Arabic fonts per pairing                                            |
| Accessibility regressions (overlay heroes, bottom bars, masks) | Contrast/keyboard failures                                         | §8.9 gate per direction; text-over-image only with scrim + contrast check; focus management reused from B1.1 lightbox/menu patterns               |
| Image licensing / weight                                       | Stock misuse; slow mobile pages                                    | `isDemo` labelling preserved in every layout; responsive images; focal-point crops instead of new stock; credits model (`photoCredits`) unchanged |
| Entitlement bypass via direction                               | Premium features appearing on essential plans                      | Layer separation (§2); parity test §8.4; direction naming kept distinct from package names in admin copy                                          |
| Admin/CMS expectations                                         | Owner/client believes CMS selection publishes                      | Honest UI copy; bridge as separate decision D-7 (§5.2)                                                                                            |
| Two profile models diverge further                             | Dental vs factory drift                                            | Shared `ThemeConfig`/resolver now; unification explicitly deferred with owner decision D-6, not accidental                                        |
| CSS growth (3 directions × 3 niches)                           | Bundle weight, maintenance                                         | Shared primitives, layout-scoped CSS, per-niche loading; measure before splitting per direction                                                   |
| Heritage directions becoming cliché                            | Brand damage, cultural pastiche                                    | Built from client's real space/materials/story only (§3); owner art-direction review at D7/D8                                                     |

Trade-off accepted by this design: directions are **curated wholes**.
A client cannot mix Modern Minimal hero with Editorial footer. That
constraint is what makes nine directions testable, previewable and
sellable; bespoke composition remains possible as paid custom work
outside the factory, not as configuration.

---

## 10. Owner decisions — APPROVED (D0 approval, 2026-12-24)

All ten decisions below are **approved** as recorded. They bind D1–D8;
changing one requires a new owner decision recorded here.

- **D-1 — APPROVED.** Adopt the nine proposed niche-specific design
  direction IDs (§4.2). Retain all five legacy variant IDs as
  compatibility aliases. Do not unnecessarily migrate existing
  profiles.
- **D-2 — APPROVED.** Dental / Family Smile is the first pilot.
  Complete all three dental directions before any restaurant or
  beauty direction work.
- **D-3 — APPROVED.** No arbitrary per-section layout mixing.
  Directions are curated visual compositions. Content, section
  visibility and permitted ordering may be configurable within the
  direction's rules.
- **D-4 — APPROVED.** Curated palette compatibility per direction.
  Custom brand colours only through validated colour derivation and
  contrast checks (§4.3); raw client hex never reaches CSS unchecked.
- **D-5 — APPROVED.** Invalid direction configurations **fail studio
  builds**. Client builds use a safe, explicit fallback with a
  **visible build warning**. Never silently render an unintended
  design (§4.5).
- **D-6 — APPROVED.** Profile-model unification deferred. Continue
  with the shared `ThemeConfig` across both profile models.
- **D-7 — APPROVED.** CMS-to-build bridge deferred. CMS selection
  records a choice and links previews; it must never imply a live
  site has changed (§5.2).
- **D-8 — APPROVED.** Dead code is audited **individually, item by
  item**; deletion of each item requires explicit owner approval.
  No speculative or bulk deletion during D1 (or any milestone).
  Note: decision D-8 is distinct from milestone D8 (beauty
  directions, §7).
- **D-9 — APPROVED.** Curated self-hosted font registry. Every
  pairing includes a real, loaded Arabic font. Font licensing,
  subsets, weights and performance are verified before a pairing
  enters the registry; unloaded font names (e.g. today's
  `'Noto Naskh Arabic'` reference) are not permitted.
- **D-10 — APPROVED.** Studio previews remain unlisted and noindex.
  Sharing a preview with a prospect requires owner approval.
  Concept/demo labels are preserved in every preview and direction.

Together with the five mandatory requirements in the executive
summary (commercial design quality; Classic preservation with the old
rendering path retained until all regression checks pass; direction/
entitlement independence; no safeguard bypass; Family Smile as pilot
data, not a design constraint), these decisions are the contract for
D1. **D1 is not started by this approval** — it begins on a separate
owner instruction and stops for owner review at its exit proof (§7).
---

## Appendix — evidence index (baseline `3ec64ac`)

- Palettes/variants/tokens: `src/config/color-palettes.ts`,
  `src/config/design-variants.ts` (`resolveTheme`, `themeCssVariables`;
  `imageTreatment` resolved, never consumed).
- Registries: `src/config/template-registry.ts` (one variant per
  niche; palettes missing atlas-ochre/lumiere-quiet-luxury),
  `src/config/section-registry.ts` (metadata only; gallery/dental
  inconsistency), `src/config/niches.ts` (stale),
  `src/config/features.ts` (entitlements).
- Profile models: `src/data/businesses/types.ts` (`BusinessProfile`,
  `ThemeConfig`), `src/data/businesses/factory-types.ts`
  (`WebsiteConfig`, `SectionInstance`); profiles in
  `src/data/businesses/clients/` and `src/data/businesses/factory/`.
- Rendering: `src/templates/TemplateRenderer.astro` (no dental),
  `src/templates/dental/DentalTemplate.astro` + `sections/*`,
  `src/templates/restaurant/RestaurantFlagship.astro` (only ordered-
  sections renderer), `src/templates/beauty/BeautyTemplate.astro`
  (fixed order, hardcoded Lumière rituals, no `data-variant`).
- Validation: `src/utils/factory-validation.ts` (no design
  compatibility checks).
- Admin: `apps/admin/src/components/ClientForm.tsx` (options from
  registry), `apps/admin/src/lib/clients.ts` (lossy serializer),
  `apps/admin/src/types.ts` (subset config); no Supabase use under
  `src/`.
- Build isolation: `src/utils/build-target.ts` (`CLIENT_SLUG`),
  `src/pages/[client]/`, `src/pages/factory/[client]/`,
  `src/pages/[...path].astro`.
- Fonts: `astro.config.ts` (Inter), `src/templates/beauty/styles/
beauty.css` (Fraunces, IBM Plex Sans Arabic); `'Noto Naskh Arabic'`
  referenced in `design-variants.ts`, loaded nowhere.

---

## 11. D1 implementation record (2026-12-24)

D1 was implemented on `feat/casablanca-business-sites` from baseline
`3ec64ac`, as a local commit only (not pushed, not deployed; see the
D1 final report for the commit hash). D2 and later milestones are
**not started**.

Implemented:

- Direction registry in `src/config/design-variants.ts`: nine new
  niche direction ids plus the five legacy ids as aliases
  (status `legacy`), canonical legacy mapping (three dental legacy
  variants → `dental-classic-professional` with token presets
  preserved; `restaurant-editorial` → `restaurant-fine-dining`;
  `beauty-modern` → `beauty-quiet-luxury`), composition/home-section/
  mobile metadata, curated palette compatibility, `validateDesignConfig()`
  and `resolveDesign()`. Directions whose layouts do not exist yet
  are status `planned` and are rejected by validation — they never
  silently render as another design. `dental-classic-professional`,
  `restaurant-fine-dining` and `beauty-quiet-luxury` are `stable`
  because their composition is the current rendering.
- D-5 behaviour: invalid design configuration fails studio builds
  (validation in `src/utils/validation.ts` /
  `src/utils/factory-validation.ts`, plus `resolveDesign` throwing);
  client builds warn visibly (`[design] WARNING … Falling back to the
template default design …`) and render the explicit template
  default. Valid configurations resolve through the unchanged
  `resolveTheme()`, so token output is identical to pre-D1.
- Template registry corrected: per-template `directions` lists,
  dental legacy variants all listed, `atlas-ochre` and
  `lumiere-quiet-luxury` added to their templates' palettes (Atlas
  and Lumière configurations are now valid in the admin too).
  Section registry: `layouts` declared per section; `gallery`
  corrected to include `dental-clinic`. `componentKey` metadata kept
  unchanged (see dead-code audit).
- `data-direction` attribute added to dental, restaurant and beauty
  template roots (legacy id for existing profiles). No
  direction-specific CSS or selectors; `data-variant`/`data-palette`
  behaviour unchanged (beauty still emits no `data-variant`, as
  before).
- Font registry `src/config/font-registry.ts` + `docs/FONT-LICENSES.md`:
  Inter, Fraunces, IBM Plex Sans Arabic and Amiri, all SIL OFL 1.1,
  with subsets, weights, file sizes and current loading sites
  recorded; approved pairings each include a shipped Arabic family.
  The phantom `'Noto Naskh Arabic'` stack name (never shipped/loaded)
  was replaced by the shipped `'IBM Plex Sans Arabic'` family name in
  legacy token stacks **without** adding any font loading to
  dental/restaurant, so Arabic still renders in the same system
  fallback as before. Actually loading an Arabic font in those
  templates changes typography and belongs to D2+ with owner review.
- Admin round-trip fix: direction and token overrides are preserved
  on parse/serialize/save (`apps/admin/src/lib/clients.ts`,
  `apps/admin/src/types.ts`, `ClientForm.tsx`). No direction selector
  was added; recording a direction does not publish anything (D-7).
- Dead-code audit: `docs/DEAD-CODE-AUDIT-D1.md` — 17 candidates
  audited item by item, **zero deletions** (D-8).
- Tests: `scripts/test-design-directions.mjs` (17 checks) added to
  `npm test`.

Zero-regression proof (studio build, baseline `3ec64ac` vs D1, both
72 HTML pages / 130 files): every non-HTML file byte-identical
(CSS, JS, images, fonts); 70 HTML pages differ only by the added
`data-direction` attribute and, on 58 dental/restaurant pages, the
Arabic font-stack family name described above; after normalising
exactly those two permitted differences, all 72 pages are identical
(content, structure, links incl. tel/WhatsApp, canonical, hreflang,
structured data, demo labels, entitlement-gated output). Client
builds for Family Smile, Atlas and Lumière pass the A8 isolation
tests. **Screenshot comparison was not performed**: no usable
headless browser was available in the implementation environment
(Playwright/Chromium download failed; the system Chromium is
policy-blocked for direct use), so visual equivalence is claimed on
the byte-level HTML/CSS/JS evidence above, not on screenshots. The
owner may request a screenshot pass before D2.

**Supersession notice (2026-12-25):** the external Windows
screenshot verification completed on 2026-12-25 supersedes the
historical NOT VERIFIED status in the paragraph above for the
tested screenshot scope: 120 screenshots, 60/60 baseline/D1.1
pairs pixel-identical by SHA-256, verdict PASS for that scope
(limitations recorded with the evidence). Complete evidence:
`docs/D1.1-VERIFICATION.md`, "External Windows screenshot
verification — PASS (2026-12-25)"; summary in §12 below.

Outstanding limitations: planned directions have declarative
composition metadata only; font pairings are registered but not wired
into templates beyond current loading; section `componentKey` values
still point at the audited dead layer until the owner decides those
items; the old Classic rendering path remains the only rendering
path and stays selectable until §8.3 checks pass on a new
implementation and the owner approves retirement.

## 12. D1.1 verification record (2026-12-24)

See `docs/D1.1-VERIFICATION.md` for the full evidence. Summary:
screenshot regression remains NOT VERIFIED (no supported browser
available; system Chromium policy-blocked; official Playwright
download failed with gateway 400 and its runtime approval timed
out). A clean-baseline rebuild corrected one D1 claim: Layout CSS
had gained an unused `.sticky` utility from Tailwind scanning the
new documents; excluding D1 documents/tests from Tailwind source
detection makes Layout CSS byte-identical to the clean baseline.
Font binaries were inspected directly (family, weight, cmap,
copyright, OFL licence URL in every file); Inter copyright corrected
to 2016. The Arabic font-stack rename (phantom Noto Naskh → shipped
but unloaded-in-dental/restaurant IBM Plex Sans Arabic) is presented
as owner Option A (restore baseline stack as documented legacy
exception) vs Option B (load the real Arabic font, visual change) —
neither implemented in D1.1, decision outstanding. D1 is not marked
accepted; D2 not started.

Owner decision recorded: Option A approved and implemented in the
D1.1 final verification commit — exact baseline Arabic stack
restored in the four dental/restaurant legacy variants as a
documented temporary compatibility exception, not an approved
pairing; real loaded Arabic font deferred to a separately approved
direction milestone. Authorized Playwright retry failed again
(gateway HTTP 400, exit 1); screenshot regression remains NOT
VERIFIED. See `docs/D1.1-VERIFICATION.md` final update.

Visual verification PASS (2026-12-25, owner-accepted for the
tested screenshot scope; supersedes the NOT VERIFIED status above
and in §11). Evidence was captured by the owner on an external
Windows machine with Chrome 159.0.8154.58 headless, baseline
`3ec64acd7511121bbe354995827db68263bef101` vs D1.1
`baaa6c1f7562ba99e04e368fe3c3d19f5c5ac941`, identical capture
conditions for both versions: 120 valid PNG screenshots, 60
matched baseline/D1.1 pairs, 60/60 pairs pixel-identical by
SHA-256, zero differing pairs, zero missing screenshots. Coverage:
five profiles (Family Smile, Centre Dentaire Oum Rabii, Demo
Dental, Atlas Restaurant, Lumière Beauty), home/inner/detail pages,
French and Arabic, desktop 1280x900 and mobile 390x844, dimensions
validated on every file. Scope limitations: first viewport only,
not full-page; no mobile touch or mobile user-agent emulation
(responsive behaviour driven by viewport width); interactive
behaviour not covered; local Arabic font installation status on
the capture machine not recorded (comparison remains valid: both
versions carry the identical Classic stack under Option A). Full
evidence: `docs/D1.1-VERIFICATION.md`, "External Windows
screenshot verification — PASS (2026-12-25)". This records
visual-verification acceptance for the tested scope only; it does
not retire Classic, authorize D2, push, or deploy — each remains a
separate explicit owner decision.

## 13. D2 record — dental composition plumbing (2026-12-26 to 2026-12-28)

Append-only record. Historical statements in §11–§12 are preserved
unchanged; this section records D2 only. D2 objective: make the
dental template composition-driven (direction registry → section
layout selection → rendered page) with today's markup as the Classic
layouts, legacy rendering remaining present and default. No new
visual direction was implemented; Modern Minimal (D3) and Premium
Editorial (D4) remain planned and rejected at resolve time.

Owner-approved decisions (2026-12-26): renderer switch is build-time
`DENTAL_RENDERER=composition`, unset by default, legacy default;
Classic layouts are `layout` prop branches in the existing dental
components, no duplicated Classic components; the shared section
registry was extended with the actual dental sections;
`imageTreatment` remains plumbing-only with no visual filters; logo
variants and focal-point rendering deferred to D3/D4; screenshot
proof dental-only, 36 legacy/composition pairs; dedicated
`scripts/test-dental-composition.mjs`; one local commit per approved
phase, no push.

### Phase 1 — composition model and validation (Gate G1 approved)

Commit `40dc8c82693761d074b2cadf8f415b778c5e9f04`
(`feat(factory): D2 Phase 1 dental composition model and validation`),
parent `b6106f9cdd9f56b787899165847c893067f4cda0`, 6 files changed,
578 insertions, 37 deletions. Eleven dental sections registered
(dental-header, dental-hero, dental-about, dental-treatments,
dental-team, dental-gallery, dental-why-testimonials,
dental-appointment, dental-location-footer, dental-treatment-detail,
dental-patient-info), each niche scope, dental-clinic only, `classic`
first layout with planned D3/D4 layouts declared. Dental direction
compositions corrected to cover exactly those sections; page
compositions mirror DentalTemplate.astro. `validateComposition()` /
`validateDirectionComposition()` reject unknown sections, unknown
layouts, missing/extra dental sections, sections from another
template, and declared-but-unimplemented layouts for stable/legacy
directions; wired into `validateDesignConfig()`. No rendering,
markup, CSS, profile, route, content or behaviour change: default
studio build byte-identical to the pre-Phase-1 build, 130 files each
side, 0 differing. Tests: 793 PASS / 0 FAIL (780 + 13 new
composition checks); check and check:admin exit 0; client builds
Family Smile 21 / Atlas 11 / Lumière 13 pages, A8 isolation 5/5 each.

### Phase 2 — composition renderer behind switch (Gate G2 approved)

Commit `df7ca454a77f7680683d814c64e75f709b23c938`
(`feat(factory): D2 Phase 2 composition renderer behind
DENTAL_RENDERER switch`), parent
`40dc8c82693761d074b2cadf8f415b778c5e9f04`, 13 files changed, 316
insertions, 93 deletions. The nine dental section components gained
optional `layout` props (default `classic`, guard throws on any
other value); frontmatter-only changes, markup verbatim. Inline
treatment-detail and patient-info markup was extracted verbatim into
`sections/TreatmentDetail.astro` and `sections/PatientInfo.astro` so
both renderers share one copy, including the appointment disclaimer.
`DentalTemplate.astro` assembles pages from the Phase 1 page
compositions with layout props from the resolved direction when
`DENTAL_RENDERER=composition`; unset or `legacy` renders the
original hardcoded composition; any other value fails the build
loudly (demonstrated). Entitlement checks, demo labels, appointment
disclaimers, SEO metadata, structured data and compliance logic
remain shared and single-sourced. Evidence: legacy studio build
byte-identical to Phase 1 baseline (130 files, 0 differing);
composition vs legacy 48 raw-differing files, 0 differing beyond the
approved `data-direction` value (legacy variant ids vs canonical
`dental-classic-professional`), 0 CSS files differing. Tests: 807
PASS / 0 FAIL; check and check:admin exit 0; studio builds 72 pages
both renderers; client builds and A8 isolation as Phase 1, plus
Family Smile client build under composition, 21 pages, A8 5/5.

### Phase 3 — visual verification (Gate G3, owner-accepted 2026-12-28)

Adapted Windows package prepared from the proven D1.1 package,
preserving the PowerShell 5.1 fixes (Start-Process argument handling
with embedded quotes, `[int]` casts in PNG IHDR parsing, UTF-8 BOM
in compare.ps1). Package `d2-visual-verification.zip`, 29,159,391
bytes, SHA-256
`1b12aefd4aebe29bbe3045e01291798463c4a45adadd67997b6799d3018fcc10`;
bundle `casablanca-d2.bundle` SHA-256
`1a3a52a656a42c7bc6c7836172a1e87f79d31f8a713d6b1fc65c2c610e9933c3`,
containing full history through `df7ca45…` including the accepted
D1.1 record and pre-D1 baseline.

Owner-reported and owner-accepted evidence (2026-12-28): 72 valid
PNG screenshots; 36 legacy/composition matched pairs; **36/36 pairs
SHA-256 identical**; 0 differing, 0 missing; independent archive
integrity and image-dimension checks passed; representative
screenshots inspected. Matrix: three dental profiles (Family Smile,
Centre Dentaire Oum Rabii, Demo Dental), home/inner/detail pages,
French and Arabic, desktop 1280x900 and mobile 390x844, legacy
renderer vs composition renderer from the same commit `df7ca45…`
under identical browser and viewport conditions, PNG signatures and
dimensions validated, pairs compared by SHA-256 with CSV report.

Capture environment as supplied to this record: Windows machine
(owner-executed). Browser name/version: NOT SUPPLIED in the
acceptance message. Node version: NOT SUPPLIED. Local Arabic font
availability (Noto Naskh Arabic / IBM Plex Sans Arabic installed or
not): NOT SUPPLIED. These fields are recorded as not supplied rather
than inferred; the comparison remains valid because both builds
carry the identical Classic Arabic stack under Option A, so any
local font affects both sides equally.

Scope limitations: first viewport only, not full-page; no mobile
touch or mobile user-agent emulation (responsive behaviour driven by
viewport width); interactive behaviour not covered (menus, forms,
accordions, sticky-action states); below-the-fold sections covered
indirectly by inner/detail routes and by the byte-level HTML/CSS
identity established at G2; dental profiles only — restaurant and
beauty templates were not part of the D2 matrix and were not changed
by D2. PASS applies to the tested screenshot scope only.

### D2 acceptance and standing restrictions

D2 is accepted for its approved scope: dental composition plumbing
with Classic layouts, composition renderer available behind
`DENTAL_RENDERER=composition`, legacy renderer present and default.
This acceptance does **not** switch the default renderer, does not
retire Classic, does not authorize D3/D4 implementation, and does
not authorize push, deployment or Cloudflare changes; each remains a
separate explicit owner decision. Planned directions remain
rejected at resolve time until their layouts are implemented in
separately approved milestones.

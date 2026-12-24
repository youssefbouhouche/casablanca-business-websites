# Phase 2 — Multi-Niche Architecture Validation

Phase 2 validates the proposed architecture without implementing the CMS,
Supabase, authentication, database migrations or production deployment.

## Result

The architecture passes the Phase 2 validation:

- Existing dental profiles remain on their existing routes and rendering path.
- A fictional restaurant/café is generated from a generic `WebsiteConfig`.
- A fictional beauty salon is generated from the same generic model.
- Both prototypes use registered template metadata and reusable components.
- No client-specific frontend component is required.
- Restaurant and beauty sections remain isolated.
- French and Arabic routes are generated with correct LTR/RTL metadata.
- Demo profiles are `noindex`.
- Section order is read from configuration.

## Representative categories

### Dental

The existing dental profiles remain the regression benchmark:

- Family Smile.
- Centre Dentaire Oum Rabii.
- Demo Dental Clinic.

Their existing routes, appearance and behavior were not changed.

The dental template is included in the typed template registry metadata.

### Restaurant / Café

Fictional demo:

- `/factory/restaurant-atlas-demo/`
- `/factory/restaurant-atlas-demo/ar/`

Validated requirements:

- menu categories;
- menu items;
- prices in MAD;
- gallery;
- opening hours;
- location;
- reservation request;
- WhatsApp contact;
- French and Arabic;
- demo/noindex behavior.

### Beauty Salon

Fictional demo:

- `/factory/beauty-salon-demo/`
- `/factory/beauty-salon-demo/ar/`

Validated requirements:

- services;
- prices;
- duration;
- staff profiles;
- gallery;
- opening hours;
- location;
- appointment request;
- promotional section;
- French and Arabic;
- demo/noindex behavior.

## Architecture validated

### Generic client configuration

`src/data/businesses/factory-types.ts` defines:

- `WebsiteConfig`;
- localized fields;
- immutable asset references;
- template/version selection;
- design variant/palette selection;
- section instances;
- section data types;
- contact, location, opening hours and SEO.

The model is not dental-specific.

### Template registry

`src/config/template-registry.ts` defines:

- template ID;
- display name;
- description;
- version;
- supported categories;
- available layouts;
- compatible sections;
- default section order;
- required/optional data;
- supported languages;
- design capabilities;
- preview metadata;
- component key.

The registry includes dental, restaurant/café and beauty templates.

The template selector can discover templates with:

```ts
templatesForCategory(selectedCategory);
```

No CMS navigation or wizard logic is required to display a newly registered
template.

### Section registry

`src/config/section-registry.ts` defines:

- section ID;
- display name;
- common/niche scope;
- supported templates;
- required/optional fields;
- editor kind;
- component key.

Common sections include:

- header;
- hero;
- introduction;
- gallery;
- opening hours;
- location;
- contact;
- social links;
- footer.

Niche sections include:

- restaurant menu;
- restaurant reservation;
- beauty services;
- beauty team;
- beauty appointment;
- beauty promotion.

### Shared components

The shared component layer is under `src/templates/shared/`:

- `SharedHeader`
- `SharedHero`
- `SharedIntro`
- `SharedGallery`
- `SharedOpeningHours`
- `SharedLocation`
- `SharedContact`
- `SharedSocialLinks`
- `SharedFooter`

These components contain no client name, slug or business fact.

### Niche components

Restaurant:

- `RestaurantMenu`
- `RestaurantReservation`

Beauty:

- `BeautyServices`
- `BeautyTeam`
- `BeautyAppointment`
- `BeautyPromotion`

These components are only used by their compatible template.

### Registered renderer

`src/templates/TemplateRenderer.astro` reads the template registry's
`componentKey` and selects the registered component.

The renderer contains no restaurant or beauty client-specific fact.

The two fictional clients are generated through:

- generic configuration;
- a registered template;
- registered reusable sections;
- a generic route.

No client-specific frontend component was created.

## Non-dental generation demonstration

The restaurant and beauty profiles are plain configuration objects:

- `src/data/businesses/factory/restaurant-atlas-demo.ts`
- `src/data/businesses/factory/beauty-salon-demo.ts`

The generic routes:

- `src/pages/factory/[client]/index.astro`
- `src/pages/factory/[client]/ar/index.astro`

call `TemplateRenderer` for both profiles.

The generated output proves:

- `restaurant-atlas-demo` uses `restaurant-cafe`;
- `beauty-salon-demo` uses `beauty-salon`;
- the restaurant menu does not appear on the beauty site;
- beauty services do not appear on the restaurant site;
- client names do not leak across profiles;
- section order comes from configuration;
- French and Arabic use separate localized content.

## Validation and tests

The following commands were executed:

- `npm run build` — passed.
- `npm test` — passed.
- `npm run check:astro` — passed with zero diagnostics.
- `npm run check:eslint` — passed.
- Targeted Prettier check for all Phase 1/2 files — passed.
- `npm run check:prettier` — failed only on the pre-existing
  `src/pages/index.astro` formatting warning.

The Phase 2 test script validates:

- both French routes;
- both Arabic routes;
- `lang` and `dir`;
- demo/noindex behavior;
- localized business names;
- localized alt text;
- restaurant menu independence;
- beauty service independence;
- no cross-category section rendering;
- configuration-defined section order;
- template/category discovery;
- template/section compatibility;
- common/niche section scopes;
- no client-specific facts in shared or niche frontend components.

## Files created

Architecture documentation:

- `docs/PHASE1_ARCHITECTURE_CLARIFICATION.md`
- `docs/PHASE2_VALIDATION.md`

Generic model and registries:

- `src/data/businesses/factory-types.ts`
- `src/config/template-registry.ts`
- `src/config/section-registry.ts`
- `src/utils/factory-validation.ts`

Fictional profiles:

- `src/data/businesses/factory/index.ts`
- `src/data/businesses/factory/restaurant-atlas-demo.ts`
- `src/data/businesses/factory/beauty-salon-demo.ts`

Registered renderer and routes:

- `src/templates/TemplateRenderer.astro`
- `src/pages/factory/[client]/index.astro`
- `src/pages/factory/[client]/ar/index.astro`

Shared components:

- `src/templates/shared/SharedHeader.astro`
- `src/templates/shared/SharedHero.astro`
- `src/templates/shared/SharedIntro.astro`
- `src/templates/shared/SharedGallery.astro`
- `src/templates/shared/SharedOpeningHours.astro`
- `src/templates/shared/SharedLocation.astro`
- `src/templates/shared/SharedContact.astro`
- `src/templates/shared/SharedSocialLinks.astro`
- `src/templates/shared/SharedFooter.astro`

Restaurant components:

- `src/templates/restaurant/RestaurantTemplate.astro`
- `src/templates/restaurant/RestaurantMenu.astro`
- `src/templates/restaurant/RestaurantReservation.astro`

Beauty components:

- `src/templates/beauty/BeautyTemplate.astro`
- `src/templates/beauty/BeautyServices.astro`
- `src/templates/beauty/BeautyTeam.astro`
- `src/templates/beauty/BeautyAppointment.astro`
- `src/templates/beauty/BeautyPromotion.astro`

Test:

- `scripts/test-phase2.mjs`

## Files modified

- `package.json`: Phase 2 test added to `npm test`.

No existing dental template, route, profile or appearance file was changed by
Phase 2.

## Database changes

None.

## Dependencies added

None.

## Limitations

- The prototypes are lightweight architecture validation, not polished
  commercial websites.
- The generic model is not yet the production database schema.
- CMS editing, authentication, media upload and publication are intentionally
  not implemented.
- The public media delivery architecture is documented but not implemented.
- A browser visual review was not performed.
- The Phase 2 generic model has not yet been used to migrate existing dental
  profiles.

## Security implications

- Both fictional profiles are demo/noindex.
- No credentials, secrets or real client data are used.
- The architecture remains static for public output.
- The generic configuration does not introduce database access or browser
  secrets.
- The template registry is compile-time metadata for this validation phase.

## Deployment requirements

No production deployment was performed.

The factory routes are local static output:

- `/factory/restaurant-atlas-demo/`
- `/factory/restaurant-atlas-demo/ar/`
- `/factory/beauty-salon-demo/`
- `/factory/beauty-salon-demo/ar/`

Production deployment, domain routing, Supabase, preview authorization and
CMS publication remain Phase 3+ work.

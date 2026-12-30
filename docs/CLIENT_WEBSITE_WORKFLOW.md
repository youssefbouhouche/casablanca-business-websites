# Client Website Production Workflow

This repository is the reusable production foundation for small-business websites in Morocco.

## Current stack

- Astro 7 + Tailwind CSS 4 (AstroWind starter)
- Static output by default
- TypeScript for reusable business content
- French and Arabic page variants, including RTL direction
- GitHub for source control and review
- Cloudflare Pages or another static host for deployment

## Project principles

1. Every customer gets an independent route/site deployment and their own domain.
2. Reuse components and layouts, never reuse another customer's branding or content.
3. Keep business facts in typed data files under `src/data/businesses/`.
4. Keep French and Arabic copy separate; do not machine-translate names, addresses or regulated claims without review.
5. Mark every prospect/demo as `concept`. Only change it to `approved` after the owner validates content and grants permission to publish.
6. Do not publish invented testimonials, qualifications, opening hours, prices, treatment claims or business history.
7. Use licensed client-supplied images or properly licensed stock images. Clearly label stock imagery in a concept.
8. Forms and appointment requests must have a real, tested delivery destination before being advertised as working.
9. Every site must pass a production build, accessibility review, mobile review and link/contact checks before handover.

## Add a new business

Dental clinics use the reusable template in `docs/DENTAL_TEMPLATE.md`:

1. Create `src/data/businesses/clients/<slug>.ts` using `BusinessProfile`.
2. Register it in `src/data/businesses/index.ts` (one line). The
   `[client]` routes generate `/<slug>/` (French) and `/<slug>/ar/`
   (Arabic, RTL) automatically — never create per-client page folders.
3. Use a business-specific theme and real, authorized images.
4. Confirm phone, address, map pin, service list, legal identity and all claims with the owner.
5. `npm run build && npm test`, then check both routes at desktop and mobile widths.
6. Deploy only after written approval and domain/hosting decisions.

## Business profile status

- `draft`: not generated publicly.
- `concept`: prospect design; not approved by the business (preview, noindex).
- `demo`: fictional demonstration profile (preview, noindex).
- `approved`: owner has approved the content and presentation.
- `published`: deployed to the agreed production domain.

## Pre-launch checklist

- [ ] Owner approved French and Arabic copy
- [ ] Business name, address, phone and map destination verified
- [ ] Services and professional credentials verified
- [ ] Images supplied or licensed for commercial use
- [ ] WhatsApp/call links tested on a real phone
- [ ] Forms tested end-to-end, if present
- [ ] Page titles, descriptions, canonical URL and social preview configured
- [ ] Mobile navigation, RTL layout and keyboard navigation checked
- [ ] `npm run check` passes
- [ ] `npm run build` passes
- [ ] Owner approved the final preview before DNS/public launch

## Current first implementation

Family Smile is the first dental-clinic concept. It is intentionally marked `concept`; it is not an official clinic website and must not be published as one without the clinic's approval.

## Build environment: origin, sitemap and robots

- `SITE_URL` is the single authoritative origin for canonical, hreflang,
  Open Graph and sitemap URLs. Set it to the deployment's real origin
  (for example `https://clinic.example.ma`). Without it, builds fall back
  to `https://example.com`, which is for local preview only.
- `SITE_ENV=production` enables the production sitemap/robots policy:
  the sitemap lists only `published`, non-demo client pages, and
  robots.txt allows crawling and advertises the sitemap.
- Any other `SITE_ENV` value (the default) is a preview build: no sitemap
  is emitted, pages carry `noindex, nofollow`, and robots.txt allows
  crawling so crawlers can read that directive. Concept/demo clients
  are additionally `noindex` in their page metadata in every build.

Node is pinned to 22.23.4 (`.nvmrc`, `.node-version`, CI). Cloudflare
Pages ignores `.nvmrc`; set `NODE_VERSION=22.23.4` in each Pages
project's environment variables.

## Per-client deployment (A8)

One codebase, one Cloudflare Pages project per client, same branch.
Projects differ only by environment variables:

- Studio preview: no `CLIENT_SLUG`, `SITE_ENV=preview` (default).
  All concepts under slug routes, directory index, noindex.
- Client preview: `CLIENT_SLUG=<slug>`, `SITE_URL=https://<preview-host>`.
  Only that business, FR at `/`, AR at `/ar/`, subpages at root.
- Client production: `CLIENT_SLUG=<slug>`, `SITE_URL=https://<client-domain>`,
  `SITE_ENV=production`. Build fails unless the profile is
  `status: 'published'` and `isDemo: false`.

New client runbook:

1. Add the typed profile/config file and one registry line.
2. Verify facts, photos and FR/AR copy with the owner.
3. Create the Pages project from this repo/branch, set the three env vars.
4. Attach the client domain, check canonical/hreflang/sitemap/robots.
5. Flip status to `published` only on owner approval, then deploy.

Verify isolation before launch: `npm run test:client-build -- <slug>`.

## Client photography assets

Local convention: `public/clients/<client-slug>/`. Profile image
references use the public path, for example
`/clients/family-smile/hero.jpg`. Remote demo images remain
supported for previews and are flagged `isDemo: true`; a paying
client launch requires the clinic's own photographs.

Delivery checklist per clinic:

- Hero image: wide, bright, real clinic or team, min 1600px wide.
- Clinic interior: reception, treatment rooms, equipment.
- Clinic exterior: entrance/signage for recognition on arrival.
- Dentist and team portraits: consistent background and crop.
- Treatment images: one per featured treatment where available.
- Gallery: 6-12 photographs across reception, rooms, equipment,
  team and environment, each with French and Arabic alt text.

File guidance: JPEG or WebP, sRGB, descriptive lowercase names
(`hero.jpg`, `reception.jpg`, `dr-name.jpg`), no patient faces
without written consent, no before/after imagery in dental
marketing content. Missing local files fail validation at build.

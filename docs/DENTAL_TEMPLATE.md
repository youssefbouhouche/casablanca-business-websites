# Dental Template v1 — Ivory Clinical Luxury

Reusable French/Arabic dental clinic template for the Website Factory.
A new clinic website is generated from a typed data profile — no template
code is edited per client.

## Preview routes

| Client                                     | French                 | Arabic                    |
| ------------------------------------------ | ---------------------- | ------------------------- |
| Family Smile (concept, unverified)         | `/family-smile/`       | `/family-smile/ar/`       |
| Clinique Dentaire Lumière (fictional demo) | `/demo-dental-clinic/` | `/demo-dental-clinic/ar/` |

Run locally: `npm run dev`, then open `http://localhost:4321/family-smile/`.

## Architecture

```
src/
  templates/dental/
    DentalTemplate.astro        # renders any dental profile, FR or AR
    sections/                   # Header, Hero, About, Treatments, Team,
                                # Gallery, WhyAndTestimonials, Appointment,
                                # LocationAndFooter
    styles/dental.css           # token-driven, logical properties (RTL-safe)
  data/businesses/
    types.ts                    # BusinessProfile + DentalContent model
    index.ts                    # client registry (validation runs here)
    clients/
      family-smile.ts           # demo client 1 (concept, unverified)
      demo-dental-clinic.ts     # demo client 2 (fictional)
  config/
    design-variants.ts          # ivory-clinical-luxury (+ future variants)
    niches.ts
  utils/
    localization.ts             # FR/AR interface strings, routes, direction
    validation.ts               # profile validation with actionable errors
    seo.ts                      # per-client metadata + Dentist structured data
    whatsapp.ts                 # phone normalisation, tel:/wa.me links
  pages/[client]/index.astro    # French route for every active client
  pages/[client]/ar/index.astro # Arabic route for every active client
```

Rules that keep it reusable:

- Templates never branch on a client slug and never contain client facts.
  `npm test` fails if a client name/slug appears in template code.
- French and Arabic content are authored independently in the profile.
  Nothing is machine-translated at render time. Arabic pages render
  `lang="ar" dir="rtl"` with logical CSS properties.
- Claims are data: hours, prices, durations, qualifications, testimonials
  and WhatsApp numbers render only when the profile supplies them.
  Empty `openingHours` renders "hours to confirm", never invented hours.
  No testimonials = the section is hidden.
- `status: 'draft'` profiles are not generated. `concept`/`demo` profiles
  are previews: demo banner, `noindex`, demonstration images labelled.

## Add a new dental client

1. Copy `src/data/businesses/clients/demo-dental-clinic.ts` to
   `src/data/businesses/clients/<slug>.ts` and replace every field with the
   clinic's confirmed information (see the example below).
2. Register it in `src/data/businesses/index.ts` (one import + one array entry).
3. `npm run build && npm test` — validation errors name the exact missing
   French/Arabic field, duplicate id, bad colour or bad phone number.
4. Preview `/<slug>/` and `/<slug>/ar/` at mobile and desktop widths.

That is all: routes, language switcher, SEO, structured data, sitemap
entries and the appointment form are generated from the profile.

## Change clinic branding

Everything visual is in `profile.theme` (see `src/config/design-variants.ts`):

- Colours: `background, surface, secondaryBackground, primary, primaryDark,
accent, mutedText, text, border` (hex). Ivory Clinical Luxury defaults:
  `#F8F7F2 / #FFFFFF / #DCE5DF / #24483D / #C8AD83 / #66716B / #202923 / #E7E9E4`.
- Fonts: `heading` (editorial serif), `body`, `arabic`.
- `radius`, `buttonStyle` (`square|soft|pill`), `sectionSpacing`,
  `imageTreatment`, and `variant`
  (`ivory-clinical-luxury` now; `modern-clinical` / `family-dental-care`
  token presets are prepared, same content model).
- Logo: `profile.logo.src` for an image, or `logo.initials` for the
  text-based fallback. Hero image: `dental.heroImage`.

## Add treatments / team / gallery

- Treatments: append to `dental.treatments` with a unique `id`, French and
  Arabic `name`/`description`, optional `image`, `order`, `featured`,
  `priceFrom {amount, currency}` and `durationMinutes`. Price/duration
  render only when present. Layout holds for 3, 6, 9+ services.
- Team: append to `dental.team` (`name`, `title`, optional `specialty`,
  `bio`, `photo`, verified `qualifications`, `languages`). One, two or many
  practitioners all lay out correctly.
- Gallery: append to `dental.gallery` with `src`, FR/AR `alt`, optional
  `caption` and `category`. Set `isDemo: true` on stock/demo visuals so
  they are labelled; replace with the clinic's own photos before launch.
- Images are plain URLs or site paths in the profile — replaceable without
  touching template code. Provide `width`/`height` to avoid layout shift.

## Edit French / Arabic content

Every business string is `{ fr: '…', ar: '…' }`. Interface strings (nav,
form labels, validation messages, day names) live in
`src/utils/localization.ts`, authored per language. Keep Arabic natural,
not literal; never add letter-spacing to Arabic (the stylesheet already
removes it under `dir="rtl"`).

## Appointment enquiries

The form validates name, phone, service and consent, prevents double
submission, and then:

- with `contact.whatsapp` set (a mobile): opens WhatsApp with a pre-filled,
  localised enquiry built from the form;
- without it (e.g. a landline): shows the prepared enquiry and a call button.

It never claims a booking is confirmed — the disclaimer says the clinic
will recontact the patient. To add a real backend later, replace the
submit handler in `sections/Appointment.astro` with a POST to your endpoint;
the profile fields do not change.

## SEO

Per client, per language in `profile.seo`: `title`, `description`,
optional `ogImage`, and `domain` once the client's domain exists (enables
canonical + absolute hreflang URLs). `Dentist` structured data is built
only from supplied facts — ratings/reviews/hours are never invented.
Preview (`concept`/`demo`) sites are `noindex`; set `status: 'published'`
and `isDemo: false` only after owner approval.

## Generate a preview / prepare for publication

```bash
npm ci
npm run build   # static output in dist/
npm test        # routing, RTL, switcher, links, SEO, no-hardcoding checks
npm run check   # astro check + ESLint + Prettier
```

Before publication: owner-approved FR/AR copy, verified phone/address/
hours/services/credentials, clinic's own or licensed photos (remove
`isDemo`), real WhatsApp number tested on a phone, domain set in
`profile.seo.domain`, status changed from `concept`/`demo`, and a visual
check at 320/375/430/768/1024/1440/1920px in both languages.

## Complete example: a new clinic profile (skeleton)

```ts
// src/data/businesses/clients/clinique-exemple.ts
import { designVariants } from '~/config/design-variants';
import type { BusinessProfile } from '~/data/businesses/types';

export const cliniqueExemple: BusinessProfile = {
  slug: 'clinique-exemple',
  category: 'dental-clinic',
  status: 'concept', // draft | concept | demo | approved | published
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: { fr: 'Clinique Exemple', ar: 'عيادة المثال' },
  logo: { initials: 'CE', alt: { fr: 'Logo Clinique Exemple', ar: 'شعار عيادة المثال' } },
  tagline: { fr: 'Centre dentaire · Casablanca', ar: 'مركز طب الأسنان · الدار البيضاء' },
  contact: { phone: '+212 5 22 00 00 00', whatsapp: '+212 6 00 00 00 00', countryCode: '212' },
  location: {
    address: { fr: '1, rue Exemple', ar: '1، شارع المثال' },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
  },
  openingHours: [
    { day: 'monday', opens: '09:00', closes: '19:00' },
    { day: 'sunday', closed: true },
  ],
  theme: designVariants['ivory-clinical-luxury'],
  seo: {
    fr: { title: 'Clinique Exemple — Dentiste à Casablanca', description: '…' },
    ar: { title: 'عيادة المثال — طبيب أسنان بالدار البيضاء', description: '…' },
  },
  dental: {
    hero: {
      fr: {
        eyebrow: 'Votre sourire, notre priorité',
        headline: '…',
        intro: '…',
        primaryCta: 'Prendre rendez-vous',
        secondaryCta: 'Découvrir nos soins',
      },
      ar: {
        eyebrow: 'ابتسامتكم أولويتنا',
        headline: '…',
        intro: '…',
        primaryCta: 'احجز موعداً',
        secondaryCta: 'اكتشف علاجاتنا',
      },
    },
    heroImage: { src: '/images/clinique-exemple/hero.jpg', alt: { fr: '…', ar: '…' }, width: 1500, height: 1100 },
    trustIndicators: [/* up to 4, client-approved claims only */],
    about: {
      copy: {
        fr: { kicker: 'Le cabinet', title: '…', short: '…', long: '…' },
        ar: { kicker: 'عن المركز', title: '…', short: '…', long: '…' },
      },
      image: { src: '…', alt: { fr: '…', ar: '…' } },
    },
    treatmentsIntro: {
      fr: { kicker: '…', title: 'Nos soins', intro: '…' },
      ar: { kicker: '…', title: 'علاجاتنا', intro: '…' },
    },
    treatments: [
      {
        id: 'consultation',
        name: { fr: 'Consultation et diagnostic', ar: 'الاستشارة والتشخيص' },
        description: { fr: '…', ar: '…' },
      },
    ],
    teamIntro: {
      fr: { kicker: '…', title: 'Notre équipe', intro: '…' },
      ar: { kicker: '…', title: 'فريقنا', intro: '…' },
    },
    team: [
      {
        id: 'dr-exemple',
        name: { fr: 'Dr Exemple', ar: 'الدكتور مثال' },
        title: { fr: 'Chirurgien-dentiste', ar: 'طبيب أسنان' },
        bio: { fr: '…', ar: '…' },
      },
    ],
    galleryIntro: {
      fr: { kicker: '…', title: 'Galerie', intro: '…' },
      ar: { kicker: '…', title: 'المعرض', intro: '…' },
    },
    gallery: [],
    whyChooseUs: {
      copy: { fr: { kicker: '…', title: 'Pourquoi nous choisir' }, ar: { kicker: '…', title: 'لماذا تختاروننا' } },
      items: [],
    },
    // testimonials omitted until approved reviews exist
    appointment: {
      copy: {
        fr: { kicker: 'Rendez-vous', title: 'Demander un rendez-vous', intro: '…' },
        ar: { kicker: 'المواعيد', title: 'اطلبوا موعداً', intro: '…' },
      },
      whatsappMessage: { fr: 'Bonjour, je souhaite demander un rendez-vous.', ar: 'مرحباً، أود طلب موعد.' },
    },
  },
};
```

Then register it in `src/data/businesses/index.ts` and build. No other file changes.

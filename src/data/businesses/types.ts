/**
 * Website Factory — business profile model.
 *
 * A profile is data only. Shared templates must never branch on a client
 * slug or embed client facts; every client difference lives here.
 * French and Arabic content are authored independently — nothing is
 * machine-translated at render time.
 */

export type Lang = 'fr' | 'ar';

import type { CommercialConfig } from '~/config/features';
export type { CommercialConfig };

/** Dental multi-page routes (M2). Treatment detail is entitlement-gated. */
export type DentalPage =
  'home' | 'a-propos' | 'soins' | 'equipe' | 'galerie' | 'infos-patient' | 'contact' | 'mentions-legales';

export interface Localized<T> {
  fr: T;
  ar: T;
}

export type LocalizedText = Localized<string>;

export interface ImageRef {
  src: string;
  alt: LocalizedText;
  width?: number;
  height?: number;
  /** True when the image is a demonstration visual, not the client's own photo. */
  isDemo?: boolean;
}

export interface GalleryImage extends ImageRef {
  id: string;
  category?: 'reception' | 'treatment-room' | 'equipment' | 'team' | 'environment';
  caption?: LocalizedText;
}

export type DesignVariant =
  'ivory-clinical-luxury' | 'modern-clinical' | 'family-dental-care' | 'restaurant-editorial' | 'beauty-modern';

/**
 * Design directions (D1 foundation, decisions D-1/D-3).
 * Nine niche-specific directions plus the five legacy variant ids,
 * retained as compatibility aliases. Existing profiles keep their
 * legacy `variant` assignment; `direction` is optional and takes
 * precedence when present. See src/config/design-variants.ts.
 */
export type DesignDirectionId =
  | 'dental-classic-professional'
  | 'dental-modern-minimal'
  | 'dental-premium-editorial'
  | 'restaurant-fine-dining'
  | 'restaurant-modern-casual'
  | 'restaurant-moroccan-heritage'
  | 'beauty-quiet-luxury'
  | 'beauty-contemporary-studio'
  | 'beauty-moroccan-ritual'
  | DesignVariant;

export interface ThemeConfig {
  /**
   * Design direction (D1+). Optional: absent means the legacy
   * `variant` below resolves through the legacy mapping.
   * Directions whose layouts are not yet implemented are rejected by
   * validation (studio) / fall back explicitly (client build) — they
   * never silently render as another design.
   */
  direction?: DesignDirectionId;
  variant: DesignVariant;
  palette: import('~/config/color-palettes').PaletteId;
  fonts?: {
    heading: string;
    body: string;
    arabic: string;
  };
  /** CSS length, e.g. "2px" (editorial) or "14px" (soft). */
  radius?: string;
  buttonStyle?: 'square' | 'soft' | 'pill';
  sectionSpacing?: 'compact' | 'regular' | 'spacious';
  imageTreatment?: 'natural' | 'warm' | 'cool';
}

export type WeekDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface OpeningHour {
  day: WeekDay;
  /** "09:00" 24h. Omit both times when closed. */
  opens?: string;
  closes?: string;
  closed?: boolean;
}

export interface Treatment {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category?: LocalizedText;
  image?: ImageRef;
  order?: number;
  featured?: boolean;
  /** Detailed description for the treatment page; clinic-supplied only. */
  longDescription?: LocalizedText;
  /** What happens during treatment, as ordered steps; clinic-supplied only. */
  process?: Localized<string[]>;
  /** Who the treatment is suitable for; clinic-supplied only. */
  suitableFor?: Localized<string[]>;
  /** Only shown when the client supplied and approved it. */
  priceFrom?: { amount: number; currency: string };
  /** Price range when the clinic supplies one; never invented. */
  priceRange?: { min: number; max: number; currency: string };
  durationMinutes?: number;
  /** URL slug for the detail page; defaults to id. */
  slug?: string;
  faq?: { question: LocalizedText; answer: LocalizedText }[];
  relatedIds?: string[];
  seo?: Localized<{ title: string; description: string }>;
}

export interface TeamMember {
  id: string;
  name: LocalizedText;
  title: LocalizedText;
  specialty?: LocalizedText;
  bio: LocalizedText;
  photo?: ImageRef;
  /** Only verified, client-supplied qualifications. */
  qualifications?: Localized<string[]>;
  languages?: string[];
  order?: number;
}

export interface TrustIndicator {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface WhyItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Testimonial {
  id: string;
  author: LocalizedText;
  text: LocalizedText;
  date?: string;
  source?: LocalizedText;
}

export interface DentalContent {
  hero: Localized<{
    eyebrow: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    trustNote?: string;
  }>;
  heroImage: ImageRef;
  trustIndicators: TrustIndicator[];
  about: {
    copy: Localized<{ kicker: string; title: string; short: string; long: string }>;
    image: ImageRef;
    secondaryImage?: ImageRef;
  };
  treatmentsIntro: Localized<{ kicker: string; title: string; intro: string }>;
  treatments: Treatment[];
  teamIntro: Localized<{ kicker: string; title: string; intro: string }>;
  team: TeamMember[];
  galleryIntro: Localized<{ kicker: string; title: string; intro: string }>;
  gallery: GalleryImage[];
  whyChooseUs: {
    copy: Localized<{ kicker: string; title: string }>;
    items: WhyItem[];
  };
  testimonialsIntro?: Localized<{ kicker: string; title: string }>;
  /** Omit entirely when no approved testimonials exist — section is hidden. */
  testimonials?: Testimonial[];
  appointment: {
    copy: Localized<{ kicker: string; title: string; intro: string }>;
    /** Pre-filled WhatsApp enquiry prefix, per language. */
    whatsappMessage: LocalizedText;
  };
}

export interface BusinessProfile {
  slug: string;
  category: 'dental-clinic' | 'restaurant' | 'garage' | 'professional-services' | 'other';
  /** draft profiles are never generated; concept/demo are previews (noindex). */
  status: 'draft' | 'concept' | 'demo' | 'approved' | 'published';
  isDemo?: boolean;
  languages: Lang[];
  businessName: LocalizedText;
  shortName?: LocalizedText;
  logo?: { src?: string; initials: string; alt: LocalizedText };
  tagline: LocalizedText;
  contact: {
    phone: string;
    /** Mobile number able to receive WhatsApp. Omit for landlines. */
    whatsapp?: string;
    email?: string;
    /** For normalising local numbers, e.g. "212" for Morocco. */
    countryCode?: string;
  };
  location: {
    address: LocalizedText;
    city: LocalizedText;
    mapsUrl?: string;
    coordinates?: { lat: number; lng: number };
  };
  /** Empty array = hours not confirmed; the site says so instead of inventing them. */
  openingHours: OpeningHour[];
  socialLinks?: { instagram?: string; facebook?: string; tiktok?: string; linkedin?: string };
  legalLinks?: { label: LocalizedText; href: string }[];
  /**
   * Clinic-confirmed patient information only. Every field is
   * optional and omitted from rendering when absent — never invent
   * insurance arrangements or emergency procedures.
   */
  /**
   * Clinic-supplied legal content, rendered verbatim. Absent fields
   * are omitted; the template never generates legal text.
   */
  legal?: {
    notice?: LocalizedText;
    privacy?: LocalizedText;
  };
  patientInfo?: {
    /** AMO/mutuelle information exactly as confirmed by the clinic. */
    insurance?: LocalizedText;
    emergency?: {
      phone: string;
      note?: LocalizedText;
    };
  };
  theme: ThemeConfig;
  /** Canonical commercial state (M1 registry). Absent = essential/trial. */
  commercial?: CommercialConfig;
  seo: {
    /** Canonical origin once the client's domain exists, e.g. https://example.ma */
    domain?: string;
    fr: { title: string; description: string; ogImage?: string };
    ar: { title: string; description: string; ogImage?: string };
  };
  dental: DentalContent;
}

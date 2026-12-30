import type { DesignDirectionId, DesignVariant, ThemeConfig } from './types';

export type Lang = 'fr' | 'ar';

export type WebsitePage =
  'home' | 'menu' | 'story' | 'gallery' | 'contact' | 'services' | 'equipe' | 'galerie' | 'a-propos';

export interface Localized<T> {
  fr: T;
  ar: T;
}

export type LocalizedText = Localized<string>;

export type BusinessCategory = 'dental-clinic' | 'restaurant-cafe' | 'beauty-salon' | 'hotel' | 'real-estate';

export type TemplateId = 'dental-clinic' | 'restaurant-cafe' | 'beauty-salon';

export type SectionId =
  | 'header'
  | 'hero'
  | 'intro'
  | 'experiences'
  | 'signature-dishes'
  | 'gallery'
  | 'testimonials'
  | 'opening-hours'
  | 'location'
  | 'contact'
  | 'social-links'
  | 'menu'
  | 'reservation'
  | 'beauty-services'
  | 'beauty-team'
  | 'beauty-appointment'
  | 'promotion'
  | 'footer'
  // Dental sections (D2 Phase 1): the actual components rendered by
  // DentalTemplate.astro. Dental profiles use BusinessProfile, not
  // WebsiteConfig section data, so their SectionDataMap entries are
  // empty records; these ids exist for the shared section registry
  // and design-direction compositions.
  | 'dental-header'
  | 'dental-hero'
  | 'dental-about'
  | 'dental-treatments'
  | 'dental-team'
  | 'dental-gallery'
  | 'dental-why-testimonials'
  | 'dental-appointment'
  | 'dental-location-footer'
  | 'dental-treatment-detail'
  | 'dental-patient-info'
  | 'dental-legal-info';

export type WeekDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface OpeningHour {
  day: WeekDay;
  opens?: string;
  closes?: string;
  closed?: boolean;
}

export interface AssetRef {
  id: string;
  version: string;
  src: string;
  alt: LocalizedText;
  width?: number;
  height?: number;
  isDemo?: boolean;
  galleryCategory?: {
    id: string;
    label: LocalizedText;
  };
}

export interface PhotoCredit {
  title: LocalizedText;
  author: string;
  license: string;
  sourceUrl: string;
}

export interface HeroData {
  eyebrow: LocalizedText;
  headline: LocalizedText;
  intro: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  primaryAction?: 'reservation' | 'menu';
  secondaryAction?: 'reservation' | 'menu';
  image: AssetRef;
}

export interface IntroData {
  kicker: LocalizedText;
  title: LocalizedText;
  copy: LocalizedText;
  image?: AssetRef;
}

export interface RestaurantExperience {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image?: AssetRef;
}

export interface ExperiencesData {
  kicker: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  experiences: RestaurantExperience[];
}

export interface SignatureDish {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  price: number;
  currency?: string;
  image: AssetRef;
  popular?: boolean;
}

export interface SignatureDishesData {
  kicker: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  dishes: SignatureDish[];
  menuCta: LocalizedText;
}

export interface GalleryData {
  title: LocalizedText;
  intro: LocalizedText;
  images: AssetRef[];
}

export interface RestaurantTestimonial {
  id: string;
  quote: LocalizedText;
  author: LocalizedText;
  source?: LocalizedText;
  rating?: number;
}

export interface TestimonialsData {
  kicker: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  disclaimer: LocalizedText;
  testimonials: RestaurantTestimonial[];
}

export interface OpeningHoursData {
  title: LocalizedText;
  unknownText: LocalizedText;
}

export interface LocationData {
  title: LocalizedText;
  directionsLabel: LocalizedText;
  mapsUrl?: string;
  embedUrl?: string;
  parking?: LocalizedText;
}

export interface ContactData {
  title: LocalizedText;
  intro: LocalizedText;
  whatsappMessage: LocalizedText;
  callLabel: LocalizedText;
  whatsappLabel: LocalizedText;
}

export interface SocialLinksData {
  title: LocalizedText;
}

export interface MenuCategory {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  price?: number;
  currency?: string;
  popular?: boolean;
  dietary?: Localized<string[]>;
  allergens?: Localized<string[]>;
}

export interface MenuData {
  title: LocalizedText;
  intro: LocalizedText;
  categories: MenuCategory[];
  items: MenuItem[];
}

export interface ReservationData {
  title: LocalizedText;
  intro: LocalizedText;
  buttonLabel: LocalizedText;
  whatsappMessage: LocalizedText;
  image?: AssetRef;
  serviceDetails?: LocalizedText;
  instructions?: LocalizedText;
  phoneLabel?: LocalizedText;
}

export interface BeautyService {
  id: string;
  category?: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  durationMinutes?: number;
  price?: number;
  currency?: string;
}

export interface BeautyServicesData {
  title: LocalizedText;
  intro: LocalizedText;
  services: BeautyService[];
}

export interface BeautyTeamMember {
  id: string;
  name: LocalizedText;
  title: LocalizedText;
  bio: LocalizedText;
  photo?: AssetRef;
}

export interface BeautyTeamData {
  title: LocalizedText;
  intro: LocalizedText;
  members: BeautyTeamMember[];
}

export interface BeautyAppointmentData {
  title: LocalizedText;
  intro: LocalizedText;
  buttonLabel: LocalizedText;
  whatsappMessage: LocalizedText;
}

export interface PromotionData {
  title: LocalizedText;
  copy: LocalizedText;
  buttonLabel: LocalizedText;
}

export interface SectionDataMap {
  header: Record<string, never>;
  hero: HeroData;
  intro: IntroData;
  experiences: ExperiencesData;
  'signature-dishes': SignatureDishesData;
  gallery: GalleryData;
  testimonials: TestimonialsData;
  'opening-hours': OpeningHoursData;
  location: LocationData;
  contact: ContactData;
  'social-links': SocialLinksData;
  menu: MenuData;
  reservation: ReservationData;
  'beauty-services': BeautyServicesData;
  'beauty-team': BeautyTeamData;
  'beauty-appointment': BeautyAppointmentData;
  promotion: PromotionData;
  footer: Record<string, never>;
  // Dental sections render from BusinessProfile (see SectionId note).
  'dental-header': Record<string, never>;
  'dental-hero': Record<string, never>;
  'dental-about': Record<string, never>;
  'dental-treatments': Record<string, never>;
  'dental-team': Record<string, never>;
  'dental-gallery': Record<string, never>;
  'dental-why-testimonials': Record<string, never>;
  'dental-appointment': Record<string, never>;
  'dental-location-footer': Record<string, never>;
  'dental-treatment-detail': Record<string, never>;
  'dental-patient-info': Record<string, never>;
  'dental-legal-info': Record<string, never>;
}

export type SectionInstance = {
  [K in SectionId]: {
    id: string;
    type: K;
    enabled: boolean;
    order: number;
    data: SectionDataMap[K];
  };
}[SectionId];

export type DesignVariantId = DesignVariant;
export type { DesignDirectionId };

export type { PaletteId } from '~/config/color-palettes';
import type { CommercialConfig } from '~/config/features';
export type { CommercialConfig, FeatureId, PackageId, SubscriptionStatus } from '~/config/features';

export interface WebsiteConfig {
  slug: string;
  category: BusinessCategory;
  status: 'draft' | 'concept' | 'demo' | 'approved' | 'published';
  isDemo?: boolean;
  languages: Lang[];
  businessName: LocalizedText;
  shortName?: LocalizedText;
  logo?: AssetRef;
  tagline: LocalizedText;
  contact: {
    phone: string;
    whatsapp?: string;
    email?: string;
    countryCode?: string;
  };
  location: {
    address: LocalizedText;
    city: LocalizedText;
    mapsUrl?: string;
  };
  openingHours: OpeningHour[];
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  commercial?: CommercialConfig;
  template: {
    id: TemplateId;
    version: string;
  };
  design: ThemeConfig;
  pages?: Partial<
    Record<
      WebsitePage,
      {
        enabled?: boolean;
        seo?: {
          fr: { title: string; description: string };
          ar: { title: string; description: string };
        };
      }
    >
  >;
  sections: SectionInstance[];
  photoCredits?: PhotoCredit[];
  seo: {
    domain?: string;
    fr: { title: string; description: string };
    ar: { title: string; description: string };
  };
}

export function isFactoryPageEnabled(config: WebsiteConfig, page: WebsitePage): boolean {
  return config.pages?.[page]?.enabled !== false;
}

export function getSection<T extends SectionId>(
  config: WebsiteConfig,
  type: T
): Extract<SectionInstance, { type: T }> | undefined {
  return config.sections.find((section) => section.type === type) as Extract<SectionInstance, { type: T }> | undefined;
}

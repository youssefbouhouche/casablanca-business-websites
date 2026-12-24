import type { SectionId, TemplateId } from '~/data/businesses/factory-types';

export interface SectionDefinition {
  id: SectionId;
  name: string;
  scope: 'common' | 'niche';
  supportedTemplates: TemplateId[];
  requiredFields: string[];
  optionalFields: string[];
  editorKind: 'single' | 'list';
  componentKey: string;
  /**
   * Layout ids a design direction may select for this section
   * (D1 foundation; declarative metadata — templates do not consume
   * layouts until the direction milestones D2+). The first layout is
   * the current/legacy composition where one exists.
   */
  layouts: string[];
}

export const sectionRegistry: Record<SectionId, SectionDefinition> = {
  header: {
    id: 'header',
    name: 'Header',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['businessName'],
    optionalFields: ['logo', 'navigation'],
    editorKind: 'single',
    componentKey: 'SharedHeader',
    layouts: ['standard', 'minimal', 'centred', 'compact'],
  },
  hero: {
    id: 'hero',
    name: 'Hero',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['headline', 'intro', 'primaryCta', 'image'],
    optionalFields: ['eyebrow', 'secondaryCta'],
    editorKind: 'single',
    componentKey: 'SharedHero',
    layouts: ['split', 'typographic', 'full-bleed', 'framed-arch', 'collage'],
  },
  intro: {
    id: 'intro',
    name: 'Introduction',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['title', 'copy'],
    optionalFields: ['kicker', 'image'],
    editorKind: 'single',
    componentKey: 'SharedIntro',
    layouts: ['split', 'editorial', 'stacked'],
  },
  experiences: {
    id: 'experiences',
    name: 'Restaurant experiences',
    scope: 'niche',
    supportedTemplates: ['restaurant-cafe'],
    requiredFields: ['title', 'experiences'],
    optionalFields: ['kicker', 'intro', 'image'],
    editorKind: 'list',
    componentKey: 'RestaurantExperiences',
    layouts: ['grid', 'editorial-rows'],
  },
  'signature-dishes': {
    id: 'signature-dishes',
    name: 'Signature dishes',
    scope: 'niche',
    supportedTemplates: ['restaurant-cafe'],
    requiredFields: ['title', 'dishes'],
    optionalFields: ['kicker', 'intro', 'menuCta', 'popular'],
    editorKind: 'list',
    componentKey: 'RestaurantSignatureDishes',
    layouts: ['cards', 'editorial-rows', 'framed-cards'],
  },
  gallery: {
    id: 'gallery',
    name: 'Gallery',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['title', 'images'],
    optionalFields: ['intro'],
    editorKind: 'list',
    componentKey: 'SharedGallery',
    layouts: ['grid', 'masonry', 'sequence', 'arch-grid'],
  },
  testimonials: {
    id: 'testimonials',
    name: 'Guest testimonials',
    scope: 'niche',
    supportedTemplates: ['restaurant-cafe'],
    requiredFields: ['title', 'testimonials'],
    optionalFields: ['kicker', 'intro', 'disclaimer', 'rating', 'source'],
    editorKind: 'list',
    componentKey: 'RestaurantTestimonials',
    layouts: ['cards', 'strip'],
  },
  'opening-hours': {
    id: 'opening-hours',
    name: 'Opening hours',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['title', 'hours'],
    optionalFields: ['unknownText'],
    editorKind: 'list',
    componentKey: 'SharedOpeningHours',
    layouts: ['list', 'panel'],
  },
  location: {
    id: 'location',
    name: 'Location',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['address', 'city'],
    optionalFields: ['mapsUrl', 'coordinates'],
    editorKind: 'single',
    componentKey: 'SharedLocation',
    layouts: ['split', 'panel'],
  },
  contact: {
    id: 'contact',
    name: 'Contact',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['phone'],
    optionalFields: ['email', 'whatsapp', 'whatsappMessage'],
    editorKind: 'single',
    componentKey: 'SharedContact',
    layouts: ['split', 'panel', 'minimal'],
  },
  'social-links': {
    id: 'social-links',
    name: 'Social links',
    scope: 'common',
    supportedTemplates: ['restaurant-cafe', 'beauty-salon'],
    requiredFields: ['links'],
    optionalFields: ['title'],
    editorKind: 'list',
    componentKey: 'SharedSocialLinks',
    layouts: ['row', 'prominent'],
  },
  menu: {
    id: 'menu',
    name: 'Menu',
    scope: 'niche',
    supportedTemplates: ['restaurant-cafe'],
    requiredFields: ['categories', 'items'],
    optionalFields: ['intro', 'price', 'popular'],
    editorKind: 'list',
    componentKey: 'RestaurantMenu',
    layouts: ['list', 'cards', 'framed-panels'],
  },
  reservation: {
    id: 'reservation',
    name: 'Reservation request',
    scope: 'niche',
    supportedTemplates: ['restaurant-cafe'],
    requiredFields: ['title', 'buttonLabel', 'whatsappMessage'],
    optionalFields: ['intro'],
    editorKind: 'single',
    componentKey: 'RestaurantReservation',
    layouts: ['panel', 'split'],
  },
  'beauty-services': {
    id: 'beauty-services',
    name: 'Beauty services',
    scope: 'niche',
    supportedTemplates: ['beauty-salon'],
    requiredFields: ['title', 'services'],
    optionalFields: ['intro', 'price', 'durationMinutes'],
    editorKind: 'list',
    componentKey: 'BeautyServices',
    layouts: ['price-list', 'cards', 'ritual-groups'],
  },
  'beauty-team': {
    id: 'beauty-team',
    name: 'Beauty team',
    scope: 'niche',
    supportedTemplates: ['beauty-salon'],
    requiredFields: ['title', 'members'],
    optionalFields: ['intro', 'photo'],
    editorKind: 'list',
    componentKey: 'BeautyTeam',
    layouts: ['cards', 'portraits', 'profiles'],
  },
  'beauty-appointment': {
    id: 'beauty-appointment',
    name: 'Appointment request',
    scope: 'niche',
    supportedTemplates: ['beauty-salon'],
    requiredFields: ['title', 'buttonLabel', 'whatsappMessage'],
    optionalFields: ['intro'],
    editorKind: 'single',
    componentKey: 'BeautyAppointment',
    layouts: ['panel', 'split'],
  },
  promotion: {
    id: 'promotion',
    name: 'Promotion',
    scope: 'niche',
    supportedTemplates: ['beauty-salon'],
    requiredFields: ['title', 'copy', 'buttonLabel'],
    optionalFields: [],
    editorKind: 'single',
    componentKey: 'BeautyPromotion',
    layouts: ['band', 'panel'],
  },
  footer: {
    id: 'footer',
    name: 'Footer',
    scope: 'common',
    supportedTemplates: ['dental-clinic', 'restaurant-cafe', 'beauty-salon'],
    requiredFields: ['businessName'],
    optionalFields: ['legalLinks', 'socialLinks'],
    editorKind: 'single',
    componentKey: 'SharedFooter',
    layouts: ['columns', 'minimal', 'centred', 'pattern-band'],
  },
};

export function sectionsForTemplate(templateId: TemplateId): SectionDefinition[] {
  return Object.values(sectionRegistry).filter((section) => section.supportedTemplates.includes(templateId));
}

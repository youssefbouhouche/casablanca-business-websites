import type { PaletteId } from './color-palettes';
import type {
  BusinessCategory,
  DesignDirectionId,
  DesignVariantId,
  SectionId,
  TemplateId,
} from '~/data/businesses/factory-types';

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  description: string;
  version: string;
  supportedCategories: BusinessCategory[];
  availableLayouts: string[];
  compatibleSections: SectionId[];
  defaultSections: Array<{ type: SectionId; enabled: boolean; order: number }>;
  requiredData: string[];
  optionalData: string[];
  supportedLanguages: Array<'fr' | 'ar'>;
  designCapabilities: {
    /** Legacy token variants valid for this template (compatibility). */
    variants: DesignVariantId[];
    /** Design directions bound to this template, incl. legacy aliases (D1). */
    directions: DesignDirectionId[];
    /** Palettes offered for this template; per-direction curated lists
     *  in design-variants.ts are the validation authority (D-4). */
    palettes: PaletteId[];
  };
  preview: {
    desktop?: string;
    mobile?: string;
  };
  componentKey: 'DentalTemplate' | 'RestaurantTemplate' | 'BeautyTemplate';
}

export const templateRegistry: Record<TemplateId, TemplateDefinition> = {
  'dental-clinic': {
    id: 'dental-clinic',
    name: 'Dental Clinic',
    description: 'Reusable French/Arabic dental clinic template.',
    version: '1.0.0',
    supportedCategories: ['dental-clinic'],
    availableLayouts: ['clinical-editorial'],
    // Actual DentalTemplate sections (D2 Phase 1 reconciliation).
    compatibleSections: [
      'dental-header',
      'dental-hero',
      'dental-about',
      'dental-treatments',
      'dental-team',
      'dental-gallery',
      'dental-why-testimonials',
      'dental-appointment',
      'dental-location-footer',
      'dental-treatment-detail',
      'dental-patient-info',
      'dental-legal-info',
    ],
    defaultSections: [
      { type: 'dental-header', enabled: true, order: 10 },
      { type: 'dental-hero', enabled: true, order: 20 },
      { type: 'dental-about', enabled: true, order: 30 },
      { type: 'dental-treatments', enabled: true, order: 40 },
      { type: 'dental-team', enabled: true, order: 50 },
      { type: 'dental-gallery', enabled: true, order: 60 },
      { type: 'dental-why-testimonials', enabled: true, order: 70 },
      { type: 'dental-appointment', enabled: true, order: 80 },
      { type: 'dental-location-footer', enabled: true, order: 90 },
    ],
    requiredData: ['identity', 'contact', 'location', 'dental-content'],
    optionalData: ['team', 'testimonials', 'opening-hours'],
    supportedLanguages: ['fr', 'ar'],
    designCapabilities: {
      variants: ['ivory-clinical-luxury', 'modern-clinical', 'family-dental-care'],
      directions: [
        'dental-classic-professional',
        'dental-modern-minimal',
        'dental-premium-editorial',
        'ivory-clinical-luxury',
        'modern-clinical',
        'family-dental-care',
      ],
      palettes: ['ivory-forest', 'porcelain-navy', 'sage-champagne', 'slate-platinum'],
    },
    preview: {},
    componentKey: 'DentalTemplate',
  },
  'restaurant-cafe': {
    id: 'restaurant-cafe',
    name: 'Restaurant / Café',
    description: 'Lightweight restaurant and café template with menu and reservation sections.',
    version: '0.1.0',
    supportedCategories: ['restaurant-cafe'],
    availableLayouts: ['restaurant-editorial'],
    compatibleSections: [
      'header',
      'hero',
      'intro',
      'experiences',
      'signature-dishes',
      'menu',
      'gallery',
      'testimonials',
      'opening-hours',
      'location',
      'reservation',
      'contact',
      'social-links',
      'footer',
    ],
    defaultSections: [
      { type: 'header', enabled: true, order: 10 },
      { type: 'hero', enabled: true, order: 20 },
      { type: 'intro', enabled: true, order: 30 },
      { type: 'experiences', enabled: true, order: 40 },
      { type: 'signature-dishes', enabled: true, order: 50 },
      { type: 'menu', enabled: true, order: 60 },
      { type: 'gallery', enabled: true, order: 70 },
      { type: 'testimonials', enabled: true, order: 80 },
      { type: 'opening-hours', enabled: true, order: 90 },
      { type: 'location', enabled: true, order: 100 },
      { type: 'reservation', enabled: true, order: 110 },
      { type: 'contact', enabled: true, order: 120 },
      { type: 'footer', enabled: true, order: 130 },
    ],
    requiredData: ['identity', 'contact', 'location', 'menu'],
    optionalData: [
      'experiences',
      'signature-dishes',
      'gallery',
      'testimonials',
      'opening-hours',
      'reservation',
      'social-links',
    ],
    supportedLanguages: ['fr', 'ar'],
    designCapabilities: {
      variants: ['restaurant-editorial'],
      directions: [
        'restaurant-fine-dining',
        'restaurant-modern-casual',
        'restaurant-moroccan-heritage',
        'restaurant-editorial',
      ],
      // atlas-ochre is Atlas's production palette; it was missing here,
      // which made the flagship configuration invalid in the admin.
      palettes: ['atlas-ochre', 'ivory-forest', 'deep-teal-sand', 'burgundy-pearl', 'midnight-gold'],
    },
    preview: {},
    componentKey: 'RestaurantTemplate',
  },
  'beauty-salon': {
    id: 'beauty-salon',
    name: 'Beauty Salon',
    description: 'Lightweight beauty salon template with services, prices, staff and appointments.',
    version: '0.1.0',
    supportedCategories: ['beauty-salon'],
    availableLayouts: ['beauty-modern'],
    compatibleSections: [
      'header',
      'hero',
      'intro',
      'beauty-services',
      'beauty-team',
      'gallery',
      'opening-hours',
      'location',
      'beauty-appointment',
      'promotion',
      'contact',
      'social-links',
      'footer',
    ],
    defaultSections: [
      { type: 'header', enabled: true, order: 10 },
      { type: 'hero', enabled: true, order: 20 },
      { type: 'intro', enabled: true, order: 30 },
      { type: 'beauty-services', enabled: true, order: 40 },
      { type: 'beauty-team', enabled: true, order: 50 },
      { type: 'gallery', enabled: true, order: 60 },
      { type: 'opening-hours', enabled: true, order: 70 },
      { type: 'location', enabled: true, order: 80 },
      { type: 'beauty-appointment', enabled: true, order: 90 },
      { type: 'contact', enabled: true, order: 100 },
      { type: 'footer', enabled: true, order: 110 },
    ],
    requiredData: ['identity', 'contact', 'location', 'beauty-services'],
    optionalData: ['team', 'gallery', 'opening-hours', 'promotion', 'social-links'],
    supportedLanguages: ['fr', 'ar'],
    designCapabilities: {
      variants: ['beauty-modern'],
      directions: ['beauty-quiet-luxury', 'beauty-contemporary-studio', 'beauty-moroccan-ritual', 'beauty-modern'],
      // lumiere-quiet-luxury is Lumière's production palette; it was
      // missing here, which made the flagship configuration invalid.
      palettes: ['lumiere-quiet-luxury', 'porcelain-navy', 'burgundy-pearl', 'slate-platinum', 'sage-champagne'],
    },
    preview: {},
    componentKey: 'BeautyTemplate',
  },
};

export const templateList = Object.values(templateRegistry);

export function templatesForCategory(category: BusinessCategory): TemplateDefinition[] {
  return templateList.filter((template) => template.supportedCategories.includes(category));
}

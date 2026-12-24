import type { PaletteId } from './color-palettes';
import type { BusinessCategory, DesignVariantId, SectionId, TemplateId } from '~/data/businesses/factory-types';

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
    variants: DesignVariantId[];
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
    compatibleSections: ['header', 'hero', 'intro', 'gallery', 'opening-hours', 'location', 'contact', 'footer'],
    defaultSections: [
      { type: 'header', enabled: true, order: 10 },
      { type: 'hero', enabled: true, order: 20 },
      { type: 'intro', enabled: true, order: 30 },
      { type: 'gallery', enabled: true, order: 40 },
      { type: 'opening-hours', enabled: true, order: 50 },
      { type: 'location', enabled: true, order: 60 },
      { type: 'contact', enabled: true, order: 70 },
      { type: 'footer', enabled: true, order: 80 },
    ],
    requiredData: ['identity', 'contact', 'location', 'dental-content'],
    optionalData: ['team', 'testimonials', 'opening-hours'],
    supportedLanguages: ['fr', 'ar'],
    designCapabilities: {
      variants: ['ivory-clinical-luxury'],
      palettes: ['ivory-forest', 'porcelain-navy', 'sage-champagne'],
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
      palettes: ['ivory-forest', 'deep-teal-sand', 'burgundy-pearl'],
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
      palettes: ['porcelain-navy', 'burgundy-pearl', 'slate-platinum'],
    },
    preview: {},
    componentKey: 'BeautyTemplate',
  },
};

export const templateList = Object.values(templateRegistry);

export function templatesForCategory(category: BusinessCategory): TemplateDefinition[] {
  return templateList.filter((template) => template.supportedCategories.includes(category));
}

import { templateList } from '~/config/template-registry';
import type { BusinessCategory } from '~/data/businesses/factory-types';

export const categoryLabels: Record<BusinessCategory, string> = {
  'dental-clinic': 'Cabinet dentaire',
  'restaurant-cafe': 'Restaurant / Café',
  'beauty-salon': 'Institut de beauté',
  hotel: 'Hôtel',
  'real-estate': 'Immobilier',
};

export const categoryOptions = Array.from(new Set(templateList.flatMap((template) => template.supportedCategories)));

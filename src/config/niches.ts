/** Niches the factory can generate. Only dental is implemented in v1. */
export const niches = {
  'dental-clinic': { template: 'dental', variant: 'ivory-clinical-luxury', implemented: true },
  restaurant: { template: null, variant: null, implemented: false },
  garage: { template: null, variant: null, implemented: false },
  'professional-services': { template: null, variant: null, implemented: false },
  other: { template: null, variant: null, implemented: false },
} as const;

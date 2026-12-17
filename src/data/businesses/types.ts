export interface BusinessSitePage {
  lang: 'fr' | 'ar';
  businessName: string;
  eyebrow: string;
  headline: string;
  intro: string;
  services: string[];
  address: string;
  phone: string;
  cta: string;
  secondaryCta: string;
  notice: string;
}

/**
 * A business profile contains the approved, shared business facts and
 * separately authored French and Arabic page content.
 *
 * Keep claims, qualifications, opening hours, testimonials and service lists
 * out of this file until the business owner has confirmed them.
 */
export interface BusinessProfile {
  slug: string;
  category: 'dental-clinic' | 'restaurant' | 'garage' | 'professional-services' | 'other';
  status: 'concept' | 'content-pending' | 'approved' | 'published';
  contact: {
    phone: string;
  };
  pages: {
    fr: BusinessSitePage;
    ar: BusinessSitePage;
  };
}

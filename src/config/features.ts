/**
 * Central feature registry, package definitions and entitlement
 * resolution. Single source of truth for commercial features.
 * No prices here: pricing is a commercial decision configured later.
 */
import type { BusinessCategory } from '~/data/businesses/factory-types';

export const featureIds = [
  // Shared
  'multilingual-fr-ar',
  'whatsapp-actions',
  'maps-hours',
  'gallery',
  'reviews-integration',
  'faq',
  'promotions',
  'multiple-locations',
  'online-booking',
  // Restaurant
  'menu-full',
  'menu-dietary-allergens',
  'menu-download-print',
  'events-private-dining',
  'reservation-request-form',
  'chef-storytelling',
  'seasonal-menus',
  // Dental
  'treatments-catalogue',
  'treatment-detail-pages',
  'team-profiles',
  'patient-first-visit-guide',
  'patient-journey',
  'before-after-gallery',
  'advanced-appointment-form',
  'technology-showcase',
  // Beauty
  'services-catalogue',
  'service-detail-pages',
  'appointment-request-form',
  'specialist-selection',
  'gift-vouchers',
  'loyalty-membership',
] as const;

export type FeatureId = (typeof featureIds)[number];

export interface FeatureDefinition {
  id: FeatureId;
  label: { fr: string; ar: string };
  niches: BusinessCategory[];
  /** Lowest package that includes this feature by default. */
  tier: PackageId;
}

export const packageIds = ['essential', 'business', 'premium'] as const;
export type PackageId = (typeof packageIds)[number];
export type SubscriptionStatus = 'trial' | 'active' | 'suspended' | 'cancelled';

const ALL: BusinessCategory[] = ['restaurant-cafe', 'dental-clinic', 'beauty-salon'];
const R: BusinessCategory[] = ['restaurant-cafe'];
const D: BusinessCategory[] = ['dental-clinic'];
const B: BusinessCategory[] = ['beauty-salon'];

export const featureRegistry: Record<FeatureId, FeatureDefinition> = {
  'multilingual-fr-ar': {
    id: 'multilingual-fr-ar',
    label: { fr: 'Français / العربية', ar: 'الفرنسية / العربية' },
    niches: ALL,
    tier: 'essential',
  },
  'whatsapp-actions': {
    id: 'whatsapp-actions',
    label: { fr: 'Actions WhatsApp et téléphone', ar: 'واتساب والهاتف' },
    niches: ALL,
    tier: 'essential',
  },
  'maps-hours': {
    id: 'maps-hours',
    label: { fr: 'Carte et horaires', ar: 'الخريطة وساعات العمل' },
    niches: ALL,
    tier: 'essential',
  },
  gallery: { id: 'gallery', label: { fr: 'Galerie', ar: 'المعرض' }, niches: ALL, tier: 'essential' },
  'reviews-integration': {
    id: 'reviews-integration',
    label: { fr: 'Avis clients', ar: 'آراء العملاء' },
    niches: ALL,
    tier: 'business',
  },
  faq: { id: 'faq', label: { fr: 'FAQ', ar: 'الأسئلة الشائعة' }, niches: ALL, tier: 'business' },
  promotions: {
    id: 'promotions',
    label: { fr: 'Promotions et offres saisonnières', ar: 'العروض الموسمية' },
    niches: ALL,
    tier: 'premium',
  },
  'multiple-locations': {
    id: 'multiple-locations',
    label: { fr: 'Plusieurs adresses', ar: 'عناوين متعددة' },
    niches: ALL,
    tier: 'premium',
  },
  'online-booking': {
    id: 'online-booking',
    label: { fr: 'Réservation en ligne (fournisseur)', ar: 'الحجز عبر الإنترنت' },
    niches: ALL,
    tier: 'premium',
  },
  'menu-full': { id: 'menu-full', label: { fr: 'Menu complet', ar: 'القائمة الكاملة' }, niches: R, tier: 'essential' },
  'menu-dietary-allergens': {
    id: 'menu-dietary-allergens',
    label: { fr: 'Allergènes et régimes', ar: 'مسببات الحساسية' },
    niches: R,
    tier: 'business',
  },
  'menu-download-print': {
    id: 'menu-download-print',
    label: { fr: 'Menu téléchargeable / imprimable', ar: 'قائمة قابلة للطباعة' },
    niches: R,
    tier: 'business',
  },
  'events-private-dining': {
    id: 'events-private-dining',
    label: { fr: 'Événements et privatisation', ar: 'الفعاليات والحجز الخاص' },
    niches: R,
    tier: 'business',
  },
  'reservation-request-form': {
    id: 'reservation-request-form',
    label: { fr: 'Demande de réservation', ar: 'طلب حجز طاولة' },
    niches: R,
    tier: 'business',
  },
  'chef-storytelling': {
    id: 'chef-storytelling',
    label: { fr: 'Chef et récit', ar: 'الشيف والحكاية' },
    niches: R,
    tier: 'business',
  },
  'seasonal-menus': {
    id: 'seasonal-menus',
    label: { fr: 'Menus spéciaux (Ramadan, brunch)', ar: 'قوائم خاصة' },
    niches: R,
    tier: 'premium',
  },
  'treatments-catalogue': {
    id: 'treatments-catalogue',
    label: { fr: 'Catalogue des soins', ar: 'فهرس العلاجات' },
    niches: D,
    tier: 'essential',
  },
  'treatment-detail-pages': {
    id: 'treatment-detail-pages',
    label: { fr: 'Pages soins détaillées', ar: 'صفحات علاج مفصلة' },
    niches: D,
    tier: 'business',
  },
  'team-profiles': {
    id: 'team-profiles',
    label: { fr: 'Profils de l’équipe', ar: 'ملفات الفريق' },
    niches: D,
    tier: 'essential',
  },
  'patient-first-visit-guide': {
    id: 'patient-first-visit-guide',
    label: { fr: 'Guide première visite', ar: 'دليل الزيارة الأولى' },
    niches: D,
    tier: 'business',
  },
  'patient-journey': {
    id: 'patient-journey',
    label: { fr: 'Parcours patient', ar: 'مسار المريض' },
    niches: D,
    tier: 'business',
  },
  'before-after-gallery': {
    id: 'before-after-gallery',
    label: { fr: 'Galerie avant/après (consentement)', ar: 'معرض قبل/بعد' },
    niches: D,
    tier: 'premium',
  },
  'advanced-appointment-form': {
    id: 'advanced-appointment-form',
    label: { fr: 'Demande de rendez-vous avancée', ar: 'طلب موعد متقدم' },
    niches: D,
    tier: 'premium',
  },
  'technology-showcase': {
    id: 'technology-showcase',
    label: { fr: 'Technologies et équipements', ar: 'التقنيات والمعدات' },
    niches: D,
    tier: 'premium',
  },
  'services-catalogue': {
    id: 'services-catalogue',
    label: { fr: 'Catalogue des services', ar: 'فهرس الخدمات' },
    niches: B,
    tier: 'essential',
  },
  'service-detail-pages': {
    id: 'service-detail-pages',
    label: { fr: 'Pages services détaillées', ar: 'صفحات خدمات مفصلة' },
    niches: B,
    tier: 'business',
  },
  'appointment-request-form': {
    id: 'appointment-request-form',
    label: { fr: 'Formulaire de demande de rendez-vous', ar: 'نموذج طلب موعد' },
    niches: B,
    tier: 'business',
  },
  'specialist-selection': {
    id: 'specialist-selection',
    label: { fr: 'Choix de la spécialiste', ar: 'اختيار الأخصائية' },
    niches: B,
    tier: 'business',
  },
  'gift-vouchers': {
    id: 'gift-vouchers',
    label: { fr: 'Cartes cadeaux', ar: 'بطاقات الهدايا' },
    niches: B,
    tier: 'premium',
  },
  'loyalty-membership': {
    id: 'loyalty-membership',
    label: { fr: 'Fidélité / abonnement', ar: 'الولاء والاشتراك' },
    niches: B,
    tier: 'premium',
  },
};

const tierRank: Record<PackageId, number> = { essential: 0, business: 1, premium: 2 };

export interface CommercialConfig {
  packageId: PackageId;
  subscriptionStatus: SubscriptionStatus;
  /** Purchased add-ons beyond the package. */
  addOns?: FeatureId[];
  /** Explicitly disabled features (content retained, not rendered). */
  disabled?: FeatureId[];
  /** Append-only entitlement change history. */
  audit?: { at: string; actor: string; change: string }[];
}

export const defaultCommercial: CommercialConfig = { packageId: 'essential', subscriptionStatus: 'trial' };

export function isFeatureId(value: string): value is FeatureId {
  return (featureIds as readonly string[]).includes(value);
}

export function featuresForNiche(category: BusinessCategory): FeatureDefinition[] {
  return featureIds.map((id) => featureRegistry[id]).filter((f) => f.niches.includes(category));
}

export function validateCommercial(commercial: CommercialConfig, category: BusinessCategory): string[] {
  const errors: string[] = [];
  if (!packageIds.includes(commercial.packageId)) errors.push(`unknown package: ${commercial.packageId}`);
  for (const id of [...(commercial.addOns ?? []), ...(commercial.disabled ?? [])]) {
    if (!isFeatureId(id)) errors.push(`unknown feature: ${id}`);
    else if (!featureRegistry[id].niches.includes(category))
      errors.push(`feature ${id} is not compatible with niche ${category}`);
  }
  const overlap = (commercial.addOns ?? []).filter((id) => commercial.disabled?.includes(id));
  for (const id of overlap) errors.push(`feature ${id} is both an add-on and disabled`);
  return errors;
}

/**
 * Resolve effective entitlements. Suspended/cancelled subscriptions
 * render essential features only; all content is retained in config
 * so reactivation or upgrade restores it without data loss.
 */
export function resolveEntitlements(
  commercial: CommercialConfig | undefined,
  category: BusinessCategory
): Set<FeatureId> {
  const config = commercial ?? defaultCommercial;
  const errors = validateCommercial(config, category);
  if (errors.length) throw new Error(`Invalid commercial config: ${errors.join('; ')}`);
  const suspended = config.subscriptionStatus === 'suspended' || config.subscriptionStatus === 'cancelled';
  const effectiveTier: PackageId = suspended ? 'essential' : config.packageId;
  const enabled = new Set<FeatureId>();
  for (const feature of featuresForNiche(category)) {
    if (tierRank[feature.tier] <= tierRank[effectiveTier]) enabled.add(feature.id);
  }
  if (!suspended) for (const id of config.addOns ?? []) enabled.add(id);
  for (const id of config.disabled ?? []) enabled.delete(id);
  return enabled;
}

export function isFeatureEnabled(
  commercial: CommercialConfig | undefined,
  category: BusinessCategory,
  feature: FeatureId
): boolean {
  return resolveEntitlements(commercial, category).has(feature);
}

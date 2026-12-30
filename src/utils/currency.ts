import type { Lang } from '~/data/businesses/types';

/** Localised currency labels; unknown currencies keep their code. */
const CURRENCY_LABELS: Record<string, { fr: string; ar: string }> = {
  MAD: { fr: 'MAD', ar: 'درهم' },
};

/**
 * Format a price for display: locale-aware number grouping plus a
 * localised currency label (MAD in French, درهم in Arabic). Other
 * currencies preserve their configured code.
 */
export function formatPrice(amount: number, currency: string, lang: Lang): string {
  const locale = lang === 'ar' ? 'ar-MA' : 'fr-MA';
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount);
  const label = CURRENCY_LABELS[currency]?.[lang] ?? currency;
  return `${formatted} ${label}`;
}

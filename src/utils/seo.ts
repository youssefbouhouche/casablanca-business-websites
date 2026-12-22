import type { BusinessProfile, Lang } from '~/data/businesses/types';
import { clientPath } from '~/utils/localization';
import { normalizePhone } from '~/utils/whatsapp';

/** Per-client, per-language metadata. Demo/concept sites are noindex. */
export function dentalMetadata(profile: BusinessProfile, lang: Lang) {
  const seo = profile.seo[lang];
  const canonical = profile.seo.domain
    ? new URL(clientPath(profile.slug, lang), profile.seo.domain).href
    : clientPath(profile.slug, lang);
  const isPreview = profile.isDemo || profile.status === 'concept' || profile.status === 'demo';
  return {
    title: seo.title,
    ignoreTitleTemplate: true,
    description: seo.description,
    canonical,
    robots: { index: !isPreview, follow: !isPreview },
    openGraph: {
      siteName: profile.businessName[lang],
      locale: lang === 'ar' ? 'ar_MA' : 'fr_MA',
      type: 'website',
      ...(seo.ogImage ? { images: [{ url: seo.ogImage, width: 1200, height: 630 }] } : {}),
    },
  };
}

/**
 * Dentist structured data built only from supplied profile facts.
 * No ratings, reviews, qualifications or hours are invented: hours are
 * included only when the profile actually provides them.
 */
export function dentalStructuredData(profile: BusinessProfile, lang: Lang) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: profile.businessName[lang],
    description: profile.seo[lang].description,
    telephone: `+${normalizePhone(profile.contact.phone, profile.contact.countryCode)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: profile.location.address[lang],
      addressLocality: profile.location.city[lang],
      addressCountry: 'MA',
    },
    inLanguage: lang,
  };
  if (profile.seo.domain) data.url = new URL(clientPath(profile.slug, lang), profile.seo.domain).href;
  if (profile.contact.email) data.email = profile.contact.email;
  if (profile.location.coordinates) {
    data.geo = {
      '@type': 'GeoCoordinates',
      latitude: profile.location.coordinates.lat,
      longitude: profile.location.coordinates.lng,
    };
  }
  if (profile.location.mapsUrl) data.hasMap = profile.location.mapsUrl;
  const open = profile.openingHours.filter((h) => !h.closed && h.opens && h.closes);
  if (open.length) {
    data.openingHoursSpecification = open.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day[0].toUpperCase()}${h.day.slice(1)}`,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  const socials = Object.values(profile.socialLinks ?? {}).filter(Boolean);
  if (socials.length) data.sameAs = socials;
  return data;
}

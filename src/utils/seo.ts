import type { BusinessProfile, Lang } from '~/data/businesses/types';
import type { WebsiteConfig, WebsitePage } from '~/data/businesses/factory-types';
import { getSection } from '~/data/businesses/factory-types';
import { clientPath } from '~/utils/localization';
import { restaurantPageHref } from '~/utils/restaurant';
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

export function restaurantPageSeo(config: WebsiteConfig, lang: Lang, page: WebsitePage) {
  const override = config.pages?.[page]?.seo?.[lang];
  if (override) return override;

  const fallback = {
    title: config.seo[lang].title,
    description: config.seo[lang].description,
  };
  if (page === 'home') return fallback;

  const section =
    page === 'menu'
      ? getSection(config, 'menu')
      : page === 'story'
        ? getSection(config, 'intro')
        : page === 'gallery'
          ? getSection(config, 'gallery')
          : getSection(config, 'contact');

  if (!section) return fallback;
  const data = section.data as {
    title?: { fr: string; ar: string };
    intro?: { fr: string; ar: string };
    copy?: { fr: string; ar: string };
  };
  const title = data.title?.[lang] ?? fallback.title;
  const description = data.intro?.[lang] ?? data.copy?.[lang] ?? fallback.description;
  return {
    title: `${title} — ${config.businessName[lang]}`,
    description,
  };
}

export function restaurantMetadata(config: WebsiteConfig, lang: Lang, page: WebsitePage) {
  const seo = restaurantPageSeo(config, lang, page);
  const canonical = config.seo.domain
    ? new URL(restaurantPageHref(config, lang, page), config.seo.domain).href
    : restaurantPageHref(config, lang, page);
  const hero = getSection(config, 'hero');
  const isPreview = config.isDemo || config.status === 'concept' || config.status === 'demo';

  return {
    title: seo.title,
    ignoreTitleTemplate: true,
    description: seo.description,
    canonical,
    robots: { index: !isPreview, follow: !isPreview },
    openGraph: {
      siteName: config.businessName[lang],
      locale: lang === 'ar' ? 'ar_MA' : 'fr_MA',
      type: 'website',
      ...(hero?.data.image
        ? {
            images: [
              {
                url: hero.data.image.src,
                width: hero.data.image.width,
                height: hero.data.image.height,
              },
            ],
          }
        : {}),
    },
  };
}

export function restaurantStructuredData(config: WebsiteConfig, lang: Lang, page: WebsitePage) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: config.businessName[lang],
    description: restaurantPageSeo(config, lang, page).description,
    telephone: `+${normalizePhone(config.contact.phone, config.contact.countryCode)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.location.address[lang],
      addressLocality: config.location.city[lang],
      addressCountry: 'MA',
    },
    inLanguage: lang,
  };
  if (config.seo.domain) data.url = new URL(restaurantPageHref(config, lang, page), config.seo.domain).href;
  if (config.location.mapsUrl) data.hasMap = config.location.mapsUrl;
  if (config.contact.email) data.email = config.contact.email;
  const socials = Object.values(config.socialLinks ?? {}).filter(Boolean);
  if (socials.length) data.sameAs = socials;

  const open = config.openingHours.filter((hours) => !hours.closed && hours.opens && hours.closes);
  if (open.length) {
    data.openingHoursSpecification = open.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${hours.day[0].toUpperCase()}${hours.day.slice(1)}`,
      opens: hours.opens,
      closes: hours.closes,
    }));
  }

  if (page === 'menu') {
    const menu = getSection(config, 'menu');
    if (menu) {
      data.hasMenu = {
        '@type': 'Menu',
        name: menu.data.title[lang],
        hasMenuSection: menu.data.categories.map((category) => ({
          '@type': 'MenuSection',
          name: category.name[lang],
          description: category.description?.[lang],
          hasMenuItem: menu.data.items
            .filter((item) => item.categoryId === category.id)
            .map((item) => ({
              '@type': 'MenuItem',
              name: item.name[lang],
              description: item.description[lang],
              ...(item.price !== undefined
                ? {
                    offers: {
                      '@type': 'Offer',
                      price: item.price,
                      priceCurrency: item.currency ?? 'MAD',
                    },
                  }
                : {}),
            })),
        })),
      };
    }
  }

  return data;
}

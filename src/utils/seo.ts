import type { BusinessProfile, Lang } from '~/data/businesses/types';
import type { WebsiteConfig, WebsitePage } from '~/data/businesses/factory-types';
import { getSection, isFactoryPageEnabled } from '~/data/businesses/factory-types';
import { clientPath, dentalPagePath, factoryPagePath } from '~/utils/localization';
import { restaurantPageHref } from '~/utils/restaurant';
import { normalizePhone } from '~/utils/whatsapp';

/**
 * Absolute URL for a site path. Origin precedence: per-client seo.domain,
 * then the build origin (Astro.site, from SITE_URL), then the preview
 * fallback. Canonical/hreflang/OG URLs must never be relative.
 */
export function absoluteUrl(path: string, domain?: string, site?: URL | string): string {
  const origin = domain || (site ? String(site) : undefined) || 'https://example.com';
  return new URL(path, origin).href;
}

/** Per-client, per-language metadata. Demo/concept sites are noindex. */
export function dentalMetadata(
  profile: BusinessProfile,
  lang: Lang,
  site?: URL | string,
  page: { page?: string; treatmentSlug?: string; title?: string; description?: string } = {}
) {
  const base = profile.seo[lang];
  const seo = {
    ...base,
    title: page.title ?? base.title,
    description: page.description ?? base.description,
  };
  const canonical = absoluteUrl(
    dentalPagePath(profile.slug, lang, page.page ?? 'home', page.treatmentSlug),
    profile.seo.domain,
    site
  );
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
export function dentalStructuredData(profile: BusinessProfile, lang: Lang, site?: URL | string) {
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
  data.url = absoluteUrl(clientPath(profile.slug, lang), profile.seo.domain, site);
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

export function restaurantMetadata(config: WebsiteConfig, lang: Lang, page: WebsitePage, site?: URL | string) {
  const seo = restaurantPageSeo(config, lang, page);
  const canonical = absoluteUrl(restaurantPageHref(config, lang, page), config.seo.domain, site);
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
                url: hero.data.image.src.startsWith('/')
                  ? absoluteUrl(hero.data.image.src, config.seo.domain, site)
                  : hero.data.image.src,
                width: hero.data.image.width,
                height: hero.data.image.height,
              },
            ],
          }
        : {}),
    },
  };
}

export function restaurantStructuredData(config: WebsiteConfig, lang: Lang, page: WebsitePage, site?: URL | string) {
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
  data.url = absoluteUrl(restaurantPageHref(config, lang, page), config.seo.domain, site);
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

export function beautyPageHref(config: WebsiteConfig, lang: Lang, page: WebsitePage): string {
  return factoryPagePath(config.slug, lang, isFactoryPageEnabled(config, page) ? page : 'home');
}

export function beautyMetadata(config: WebsiteConfig, lang: Lang, page: WebsitePage, site?: URL | string) {
  const pageSeo = config.pages?.[page]?.seo?.[lang];
  const canonical = absoluteUrl(beautyPageHref(config, lang, page), config.seo.domain, site);
  const hero = getSection(config, 'hero');
  const isPreview = config.isDemo || config.status === 'concept' || config.status === 'demo';
  return {
    title: pageSeo?.title ?? config.seo[lang].title,
    ignoreTitleTemplate: true,
    description: pageSeo?.description ?? config.seo[lang].description,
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
                url: hero.data.image.src.startsWith('/')
                  ? absoluteUrl(hero.data.image.src, config.seo.domain, site)
                  : hero.data.image.src,
                width: hero.data.image.width,
                height: hero.data.image.height,
              },
            ],
          }
        : {}),
    },
  };
}

export function beautyStructuredData(config: WebsiteConfig, lang: Lang, page: WebsitePage, site?: URL | string) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: config.businessName[lang],
    description: config.seo[lang].description,
    telephone: `+${normalizePhone(config.contact.phone, config.contact.countryCode)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.location.address[lang],
      addressLocality: config.location.city[lang],
      addressCountry: 'MA',
    },
    inLanguage: lang,
    url: absoluteUrl(beautyPageHref(config, lang, page), config.seo.domain, site),
  };
  if (config.location.mapsUrl) data.hasMap = config.location.mapsUrl;
  const open = config.openingHours.filter((hours) => !hours.closed && hours.opens && hours.closes);
  if (open.length) {
    data.openingHoursSpecification = open.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${hours.day[0].toUpperCase()}${hours.day.slice(1)}`,
      opens: hours.opens,
      closes: hours.closes,
    }));
  }
  return data;
}

import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';

import astrowind from './vendor/integration';

import { businesses } from './src/data/businesses/index';
import { factoryBusinesses } from './src/data/businesses/factory/index';

// Sitemap policy: only published (non-demo) client pages, and only in a
// production build (SITE_ENV=production). Preview builds and concept/demo
// clients are noindex and must never be advertised to crawlers. AstroWind
// demo surface is excluded by construction: it matches no published slug.
const publishedSlugs = [...businesses, ...factoryBusinesses]
  .filter((business) => business.status === 'published' && !business.isDemo)
  .map((business) => business.slug);
const isProductionBuild = process.env.SITE_ENV === 'production';

// Per-client build target validation (A8): fail loudly, never ship a
// demo as a client site or an empty site for a mistyped slug.
const clientSlug = process.env.CLIENT_SLUG || undefined;
if (clientSlug) {
  const target = [...businesses, ...factoryBusinesses].find((business) => business.slug === clientSlug);
  if (!target) throw new Error(`CLIENT_SLUG="${clientSlug}" matches no business in the registries.`);
  if (isProductionBuild) {
    if (target.status !== 'published' || target.isDemo) {
      throw new Error(
        `CLIENT_SLUG="${clientSlug}" is status="${target.status}" isDemo=${target.isDemo}; production builds require a published, non-demo profile.`
      );
    }
    if (!process.env.SITE_URL || process.env.SITE_URL.includes('example.com')) {
      throw new Error('Production client builds require SITE_URL set to the client origin.');
    }
  }
}
// One accurate line describing the effective build configuration.
// Values are non-secret build selectors only (slug, environment, origin).
console.log(
  `[factory] build target: ${clientSlug ? `client=${clientSlug}` : 'studio'} ` +
    `SITE_ENV=${isProductionBuild ? 'production' : 'preview'} ` +
    `SITE_URL=${process.env.SITE_URL || 'https://example.com (fallback)'}`
);
const sitemapFilter = (page: string): boolean => {
  if (!isProductionBuild) return false;
  const { pathname } = new URL(page);
  if (clientSlug) return publishedSlugs.includes(clientSlug) && pathname !== '/404.html';
  return publishedSlugs.some((slug) => pathname.startsWith(`/${slug}/`) || pathname.startsWith(`/factory/${slug}/`));
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  // Set SITE_URL to the actual preview/production origin when deploying.
  // example.com is a safe non-production fallback for local previews.
  site: process.env.SITE_URL || 'https://example.com',
  output: 'static',

  // Prefetch links as they enter the viewport for snappier navigations
  // (works together with <ClientRouter />, which enables prefetch by default).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  // Native Fonts API: self-hosts + subsets + preloads Inter and generates
  // metric-adjusted fallbacks. Injected via <Font /> in Layout.astro and
  // consumed through the `--font-inter` CSS variable in CustomStyles.astro.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  integrations: [
    sitemap({ filter: sitemapFilter }),
    icon({
      // Local SVG icons (used as <Icon name="file-name" />) live next to the other assets.
      iconDir: 'src/assets/icons',
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      // csso off on purpose: its parser doesn't understand the media range
      // syntax Tailwind v4 emits for breakpoints (`@media (width>=48rem)`) and
      // silently drops every one of those blocks — the site then renders as if
      // all `md:`/`lg:` classes were missing. lightningcss parses it correctly.
      CSS: { csso: false, lightningcss: { minify: true } },
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    // Astro's default Sharp service handles local images.
    //
    // Most remote CDN images (Unsplash, Cloudinary, Imgix…) are routed by
    // src/components/common/Image.astro through `unpic`, which rewrites the
    // URL with CDN-side query parameters and serves it straight from the
    // provider — Astro never downloads it, so they don't need to be listed.
    //
    // `domains` only matters for remote URLs that fall through to Astro's
    // native <Image /> (i.e. providers Unpic can't detect, like Pixabay).
    // Listed entries are authorized to be processed by Sharp.
    // Unsplash is listed so post covers can be rendered as real 1200×626 Open Graph images.
    domains: ['cdn.pixabay.com', 'images.unsplash.com'],

    // Emit responsive styles for the native <Image layout=…> used by
    // src/components/common/Image.astro (local images). Utility classes on
    // each usage still win, since these styles use low-specificity selectors.
    responsiveStyles: true,
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});

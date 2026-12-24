/**
 * Per-client build target (A8).
 *
 * Studio preview build (default): CLIENT_SLUG unset — every concept/demo
 * is generated under its slug route, index is the directory, noindex.
 *
 * Client build: CLIENT_SLUG=<slug> — only that business is generated,
 * at the domain root (FR `/`, AR `/ar/`, subpages `/menu/` etc.).
 * SITE_URL is that client's origin; SITE_ENV=production enables the
 * production sitemap/robots policy and requires a published profile.
 */
export const clientSlug: string | undefined = process.env.CLIENT_SLUG || undefined;
export const isClientBuild = Boolean(clientSlug);
export const isProductionBuild = process.env.SITE_ENV === 'production';

/** True when this slug is the selected client of a per-client build. */
export function isBuildTarget(slug: string): boolean {
  return clientSlug === slug;
}

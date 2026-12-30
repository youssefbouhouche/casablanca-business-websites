import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { BusinessProfile, Lang } from '~/data/businesses/types';
import { isPaletteId } from '~/config/color-palettes';
import { designVariants, validateDesignConfig } from '~/config/design-variants';
import { isClientBuild } from '~/utils/build-target';
import { isPlausiblePhone } from '~/utils/whatsapp';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function localized(errors: string[], path: string, value: { fr?: string; ar?: string } | undefined) {
  for (const lang of ['fr', 'ar'] as Lang[]) {
    if (!value?.[lang]?.trim())
      errors.push(`${path}.${lang} is required (missing ${lang === 'fr' ? 'French' : 'Arabic'} content)`);
  }
}

/** Returns actionable errors; empty array = profile is publishable as data. */
export function validateProfile(profile: BusinessProfile): string[] {
  const errors: string[] = [];
  const at = (p: string) => `${profile.slug || '(no slug)'}: ${p}`;

  if (!SLUG.test(profile.slug)) errors.push(at('slug must be lowercase kebab-case'));
  localized(errors, at('businessName'), profile.businessName);
  localized(errors, at('tagline'), profile.tagline);
  localized(errors, at('location.address'), profile.location?.address);
  localized(errors, at('location.city'), profile.location?.city);

  if (!profile.contact?.phone || !isPlausiblePhone(profile.contact.phone)) {
    errors.push(at('contact.phone must be a plausible phone number'));
  }
  if (profile.contact?.whatsapp && !isPlausiblePhone(profile.contact.whatsapp)) {
    errors.push(at('contact.whatsapp must be a plausible mobile number'));
  }
  if (profile.contact?.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.contact.email)) {
    errors.push(at('contact.email is not a valid email address'));
  }

  if (!profile.theme?.variant || !(profile.theme.variant in designVariants)) {
    errors.push(at('theme.variant must reference a configured design variant'));
  }
  if (!profile.theme?.palette || !isPaletteId(profile.theme.palette)) {
    errors.push(at('theme.palette must reference a configured colour palette'));
  }
  // Design direction compatibility (D1/D-4/D-5), prefixed for
  // studio-fail vs client-fallback handling in assertValidProfiles.
  if (profile.theme) {
    for (const designError of validateDesignConfig('dental-clinic', profile.theme)) {
      // variant/palette existence is already reported above in the
      // established wording; avoid duplicate errors for those two.
      if (designError.startsWith('unknown design variant') || designError.startsWith('unknown colour palette'))
        continue;
      errors.push(at(`design: ${designError}`));
    }
  }

  for (const lang of ['fr', 'ar'] as Lang[]) {
    if (!profile.seo?.[lang]?.title?.trim()) errors.push(at(`seo.${lang}.title is required`));
    if (!profile.seo?.[lang]?.description?.trim()) errors.push(at(`seo.${lang}.description is required`));
  }

  const d = profile.dental;
  if (!d) {
    errors.push(at('dental content is required for a dental-clinic profile'));
    return errors;
  }
  if (!d.heroImage?.src) errors.push(at('dental.heroImage.src is required'));
  localized(errors, at('dental.heroImage.alt'), d.heroImage?.alt);
  if (!d.treatments?.length) errors.push(at('dental.treatments must contain at least one treatment'));
  if (!d.team?.length) errors.push(at('dental.team must contain at least one team member'));

  const seen = new Set<string>();
  for (const t of d.treatments ?? []) {
    if (seen.has(t.id)) errors.push(at(`duplicate treatment id "${t.id}"`));
    seen.add(t.id);
    localized(errors, at(`treatment ${t.id} name`), t.name);
    localized(errors, at(`treatment ${t.id} description`), t.description);
    if (t.priceFrom && !(t.priceFrom.amount > 0))
      errors.push(at(`treatment ${t.id} priceFrom.amount must be positive`));
  }
  seen.clear();
  for (const m of d.team ?? []) {
    if (seen.has(m.id)) errors.push(at(`duplicate team member id "${m.id}"`));
    seen.add(m.id);
    localized(errors, at(`team ${m.id} name`), m.name);
    localized(errors, at(`team ${m.id} bio`), m.bio);
  }
  seen.clear();
  for (const g of d.gallery ?? []) {
    if (seen.has(g.id)) errors.push(at(`duplicate gallery id "${g.id}"`));
    seen.add(g.id);
    if (!g.src) errors.push(at(`gallery ${g.id} src is required`));
    localized(errors, at(`gallery ${g.id} alt`), g.alt);
  }
  for (const h of profile.openingHours ?? []) {
    if (!h.closed && (!h.opens || !h.closes || !TIME.test(h.opens) || !TIME.test(h.closes))) {
      errors.push(at(`openingHours.${h.day} needs HH:MM opens/closes or closed: true`));
    }
  }
  return errors;
}

/** Root-domain social URLs are placeholders, not clinic profiles. */
export function socialPlaceholderWarnings(profile: BusinessProfile): string[] {
  const warnings: string[] = [];
  for (const [network, href] of Object.entries(profile.socialLinks ?? {})) {
    if (!href) continue;
    try {
      const url = new URL(href);
      if (url.pathname === '/' || url.pathname === '') {
        warnings.push(
          `${profile.slug}: socialLinks.${network} is a root-domain placeholder (${href}); supply the clinic profile URL or remove it`
        );
      }
    } catch {
      warnings.push(`${profile.slug}: socialLinks.${network} is not a valid URL (${href})`);
    }
  }
  return warnings;
}

/** Non-blocking content-quality warnings: duplicate images, repeated trust claims. */
export function contentQualityWarnings(profile: BusinessProfile): string[] {
  const warnings: string[] = [];
  const d = profile.dental;
  if (!d) return warnings;
  const images = [
    d.heroImage?.src,
    d.about?.image?.src,
    d.about?.secondaryImage?.src,
    ...(d.gallery ?? []).map((g) => g.src),
    ...(d.team ?? []).map((m) => m.photo?.src),
  ].filter(Boolean) as string[];
  const seen = new Set<string>();
  for (const src of images) {
    if (seen.has(src)) warnings.push(`${profile.slug}: duplicate image across sections (${src})`);
    seen.add(src);
  }
  const trustTitles = new Set((d.trustIndicators ?? []).map((t) => t.title.fr.trim().toLowerCase()));
  for (const item of d.whyChooseUs?.items ?? []) {
    if (trustTitles.has(item.title.fr.trim().toLowerCase())) {
      warnings.push(
        `${profile.slug}: trust indicator and Why Choose Us repeat "${item.title.fr}"; keep homepage claims distinct`
      );
    }
  }
  return warnings;
}

/** Local client assets live in public/clients/<slug>/; missing files are errors. */
export function missingLocalAssetErrors(profile: BusinessProfile, publicDir = join(process.cwd(), 'public')): string[] {
  const errors: string[] = [];
  const d = profile.dental;
  if (!d) return errors;
  const refs = [
    d.heroImage?.src,
    d.about?.image?.src,
    d.about?.secondaryImage?.src,
    ...(d.treatments ?? []).map((t) => t.image?.src),
    ...(d.team ?? []).map((m) => m.photo?.src),
    ...(d.gallery ?? []).map((g) => g.src),
    profile.logo?.src,
  ].filter((src): src is string => Boolean(src?.startsWith('/')));
  for (const src of refs) {
    if (!existsSync(join(publicDir, src))) {
      errors.push(`${profile.slug}: local image asset missing on disk: public${src}`);
    }
  }
  return errors;
}

export function assertValidProfiles(profiles: BusinessProfile[]): void {
  for (const p of profiles) {
    for (const warning of socialPlaceholderWarnings(p)) console.warn(`[social] WARNING: ${warning}`);
    for (const warning of contentQualityWarnings(p)) console.warn(`[content] WARNING: ${warning}`);
  }
  const errors: string[] = [];
  const slugs = new Set<string>();
  for (const p of profiles) {
    if (slugs.has(p.slug)) errors.push(`duplicate business slug "${p.slug}"`);
    slugs.add(p.slug);
    errors.push(...validateProfile(p));
    errors.push(...missingLocalAssetErrors(p));
  }
  // D-5: design errors fail studio builds; in a client build they are
  // visible warnings and resolveDesign() applies the explicit
  // template-default fallback at render time.
  const designErrors = errors.filter((error) => error.includes(': design: '));
  const fatalErrors = errors.filter((error) => !error.includes(': design: '));
  if (isClientBuild && designErrors.length > 0) {
    console.warn(
      `[design] WARNING: invalid design configuration in client build:\n- ${designErrors.join('\n- ')}\n` +
        'The explicit template-default fallback will be used (see resolveDesign).'
    );
  }
  const toThrow = isClientBuild ? fatalErrors : errors;
  if (toThrow.length) {
    throw new Error(`Invalid business profile(s):\n- ${toThrow.join('\n- ')}`);
  }
}

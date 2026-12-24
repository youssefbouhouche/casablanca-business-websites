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

export function assertValidProfiles(profiles: BusinessProfile[]): void {
  const errors: string[] = [];
  const slugs = new Set<string>();
  for (const p of profiles) {
    if (slugs.has(p.slug)) errors.push(`duplicate business slug "${p.slug}"`);
    slugs.add(p.slug);
    errors.push(...validateProfile(p));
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

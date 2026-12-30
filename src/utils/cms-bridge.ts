/**
 * CMS-to-website build bridge.
 *
 * When CMS_SUPABASE_URL and CMS_SUPABASE_SERVICE_ROLE_KEY are present in
 * the (protected) build environment and CLIENT_SLUG names a clinic, the
 * clinic's CMS configuration is fetched at build time and its media
 * assignments are merged into the code-based BusinessProfile seed.
 * The service-role key is server-side build-only; it is never shipped
 * to the browser. Without the env vars the build is unchanged.
 */
import type { BusinessProfile, ImageRef } from '~/data/businesses/types';

interface CmsMediaItem {
  id: string;
  path: string;
  role: 'logo' | 'hero' | 'about' | 'treatment' | 'team' | 'gallery';
  alt: { fr: string; ar: string };
  order: number;
  treatmentSlug?: string;
  teamName?: string;
}

export function cmsMediaPublicUrl(supabaseUrl: string, path: string): string {
  return `${supabaseUrl.replace(/\/$/, '')}/storage/v1/object/public/client-media/${path}`;
}

export function mergeCmsMedia(
  profile: BusinessProfile,
  media: CmsMediaItem[],
  supabaseUrl: string
): BusinessProfile {
  const own = media.filter((item) => item.path.startsWith(`${profile.slug}/`));
  if (own.length !== media.length) {
    throw new Error(
      `CMS media for ${profile.slug} contains paths outside its slug folder; refusing cross-client media.`
    );
  }
  const toRef = (item: CmsMediaItem): ImageRef => ({
    src: cmsMediaPublicUrl(supabaseUrl, item.path),
    alt: item.alt,
    isDemo: false,
  });
  const byRole = (role: CmsMediaItem['role']) =>
    own.filter((item) => item.role === role).sort((a, b) => a.order - b.order);
  const merged: BusinessProfile = structuredClone(profile);
  const hero = byRole('hero')[0];
  if (hero && merged.dental) merged.dental.heroImage = toRef(hero);
  const about = byRole('about')[0];
  if (about && merged.dental) merged.dental.about.image = toRef(about);
  const logo = byRole('logo')[0];
  if (logo) merged.logo = { ...merged.logo, src: cmsMediaPublicUrl(supabaseUrl, logo.path), alt: logo.alt, initials: merged.logo?.initials ?? '' };
  const gallery = byRole('gallery');
  if (gallery.length && merged.dental) {
    merged.dental.gallery = gallery.map((item, index) => ({
      id: item.id,
      category: 'environment' as const,
      src: cmsMediaPublicUrl(supabaseUrl, item.path),
      alt: item.alt,
      caption: item.alt,
      width: 1200,
      height: 900,
      isDemo: false,
    }));
  }
  for (const item of byRole('treatment')) {
    const treatment = merged.dental?.treatments.find((t) => (t.slug ?? t.id) === item.treatmentSlug);
    if (treatment) treatment.image = toRef(item);
  }
  for (const item of byRole('team')) {
    const member = merged.dental?.team.find((m) => m.name.fr === item.teamName || m.name.ar === item.teamName);
    if (member) member.photo = toRef(item);
  }
  return merged;
}

export async function applyCmsBridge(profiles: BusinessProfile[]): Promise<BusinessProfile[]> {
  const supabaseUrl = process.env.CMS_SUPABASE_URL;
  const serviceKey = process.env.CMS_SUPABASE_SERVICE_ROLE_KEY;
  const slug = process.env.CLIENT_SLUG;
  if (!supabaseUrl || !serviceKey || !slug) return profiles;
  const response = await fetch(
    `${supabaseUrl.replace(/\/$/, '')}/rest/v1/clients?slug=eq.${encodeURIComponent(slug)}&select=slug,config`,
    { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } }
  );
  if (!response.ok) throw new Error(`CMS bridge fetch failed for ${slug}: HTTP ${response.status}`);
  const rows = (await response.json()) as { slug: string; config: { media?: CmsMediaItem[] } }[];
  if (!rows.length) return profiles;
  if (rows[0].slug !== slug) throw new Error('CMS bridge slug mismatch; refusing to merge.');
  const media = rows[0].config.media ?? [];
  // Validate referenced images are reachable before generating.
  for (const item of media) {
    const head = await fetch(cmsMediaPublicUrl(supabaseUrl, item.path), { method: 'HEAD' });
    if (!head.ok) throw new Error(`CMS media missing/inaccessible: ${item.path} (HTTP ${head.status})`);
  }
  return profiles.map((profile) => (profile.slug === slug ? mergeCmsMedia(profile, media, supabaseUrl) : profile));
}

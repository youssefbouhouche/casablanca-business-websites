import { isPaletteId } from '~/config/color-palettes';
import { designDirections, designVariants } from '~/config/design-variants';
import { templateRegistry } from '~/config/template-registry';
import { isFeatureId, packageIds } from '~/config/features';
import type { CommercialConfig } from '~/config/features';
import type {
  BusinessCategory,
  DesignDirectionId,
  DesignVariantId,
  Lang,
  TemplateId,
} from '~/data/businesses/factory-types';
import { requireSupabase } from './supabase';
import type { ClientConfiguration, ClientRecord, ClientStatus, Database, Json, MediaItem, MediaRole } from '../types';

export interface ClientDraft {
  slug: string;
  category: BusinessCategory;
  config: ClientConfiguration;
}

type ClientRow = Database['public']['Tables']['clients']['Row'];

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function readLocalized(value: unknown): { fr: string; ar: string } | null {
  if (!isObject(value)) return null;
  const fr = readString(value.fr);
  const ar = readString(value.ar);
  return fr !== undefined && ar !== undefined ? { fr, ar } : null;
}

function isTemplateId(value: unknown): value is TemplateId {
  return typeof value === 'string' && value in templateRegistry;
}

function isDesignVariantId(value: unknown): value is DesignVariantId {
  return typeof value === 'string' && value in designVariants;
}

function isDesignDirectionId(value: unknown): value is DesignDirectionId {
  return typeof value === 'string' && value in designDirections;
}

const oneOf = <T extends string>(value: unknown, allowed: readonly T[]): T | undefined =>
  typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : undefined;

/**
 * Preserve design fields beyond variant/palette (D1 round-trip fix).
 * Previously saving a client in the admin silently dropped direction
 * and token overrides. Unknown/invalid values are ignored here;
 * compatibility validation lives in the factory (validateDesignConfig).
 */
function parseDesignExtras(design: Record<string, unknown> | null) {
  if (!design) return {};
  const fonts = isObject(design.fonts) ? design.fonts : null;
  const heading = fonts ? readString(fonts.heading) : undefined;
  const body = fonts ? readString(fonts.body) : undefined;
  const arabic = fonts ? readString(fonts.arabic) : undefined;
  return {
    ...(isDesignDirectionId(design.direction) ? { direction: design.direction } : {}),
    ...(heading && body && arabic ? { fonts: { heading, body, arabic } } : {}),
    ...(readString(design.radius) ? { radius: readString(design.radius) } : {}),
    ...(oneOf(design.buttonStyle, ['square', 'soft', 'pill'] as const)
      ? { buttonStyle: oneOf(design.buttonStyle, ['square', 'soft', 'pill'] as const) }
      : {}),
    ...(oneOf(design.sectionSpacing, ['compact', 'regular', 'spacious'] as const)
      ? { sectionSpacing: oneOf(design.sectionSpacing, ['compact', 'regular', 'spacious'] as const) }
      : {}),
    ...(oneOf(design.imageTreatment, ['natural', 'warm', 'cool'] as const)
      ? { imageTreatment: oneOf(design.imageTreatment, ['natural', 'warm', 'cool'] as const) }
      : {}),
  };
}

function isLang(value: unknown): value is Lang {
  return value === 'fr' || value === 'ar';
}

function isStatus(value: unknown): value is ClientStatus {
  return value === 'draft' || value === 'concept' || value === 'demo' || value === 'approved' || value === 'published';
}

function isCategory(value: unknown): value is BusinessCategory {
  return (
    typeof value === 'string' &&
    Object.values(templateRegistry).some((template) => template.supportedCategories.includes(value as BusinessCategory))
  );
}

function parseCommercial(value: unknown): CommercialConfig | undefined {
  if (value === undefined || value === null) return undefined;
  if (!isObject(value)) throw new Error('Configuration commerciale invalide.');
  const packageId = value.packageId;
  const subscriptionStatus = value.subscriptionStatus;
  if (typeof packageId !== 'string' || !(packageIds as readonly string[]).includes(packageId)) {
    throw new Error('Formule commerciale invalide.');
  }
  if (!['trial', 'active', 'suspended', 'cancelled'].includes(String(subscriptionStatus))) {
    throw new Error('Statut d’abonnement invalide.');
  }
  const featureList = (input: unknown) =>
    Array.isArray(input)
      ? input.filter((item): item is string => typeof item === 'string' && isFeatureId(item))
      : undefined;
  return {
    packageId: packageId as CommercialConfig['packageId'],
    subscriptionStatus: subscriptionStatus as CommercialConfig['subscriptionStatus'],
    addOns: featureList(value.addOns) as CommercialConfig['addOns'],
    disabled: featureList(value.disabled) as CommercialConfig['disabled'],
    audit: Array.isArray(value.audit)
      ? (value.audit.filter(isObject) as { at: string; actor: string; change: string }[])
      : undefined,
  };
}

const MEDIA_ROLES: MediaRole[] = ['logo', 'hero', 'about', 'treatment', 'team', 'gallery'];

export function parseMedia(value: unknown): MediaItem[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items: MediaItem[] = [];
  for (const entry of value) {
    if (!isObject(entry)) continue;
    const id = readString(entry.id);
    const path = readString(entry.path);
    const role = entry.role as MediaRole;
    const alt = readLocalized(entry.alt);
    if (!id || !path || !MEDIA_ROLES.includes(role) || !alt) continue;
    items.push({
      id,
      path,
      role,
      alt,
      order: typeof entry.order === 'number' ? entry.order : items.length,
      ...(readString(entry.treatmentSlug) ? { treatmentSlug: readString(entry.treatmentSlug) } : {}),
      ...(readString(entry.teamName) ? { teamName: readString(entry.teamName) } : {}),
    });
  }
  return items;
}

export function parseClientConfiguration(value: Json): ClientConfiguration {
  if (!isObject(value)) throw new Error('Configuration client invalide.');

  const businessName = readLocalized(value.businessName);
  const template = isObject(value.template) ? value.template : null;
  const design = isObject(value.design) ? value.design : null;
  const contact = isObject(value.contact) ? value.contact : null;

  const templateId = template ? template.id : undefined;
  const templateVersion = template ? readString(template.version) : undefined;
  const variant = design ? design.variant : undefined;
  const palette = design ? design.palette : undefined;
  const phone = contact ? readString(contact.phone) : undefined;
  const address = contact ? readLocalized(contact.address) : null;
  const whatsapp = contact ? readString(contact.whatsapp) : undefined;
  const email = contact ? readString(contact.email) : undefined;
  const languages = Array.isArray(value.languages) ? value.languages : null;
  const commercial = parseCommercial(value.commercial);

  if (
    !businessName ||
    !isTemplateId(templateId) ||
    !templateVersion ||
    !isDesignVariantId(variant) ||
    typeof palette !== 'string' ||
    !isPaletteId(palette) ||
    !phone ||
    !address ||
    !languages ||
    !languages.every(isLang)
  ) {
    throw new Error('Configuration client incomplète ou invalide.');
  }

  return {
    businessName,
    template: { id: templateId, version: templateVersion },
    design: { variant, palette, ...parseDesignExtras(design) },
    contact: {
      phone,
      ...(whatsapp ? { whatsapp } : {}),
      ...(email ? { email } : {}),
      address,
    },
    languages,
    ...(commercial ? { commercial } : {}),
    ...(parseMedia(value.media) ? { media: parseMedia(value.media) } : {}),
  };
}

function parseClientRow(row: ClientRow): ClientRecord {
  if (!isCategory(row.category) || !isStatus(row.status)) {
    throw new Error('Enregistrement client invalide.');
  }
  return {
    id: row.id,
    slug: row.slug,
    category: row.category,
    config: parseClientConfiguration(row.config),
    status: row.status,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function serializeClientConfiguration(config: ClientConfiguration): Json {
  return {
    businessName: {
      fr: config.businessName.fr,
      ar: config.businessName.ar,
    },
    template: {
      id: config.template.id,
      version: config.template.version,
    },
    design: {
      variant: config.design.variant,
      palette: config.design.palette,
      ...(config.design.direction ? { direction: config.design.direction } : {}),
      ...(config.design.fonts ? { fonts: config.design.fonts } : {}),
      ...(config.design.radius ? { radius: config.design.radius } : {}),
      ...(config.design.buttonStyle ? { buttonStyle: config.design.buttonStyle } : {}),
      ...(config.design.sectionSpacing ? { sectionSpacing: config.design.sectionSpacing } : {}),
      ...(config.design.imageTreatment ? { imageTreatment: config.design.imageTreatment } : {}),
    },
    contact: {
      phone: config.contact.phone,
      ...(config.contact.whatsapp ? { whatsapp: config.contact.whatsapp } : {}),
      ...(config.contact.email ? { email: config.contact.email } : {}),
      address: {
        fr: config.contact.address.fr,
        ar: config.contact.address.ar,
      },
    },
    languages: config.languages,
    ...(config.media ? { media: config.media as unknown as Json } : {}),
    ...(config.commercial
      ? {
          commercial: {
            packageId: config.commercial.packageId,
            subscriptionStatus: config.commercial.subscriptionStatus,
            addOns: config.commercial.addOns ?? [],
            disabled: config.commercial.disabled ?? [],
            audit: config.commercial.audit ?? [],
          },
        }
      : {}),
  };
}

export async function getClientRecords(): Promise<ClientRecord[]> {
  const { data, error } = await requireSupabase().from('clients').select('*').order('updated_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(parseClientRow);
}

export async function getClientRecord(id: string): Promise<ClientRecord> {
  const { data, error } = await requireSupabase().from('clients').select('*').eq('id', id).single();
  if (error) throw new Error(error.message);
  return parseClientRow(data);
}

export async function createClientRecord(draft: ClientDraft): Promise<ClientRecord> {
  const { data, error } = await requireSupabase()
    .from('clients')
    .insert({
      slug: draft.slug,
      category: draft.category,
      config: serializeClientConfiguration(draft.config),
      status: 'draft',
    })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return parseClientRow(data);
}

export async function updateClientRecord(id: string, draft: ClientDraft): Promise<ClientRecord> {
  const { data, error } = await requireSupabase()
    .from('clients')
    .update({
      slug: draft.slug,
      category: draft.category,
      config: serializeClientConfiguration(draft.config),
    })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return parseClientRow(data);
}

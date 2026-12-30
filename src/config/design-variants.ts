import { accessibleAccent, colorPalettes, contrastingText, resolvePalette } from './color-palettes.ts';
import type { PaletteId } from './color-palettes.ts';
import type { DesignDirectionId, DesignVariant, ThemeConfig } from '~/data/businesses/types';
import type { SectionId, TemplateId } from '~/data/businesses/factory-types';
import type { DentalPage } from '~/data/businesses/types';
import type { FontPairingId } from './font-registry.ts';
import { sectionRegistry } from './section-registry.ts';

/**
 * Central design tokens. A client profile selects a variant and may
 * override any token; components only ever read CSS variables.
 */
export interface DesignVariantConfig {
  variant: DesignVariant;
  name: string;
  fonts: {
    heading: string;
    body: string;
    arabic: string;
  };
  radius: string;
  buttonStyle: 'square' | 'soft' | 'pill';
  sectionSpacing: 'compact' | 'regular' | 'spacious';
  imageTreatment: 'natural' | 'warm' | 'cool';
}

export interface ResolvedTheme {
  variant: DesignVariant;
  palette: PaletteId;
  colors: {
    background: string;
    surface: string;
    secondaryBackground: string;
    primary: string;
    primaryDark: string;
    accent: string;
    mutedText: string;
    text: string;
    border: string;
    onPrimary: '#FFFFFF' | '#111827';
    onPrimaryDark: '#FFFFFF' | '#111827';
    focus: string;
  };
  fonts: {
    heading: string;
    body: string;
    arabic: string;
  };
  radius: string;
  buttonStyle: 'square' | 'soft' | 'pill';
  sectionSpacing: 'compact' | 'regular' | 'spacious';
  imageTreatment: 'natural' | 'warm' | 'cool';
}

export const designVariants: Record<DesignVariant, DesignVariantConfig> = {
  // Legacy Arabic stacks below name 'Noto Naskh Arabic', which is not
  // shipped or loaded by this project: Arabic renders in system
  // fallback. This is the owner-approved Option A temporary Classic
  // compatibility exception (D1.1, 2026-12-24), preserved for
  // zero-regression. It is NOT an approved font pairing (see
  // font-registry.ts 'legacy-system'); replacement with a real loaded
  // Arabic font belongs to a separately approved direction milestone.
  // Beauty ('beauty-modern') is unaffected: it loads IBM Plex Sans
  // Arabic via @font-face in beauty.css.
  'ivory-clinical-luxury': {
    variant: 'ivory-clinical-luxury',
    name: 'Ivoire clinique luxe',
    fonts: {
      heading: "Georgia, 'Times New Roman', serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
    },
    radius: '2px',
    buttonStyle: 'square',
    sectionSpacing: 'spacious',
    imageTreatment: 'warm',
  },
  // Prepared for future use; same content model, different tokens only.
  'modern-clinical': {
    variant: 'modern-clinical',
    name: 'Clinique moderne',
    fonts: {
      heading: "Georgia, 'Times New Roman', serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
    },
    radius: '10px',
    buttonStyle: 'soft',
    sectionSpacing: 'regular',
    imageTreatment: 'cool',
  },
  'family-dental-care': {
    variant: 'family-dental-care',
    name: 'Soins dentaires familiaux',
    fonts: {
      heading: "Georgia, 'Times New Roman', serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
    },
    radius: '16px',
    buttonStyle: 'pill',
    sectionSpacing: 'regular',
    imageTreatment: 'warm',
  },
  'restaurant-editorial': {
    variant: 'restaurant-editorial',
    name: 'Editorial restaurant',
    fonts: {
      heading: "Georgia, 'Times New Roman', serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
    },
    radius: '8px',
    buttonStyle: 'soft',
    sectionSpacing: 'regular',
    imageTreatment: 'warm',
  },
  'beauty-modern': {
    variant: 'beauty-modern',
    name: 'Beauté moderne',
    fonts: {
      heading: "'Fraunces', Georgia, serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif",
    },
    radius: '4px',
    buttonStyle: 'soft',
    sectionSpacing: 'regular',
    imageTreatment: 'cool',
  },
};

export function resolveTheme(profileTheme: ThemeConfig): ResolvedTheme {
  const base = designVariants[profileTheme.variant];
  const palette = resolvePalette(profileTheme.palette);
  return {
    variant: profileTheme.variant,
    palette: profileTheme.palette,
    colors: {
      ...palette.colors,
      onPrimary: contrastingText(palette.colors.primary),
      onPrimaryDark: contrastingText(palette.colors.primaryDark),
      focus: accessibleAccent(palette.colors.accent, [
        palette.colors.background,
        palette.colors.surface,
        palette.colors.secondaryBackground,
      ]),
    },
    fonts: { ...base.fonts, ...profileTheme.fonts },
    radius: profileTheme.radius ?? base.radius,
    buttonStyle: profileTheme.buttonStyle ?? base.buttonStyle,
    sectionSpacing: profileTheme.sectionSpacing ?? base.sectionSpacing,
    imageTreatment: profileTheme.imageTreatment ?? base.imageTreatment,
  };
}

export function themeCssVariables(theme: ResolvedTheme): string {
  const c = theme.colors;
  const spacing = theme.sectionSpacing === 'compact' ? '72px' : theme.sectionSpacing === 'spacious' ? '112px' : '92px';
  const buttonRadius = theme.buttonStyle === 'pill' ? '999px' : theme.buttonStyle === 'soft' ? '10px' : '2px';
  return [
    `--d-bg:${c.background}`,
    `--d-surface:${c.surface}`,
    `--d-secondary:${c.secondaryBackground}`,
    `--d-primary:${c.primary}`,
    `--d-primary-dark:${c.primaryDark}`,
    `--d-accent:${c.accent}`,
    `--d-muted:${c.mutedText}`,
    `--d-text:${c.text}`,
    `--d-border:${c.border}`,
    `--d-on-primary:${c.onPrimary}`,
    `--d-on-primary-dark:${c.onPrimaryDark}`,
    `--d-focus:${c.focus}`,
    `--d-error:#B3261E`,
    `--d-whatsapp:#1FAA55`,
    `--d-whatsapp-dark:#178A45`,
    `--d-whatsapp-text:#FFFFFF`,
    `--d-font-heading:${theme.fonts.heading}`,
    `--d-font-body:${theme.fonts.body}`,
    `--d-font-arabic:${theme.fonts.arabic}`,
    `--d-radius:${theme.radius}`,
    `--d-button-radius:${buttonRadius}`,
    `--d-section-spacing:${spacing}`,
  ].join(';');
}

/* ------------------------------------------------------------------ */
/* Design directions (D1 foundation)                                   */
/*                                                                     */
/* This registry evolves the variant system above into the approved   */
/* design-direction foundation (docs/MULTI-DESIGN-ARCHITECTURE.md,    */
/* decisions D-1 to D-10). D1 is plumbing only: no direction changes  */
/* rendered output. The existing rendering path remains the only      */
/* rendering path; directions whose layouts are not yet implemented   */
/* have status 'planned' and are rejected by validation (studio) or   */
/* fall back explicitly with a visible warning (client build) — they  */
/* never silently render as another design.                           */
/*                                                                     */
/* Legacy variant ids remain first-class entries (status 'legacy')    */
/* with their existing token presets untouched, and map to a          */
/* canonical new direction. Existing profiles are not migrated.       */
/* ------------------------------------------------------------------ */

export type DesignDirectionStatus = 'stable' | 'legacy' | 'planned';

export interface DesignDirection {
  id: DesignDirectionId;
  templateId: TemplateId;
  name: { fr: string; ar: string };
  status: DesignDirectionStatus;
  /** For legacy aliases: the new direction this id maps to. */
  canonicalId?: DesignDirectionId;
  /**
   * Default token preset for this direction. A profile's explicit
   * legacy `variant` still drives resolveTheme() in D1, so existing
   * token differences (e.g. the three dental variants) are preserved.
   */
  tokenPreset: DesignVariant;
  /** Curated font pairing (font-registry.ts). Wiring is D2+. */
  fontPairing: FontPairingId;
  /**
   * Structural composition: section id -> layout id. Layout ids must
   * exist in section-registry.ts `layouts` for that section. In D1
   * this is declarative metadata only; no template consumes it yet.
   */
  composition: Record<string, string>;
  /** Default home section order (metadata in D1). */
  homeSections: string[];
  mobile: {
    nav: 'drawer' | 'overlay' | 'bottom-bar';
    stickyAction: 'call-whatsapp' | 'book' | 'reserve' | 'none';
    /**
     * Sticky bottom action bar actions (D3): conversion actions, not
     * navigation. Modern Minimal: call / WhatsApp / appointment.
     */
    actionBar?: Array<'call' | 'whatsapp' | 'appointment'>;
  };
  /** Signature default palette for this direction, if curated (D3). */
  defaultPalette?: PaletteId;
  /** Curated palette compatibility (D-4). */
  compatiblePalettes: PaletteId[];
}

/**
 * Actual dental sections rendered by DentalTemplate.astro (D2 Phase 1
 * reconciliation). Every dental direction composition must cover
 * exactly this set; page compositions below select/order from it.
 */
export const DENTAL_SECTION_IDS = [
  'dental-header',
  'dental-hero',
  'dental-about',
  'dental-treatments',
  'dental-team',
  'dental-gallery',
  'dental-why-testimonials',
  'dental-appointment',
  'dental-location-footer',
  'dental-treatment-detail',
  'dental-patient-info',
  'dental-legal-info',
] as const satisfies readonly SectionId[];

/**
 * Dental page compositions: the sections each page renders today, in
 * order, including header and location/footer chrome. This mirrors
 * DentalTemplate.astro exactly; D2 Phase 2 will render from it behind
 * the DENTAL_RENDERER=composition switch (legacy remains default).
 */
export const DENTAL_PAGE_SECTIONS: Record<DentalPage | 'treatment-detail', readonly SectionId[]> = {
  home: [
    'dental-header',
    'dental-hero',
    'dental-about',
    'dental-treatments',
    'dental-team',
    'dental-gallery',
    'dental-why-testimonials',
    'dental-appointment',
    'dental-location-footer',
  ],
  'a-propos': ['dental-header', 'dental-about', 'dental-why-testimonials', 'dental-location-footer'],
  soins: ['dental-header', 'dental-treatments', 'dental-location-footer'],
  'treatment-detail': ['dental-header', 'dental-treatment-detail', 'dental-location-footer'],
  equipe: ['dental-header', 'dental-team', 'dental-location-footer'],
  galerie: ['dental-header', 'dental-gallery', 'dental-location-footer'],
  'infos-patient': ['dental-header', 'dental-patient-info', 'dental-location-footer'],
  contact: ['dental-header', 'dental-appointment', 'dental-location-footer'],
  'mentions-legales': ['dental-header', 'dental-legal-info', 'dental-location-footer'],
};

const DENTAL_HOME: string[] = [...DENTAL_PAGE_SECTIONS.home];
const RESTAURANT_HOME = [
  'header',
  'hero',
  'intro',
  'experiences',
  'signature-dishes',
  'menu',
  'gallery',
  'testimonials',
  'opening-hours',
  'location',
  'reservation',
  'contact',
  'footer',
];
const BEAUTY_HOME = [
  'header',
  'hero',
  'intro',
  'beauty-services',
  'beauty-team',
  'gallery',
  'opening-hours',
  'location',
  'beauty-appointment',
  'contact',
  'footer',
];

const DENTAL_CLASSIC_COMPOSITION = {
  'dental-header': 'classic',
  'dental-hero': 'classic',
  'dental-about': 'classic',
  'dental-treatments': 'classic',
  'dental-team': 'classic',
  'dental-gallery': 'classic',
  'dental-why-testimonials': 'classic',
  'dental-appointment': 'classic',
  'dental-location-footer': 'classic',
  'dental-treatment-detail': 'classic',
  'dental-patient-info': 'classic',
  'dental-legal-info': 'classic',
};
const RESTAURANT_CURRENT_COMPOSITION = {
  header: 'standard',
  hero: 'full-bleed',
  intro: 'split',
  experiences: 'grid',
  'signature-dishes': 'cards',
  menu: 'list',
  gallery: 'grid',
  testimonials: 'cards',
  'opening-hours': 'list',
  location: 'split',
  reservation: 'panel',
  contact: 'panel',
  'social-links': 'row',
  footer: 'columns',
};
const BEAUTY_CURRENT_COMPOSITION = {
  header: 'standard',
  hero: 'split',
  intro: 'editorial',
  'beauty-services': 'price-list',
  'beauty-team': 'cards',
  gallery: 'grid',
  'opening-hours': 'list',
  location: 'split',
  'beauty-appointment': 'panel',
  promotion: 'band',
  contact: 'panel',
  'social-links': 'row',
  footer: 'columns',
};

const DENTAL_CLASSIC_PALETTES: PaletteId[] = ['ivory-forest', 'porcelain-navy', 'sage-champagne', 'slate-platinum'];
const RESTAURANT_FINE_PALETTES: PaletteId[] = [
  'atlas-ochre',
  'ivory-forest',
  'deep-teal-sand',
  'burgundy-pearl',
  'midnight-gold',
];
const BEAUTY_QUIET_PALETTES: PaletteId[] = [
  'lumiere-quiet-luxury',
  'porcelain-navy',
  'burgundy-pearl',
  'slate-platinum',
  'sage-champagne',
];

export const designDirections: Record<DesignDirectionId, DesignDirection> = {
  /* Dental */
  'dental-classic-professional': {
    id: 'dental-classic-professional',
    templateId: 'dental-clinic',
    name: { fr: 'Classique professionnel', ar: 'الكلاسيكي المهني' },
    status: 'stable',
    tokenPreset: 'ivory-clinical-luxury',
    fontPairing: 'legacy-system',
    composition: DENTAL_CLASSIC_COMPOSITION,
    homeSections: DENTAL_HOME,
    mobile: { nav: 'drawer', stickyAction: 'call-whatsapp' },
    compatiblePalettes: DENTAL_CLASSIC_PALETTES,
  },
  'dental-modern-minimal': {
    id: 'dental-modern-minimal',
    templateId: 'dental-clinic',
    name: { fr: 'Moderne minimal', ar: 'العصري البسيط' },
    status: 'planned',
    tokenPreset: 'modern-clinical',
    fontPairing: 'inter-plex-arabic',
    composition: {
      'dental-header': 'minimal',
      'dental-hero': 'typographic',
      'dental-about': 'stacked',
      'dental-treatments': 'index',
      'dental-team': 'profiles',
      'dental-gallery': 'editorial-grid',
      'dental-why-testimonials': 'minimal',
      'dental-appointment': 'minimal',
      'dental-location-footer': 'minimal',
      'dental-treatment-detail': 'minimal',
      'dental-patient-info': 'minimal',
      'dental-legal-info': 'minimal',
    },
    homeSections: DENTAL_HOME,
    mobile: { nav: 'drawer', stickyAction: 'call-whatsapp', actionBar: ['call', 'whatsapp', 'appointment'] },
    defaultPalette: 'deep-teal-sand',
    compatiblePalettes: ['deep-teal-sand', 'porcelain-navy', 'slate-platinum'],
  },
  'dental-premium-editorial': {
    id: 'dental-premium-editorial',
    templateId: 'dental-clinic',
    name: { fr: 'Éditorial premium', ar: 'التحريري الفاخر' },
    status: 'planned',
    tokenPreset: 'ivory-clinical-luxury',
    fontPairing: 'fraunces-amiri',
    composition: {
      'dental-header': 'centred',
      'dental-hero': 'full-bleed',
      'dental-about': 'editorial',
      'dental-treatments': 'editorial-rows',
      'dental-team': 'portraits',
      'dental-gallery': 'sequence',
      'dental-why-testimonials': 'editorial',
      'dental-appointment': 'panel',
      'dental-location-footer': 'centred',
      'dental-treatment-detail': 'editorial',
      'dental-patient-info': 'editorial',
      'dental-legal-info': 'editorial',
    },
    homeSections: DENTAL_HOME,
    mobile: { nav: 'overlay', stickyAction: 'call-whatsapp' },
    compatiblePalettes: ['ivory-forest', 'sage-champagne', 'midnight-gold', 'burgundy-pearl'],
  },
  /* Restaurant */
  'restaurant-fine-dining': {
    id: 'restaurant-fine-dining',
    templateId: 'restaurant-cafe',
    name: { fr: 'Grande table', ar: 'المائدة الراقية' },
    status: 'stable',
    tokenPreset: 'restaurant-editorial',
    fontPairing: 'legacy-system',
    composition: RESTAURANT_CURRENT_COMPOSITION,
    homeSections: RESTAURANT_HOME,
    mobile: { nav: 'overlay', stickyAction: 'reserve' },
    compatiblePalettes: RESTAURANT_FINE_PALETTES,
  },
  'restaurant-modern-casual': {
    id: 'restaurant-modern-casual',
    templateId: 'restaurant-cafe',
    name: { fr: 'Moderne décontracté', ar: 'العصري اليومي' },
    status: 'planned',
    tokenPreset: 'restaurant-editorial',
    fontPairing: 'inter-plex-arabic',
    composition: {
      header: 'compact',
      hero: 'split',
      intro: 'stacked',
      experiences: 'grid',
      'signature-dishes': 'cards',
      menu: 'cards',
      gallery: 'grid',
      testimonials: 'strip',
      'opening-hours': 'panel',
      location: 'panel',
      reservation: 'panel',
      contact: 'panel',
      'social-links': 'prominent',
      footer: 'columns',
    },
    homeSections: RESTAURANT_HOME,
    mobile: { nav: 'bottom-bar', stickyAction: 'reserve' },
    compatiblePalettes: ['atlas-ochre', 'deep-teal-sand', 'ivory-forest', 'burgundy-pearl'],
  },
  'restaurant-moroccan-heritage': {
    id: 'restaurant-moroccan-heritage',
    templateId: 'restaurant-cafe',
    name: { fr: 'Patrimoine marocain', ar: 'التراث المغربي' },
    status: 'planned',
    tokenPreset: 'restaurant-editorial',
    fontPairing: 'fraunces-amiri',
    composition: {
      header: 'standard',
      hero: 'framed-arch',
      intro: 'editorial',
      experiences: 'editorial-rows',
      'signature-dishes': 'framed-cards',
      menu: 'framed-panels',
      gallery: 'arch-grid',
      testimonials: 'cards',
      'opening-hours': 'panel',
      location: 'split',
      reservation: 'split',
      contact: 'panel',
      'social-links': 'row',
      footer: 'pattern-band',
    },
    homeSections: RESTAURANT_HOME,
    mobile: { nav: 'drawer', stickyAction: 'reserve' },
    compatiblePalettes: ['atlas-ochre', 'burgundy-pearl', 'deep-teal-sand', 'ivory-forest'],
  },
  /* Beauty */
  'beauty-quiet-luxury': {
    id: 'beauty-quiet-luxury',
    templateId: 'beauty-salon',
    name: { fr: 'Luxe discret', ar: 'الفخامة الهادئة' },
    status: 'stable',
    tokenPreset: 'beauty-modern',
    fontPairing: 'fraunces-plex-arabic',
    composition: BEAUTY_CURRENT_COMPOSITION,
    homeSections: BEAUTY_HOME,
    mobile: { nav: 'drawer', stickyAction: 'book' },
    compatiblePalettes: BEAUTY_QUIET_PALETTES,
  },
  'beauty-contemporary-studio': {
    id: 'beauty-contemporary-studio',
    templateId: 'beauty-salon',
    name: { fr: 'Studio contemporain', ar: 'الاستوديو المعاصر' },
    status: 'planned',
    tokenPreset: 'beauty-modern',
    fontPairing: 'inter-plex-arabic',
    composition: {
      header: 'compact',
      hero: 'collage',
      intro: 'stacked',
      'beauty-services': 'cards',
      'beauty-team': 'profiles',
      gallery: 'grid',
      'opening-hours': 'panel',
      location: 'panel',
      'beauty-appointment': 'panel',
      promotion: 'band',
      contact: 'panel',
      'social-links': 'prominent',
      footer: 'minimal',
    },
    homeSections: BEAUTY_HOME,
    mobile: { nav: 'bottom-bar', stickyAction: 'book' },
    compatiblePalettes: ['lumiere-quiet-luxury', 'slate-platinum', 'porcelain-navy', 'burgundy-pearl', 'midnight-gold'],
  },
  'beauty-moroccan-ritual': {
    id: 'beauty-moroccan-ritual',
    templateId: 'beauty-salon',
    name: { fr: 'Rituel marocain', ar: 'الطقس المغربي' },
    status: 'planned',
    tokenPreset: 'beauty-modern',
    fontPairing: 'fraunces-amiri',
    composition: {
      header: 'standard',
      hero: 'framed-arch',
      intro: 'editorial',
      'beauty-services': 'ritual-groups',
      'beauty-team': 'portraits',
      gallery: 'arch-grid',
      'opening-hours': 'panel',
      location: 'split',
      'beauty-appointment': 'split',
      promotion: 'panel',
      contact: 'panel',
      'social-links': 'row',
      footer: 'pattern-band',
    },
    homeSections: BEAUTY_HOME,
    mobile: { nav: 'drawer', stickyAction: 'book' },
    compatiblePalettes: ['lumiere-quiet-luxury', 'sage-champagne', 'burgundy-pearl', 'deep-teal-sand'],
  },
  /* Legacy aliases — token presets and rendering unchanged. */
  'ivory-clinical-luxury': {
    id: 'ivory-clinical-luxury',
    templateId: 'dental-clinic',
    name: { fr: 'Ivoire clinique luxe (legacy)', ar: 'Ivoire clinique luxe (legacy)' },
    status: 'legacy',
    canonicalId: 'dental-classic-professional',
    tokenPreset: 'ivory-clinical-luxury',
    fontPairing: 'legacy-system',
    composition: DENTAL_CLASSIC_COMPOSITION,
    homeSections: DENTAL_HOME,
    mobile: { nav: 'drawer', stickyAction: 'call-whatsapp' },
    compatiblePalettes: DENTAL_CLASSIC_PALETTES,
  },
  'modern-clinical': {
    id: 'modern-clinical',
    templateId: 'dental-clinic',
    name: { fr: 'Clinique moderne (legacy)', ar: 'Clinique moderne (legacy)' },
    status: 'legacy',
    canonicalId: 'dental-classic-professional',
    tokenPreset: 'modern-clinical',
    fontPairing: 'legacy-system',
    composition: DENTAL_CLASSIC_COMPOSITION,
    homeSections: DENTAL_HOME,
    mobile: { nav: 'drawer', stickyAction: 'call-whatsapp' },
    compatiblePalettes: DENTAL_CLASSIC_PALETTES,
  },
  'family-dental-care': {
    id: 'family-dental-care',
    templateId: 'dental-clinic',
    name: { fr: 'Soins dentaires familiaux (legacy)', ar: 'Soins dentaires familiaux (legacy)' },
    status: 'legacy',
    canonicalId: 'dental-classic-professional',
    tokenPreset: 'family-dental-care',
    fontPairing: 'legacy-system',
    composition: DENTAL_CLASSIC_COMPOSITION,
    homeSections: DENTAL_HOME,
    mobile: { nav: 'drawer', stickyAction: 'call-whatsapp' },
    compatiblePalettes: DENTAL_CLASSIC_PALETTES,
  },
  'restaurant-editorial': {
    id: 'restaurant-editorial',
    templateId: 'restaurant-cafe',
    name: { fr: 'Editorial restaurant (legacy)', ar: 'Editorial restaurant (legacy)' },
    status: 'legacy',
    canonicalId: 'restaurant-fine-dining',
    tokenPreset: 'restaurant-editorial',
    fontPairing: 'legacy-system',
    composition: RESTAURANT_CURRENT_COMPOSITION,
    homeSections: RESTAURANT_HOME,
    mobile: { nav: 'overlay', stickyAction: 'reserve' },
    compatiblePalettes: RESTAURANT_FINE_PALETTES,
  },
  'beauty-modern': {
    id: 'beauty-modern',
    templateId: 'beauty-salon',
    name: { fr: 'Beauté moderne (legacy)', ar: 'Beauté moderne (legacy)' },
    status: 'legacy',
    canonicalId: 'beauty-quiet-luxury',
    tokenPreset: 'beauty-modern',
    fontPairing: 'fraunces-plex-arabic',
    composition: BEAUTY_CURRENT_COMPOSITION,
    homeSections: BEAUTY_HOME,
    mobile: { nav: 'drawer', stickyAction: 'book' },
    compatiblePalettes: BEAUTY_QUIET_PALETTES,
  },
};

/** Legacy variant id -> canonical new direction id (D-1 mapping). */
export const legacyDirectionMapping: Record<DesignVariant, DesignDirectionId> = {
  'ivory-clinical-luxury': 'dental-classic-professional',
  'modern-clinical': 'dental-classic-professional',
  'family-dental-care': 'dental-classic-professional',
  'restaurant-editorial': 'restaurant-fine-dining',
  'beauty-modern': 'beauty-quiet-luxury',
};

/** Which template each legacy token variant belongs to. */
export const variantTemplate: Record<DesignVariant, TemplateId> = {
  'ivory-clinical-luxury': 'dental-clinic',
  'modern-clinical': 'dental-clinic',
  'family-dental-care': 'dental-clinic',
  'restaurant-editorial': 'restaurant-cafe',
  'beauty-modern': 'beauty-salon',
};

/**
 * Explicit safe fallback per template (D-5): the current production
 * design for that niche. Used only in client builds when the
 * configured design is invalid, always with a visible build warning.
 */
export const defaultDesignForTemplate: Record<TemplateId, { variant: DesignVariant; palette: PaletteId }> = {
  'dental-clinic': { variant: 'ivory-clinical-luxury', palette: 'ivory-forest' },
  'restaurant-cafe': { variant: 'restaurant-editorial', palette: 'atlas-ochre' },
  'beauty-salon': { variant: 'beauty-modern', palette: 'lumiere-quiet-luxury' },
};

/**
 * Direction-aware theme resolution (D3 Phase 1). Classic, legacy and
 * restaurant/beauty directions resolve exactly as resolveTheme() —
 * token output unchanged. Modern Minimal overrides typography and
 * tokens from its approved pairing/system instead of inheriting the
 * modern-clinical variant preset (Georgia headings): Inter for
 * heading/body, IBM Plex Sans Arabic for Arabic, pill buttons,
 * spacious section rhythm, 16px card radius. Explicit profile
 * overrides (fonts/radius/buttonStyle/sectionSpacing/imageTreatment)
 * still win. Palette always comes from the profile config; the
 * direction's defaultPalette is curation metadata, not a silent
 * substitution.
 */
export function resolveDirectionTheme(direction: DesignDirection, config: ThemeConfig): ResolvedTheme {
  const theme = resolveTheme(config);
  if (direction.id !== 'dental-modern-minimal') return theme;
  return {
    ...theme,
    fonts: {
      heading: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif",
      ...config.fonts,
    },
    radius: config.radius ?? '16px',
    buttonStyle: config.buttonStyle ?? 'pill',
    sectionSpacing: config.sectionSpacing ?? 'spacious',
    imageTreatment: config.imageTreatment ?? 'natural',
  };
}

export function isDesignDirectionId(value: unknown): value is DesignDirectionId {
  return typeof value === 'string' && value in designDirections;
}

export function directionsForTemplate(templateId: TemplateId): DesignDirection[] {
  return Object.values(designDirections).filter((direction) => direction.templateId === templateId);
}

/**
 * Validate a direction composition against the shared section
 * registry (D2 Phase 1). Every referenced section must exist, must
 * support the template, and the layout must be declared for that
 * section. For dental directions the composition must cover exactly
 * DENTAL_SECTION_IDS — no missing section, no extra section. With
 * requireImplementedLayouts, every selected layout must be in the
 * section's implementedLayouts (D3 Phase 1 per-section registry);
 * planned directions may declare planned layouts (they are rejected
 * at resolve time until implemented, D1 rule).
 * Returns error messages (empty = valid). Pure and side-effect free.
 */
export function validateComposition(
  templateId: TemplateId,
  composition: Record<string, string>,
  options: { requireImplementedLayouts?: boolean } = {}
): string[] {
  const errors: string[] = [];
  if (!composition || typeof composition !== 'object') return ['composition is missing'];

  for (const [sectionId, layout] of Object.entries(composition)) {
    const section = sectionRegistry[sectionId as SectionId];
    if (!section) {
      errors.push(`unknown section "${sectionId}" in composition for template "${templateId}"`);
      continue;
    }
    if (!section.supportedTemplates.includes(templateId)) {
      errors.push(
        `section "${sectionId}" does not support template "${templateId}" ` +
          `(supports: ${section.supportedTemplates.join(', ')})`
      );
      continue;
    }
    if (typeof layout !== 'string' || !section.layouts.includes(layout)) {
      errors.push(
        `unknown layout "${String(layout)}" for section "${sectionId}" ` + `(declared: ${section.layouts.join(', ')})`
      );
      continue;
    }
    if (options.requireImplementedLayouts && !section.implementedLayouts.includes(layout)) {
      errors.push(
        `layout "${layout}" for section "${sectionId}" is declared but not implemented yet ` +
          `(implemented: ${section.implementedLayouts.join(', ')})`
      );
    }
  }

  if (templateId === 'dental-clinic') {
    for (const sectionId of DENTAL_SECTION_IDS) {
      if (!(sectionId in composition)) {
        errors.push(`dental composition is missing section "${sectionId}"`);
      }
    }
    for (const sectionId of Object.keys(composition)) {
      if (!(DENTAL_SECTION_IDS as readonly string[]).includes(sectionId)) {
        errors.push(`dental composition has unexpected section "${sectionId}"`);
      }
    }
  }
  return errors;
}

/** Validate one registered direction's composition (see above). */
export function validateDirectionComposition(direction: DesignDirection): string[] {
  return validateComposition(direction.templateId, direction.composition, {
    requireImplementedLayouts: direction.status !== 'planned',
  });
}

const BUTTON_STYLES = ['square', 'soft', 'pill'];
const SECTION_SPACINGS = ['compact', 'regular', 'spacious'];
const IMAGE_TREATMENTS = ['natural', 'warm', 'cool'];

/**
 * Validate a design configuration for a template. Returns error
 * messages (empty = valid). Pure and side-effect free: callers decide
 * studio-fail vs client-fallback (D-5). Existing profiles must always
 * validate — compatibility lists are curated to include them.
 */
export function validateDesignConfig(templateId: TemplateId, config: ThemeConfig): string[] {
  const errors: string[] = [];
  if (!config || typeof config !== 'object') return ['design config is missing'];

  const variantKnown = typeof config.variant === 'string' && config.variant in designVariants;
  if (!variantKnown) {
    errors.push(`unknown design variant "${String(config.variant)}"`);
  } else if (variantTemplate[config.variant] !== templateId) {
    errors.push(
      `design variant "${config.variant}" belongs to template "${variantTemplate[config.variant]}", not "${templateId}"`
    );
  }

  let direction: DesignDirection | undefined;
  if (config.direction !== undefined) {
    if (!isDesignDirectionId(config.direction)) {
      errors.push(`unknown design direction "${String(config.direction)}"`);
    } else {
      direction = designDirections[config.direction];
      if (direction.templateId !== templateId) {
        errors.push(
          `design direction "${direction.id}" belongs to template "${direction.templateId}", not "${templateId}"`
        );
      } else if (direction.status === 'planned') {
        errors.push(
          `design direction "${direction.id}" is registered but its layouts are not implemented yet ` +
            '(planned direction; see docs/MULTI-DESIGN-ARCHITECTURE.md §7) — refusing to render it as another design'
        );
      }
    }
  }
  // Without an explicit direction, the legacy variant is the direction.
  if (!direction && variantKnown) direction = designDirections[config.variant];

  // Composition integrity (D2 Phase 1): a direction whose composition
  // references unknown sections/layouts must never render. Planned
  // directions are already rejected above; their declared layouts are
  // still checked for existence so the registry cannot drift.
  if (direction && direction.templateId === templateId) {
    errors.push(...validateDirectionComposition(direction));
  }

  const paletteKnown = typeof config.palette === 'string' && config.palette in colorPalettes;
  if (!paletteKnown) {
    errors.push(`unknown colour palette "${String(config.palette)}"`);
  } else if (
    direction &&
    direction.templateId === templateId &&
    !direction.compatiblePalettes.includes(config.palette)
  ) {
    errors.push(
      `palette "${config.palette}" is not compatible with design direction "${direction.id}" ` +
        `(compatible: ${direction.compatiblePalettes.join(', ')})`
    );
  }

  if (config.buttonStyle !== undefined && !BUTTON_STYLES.includes(config.buttonStyle)) {
    errors.push(`invalid buttonStyle "${String(config.buttonStyle)}" (expected square|soft|pill)`);
  }
  if (config.sectionSpacing !== undefined && !SECTION_SPACINGS.includes(config.sectionSpacing)) {
    errors.push(`invalid sectionSpacing "${String(config.sectionSpacing)}" (expected compact|regular|spacious)`);
  }
  if (config.imageTreatment !== undefined && !IMAGE_TREATMENTS.includes(config.imageTreatment)) {
    errors.push(`invalid imageTreatment "${String(config.imageTreatment)}" (expected natural|warm|cool)`);
  }
  if (
    config.radius !== undefined &&
    (typeof config.radius !== 'string' || !/^\d+(\.\d+)?(px|rem|em|%)$/.test(config.radius))
  ) {
    errors.push(`invalid radius "${String(config.radius)}" (expected a CSS length such as "2px")`);
  }
  if (config.fonts !== undefined) {
    const fonts = config.fonts as Record<string, unknown>;
    for (const key of ['heading', 'body', 'arabic']) {
      if (typeof fonts?.[key] !== 'string' || !(fonts[key] as string).trim()) {
        errors.push(`fonts.${key} must be a non-empty font stack`);
      }
    }
  }
  return errors;
}

export interface ResolvedDesign {
  direction: DesignDirection;
  /** Canonical new direction id (legacy aliases map forward). */
  canonicalDirectionId: DesignDirectionId;
  theme: ResolvedTheme;
  composition: Record<string, string>;
  warnings: string[];
  /** True only when an invalid client-build config fell back (D-5). */
  fellBack: boolean;
}

/**
 * Resolve the design for a template (D-5 behaviour):
 * - valid config: resolves exactly as resolveTheme() did before D1 —
 *   token output is unchanged, so rendered output is unchanged apart
 *   from the data-direction metadata attribute templates now emit.
 * - invalid config in a studio build (clientBuild=false): throws.
 * - invalid config in a client build: explicit fallback to the
 *   template default with a visible build warning naming the invalid
 *   values and the fallback selected. Never silent.
 */
export function resolveDesign(
  templateId: TemplateId,
  config: ThemeConfig,
  options: { clientBuild?: boolean; warn?: (message: string) => void } = {}
): ResolvedDesign {
  const errors = validateDesignConfig(templateId, config);
  if (errors.length > 0) {
    const detail = errors.join('; ');
    if (!options.clientBuild) {
      throw new Error(`Invalid design configuration for template "${templateId}": ${detail}`);
    }
    const fallback = defaultDesignForTemplate[templateId];
    const warning =
      `[design] WARNING: invalid design configuration for template "${templateId}": ${detail}. ` +
      `Falling back to the template default design (direction "${fallback.variant}", ` +
      `variant "${fallback.variant}", palette "${fallback.palette}"). ` +
      'Fix the profile design configuration; this fallback is explicit, not a silent substitution.';
    (options.warn ?? console.warn)(warning);
    const direction = designDirections[fallback.variant];
    return {
      direction,
      canonicalDirectionId: direction.canonicalId ?? direction.id,
      theme: resolveTheme(fallback),
      composition: direction.composition,
      warnings: [warning],
      fellBack: true,
    };
  }

  const direction = designDirections[config.direction ?? config.variant];
  return {
    direction,
    canonicalDirectionId: direction.canonicalId ?? direction.id,
    theme: resolveDirectionTheme(direction, config),
    composition: direction.composition,
    warnings: [],
    fellBack: false,
  };
}

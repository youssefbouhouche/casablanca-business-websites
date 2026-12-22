import { accessibleAccent, contrastingText, resolvePalette } from './color-palettes.ts';
import type { PaletteId } from './color-palettes.ts';
import type { DesignVariant, ThemeConfig } from '~/data/businesses/types';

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
      heading: "Georgia, 'Times New Roman', serif",
      body: "var(--font-inter), 'Segoe UI', Arial, sans-serif",
      arabic: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif",
    },
    radius: '14px',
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

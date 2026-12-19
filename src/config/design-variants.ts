import type { DesignVariant, ThemeConfig } from '~/data/businesses/types';

/**
 * Central design tokens. A client profile selects a variant and may
 * override any token; components only ever read CSS variables.
 */
export const designVariants: Record<DesignVariant, ThemeConfig> = {
  'ivory-clinical-luxury': {
    variant: 'ivory-clinical-luxury',
    colors: {
      background: '#F8F7F2',
      surface: '#FFFFFF',
      secondaryBackground: '#DCE5DF',
      primary: '#24483D',
      primaryDark: '#18382F',
      accent: '#C8AD83',
      mutedText: '#66716B',
      text: '#202923',
      border: '#E7E9E4',
    },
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
    colors: {
      background: '#F7F9F8',
      surface: '#FFFFFF',
      secondaryBackground: '#DCE9EC',
      primary: '#1D4E5F',
      primaryDark: '#143845',
      accent: '#B9975B',
      mutedText: '#5F6F72',
      text: '#1C2A2E',
      border: '#E2E9EA',
    },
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
    colors: {
      background: '#FBF7F1',
      surface: '#FFFFFF',
      secondaryBackground: '#F1E4D8',
      primary: '#7A4A2B',
      primaryDark: '#5D3720',
      accent: '#C08552',
      mutedText: '#7A6A5E',
      text: '#2B211B',
      border: '#EDE2D6',
    },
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
};

export function resolveTheme(profileTheme: ThemeConfig): ThemeConfig {
  const base = designVariants[profileTheme.variant];
  return {
    ...base,
    ...profileTheme,
    colors: { ...base.colors, ...profileTheme.colors },
    fonts: { ...base.fonts, ...profileTheme.fonts },
  };
}

export function themeCssVariables(theme: ThemeConfig): string {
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
    `--d-font-heading:${theme.fonts.heading}`,
    `--d-font-body:${theme.fonts.body}`,
    `--d-font-arabic:${theme.fonts.arabic}`,
    `--d-radius:${theme.radius}`,
    `--d-button-radius:${buttonRadius}`,
    `--d-section-spacing:${spacing}`,
  ].join(';');
}

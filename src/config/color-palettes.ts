export const paletteIds = [
  'ivory-forest',
  'porcelain-navy',
  'sage-champagne',
  'midnight-gold',
  'deep-teal-sand',
  'burgundy-pearl',
  'slate-platinum',
  'atlas-ochre',
  'lumiere-quiet-luxury',
] as const;

export type PaletteId = (typeof paletteIds)[number];

export interface PaletteColors {
  background: string;
  surface: string;
  secondaryBackground: string;
  primary: string;
  primaryDark: string;
  accent: string;
  mutedText: string;
  text: string;
  border: string;
}

export interface ColorPalette {
  id: PaletteId;
  name: string;
  colors: PaletteColors;
}

export const colorPalettes: Record<PaletteId, ColorPalette> = {
  'ivory-forest': {
    id: 'ivory-forest',
    name: 'Ivory & Forest',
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
  },
  'porcelain-navy': {
    id: 'porcelain-navy',
    name: 'Porcelain & Navy',
    colors: {
      background: '#F7F8FA',
      surface: '#FFFFFF',
      secondaryBackground: '#E7EDF3',
      primary: '#153B60',
      primaryDark: '#0C2948',
      accent: '#A17F35',
      mutedText: '#596979',
      text: '#17212B',
      border: '#D8E0E8',
    },
  },
  'sage-champagne': {
    id: 'sage-champagne',
    name: 'Sage & Champagne',
    colors: {
      background: '#F4F5EF',
      surface: '#FFFFFF',
      secondaryBackground: '#DFE6D8',
      primary: '#4F6548',
      primaryDark: '#334C31',
      accent: '#9C7442',
      mutedText: '#59655F',
      text: '#263024',
      border: '#D9DED4',
    },
  },
  'midnight-gold': {
    id: 'midnight-gold',
    name: 'Midnight & Gold',
    colors: {
      background: '#111827',
      surface: '#1F2937',
      secondaryBackground: '#273449',
      primary: '#D7B66A',
      primaryDark: '#B88B36',
      accent: '#F0D58A',
      mutedText: '#C4CBD6',
      text: '#F8FAFC',
      border: '#64748B',
    },
  },
  'deep-teal-sand': {
    id: 'deep-teal-sand',
    name: 'Deep Teal & Sand',
    colors: {
      background: '#F2F5F3',
      surface: '#FFFDF8',
      secondaryBackground: '#DCE7E2',
      primary: '#175D57',
      primaryDark: '#10443F',
      accent: '#9C7442',
      mutedText: '#526963',
      text: '#17312D',
      border: '#CDDAD5',
    },
  },
  'burgundy-pearl': {
    id: 'burgundy-pearl',
    name: 'Burgundy & Pearl',
    colors: {
      background: '#FAF7F6',
      surface: '#FFFFFF',
      secondaryBackground: '#EDE2E4',
      primary: '#681F35',
      primaryDark: '#4D1426',
      accent: '#A36F48',
      mutedText: '#735F63',
      text: '#301A20',
      border: '#DED3D5',
    },
  },
  'slate-platinum': {
    id: 'slate-platinum',
    name: 'Slate & Platinum',
    colors: {
      background: '#F4F6F7',
      surface: '#FFFFFF',
      secondaryBackground: '#E1E6EA',
      primary: '#33475B',
      primaryDark: '#253648',
      accent: '#74808B',
      mutedText: '#596773',
      text: '#1E2932',
      border: '#CBD3DA',
    },
  },
  'atlas-ochre': {
    id: 'atlas-ochre',
    name: 'Atlas Ochre',
    colors: {
      background: '#F7F1E7',
      surface: '#FFFDF8',
      secondaryBackground: '#E9DCCB',
      primary: '#315B50',
      primaryDark: '#173E35',
      accent: '#B85C3B',
      mutedText: '#6D6258',
      text: '#28231F',
      border: '#DCCBB8',
    },
  },
  'lumiere-quiet-luxury': {
    id: 'lumiere-quiet-luxury',
    name: 'Lumière Quiet Luxury',
    colors: {
      background: '#FAF6F0',
      surface: '#FFFFFF',
      secondaryBackground: '#EDE3D6',
      primary: '#234237',
      primaryDark: '#183028',
      accent: '#86603A',
      mutedText: '#5C5347',
      text: '#221C15',
      border: '#E3D8C8',
    },
  },
};

export function isPaletteId(value: string): value is PaletteId {
  return paletteIds.includes(value as PaletteId);
}

export function resolvePalette(id: PaletteId): ColorPalette {
  return colorPalettes[id];
}

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex: string): number {
  const channels = hexToRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastRatio(foreground: string, background: string): number {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  return (
    (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
    (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
  );
}

export function contrastingText(background: string): '#FFFFFF' | '#111827' {
  const whiteContrast = contrastRatio('#FFFFFF', background);
  const darkContrast = contrastRatio('#111827', background);
  return whiteContrast >= darkContrast ? '#FFFFFF' : '#111827';
}

function mixHex(foreground: string, background: string, amount: number): string {
  const foregroundRgb = hexToRgb(foreground);
  const backgroundRgb = hexToRgb(background);
  const mixed = foregroundRgb.map((channel, index) =>
    Math.round(channel * (1 - amount) + backgroundRgb[index] * amount)
  );
  return `#${mixed
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

export function accessibleAccent(accent: string, backgrounds: string[]): string {
  const passes = (candidate: string) => backgrounds.every((background) => contrastRatio(candidate, background) >= 3);
  if (passes(accent)) return accent;

  for (let step = 1; step <= 20; step++) {
    const candidate = mixHex(accent, '#111827', step / 20);
    if (passes(candidate)) return candidate;
  }
  return '#111827';
}

export interface ContrastCheck {
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  minimum: number;
  passes: boolean;
}

export function validatePaletteContrast(palette: ColorPalette): ContrastCheck[] {
  const { colors } = palette;
  const checks: ContrastCheck[] = [];
  const add = (label: string, foreground: string, background: string, minimum: number) => {
    const ratio = contrastRatio(foreground, background);
    checks.push({ label, foreground, background, ratio, minimum, passes: ratio >= minimum });
  };

  for (const background of [colors.background, colors.surface]) {
    add(`${palette.name}: text on ${background}`, colors.text, background, 4.5);
    add(`${palette.name}: muted text on ${background}`, colors.mutedText, background, 4.5);
    add(`${palette.name}: primary text on ${background}`, colors.primary, background, 4.5);
  }
  add(`${palette.name}: text on secondary background`, colors.text, colors.secondaryBackground, 4.5);
  add(`${palette.name}: primary text on secondary background`, colors.primary, colors.secondaryBackground, 4.5);
  add(`${palette.name}: primary control text`, contrastingText(colors.primary), colors.primary, 4.5);
  add(`${palette.name}: primary dark control text`, contrastingText(colors.primaryDark), colors.primaryDark, 4.5);
  const focus = accessibleAccent(colors.accent, [colors.background, colors.surface, colors.secondaryBackground]);
  for (const background of [colors.background, colors.surface, colors.secondaryBackground]) {
    add(`${palette.name}: accent focus on ${background}`, focus, background, 3);
  }
  return checks;
}

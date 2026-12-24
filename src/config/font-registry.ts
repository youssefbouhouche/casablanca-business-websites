/**
 * Curated self-hosted font registry (D1, decision D-9).
 *
 * Rules:
 * - Only font files actually shipped by this project may be referenced.
 * - Every approved pairing includes a real Arabic font whose files ship
 *   in `public/fonts/` (or, for Inter, are self-hosted at build time by
 *   the Astro fonts API from Fontsource).
 * - Licensing, subsets, weights and file sizes are recorded per family
 *   and verified before a pairing is approved. See
 *   `docs/FONT-LICENSES.md` for copyright notices.
 * - Note: the slanted cut is flagged `isSlanted` rather than named
 *   with the CSS style keyword, because Tailwind's automatic source
 *   detection would otherwise emit an unused utility rule and change
 *   the shipped stylesheet during the zero-regression D1 milestone.
 * - D1 does not change rendered typography: this registry describes
 *   what exists and what future directions (D2+) may select. Wiring a
 *   pairing into a template is a direction milestone, not D1.
 *
 * All four families are licensed under the SIL Open Font License 1.1,
 * which permits self-hosting and commercial use (fonts may not be sold
 * by themselves; copyright/license notices must accompany the files —
 * see docs/FONT-LICENSES.md).
 */

export type FontFamilyId = 'inter' | 'fraunces' | 'ibm-plex-sans-arabic' | 'amiri';

export interface FontFile {
  /** Path under public/, served at the site root. */
  path: string;
  subset: 'latin' | 'arabic';
  weight: number;
  style: 'normal';
  /** True for the slanted cut of the family. */
  isSlanted?: boolean;
  /** Bytes on disk at D1 verification (2026-12-24). */
  bytes: number;
  /** Whether an @font-face rule currently loads this file, and where. */
  loadedBy: string | null;
}

export interface FontFamily {
  id: FontFamilyId;
  family: string;
  license: 'SIL OFL 1.1';
  copyright: string;
  source: string;
  scripts: Array<'latin' | 'arabic'>;
  files: FontFile[];
  notes: string;
}

export const fontFamilies: Record<FontFamilyId, FontFamily> = {
  inter: {
    id: 'inter',
    family: 'Inter',
    license: 'SIL OFL 1.1',
    copyright: 'Copyright 2016 The Inter Project Authors',
    source: 'https://github.com/rsms/inter (via Fontsource / Astro fonts API)',
    scripts: ['latin'],
    files: [
      {
        path: 'fonts/inter-latin-400-normal.woff2',
        subset: 'latin',
        weight: 400,
        style: 'normal',
        bytes: 23664,
        loadedBy: null,
      },
      {
        path: 'fonts/inter-latin-500-normal.woff2',
        subset: 'latin',
        weight: 500,
        style: 'normal',
        bytes: 24272,
        loadedBy: null,
      },
      {
        path: 'fonts/inter-latin-600-normal.woff2',
        subset: 'latin',
        weight: 600,
        style: 'normal',
        bytes: 24452,
        loadedBy: null,
      },
    ],
    notes:
      'Latin only — never an Arabic solution by itself. The copies in public/fonts are not referenced by any @font-face today; ' +
      'the rendered Inter comes from the Astro fonts API (astro.config.ts, Fontsource provider, latin subset, variable 100-900), ' +
      'self-hosted at build time and exposed as --font-inter. Public copies are kept (no deletion without owner approval, D-8).',
  },
  fraunces: {
    id: 'fraunces',
    family: 'Fraunces',
    license: 'SIL OFL 1.1',
    copyright: 'Copyright 2020 The Fraunces Project Authors',
    source: 'https://github.com/undercasetype/Fraunces (via Fontsource files in public/fonts)',
    scripts: ['latin'],
    files: [
      {
        path: 'fonts/fraunces-latin-400-normal.woff2',
        subset: 'latin',
        weight: 400,
        style: 'normal',
        bytes: 17968,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/fraunces-latin-600-normal.woff2',
        subset: 'latin',
        weight: 600,
        style: 'normal',
        bytes: 18096,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/fraunces-latin-400-italic.woff2',
        subset: 'latin',
        weight: 400,
        style: 'normal',
        isSlanted: true,
        bytes: 22864,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
    ],
    notes:
      'Latin display serif. Weights shipped: 400/600 + 400 slanted. No Arabic coverage — must pair with an Arabic family.',
  },
  'ibm-plex-sans-arabic': {
    id: 'ibm-plex-sans-arabic',
    family: 'IBM Plex Sans Arabic',
    license: 'SIL OFL 1.1',
    copyright: 'Copyright 2019 IBM Corp. (Reserved Font Name "Plex" — files used unmodified)',
    source: 'https://github.com/IBM/plex (via Fontsource files in public/fonts)',
    scripts: ['arabic', 'latin'],
    files: [
      {
        path: 'fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2',
        subset: 'arabic',
        weight: 400,
        style: 'normal',
        bytes: 42848,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2',
        subset: 'arabic',
        weight: 500,
        style: 'normal',
        bytes: 45296,
        loadedBy: null,
      },
      {
        path: 'fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2',
        subset: 'arabic',
        weight: 600,
        style: 'normal',
        bytes: 45688,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/ibm-plex-sans-arabic-latin-400-normal.woff2',
        subset: 'latin',
        weight: 400,
        style: 'normal',
        bytes: 19164,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/ibm-plex-sans-arabic-latin-600-normal.woff2',
        subset: 'latin',
        weight: 600,
        style: 'normal',
        bytes: 20500,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
    ],
    notes:
      'Arabic sans, weights 400/500/600 shipped (500 not currently loaded by any @font-face). ' +
      'Currently loaded only by the beauty template CSS; dental/restaurant Arabic still renders in system fonts in D1 ' +
      '(zero-regression rule). Loading it in other templates is a D2+ direction decision.',
  },
  amiri: {
    id: 'amiri',
    family: 'Amiri',
    license: 'SIL OFL 1.1',
    copyright: 'Copyright 2010-2022 The Amiri Project Authors',
    source: 'https://github.com/aliftype/amiri (via Fontsource files in public/fonts)',
    scripts: ['arabic', 'latin'],
    files: [
      {
        path: 'fonts/amiri-arabic-400-normal.woff2',
        subset: 'arabic',
        weight: 400,
        style: 'normal',
        bytes: 108560,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/amiri-arabic-700-normal.woff2',
        subset: 'arabic',
        weight: 700,
        style: 'normal',
        bytes: 99968,
        loadedBy: 'src/templates/beauty/styles/beauty.css',
      },
      {
        path: 'fonts/amiri-arabic-400-italic.woff2',
        subset: 'arabic',
        weight: 400,
        style: 'normal',
        isSlanted: true,
        bytes: 111720,
        loadedBy: null,
      },
      {
        path: 'fonts/amiri-latin-400-normal.woff2',
        subset: 'latin',
        weight: 400,
        style: 'normal',
        bytes: 19544,
        loadedBy: null,
      },
    ],
    notes:
      'Arabic serif (Naskh-style), weights 400/700. Arabic files are large (~100-112 KB each) — ' +
      'use for display/headings, not body text, and only where the direction justifies the weight. ' +
      'Currently loaded only by the beauty template CSS (400/700 normal).',
  },
};

export type FontPairingId = 'inter-plex-arabic' | 'fraunces-plex-arabic' | 'fraunces-amiri' | 'legacy-system';

export interface FontPairing {
  id: FontPairingId;
  name: { fr: string; ar: string };
  heading: FontFamilyId | 'system-serif';
  body: FontFamilyId | 'system-sans';
  /** Real shipped Arabic family, or 'system' for the legacy stack. */
  arabic: FontFamilyId | 'system';
  /**
   * approved: may be selected by a direction once that direction wires
   *   font loading (D2+). Not a claim that every template loads it today.
   * legacy: describes today's rendered stacks; not selectable for new
   *   directions.
   */
  status: 'approved' | 'legacy';
  notes: string;
}

export const fontPairings: Record<FontPairingId, FontPairing> = {
  'inter-plex-arabic': {
    id: 'inter-plex-arabic',
    name: { fr: 'Inter + IBM Plex Sans Arabic', ar: 'Inter + IBM Plex Sans Arabic' },
    heading: 'inter',
    body: 'inter',
    arabic: 'ibm-plex-sans-arabic',
    status: 'approved',
    notes: 'Modern sans pairing. Arabic files ~43-46 KB per weight; load 400+600 only unless a direction needs 500.',
  },
  'fraunces-plex-arabic': {
    id: 'fraunces-plex-arabic',
    name: { fr: 'Fraunces + IBM Plex Sans Arabic', ar: 'Fraunces + IBM Plex Sans Arabic' },
    heading: 'fraunces',
    body: 'inter',
    arabic: 'ibm-plex-sans-arabic',
    status: 'approved',
    notes:
      'Editorial serif headings, quiet sans body/Arabic. This is effectively the current beauty (Lumière) combination.',
  },
  'fraunces-amiri': {
    id: 'fraunces-amiri',
    name: { fr: 'Fraunces + Amiri', ar: 'Fraunces + Amiri' },
    heading: 'fraunces',
    body: 'inter',
    arabic: 'amiri',
    status: 'approved',
    notes:
      'Serif display in both scripts. Amiri Arabic files are ~100-112 KB — headings only, ' +
      'body Arabic should fall back to IBM Plex Sans Arabic in the direction CSS (D2+ decision).',
  },
  'legacy-system': {
    id: 'legacy-system',
    name: { fr: 'Legacy (Georgia / système)', ar: 'Legacy (Georgia / système)' },
    heading: 'system-serif',
    body: 'inter',
    arabic: 'system',
    status: 'legacy',
    notes:
      "Today's dental/restaurant stacks: Georgia headings, Inter body, system Arabic. " +
      "The stack names 'Noto Naskh Arabic', which is not shipped or loaded anywhere in the project " +
      '(phantom family name; Arabic renders in Segoe UI/Tahoma/Arial system fallback). ' +
      'Owner-approved Option A (D1.1, 2026-12-24): this exact baseline stack is preserved as a ' +
      'temporary Classic compatibility exception for zero-regression. It is not an approved or ' +
      'verified pairing and must not be selected for new directions. Replacement with a real ' +
      'loaded Arabic font (e.g. the shipped IBM Plex Sans Arabic files) belongs to a separately ' +
      'approved design-direction milestone with screenshot review of the typography change.',
  },
};

export function isFontPairingId(value: unknown): value is FontPairingId {
  return typeof value === 'string' && value in fontPairings;
}

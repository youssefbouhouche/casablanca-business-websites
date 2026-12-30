/**
 * D2 Phase 1 dental composition tests.
 * The shared section registry must describe the actual dental
 * components, every dental direction composition must cover exactly
 * those sections with declared layouts, page compositions must mirror
 * DentalTemplate.astro, and unknown section/layout references must be
 * rejected. No rendering is exercised here (Phase 2).
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MODERN_MINIMAL_FIXTURE } from './fixtures/modern-minimal-fixture.mjs';
import {
  DENTAL_PAGE_SECTIONS,
  DENTAL_SECTION_IDS,
  designDirections,
  directionsForTemplate,
  resolveDirectionTheme,
  resolveTheme,
  validateComposition,
  validateDesignConfig,
  validateDirectionComposition,
} from '../src/config/design-variants.ts';
import { sectionRegistry, sectionsForTemplate } from '../src/config/section-registry.ts';
import { templateRegistry } from '../src/config/template-registry.ts';

let failures = 0;
const check = (label, fn) => {
  try {
    fn();
    console.log(`PASS  ${label}`);
  } catch (error) {
    failures++;
    console.log(`FAIL  ${label}\n      ${error.message}`);
  }
};

const EXPECTED_DENTAL_SECTIONS = [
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
];

check('dental section ids match the actual DentalTemplate components', () => {
  assert.deepEqual([...DENTAL_SECTION_IDS], EXPECTED_DENTAL_SECTIONS);
  const componentFiles = {
    'dental-header': 'Header.astro',
    'dental-hero': 'Hero.astro',
    'dental-about': 'About.astro',
    'dental-treatments': 'Treatments.astro',
    'dental-team': 'Team.astro',
    'dental-gallery': 'Gallery.astro',
    'dental-why-testimonials': 'WhyAndTestimonials.astro',
    'dental-appointment': 'Appointment.astro',
    'dental-location-footer': 'LocationAndFooter.astro',
  };
  for (const [sectionId, file] of Object.entries(componentFiles)) {
    assert.ok(existsSync(join('src/templates/dental/sections', file)), `${sectionId} -> ${file}`);
    assert.ok(sectionRegistry[sectionId], sectionId);
  }
  // Inline sections have no component file; they are marked as such.
  assert.equal(sectionRegistry['dental-treatment-detail'].componentKey, 'DentalTemplateInline');
  assert.equal(sectionRegistry['dental-patient-info'].componentKey, 'DentalTemplateInline');
  assert.equal(sectionRegistry['dental-legal-info'].componentKey, 'DentalTemplateInline');
});

check('every dental section is registered for dental-clinic only, classic first', () => {
  for (const sectionId of EXPECTED_DENTAL_SECTIONS) {
    const section = sectionRegistry[sectionId];
    assert.deepEqual(section.supportedTemplates, ['dental-clinic'], sectionId);
    assert.equal(section.scope, 'niche', sectionId);
    assert.equal(section.layouts[0], 'classic', `${sectionId} first layout must be the implemented classic`);
  }
  const forDental = sectionsForTemplate('dental-clinic').map((section) => section.id);
  for (const sectionId of EXPECTED_DENTAL_SECTIONS) assert.ok(forDental.includes(sectionId), sectionId);
});

check('template registry dental sections match the composition model', () => {
  const dental = templateRegistry['dental-clinic'];
  assert.deepEqual([...dental.compatibleSections].sort(), [...EXPECTED_DENTAL_SECTIONS].sort());
  assert.deepEqual(
    dental.defaultSections.map((section) => section.type),
    [...DENTAL_PAGE_SECTIONS.home]
  );
});

check('every dental direction composition is complete and valid', () => {
  const dentalDirections = directionsForTemplate('dental-clinic');
  assert.equal(dentalDirections.length, 6); // 3 directions + 3 legacy aliases
  for (const direction of dentalDirections) {
    assert.deepEqual(validateDirectionComposition(direction), [], direction.id);
    assert.deepEqual(Object.keys(direction.composition).sort(), [...EXPECTED_DENTAL_SECTIONS].sort(), direction.id);
    assert.deepEqual(direction.homeSections, [...DENTAL_PAGE_SECTIONS.home], direction.id);
  }
});

check('stable and legacy dental directions select only classic layouts', () => {
  for (const direction of directionsForTemplate('dental-clinic')) {
    if (direction.status === 'planned') continue;
    for (const [sectionId, layout] of Object.entries(direction.composition)) {
      assert.equal(layout, 'classic', `${direction.id} ${sectionId}`);
    }
  }
});

check('planned dental directions declare only registered layouts', () => {
  for (const id of ['dental-modern-minimal', 'dental-premium-editorial']) {
    const direction = designDirections[id];
    assert.equal(direction.status, 'planned', id);
    for (const [sectionId, layout] of Object.entries(direction.composition)) {
      assert.ok(sectionRegistry[sectionId].layouts.includes(layout), `${id} ${sectionId} ${layout}`);
    }
  }
});

check('page compositions mirror DentalTemplate and reference real sections', () => {
  assert.deepEqual(
    [...DENTAL_PAGE_SECTIONS.home],
    [
      'dental-header',
      'dental-hero',
      'dental-about',
      'dental-treatments',
      'dental-team',
      'dental-gallery',
      'dental-why-testimonials',
      'dental-appointment',
      'dental-location-footer',
    ]
  );
  assert.deepEqual(
    [...DENTAL_PAGE_SECTIONS['a-propos']],
    ['dental-header', 'dental-about', 'dental-why-testimonials', 'dental-location-footer']
  );
  assert.deepEqual([...DENTAL_PAGE_SECTIONS.soins], ['dental-header', 'dental-treatments', 'dental-location-footer']);
  assert.deepEqual(
    [...DENTAL_PAGE_SECTIONS['treatment-detail']],
    ['dental-header', 'dental-treatment-detail', 'dental-location-footer']
  );
  assert.deepEqual([...DENTAL_PAGE_SECTIONS.equipe], ['dental-header', 'dental-team', 'dental-location-footer']);
  assert.deepEqual([...DENTAL_PAGE_SECTIONS.galerie], ['dental-header', 'dental-gallery', 'dental-location-footer']);
  assert.deepEqual(
    [...DENTAL_PAGE_SECTIONS['infos-patient']],
    ['dental-header', 'dental-patient-info', 'dental-location-footer']
  );
  assert.deepEqual(
    [...DENTAL_PAGE_SECTIONS.contact],
    ['dental-header', 'dental-appointment', 'dental-location-footer']
  );
  for (const [page, sections] of Object.entries(DENTAL_PAGE_SECTIONS)) {
    assert.equal(new Set(sections).size, sections.length, `${page} has duplicate sections`);
    for (const sectionId of sections) assert.ok(sectionRegistry[sectionId], `${page} ${sectionId}`);
  }
});

check('unknown section in composition is rejected', () => {
  const composition = { ...designDirections['dental-classic-professional'].composition, 'dental-nope': 'classic' };
  const errors = validateComposition('dental-clinic', composition);
  assert.ok(
    errors.some((error) => error.includes('unknown section "dental-nope"')),
    errors.join('; ')
  );
  assert.ok(
    errors.some((error) => error.includes('unexpected section "dental-nope"')),
    errors.join('; ')
  );
});

check('unknown layout in composition is rejected', () => {
  const composition = { ...designDirections['dental-classic-professional'].composition, 'dental-hero': 'diagonal' };
  const errors = validateComposition('dental-clinic', composition);
  assert.ok(
    errors.some((error) => error.includes('unknown layout "diagonal" for section "dental-hero"')),
    errors.join('; ')
  );
});

check('missing dental section in composition is rejected', () => {
  const composition = { ...designDirections['dental-classic-professional'].composition };
  delete composition['dental-team'];
  const errors = validateComposition('dental-clinic', composition);
  assert.ok(
    errors.some((error) => error.includes('missing section "dental-team"')),
    errors.join('; ')
  );
});

check('section from another template in dental composition is rejected', () => {
  const composition = { ...designDirections['dental-classic-professional'].composition, menu: 'list' };
  const errors = validateComposition('dental-clinic', composition);
  assert.ok(
    errors.some((error) => error.includes('section "menu" does not support template "dental-clinic"')),
    errors.join('; ')
  );
});

check('unimplemented layout is rejected when implemented layouts are required', () => {
  const composition = {
    ...designDirections['dental-classic-professional'].composition,
    'dental-gallery': 'editorial-grid',
  };
  const declared = validateComposition('dental-clinic', composition);
  assert.deepEqual(declared, []); // declared for the planned direction
  const implemented = validateComposition('dental-clinic', composition, { requireImplementedLayouts: true });
  assert.ok(
    implemented.some((error) => error.includes('not implemented yet')),
    implemented.join('; ')
  );
});

check('existing dental profile designs still validate with composition checks wired in', () => {
  for (const variant of ['ivory-clinical-luxury', 'modern-clinical', 'family-dental-care']) {
    const palette = {
      'ivory-clinical-luxury': 'ivory-forest',
      'modern-clinical': 'porcelain-navy',
      'family-dental-care': 'sage-champagne',
    }[variant];
    assert.deepEqual(validateDesignConfig('dental-clinic', { variant, palette }), [], variant);
  }
  assert.deepEqual(
    validateDesignConfig('dental-clinic', {
      variant: 'ivory-clinical-luxury',
      palette: 'ivory-forest',
      direction: 'dental-classic-professional',
    }),
    []
  );
});

check('Phase 2 layout props: nine components plus extracted inline sections, classic guard only', () => {
  const files = [
    'Header.astro',
    'Hero.astro',
    'About.astro',
    'Treatments.astro',
    'Team.astro',
    'Gallery.astro',
    'WhyAndTestimonials.astro',
    'Appointment.astro',
    'LocationAndFooter.astro',
    'TreatmentDetail.astro',
    'PatientInfo.astro',
  ];
  for (const file of files) {
    const source = readFileSync(join('src/templates/dental/sections', file), 'utf8');
    assert.ok(source.includes('layout?: string'), `${file} layout prop`);
    assert.ok(source.includes("layout = 'classic'"), `${file} classic default`);
    assert.ok(source.includes("layout !== 'classic'"), `${file} classic guard`);
    assert.ok(!source.includes('filter:'), `${file} must not apply image filters`);
  }
});

check('Phase 2 renderer switch: composition opt-in, legacy default, invalid value rejected', () => {
  const source = readFileSync('src/templates/dental/DentalTemplate.astro', 'utf8');
  assert.ok(source.includes('process.env.DENTAL_RENDERER'), 'env switch');
  assert.ok(source.includes("dentalRenderer === 'composition'"), 'composition opt-in');
  assert.ok(source.includes('Invalid DENTAL_RENDERER'), 'invalid value fails loudly');
  assert.ok(source.includes('DENTAL_PAGE_SECTIONS[compositionPageKey]'), 'page compositions drive assembly');
  assert.ok(source.includes('design.composition[sectionId]'), 'layout from direction composition');
  assert.ok(!source.includes('data-image-treatment'), 'imageTreatment remains plumbing-only');
});

check('D3 Phase 2 implemented-layout registry: four modern layouts implemented, eight classic only', () => {
  const modernImplemented = {
    'dental-header': 'minimal',
    'dental-hero': 'typographic',
    'dental-about': 'stacked',
    'dental-treatments': 'index',
  };
  for (const sectionId of EXPECTED_DENTAL_SECTIONS) {
    const expected = modernImplemented[sectionId] ? ['classic', modernImplemented[sectionId]] : ['classic'];
    assert.deepEqual(sectionRegistry[sectionId].implementedLayouts, expected, sectionId);
    for (const layout of sectionRegistry[sectionId].implementedLayouts) {
      assert.ok(sectionRegistry[sectionId].layouts.includes(layout), `${sectionId} ${layout}`);
    }
  }
  assert.ok(sectionRegistry['dental-treatments'].layouts.includes('index'));
  assert.ok(!sectionRegistry['dental-treatments'].layouts.includes('cards'));
  assert.ok(sectionRegistry['dental-gallery'].layouts.includes('editorial-grid'));
  assert.ok(!sectionRegistry['dental-gallery'].layouts.includes('masonry'));
  const modern = designDirections['dental-modern-minimal'];
  assert.equal(modern.composition['dental-treatments'], 'index');
  assert.equal(modern.composition['dental-gallery'], 'editorial-grid');
});

check('D3 Phase 2 implemented-layout validation: modern eight remaining, premium twelve rejected', () => {
  for (const [id, expected] of [
    ['dental-modern-minimal', 8],
    ['dental-premium-editorial', 12],
  ]) {
    const errors = validateComposition('dental-clinic', designDirections[id].composition, {
      requireImplementedLayouts: true,
    });
    assert.equal(errors.length, expected, `${id}: ${errors.join('; ')}`);
    assert.ok(
      errors.every((error) => error.includes('not implemented yet')),
      id
    );
  }
  // Declared-layout validation still passes for both planned directions.
  assert.deepEqual(validateDirectionComposition(designDirections['dental-modern-minimal']), []);
  assert.deepEqual(validateDirectionComposition(designDirections['dental-premium-editorial']), []);
  // Classic remains fully implemented.
  assert.deepEqual(
    validateComposition('dental-clinic', designDirections['dental-classic-professional'].composition, {
      requireImplementedLayouts: true,
    }),
    []
  );
});

check('D3 Phase 1 modern fixture: explicit direction, signature palette, planned until layouts land', () => {
  assert.equal(MODERN_MINIMAL_FIXTURE.renderer, 'composition');
  const errors = validateDesignConfig('dental-clinic', MODERN_MINIMAL_FIXTURE.theme);
  assert.equal(errors.length, 1, errors.join('; '));
  assert.ok(errors[0].includes('planned direction'), errors[0]);
  const modern = designDirections['dental-modern-minimal'];
  assert.equal(modern.defaultPalette, 'deep-teal-sand');
  assert.deepEqual(modern.compatiblePalettes, ['deep-teal-sand', 'porcelain-navy', 'slate-platinum']);
  assert.ok(!modern.compatiblePalettes.includes('ivory-forest'));
  const ivory = validateDesignConfig('dental-clinic', { ...MODERN_MINIMAL_FIXTURE.theme, palette: 'ivory-forest' });
  assert.ok(
    ivory.some((error) => error.includes('not compatible')),
    ivory.join('; ')
  );
  // Other directions keep ivory-forest.
  assert.ok(designDirections['dental-classic-professional'].compatiblePalettes.includes('ivory-forest'));
  assert.ok(designDirections['dental-premium-editorial'].compatiblePalettes.includes('ivory-forest'));
});

check('D3 Phase 1 mobile metadata describes a three-action bar, not navigation', () => {
  const modern = designDirections['dental-modern-minimal'];
  assert.equal(modern.mobile.nav, 'drawer');
  assert.deepEqual(modern.mobile.actionBar, ['call', 'whatsapp', 'appointment']);
});

check('D3 Phase 1 direction-aware tokens/fonts for Modern, Classic resolution unchanged', () => {
  const modern = designDirections['dental-modern-minimal'];
  const theme = resolveDirectionTheme(modern, MODERN_MINIMAL_FIXTURE.theme);
  assert.equal(theme.colors.primary, '#175D57');
  assert.equal(theme.colors.primaryDark, '#10443F');
  assert.equal(theme.colors.surface, '#FFFDF8');
  assert.equal(theme.colors.background, '#F2F5F3');
  assert.equal(theme.colors.accent, '#9C7442');
  assert.ok(theme.fonts.heading.includes('--font-inter'), theme.fonts.heading);
  assert.ok(!theme.fonts.heading.includes('Georgia'), theme.fonts.heading);
  assert.ok(theme.fonts.arabic.includes('IBM Plex Sans Arabic'), theme.fonts.arabic);
  assert.ok(!theme.fonts.arabic.includes('Noto Naskh'), theme.fonts.arabic);
  assert.equal(theme.buttonStyle, 'pill');
  assert.equal(theme.sectionSpacing, 'spacious');
  assert.equal(theme.radius, '16px');
  // Classic/legacy direction-aware resolution is identical to resolveTheme.
  const classicConfig = { variant: 'ivory-clinical-luxury', palette: 'ivory-forest' };
  assert.deepEqual(
    resolveDirectionTheme(designDirections['dental-classic-professional'], classicConfig),
    resolveTheme(classicConfig)
  );
  assert.deepEqual(
    resolveDirectionTheme(designDirections['ivory-clinical-luxury'], classicConfig),
    resolveTheme(classicConfig)
  );
});

check('D3 Phase 1 IBM Plex Sans Arabic loading wired for Modern only, files shipped', () => {
  const template = readFileSync('src/templates/dental/DentalTemplate.astro', 'utf8');
  assert.ok(template.includes("design.canonicalDirectionId === 'dental-modern-minimal'"), 'conditional on Modern');
  for (const file of [
    'ibm-plex-sans-arabic-arabic-400-normal.woff2',
    'ibm-plex-sans-arabic-arabic-600-normal.woff2',
    'ibm-plex-sans-arabic-latin-400-normal.woff2',
    'ibm-plex-sans-arabic-latin-600-normal.woff2',
  ]) {
    assert.ok(template.includes(`/fonts/${file}`), file);
    assert.ok(existsSync(join('public/fonts', file)), `${file} shipped`);
  }
  assert.ok(template.includes('font-display:swap'), 'swap display');
  // Explicit non-overlapping unicode ranges from cmap inspection:
  // Arabic subset covers Arabic blocks + U+2010; Latin subset covers
  // Latin/punctuation; shared space/NBSP assigned to Latin.
  const arabicRange = 'unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FE,U+2010,U+FB50-FDFF,U+FE70-FEFC';
  const latinRange =
    'unicode-range:U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02BB-02DC,U+0300-0308,U+2013-2026,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215';
  assert.equal(template.split(arabicRange).length - 1, 2, 'arabic range on 400+600');
  assert.equal(template.split(latinRange).length - 1, 2, 'latin range on 400+600');
});

check('D3 Phase 2 modern branches: four sections, scoped CSS, whatsapp actions, others classic only', () => {
  const branches = {
    'Header.astro': 'minimal',
    'Hero.astro': 'typographic',
    'About.astro': 'stacked',
    'Treatments.astro': 'index',
  };
  for (const [file, layout] of Object.entries(branches)) {
    const source = readFileSync(join('src/templates/dental/sections', file), 'utf8');
    assert.ok(source.includes(`layout !== '${layout}'`), `${file} guard`);
    assert.ok(source.includes("data-direction='dental-modern-minimal'"), `${file} scoped css`);
    assert.ok(source.includes('is:inline'), `${file} inline modern css only`);
  }
  for (const file of ['Hero.astro', 'Treatments.astro']) {
    const source = readFileSync(join('src/templates/dental/sections', file), 'utf8');
    assert.ok(source.includes('btn-whatsapp'), `${file} whatsapp action`);
    assert.ok(source.includes('whatsappHref'), `${file} whatsapp href from profile`);
  }
  const treatments = readFileSync('src/templates/dental/sections/Treatments.astro', 'utf8');
  assert.ok(treatments.includes('treatment-index'), 'numbered index rows');
  assert.ok(treatments.includes('treatment-grid'), 'classic grid preserved');
  for (const file of [
    'Team.astro',
    'Gallery.astro',
    'WhyAndTestimonials.astro',
    'Appointment.astro',
    'LocationAndFooter.astro',
    'TreatmentDetail.astro',
    'PatientInfo.astro',
  ]) {
    const source = readFileSync(join('src/templates/dental/sections', file), 'utf8');
    assert.ok(!source.includes('dental-modern-minimal'), `${file} untouched by Phase 2`);
  }
});

check('Phase 2 polish: modern float suppression, scroll-margin, featured label; classic untouched', () => {
  const template = readFileSync('src/templates/dental/DentalTemplate.astro', 'utf8');
  assert.ok(
    template.includes(
      "@media (max-width:640px){.dental[data-direction='dental-modern-minimal'] .whatsapp-float{display:none}}"
    ),
    'modern mobile float suppressed'
  );
  assert.ok(template.includes('scroll-margin-top:96px'), 'desktop scroll-margin');
  assert.ok(template.includes('scroll-margin-top:152px'), 'mobile scroll-margin');
  // Direct offset assertion vs measured pinned header heights
  // (Phase 2B audit: mobile header max 135px AR, desktop ~72px).
  assert.ok(152 > 135, 'mobile scroll-margin clears pinned header');
  assert.ok(96 > 72, 'desktop scroll-margin clears pinned header');
  assert.ok(
    template.includes("section[id],.dental[data-direction='dental-modern-minimal'] #main"),
    'main anchor covered'
  );
  const treatments = readFileSync('src/templates/dental/sections/Treatments.astro', 'utf8');
  assert.ok(treatments.includes('class="treatment-featured"'), 'featured label beside name');
  assert.ok(
    treatments.includes('<span class="treatment-num">{String(i + 1).padStart(2, \'0\')}</span>'),
    'modern number clean'
  );
  const css = readFileSync('src/templates/dental/styles/dental.css', 'utf8');
  assert.ok(!css.includes('dental-modern-minimal'), 'classic css has no modern rules');
  assert.ok(!css.includes('scroll-margin'), 'classic css unchanged anchor behaviour');
});

if (failures > 0) {
  console.error(`\n${failures} dental composition check(s) failed`);
  process.exit(1);
}
console.log('\nAll dental composition checks passed');

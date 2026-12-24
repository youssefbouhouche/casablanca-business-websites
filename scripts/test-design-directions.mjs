/**
 * D1 design-direction foundation tests.
 * Registry integrity, legacy mapping/token preservation, compatibility
 * validation, studio-fail vs client-fallback behaviour (D-5), font
 * registry evidence, and existing-profile validity.
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  designDirections,
  designVariants,
  directionsForTemplate,
  legacyDirectionMapping,
  resolveDesign,
  resolveTheme,
  validateDesignConfig,
} from '../src/config/design-variants.ts';
import { fontFamilies, fontPairings } from '../src/config/font-registry.ts';
import { templateRegistry } from '../src/config/template-registry.ts';
import { sectionRegistry } from '../src/config/section-registry.ts';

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

const NEW_DIRECTIONS = [
  'dental-classic-professional',
  'dental-modern-minimal',
  'dental-premium-editorial',
  'restaurant-fine-dining',
  'restaurant-modern-casual',
  'restaurant-moroccan-heritage',
  'beauty-quiet-luxury',
  'beauty-contemporary-studio',
  'beauty-moroccan-ritual',
];
const LEGACY = [
  'ivory-clinical-luxury',
  'modern-clinical',
  'family-dental-care',
  'restaurant-editorial',
  'beauty-modern',
];

check('nine new directions + five legacy aliases registered', () => {
  for (const id of [...NEW_DIRECTIONS, ...LEGACY]) assert.ok(designDirections[id], id);
  assert.equal(Object.keys(designDirections).length, 14);
  for (const id of LEGACY) assert.equal(designDirections[id].status, 'legacy');
});

check('legacy mapping is complete and canonical targets exist', () => {
  assert.deepEqual(Object.keys(legacyDirectionMapping).sort(), [...LEGACY].sort());
  for (const [legacy, canonical] of Object.entries(legacyDirectionMapping)) {
    assert.equal(designDirections[legacy].canonicalId, canonical);
    assert.equal(designDirections[canonical].templateId, designDirections[legacy].templateId);
  }
  // All three dental legacy variants map to Classic composition.
  for (const id of ['ivory-clinical-luxury', 'modern-clinical', 'family-dental-care']) {
    assert.equal(legacyDirectionMapping[id], 'dental-classic-professional');
    assert.deepEqual(designDirections[id].composition, designDirections['dental-classic-professional'].composition);
  }
});

check('legacy token presets preserved (dental variants still differ)', () => {
  assert.equal(designVariants['ivory-clinical-luxury'].radius, '2px');
  assert.equal(designVariants['modern-clinical'].radius, '10px');
  assert.equal(designVariants['family-dental-care'].radius, '16px');
  assert.equal(designVariants['family-dental-care'].buttonStyle, 'pill');
  for (const id of LEGACY) assert.equal(designDirections[id].tokenPreset, id);
});

check('Option A: exact baseline Arabic stack restored, legacy exception only', () => {
  // Owner-approved D1.1 Option A: the four dental/restaurant legacy
  // variants keep the exact baseline stack (phantom 'Noto Naskh
  // Arabic' name, system-fallback rendering) as a documented
  // temporary Classic compatibility exception. Beauty keeps its
  // loaded IBM Plex Sans Arabic stack.
  const baselineStack = "'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif";
  for (const id of ['ivory-clinical-luxury', 'modern-clinical', 'family-dental-care', 'restaurant-editorial']) {
    assert.equal(designVariants[id].fonts.arabic, baselineStack, id);
  }
  assert.equal(designVariants['beauty-modern'].fonts.arabic, "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif");
  // The legacy stack is not an approved/verified pairing.
  assert.equal(fontPairings['legacy-system'].status, 'legacy');
  assert.equal(fontPairings['legacy-system'].arabic, 'system');
  for (const pairing of Object.values(fontPairings)) {
    if (pairing.status === 'approved') assert.notEqual(pairing.arabic, 'system', pairing.id);
  }
});

check('template registry directions match direction registry', () => {
  for (const template of Object.values(templateRegistry)) {
    const fromRegistry = directionsForTemplate(template.id)
      .map((d) => d.id)
      .sort();
    assert.deepEqual([...template.designCapabilities.directions].sort(), fromRegistry, template.id);
    for (const variant of template.designCapabilities.variants) {
      assert.ok(designDirections[variant], variant);
      assert.equal(designDirections[variant].templateId, template.id);
    }
  }
});

check('Atlas and Lumière flagship configurations are valid', () => {
  assert.deepEqual(
    validateDesignConfig('restaurant-cafe', { variant: 'restaurant-editorial', palette: 'atlas-ochre' }),
    []
  );
  assert.deepEqual(
    validateDesignConfig('beauty-salon', { variant: 'beauty-modern', palette: 'lumiere-quiet-luxury' }),
    []
  );
  assert.ok(templateRegistry['restaurant-cafe'].designCapabilities.palettes.includes('atlas-ochre'));
  assert.ok(templateRegistry['beauty-salon'].designCapabilities.palettes.includes('lumiere-quiet-luxury'));
});

check('all five existing profile design assignments validate', () => {
  const existing = [
    ['dental-clinic', { variant: 'ivory-clinical-luxury', palette: 'ivory-forest' }], // Family Smile
    ['dental-clinic', { variant: 'family-dental-care', palette: 'sage-champagne' }], // Oum Rabii
    ['dental-clinic', { variant: 'modern-clinical', palette: 'porcelain-navy' }], // Demo Dental
    ['restaurant-cafe', { variant: 'restaurant-editorial', palette: 'atlas-ochre' }], // Atlas
    ['beauty-salon', { variant: 'beauty-modern', palette: 'lumiere-quiet-luxury' }], // Lumière
  ];
  for (const [templateId, config] of existing)
    assert.deepEqual(validateDesignConfig(templateId, config), [], templateId);
});

check('composition layouts exist in section registry', () => {
  for (const direction of Object.values(designDirections)) {
    for (const [sectionId, layout] of Object.entries(direction.composition)) {
      const section = sectionRegistry[sectionId];
      assert.ok(section, `${direction.id}: unknown section ${sectionId}`);
      assert.ok(section.layouts.includes(layout), `${direction.id}: ${sectionId} layout "${layout}" not declared`);
      assert.ok(
        section.supportedTemplates.includes(direction.templateId),
        `${direction.id}: ${sectionId} not for ${direction.templateId}`
      );
    }
  }
});

check('validation rejects unknown/mismatched/incompatible/planned', () => {
  assert.ok(validateDesignConfig('dental-clinic', { variant: 'nope', palette: 'ivory-forest' }).length > 0);
  assert.ok(validateDesignConfig('dental-clinic', { variant: 'ivory-clinical-luxury', palette: 'nope' }).length > 0);
  assert.ok(
    validateDesignConfig('dental-clinic', {
      direction: 'restaurant-fine-dining',
      variant: 'ivory-clinical-luxury',
      palette: 'ivory-forest',
    }).some((e) => e.includes('belongs to template'))
  );
  assert.ok(
    validateDesignConfig('restaurant-cafe', { variant: 'beauty-modern', palette: 'atlas-ochre' }).some((e) =>
      e.includes('belongs to template')
    )
  );
  assert.ok(
    validateDesignConfig('dental-clinic', { variant: 'ivory-clinical-luxury', palette: 'atlas-ochre' }).some((e) =>
      e.includes('not compatible')
    )
  );
  assert.ok(
    validateDesignConfig('dental-clinic', {
      direction: 'dental-modern-minimal',
      variant: 'modern-clinical',
      palette: 'porcelain-navy',
    }).some((e) => e.includes('not implemented yet'))
  );
  assert.ok(
    validateDesignConfig('dental-clinic', {
      variant: 'ivory-clinical-luxury',
      palette: 'ivory-forest',
      buttonStyle: 'round',
    }).length > 0
  );
  assert.ok(
    validateDesignConfig('dental-clinic', { variant: 'ivory-clinical-luxury', palette: 'ivory-forest', radius: 'big' })
      .length > 0
  );
});

check('resolveDesign valid config: theme identical to resolveTheme', () => {
  const config = { variant: 'family-dental-care', palette: 'sage-champagne' };
  const resolved = resolveDesign('dental-clinic', config);
  assert.deepEqual(resolved.theme, resolveTheme(config));
  assert.equal(resolved.direction.id, 'family-dental-care');
  assert.equal(resolved.canonicalDirectionId, 'dental-classic-professional');
  assert.equal(resolved.fellBack, false);
});

check('resolveDesign explicit stable direction resolves', () => {
  const resolved = resolveDesign('dental-clinic', {
    direction: 'dental-classic-professional',
    variant: 'modern-clinical',
    palette: 'porcelain-navy',
  });
  assert.equal(resolved.direction.id, 'dental-classic-professional');
  assert.equal(resolved.theme.variant, 'modern-clinical'); // token preset preserved
});

check('studio build fails on invalid design (D-5)', () => {
  assert.throws(
    () => resolveDesign('dental-clinic', { variant: 'ivory-clinical-luxury', palette: 'atlas-ochre' }),
    /Invalid design configuration/
  );
  assert.throws(
    () =>
      resolveDesign('beauty-salon', {
        direction: 'beauty-moroccan-ritual',
        variant: 'beauty-modern',
        palette: 'lumiere-quiet-luxury',
      }),
    /not implemented yet/
  );
});

check('client build falls back explicitly with visible warning (D-5)', () => {
  const warnings = [];
  const resolved = resolveDesign(
    'restaurant-cafe',
    { direction: 'restaurant-modern-casual', variant: 'restaurant-editorial', palette: 'atlas-ochre' },
    { clientBuild: true, warn: (m) => warnings.push(m) }
  );
  assert.equal(resolved.fellBack, true);
  assert.equal(resolved.direction.id, 'restaurant-editorial');
  assert.equal(resolved.theme.palette, 'atlas-ochre');
  assert.equal(warnings.length, 1);
  assert.ok(warnings[0].includes('WARNING'));
  assert.ok(warnings[0].includes('restaurant-modern-casual') || warnings[0].includes('not implemented'));
  assert.ok(warnings[0].includes('Falling back'));
});

check('font registry: approved pairings have real shipped Arabic', () => {
  for (const pairing of Object.values(fontPairings)) {
    if (pairing.status !== 'approved') continue;
    const arabic = fontFamilies[pairing.arabic];
    assert.ok(arabic, pairing.id);
    assert.ok(arabic.scripts.includes('arabic'), pairing.id);
    assert.ok(
      arabic.files.some((f) => f.subset === 'arabic'),
      pairing.id
    );
  }
});

check('font registry: every recorded file exists with recorded size', () => {
  for (const family of Object.values(fontFamilies)) {
    assert.equal(family.license, 'SIL OFL 1.1');
    for (const file of family.files) {
      const path = join(process.cwd(), 'public', file.path);
      assert.ok(existsSync(path), file.path);
      assert.equal(statSync(path).size, file.bytes, file.path);
    }
  }
});

check('font licenses document exists with all families', () => {
  const doc = readFileSync(join(process.cwd(), 'docs', 'FONT-LICENSES.md'), 'utf8');
  for (const name of ['Inter', 'Fraunces', 'IBM Plex Sans Arabic', 'Amiri', 'SIL Open Font License']) {
    assert.ok(doc.includes(name), name);
  }
});

check('direction font pairings exist in font registry', () => {
  for (const direction of Object.values(designDirections)) {
    assert.ok(fontPairings[direction.fontPairing], direction.id);
  }
});

if (failures > 0) {
  console.log(`\n${failures} design-direction check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll design-direction checks passed.');

import assert from 'node:assert/strict';
import { colorPalettes, paletteIds, resolvePalette, validatePaletteContrast } from '../src/config/color-palettes.ts';
import { resolveTheme, themeCssVariables } from '../src/config/design-variants.ts';

const check = (label, test) => {
  try {
    test();
    console.log(`PASS  ${label}`);
  } catch (error) {
    console.error(`FAIL  ${label}`);
    throw error;
  }
};

check('all nine palette IDs are centralized', () => {
  assert.deepEqual(paletteIds, [
    'ivory-forest',
    'porcelain-navy',
    'sage-champagne',
    'midnight-gold',
    'deep-teal-sand',
    'burgundy-pearl',
    'slate-platinum',
    'atlas-ochre',
    'lumiere-quiet-luxury',
  ]);
  assert.equal(Object.keys(colorPalettes).length, 9);
});

check('palette resolution is independent of design variant', () => {
  const theme = resolveTheme({
    variant: 'family-dental-care',
    palette: 'sage-champagne',
  });
  assert.equal(theme.palette, 'sage-champagne');
  assert.equal(theme.variant, 'family-dental-care');
  assert.equal(theme.colors.primary, resolvePalette('sage-champagne').colors.primary);
  assert.equal(theme.radius, '16px');
  assert.equal(theme.buttonStyle, 'pill');
});

check('CSS variables include palette and layout tokens', () => {
  const theme = resolveTheme({
    variant: 'ivory-clinical-luxury',
    palette: 'ivory-forest',
  });
  const css = themeCssVariables(theme);
  for (const variable of [
    '--d-bg:#F8F7F2',
    '--d-primary:#24483D',
    '--d-accent:#C8AD83',
    '--d-focus:',
    '--d-on-primary:#FFFFFF',
    '--d-font-heading:',
    '--d-radius:2px',
    '--d-button-radius:2px',
    '--d-section-spacing:112px',
  ]) {
    assert.ok(css.includes(variable), `missing ${variable}`);
  }
});

for (const id of paletteIds) {
  check(`${colorPalettes[id].name} (${id}) passes WCAG AA contrast checks`, () => {
    const failures = validatePaletteContrast(colorPalettes[id]).filter((check) => !check.passes);
    assert.deepEqual(
      failures.map(({ label, ratio, minimum }) => ({ label, ratio, minimum })),
      []
    );
  });
}

console.log('\nAll palette checks passed.');

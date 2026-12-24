import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');
let passed = 0;
const check = (label, condition) => {
  assert.ok(condition, label);
  passed += 1;
  console.log(`PASS  ${label}`);
};

const footerPages = [
  ['dist/family-smile/index.html', '/family-smile/'],
  ['dist/family-smile/a-propos/index.html', '/family-smile/'],
  ['dist/family-smile/soins/index.html', '/family-smile/'],
  ['dist/family-smile/soins/consultation/index.html', '/family-smile/'],
  ['dist/family-smile/equipe/index.html', '/family-smile/'],
  ['dist/family-smile/galerie/index.html', '/family-smile/'],
  ['dist/family-smile/infos-patient/index.html', '/family-smile/'],
  ['dist/family-smile/contact/index.html', '/family-smile/'],
  ['dist/family-smile/ar/index.html', '/family-smile/ar/'],
  ['dist/family-smile/ar/soins/consultation/index.html', '/family-smile/ar/'],
  ['dist/family-smile/ar/infos-patient/index.html', '/family-smile/ar/'],
];
for (const [file, prefix] of footerPages) {
  const html = read(file);
  const footer = html.slice(html.indexOf('site-footer'));
  check(
    `footer nav page-aware in ${file}`,
    footer.includes(`href="${prefix}a-propos/"`) &&
      footer.includes(`href="${prefix}soins/"`) &&
      footer.includes(`href="${prefix}contact/#appointment"`) &&
      !footer.includes('href="#about"') &&
      !footer.includes('href="#treatments"')
  );
}

const infosFr = read('dist/family-smile/infos-patient/index.html');
const infosAr = read('dist/family-smile/ar/infos-patient/index.html');
check('infos-patient FR has no nonexistent-form copy', !infosFr.includes('Préparez votre demande ci-dessous'));
check('infos-patient AR has no nonexistent-form copy', !infosAr.includes('حضّروا طلبكم أسفله'));
check('infos-patient states request is not confirmation', infosFr.includes('ne vaut pas rendez-vous confirmé'));
check('infos-patient shows hours unknown, not invented', infosFr.includes('Horaires à confirmer'));

const home = read('dist/family-smile/index.html');
check('no testimonials section rendered for demo profile', !home.includes('id="testimonials"'));
check('no before/after content rendered', !/avant\/après|before\/after/i.test(home));
check('demo banner present', home.includes('Site de démonstration'));
check('noindex on demo preview', home.includes('noindex'));
check('named doctor qualified as unconfirmed', read('dist/family-smile/equipe/index.html').includes('(à confirmer)'));
check('SEO description does not assert named doctor', !/<meta[^>]*description[^>]*El Kacemi/.test(home));
check('no superlative hero claim', !home.includes('Votre sourire, notre priorité'));
check(
  'essential profile still has no detail routes',
  !existsSync(join(root, 'dist/demo-dental-clinic/soins/consultation/index.html'))
);
check('compliance checklist exists', existsSync(join(root, 'docs/DENTAL-CONTENT-COMPLIANCE-CHECKLIST.md')));

console.log(`dental-m21: ${passed} checks passed`);

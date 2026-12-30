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

const pages = ['a-propos', 'soins', 'equipe', 'galerie', 'infos-patient', 'contact'];
for (const page of pages) {
  check(
    `FR dental page /family-smile/${page}/ generated`,
    existsSync(join(root, 'dist/family-smile', page, 'index.html'))
  );
  check(
    `AR dental page /family-smile/ar/${page}/ generated`,
    existsSync(join(root, 'dist/family-smile/ar', page, 'index.html'))
  );
}
check(
  'treatment detail FR generated (business package)',
  existsSync(join(root, 'dist/family-smile/soins/consultation/index.html'))
);
check('treatment detail AR generated', existsSync(join(root, 'dist/family-smile/ar/soins/consultation/index.html')));

const detail = read('dist/family-smile/soins/consultation/index.html');
const detailAr = read('dist/family-smile/ar/soins/consultation/index.html');
check('detail canonical is page-specific', detail.includes('https://example.com/family-smile/soins/consultation/'));
check(
  'detail hreflang pair',
  detail.includes('hreflang="ar"') && detail.includes('/family-smile/ar/soins/consultation/')
);
check('AR detail is RTL', detailAr.includes('dir="rtl"'));
check('AR detail language switch stays on treatment', detailAr.includes('/family-smile/soins/consultation/'));
check('detail title is treatment-specific', /<title>[^<]*Consultation/.test(detail));

const soins = read('dist/family-smile/soins/index.html');
check('soins page links to detail pages when entitled', soins.includes('/family-smile/soins/consultation/'));
const home = read('dist/family-smile/index.html');
check(
  'nav links to dental subpages',
  home.includes('/family-smile/a-propos/') && home.includes('/family-smile/contact/')
);
check('infos-patient removed from public navigation', !home.includes('/family-smile/infos-patient/'));

// Essential-default dental profiles must NOT get detail routes.
for (const slug of ['centre-dentaire-oum-rabii', 'demo-dental-clinic']) {
  check(
    `${slug} has no treatment detail routes (essential default)`,
    !existsSync(join(root, 'dist', slug, 'soins/consultation/index.html'))
  );
  check(`${slug} still has soins catalogue page`, existsSync(join(root, 'dist', slug, 'soins/index.html')));
}

console.log(`dental-m2: ${passed} checks passed`);

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');
let passed = 0;
const check = (label, condition) => {
  assert.ok(condition, label);
  passed += 1;
  console.log(`PASS  ${label}`);
};

const frContact = read('dist/factory/beauty-salon-demo/contact/index.html');
const arContact = read('dist/factory/beauty-salon-demo/ar/contact/index.html');
const frGallery = read('dist/factory/beauty-salon-demo/galerie/index.html');
const arGallery = read('dist/factory/beauty-salon-demo/ar/galerie/index.html');
const frHome = read('dist/factory/beauty-salon-demo/index.html');
const template = read('src/templates/beauty/BeautyTemplate.astro');
const css = read('src/templates/beauty/styles/beauty.css');

check('FR contact uses French weekday names', frContact.includes('lundi 09:00') && frContact.includes('samedi 09:00'));
check('FR contact has no English weekday names', !/monday|tuesday|wednesday/.test(frContact));
check('AR contact uses Arabic weekday names', arContact.includes('الاثنين') && arContact.includes('السبت'));
check('AR contact has no English weekday names', !/monday|tuesday|wednesday/.test(arContact));
check('gallery images are lightbox buttons', (frGallery.match(/data-l-lightbox-open/g) || []).length >= 6);
check(
  'lightbox dialog markup present FR',
  frGallery.includes('data-l-lightbox') && frGallery.includes('aria-modal="true"')
);
check('lightbox dialog markup present AR', arGallery.includes('data-l-lightbox') && arGallery.includes('عارض الصور'));
check('lightbox Escape handler in template', template.includes("event.key === 'Escape'"));
check(
  'lightbox prev/next handlers in template',
  template.includes('data-l-lightbox-prev') && template.includes('data-l-lightbox-next')
);
check('lightbox arrow keys with RTL reversal', template.includes('ArrowRight') && template.includes("dir === 'rtl'"));
check(
  'lightbox focus management',
  template.includes('lbReturnFocus') && template.includes("document.body.style.overflow = 'hidden'")
);
check('skip link present FR', frHome.includes('Aller au contenu principal') && frHome.includes('href="#l-main"'));
check('main landmark id present', frHome.includes('id="l-main"'));
check('reduced-motion support in CSS', css.includes('prefers-reduced-motion'));
check('visible focus states in CSS', css.includes(':focus-visible'));
check('AR gallery is RTL', arGallery.includes('dir="rtl"'));

console.log(`beauty-b11: ${passed} checks passed`);

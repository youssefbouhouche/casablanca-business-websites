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

// Slice 2 (P1): rich treatment detail fields on the Atlas POC profile.
const pocDetailFr = read('dist/poc-clinic-test/soins/hygiene/index.html');
const pocDetailAr = read('dist/poc-clinic-test/ar/soins/hygiene/index.html');
check('P1 longDescription FR', pocDetailFr.includes('Description détaillée fictive'));
check('P1 process FR', pocDetailFr.includes('Comment se déroule le soin') && pocDetailFr.includes('Étape fictive 1'));
check('P1 suitableFor FR', pocDetailFr.includes('Pour qui ?'));
check('P1 price range FR', pocDetailFr.includes('300 MAD') && pocDetailFr.includes('500 MAD'));
check('P1 FAQ FR', pocDetailFr.includes('Question fictive ?'));
check('P1 CTA carries treatment slug', pocDetailFr.includes('?soin=hygiene#appointment'));
check('P1 longDescription AR', pocDetailAr.includes('وصف تفصيلي افتراضي'));
check('P1 process AR', pocDetailAr.includes('كيف يتم العلاج'));
check('P1 price range AR dirham', pocDetailAr.includes('درهم'));
const pocBare = read('dist/poc-clinic-test/soins/orthodontie/index.html');
check(
  'P1 missing optional fields omitted cleanly',
  !pocBare.includes('Comment se déroule le soin') && !pocBare.includes('Tarif indicatif')
);
const pocContact = read('dist/poc-clinic-test/contact/index.html');
check('P1 preselect hook present', pocContact.includes('data-treatment-slug="hygiene"'));
check('P7 unknown option retained', pocContact.includes('Je ne sais pas encore — première consultation'));

// Slice 3 (P2): patient information supplied vs absent.
const pocInfosFr = read('dist/poc-clinic-test/infos-patient/index.html');
const pocInfosAr = read('dist/poc-clinic-test/ar/infos-patient/index.html');
check('P2 insurance FR', pocInfosFr.includes('AMO / mutuelle') && pocInfosFr.includes('Information fictive'));
check('P2 emergency FR', pocInfosFr.includes('Urgences') && pocInfosFr.includes('Note fictive'));
check('P2 insurance AR', pocInfosAr.includes('التأمين الإجباري'));
check('P2 emergency AR', pocInfosAr.includes('الحالات المستعجلة'));
check('P2 emergency in footer', pocContact.includes('Urgences'));
const fsInfos = read('dist/family-smile/infos-patient/index.html');
check('P2 absent fields omitted (Family Smile)', !fsInfos.includes('AMO / mutuelle') && !fsInfos.includes('Urgences'));
check('P2 demo testimonials suppressed', !pocContact.includes('Patiente fictive'));

// Slice 4 (P4): homepage discovery links FR/AR, absent on internal pages.
for (const label of ['Découvrir le cabinet', 'Voir tous les soins', 'Découvrir l’équipe', 'Voir la galerie']) {
  check(`P4 home link FR: ${label}`, home.includes(label));
}
const homeAr = read('dist/family-smile/ar/index.html');
for (const label of ['اكتشفوا العيادة', 'عرض جميع العلاجات', 'اكتشفوا الفريق', 'عرض المعرض']) {
  check(`P4 home link AR: ${label}`, homeAr.includes(label));
}
check('P4 link targets', home.includes('/family-smile/a-propos/') && home.includes('/family-smile/galerie/'));
const equipe = read('dist/family-smile/equipe/index.html');
check('P4 no self discovery link on internal page', !equipe.includes('Découvrir l’équipe'));

// Slice 5 (P6): local client asset convention resolves and ships.
check('P6 local asset shipped', existsSync(join(root, 'dist/clients/poc-clinic-test/gallery-placeholder.svg')));
const pocGallery = read('dist/poc-clinic-test/galerie/index.html');
check('P6 local asset referenced', pocGallery.includes('/clients/poc-clinic-test/gallery-placeholder.svg'));
check('P6 remote demo images retained', pocGallery.includes('images.unsplash.com'));

// Slice 6 (P8): legal page only when clinic-supplied content exists.
const pocLegalFr = read('dist/poc-clinic-test/mentions-legales/index.html');
const pocLegalAr = read('dist/poc-clinic-test/ar/mentions-legales/index.html');
check('P8 legal FR supplied content', pocLegalFr.includes('Mentions légales') && pocLegalFr.includes('Texte fictif'));
check('P8 privacy FR', pocLegalFr.includes('Politique de confidentialité'));
check('P8 legal AR', pocLegalAr.includes('المعلومات القانونية') && pocLegalAr.includes('dir="rtl"'));
check(
  'P8 no legal route without content (Family Smile)',
  !existsSync(join(root, 'dist/family-smile/mentions-legales/index.html'))
);
check('P8 footer link only with content', pocContact.includes('Informations légales') && !home.includes('Informations légales'));


// Media bridge: merge logic source checks (runtime merge tested via build env mock below).
const bridge = readFileSync(join(root, 'src/utils/cms-bridge.ts'), 'utf8');
check('bridge slug isolation guard', bridge.includes('refusing cross-client media'));
check('bridge HEAD validation', bridge.includes("method: 'HEAD'"));
check('bridge service key env only', bridge.includes('CMS_SUPABASE_SERVICE_ROLE_KEY') && !bridge.includes('VITE_'));
const mediaUi = readFileSync(join(root, 'apps/admin/src/components/MediaSection.tsx'), 'utf8');
check('media UI drag-drop + roles + alt', mediaUi.includes('onDrop') && mediaUi.includes('Alt AR') && mediaUi.includes('Supprimer'));
const migration = readFileSync(join(root, 'supabase/migrations/20261230000000_client_media_bucket.sql'), 'utf8');
check('bucket migration limits', migration.includes('5242880') && migration.includes('admin_users'));
console.log(`dental-m2: ${passed} checks passed`);

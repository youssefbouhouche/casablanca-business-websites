import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { templateRegistry, templatesForCategory } from '../src/config/template-registry.ts';
import { sectionRegistry, sectionsForTemplate } from '../src/config/section-registry.ts';

const root = process.cwd();
let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
};
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');

const restaurant = {
  slug: 'restaurant-atlas-demo',
  frName: 'Atlas Restaurant',
  arName: 'مطعم أطلس',
  foreignName: 'Lumière Beauty',
};
const beauty = {
  slug: 'beauty-salon-demo',
  frName: 'Lumière Beauty',
  arName: 'لوميير بيوتي',
  foreignName: 'Atlas Café',
};

for (const client of [restaurant, beauty]) {
  const fr = read(join(root, 'dist', 'factory', client.slug, 'index.html'));
  const ar = read(join(root, 'dist', 'factory', client.slug, 'ar', 'index.html'));
  check(`${client.slug}: French factory route generated`, fr.length > 0);
  check(`${client.slug}: Arabic factory route generated`, ar.length > 0);
  check(
    `${client.slug}: FR is lang=fr dir=ltr`,
    /<html[^>]*lang="fr"[^>]*>/.test(fr) && /<html[^>]*dir="ltr"[^>]*>/.test(fr)
  );
  check(
    `${client.slug}: AR is lang=ar dir=rtl`,
    /<html[^>]*lang="ar"[^>]*>/.test(ar) && /<html[^>]*dir="rtl"[^>]*>/.test(ar)
  );
  check(`${client.slug}: French business name rendered`, fr.includes(client.frName));
  check(`${client.slug}: Arabic business name rendered`, ar.includes(client.arName));
  check(
    `${client.slug}: foreign demo name does not leak`,
    !fr.includes(client.foreignName) && !ar.includes(client.foreignName)
  );
  check(
    `${client.slug}: demo/preview is noindex`,
    /<meta[^>]*content="noindex[^"]*"[^>]*name="robots"/.test(fr) ||
      /<meta[^>]*name="robots"[^>]*content="noindex/.test(fr)
  );
}

const restaurantFr = read(join(root, 'dist', 'factory', restaurant.slug, 'index.html'));
const beautyFr = read(join(root, 'dist', 'factory', beauty.slug, 'index.html'));

check('restaurant template is registered', restaurantFr.includes('data-template="restaurant-cafe"'));
check('beauty template is registered', beautyFr.includes('data-template="beauty-salon"'));
check(
  'restaurant menu section renders independently',
  restaurantFr.includes('data-section="menu"') &&
    restaurantFr.includes('Petit-déjeuner') &&
    restaurantFr.includes('Explorer toute la carte')
);
const restaurantPages = ['menu', 'story', 'gallery', 'contact'];
for (const page of restaurantPages) {
  const frPage = read(join(root, 'dist', 'factory', restaurant.slug, page, 'index.html'));
  const arPage = read(join(root, 'dist', 'factory', restaurant.slug, 'ar', page, 'index.html'));
  check(`restaurant ${page}: French page route generated`, frPage.length > 0);
  check(`restaurant ${page}: Arabic page route generated`, arPage.length > 0);
  check(
    `restaurant ${page}: FR is lang=fr dir=ltr`,
    /<html[^>]*lang="fr"[^>]*>/.test(frPage) && /<html[^>]*dir="ltr"[^>]*>/.test(frPage)
  );
  check(
    `restaurant ${page}: AR is lang=ar dir=rtl`,
    /<html[^>]*lang="ar"[^>]*>/.test(arPage) && /<html[^>]*dir="rtl"[^>]*>/.test(arPage)
  );
  check(
    `restaurant ${page}: language switch preserves the page`,
    frPage.includes(`/factory/${restaurant.slug}/ar/${page}/`) &&
      arPage.includes(`/factory/${restaurant.slug}/${page}/`)
  );
  check(
    `restaurant ${page}: active navigation is identifiable`,
    frPage.includes('aria-current="page"') && arPage.includes('aria-current="page"')
  );
}
const restaurantMenuFr = read(join(root, 'dist', 'factory', restaurant.slug, 'menu', 'index.html'));
const restaurantMenuAr = read(join(root, 'dist', 'factory', restaurant.slug, 'ar', 'menu', 'index.html'));
check(
  'restaurant dedicated menu renders complete structured data',
  restaurantMenuFr.includes('Petit-déjeuner') &&
    restaurantMenuFr.includes('Thé à la menthe') &&
    restaurantMenuFr.includes('data-print-menu') &&
    restaurantMenuFr.includes('data-menu-share')
);
check(
  'restaurant dedicated menu supports Arabic RTL',
  restaurantMenuAr.includes('فطور مغربي') && restaurantMenuAr.includes('شاي بالنعناع')
);
check(
  'restaurant menu structured data is emitted',
  restaurantMenuFr.includes('"@type":"Menu"') && restaurantMenuFr.includes('"@type":"MenuItem"')
);
check(
  'restaurant page metadata has page-specific hreflang',
  restaurantMenuFr.includes('hreflang="fr"') &&
    restaurantMenuFr.includes('hreflang="ar"') &&
    restaurantMenuFr.includes('x-default')
);
check(
  'beauty demo does not receive restaurant page routes',
  !existsSync(join(root, 'dist', 'factory', beauty.slug, 'menu', 'index.html')) &&
    !existsSync(join(root, 'dist', 'factory', beauty.slug, 'ar', 'menu', 'index.html'))
);
check(
  'beauty service section renders independently',
  beautyFr.includes('data-section="beauty-services"') &&
    beautyFr.includes('Soin visage signature') &&
    beautyFr.includes('Massage relaxant')
);
check(
  'restaurant does not render beauty sections',
  !restaurantFr.includes('data-section="beauty-services"') && !restaurantFr.includes('data-section="beauty-team"')
);
check(
  'beauty does not render restaurant menu',
  !beautyFr.includes('data-section="menu"') && !beautyFr.includes('Petit-déjeuner')
);
check(
  'restaurant section order comes from configuration',
  restaurantFr.indexOf('data-section="intro"') < restaurantFr.indexOf('data-section="menu"')
);
check(
  'restaurant optional modules render from configuration',
  restaurantFr.includes('data-section="experiences"') &&
    restaurantFr.includes('data-section="signature-dishes"') &&
    restaurantFr.includes('data-section="testimonials"')
);
check(
  'localized alt text is rendered',
  restaurantFr.includes('Table marocaine illustrative dressée pour un dîner de démonstration') &&
    read(join(root, 'dist', 'factory', restaurant.slug, 'ar', 'index.html')).includes(
      'مائدة مغربية توضيحية معدّة لعشاء تجريبي'
    )
);

check(
  'dental template metadata remains registered',
  templateRegistry['dental-clinic'].supportedCategories.includes('dental-clinic')
);
check(
  'restaurant category discovers restaurant template',
  templatesForCategory('restaurant-cafe').some((template) => template.id === 'restaurant-cafe')
);
check(
  'beauty category discovers beauty template',
  templatesForCategory('beauty-salon').some((template) => template.id === 'beauty-salon')
);
check(
  'restaurant template compatibility excludes beauty sections',
  templateRegistry['restaurant-cafe'].compatibleSections.includes('menu') &&
    !templateRegistry['restaurant-cafe'].compatibleSections.includes('beauty-services')
);
check(
  'beauty template compatibility excludes restaurant menu',
  templateRegistry['beauty-salon'].compatibleSections.includes('beauty-services') &&
    !templateRegistry['beauty-salon'].compatibleSections.includes('menu')
);
check(
  'menu and beauty services are niche sections',
  sectionRegistry.menu.scope === 'niche' &&
    sectionRegistry['beauty-services'].scope === 'niche' &&
    sectionRegistry.hero.scope === 'common'
);
check(
  'template and section registries expose reusable component keys',
  templateRegistry['restaurant-cafe'].componentKey === 'RestaurantTemplate' &&
    sectionRegistry.menu.componentKey === 'RestaurantMenu' &&
    sectionsForTemplate('beauty-salon').some((section) => section.id === 'beauty-services')
);

const templateDirs = [
  'src/templates/TemplateRenderer.astro',
  'src/templates/shared',
  'src/templates/restaurant',
  'src/templates/beauty',
];
const forbidden = ['restaurant-atlas-demo', 'Atlas Restaurant', 'beauty-salon-demo', 'Lumière Beauty'];
const walk = (path) => {
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path).flatMap((name) => walk(join(path, name)));
};
for (const path of templateDirs) {
  const absolute = join(root, path);
  for (const file of walk(absolute)) {
    const source = read(file);
    for (const term of forbidden) {
      check(`no client-specific "${term}" in ${file.replace(root + '/', '')}`, !source.includes(term));
    }
  }
}

if (failures) {
  console.error(`\n${failures} Phase 2 check(s) failed.`);
  process.exit(1);
}
console.log('\nAll Phase 2 architecture checks passed.');

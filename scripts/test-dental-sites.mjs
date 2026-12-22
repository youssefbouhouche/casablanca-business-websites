/**
 * Quality-control checks for generated dental sites.
 * Run after `npm run build`:  npm test
 * Checks routing, FR/AR localization + RTL, language switcher targets,
 * contact links, SEO basics, and that no client is hardcoded in the template.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const clients = [
  { slug: 'family-smile', frName: 'Family Smile', whatsapp: null, phone: 'tel:+212522280028' },
  { slug: 'demo-dental-clinic', frName: 'Lumière', whatsapp: 'wa.me/212600000000', phone: 'tel:+212600000000' },
];

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
};
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');

for (const client of clients) {
  const fr = read(join(root, 'dist', client.slug, 'index.html'));
  const ar = read(join(root, 'dist', client.slug, 'ar', 'index.html'));
  check(`${client.slug}: French route generated`, fr.length > 0);
  check(`${client.slug}: Arabic route generated`, ar.length > 0);
  check(
    `${client.slug}: FR is lang=fr dir=ltr`,
    /<html[^>]*lang="fr"[^>]*>/.test(fr) && /<html[^>]*dir="ltr"[^>]*>/.test(fr)
  );
  check(
    `${client.slug}: AR is lang=ar dir=rtl`,
    /<html[^>]*lang="ar"[^>]*>/.test(ar) && /<html[^>]*dir="rtl"[^>]*>/.test(ar)
  );
  check(`${client.slug}: FR switcher points to own AR page`, fr.includes(`href="/${client.slug}/ar/"`));
  check(`${client.slug}: AR switcher points to own FR page`, ar.includes(`href="/${client.slug}/"`));
  check(`${client.slug}: business name rendered`, fr.includes(client.frName));
  check(`${client.slug}: tel link uses configured phone`, fr.includes(client.phone));
  if (client.whatsapp) {
    check(`${client.slug}: WhatsApp link uses configured number`, fr.includes(client.whatsapp));
  } else {
    check(`${client.slug}: no WhatsApp link invented for landline`, !/wa\.me\/\d/.test(fr));
  }
  check(
    `${client.slug}: appointment form present`,
    fr.includes('data-appointment-form') && ar.includes('data-appointment-form')
  );
  check(
    `${client.slug}: demo/preview is noindex`,
    /<meta[^>]*content="noindex[^"]*"[^>]*name="robots"/.test(fr) ||
      /<meta[^>]*name="robots"[^>]*content="noindex/.test(fr)
  );
  check(
    `${client.slug}: Dentist structured data present`,
    fr.includes('"@type":"Dentist"') || fr.includes('"@type": "Dentist"')
  );
  check(`${client.slug}: no aggregate rating invented`, !fr.includes('aggregateRating'));
  check(`${client.slug}: hreflang alternates present`, fr.includes('hreflang="ar"') && fr.includes('hreflang="fr"'));
  check(`${client.slug}: images have alt text`, !/<img(?![^>]*alt=)[^>]*>/.test(fr));
  check(`${client.slug}: no lorem/placeholder copy`, !/lorem ipsum/i.test(fr + ar));
}

// Template must not hardcode any client.
const templateDirs = ['src/templates', 'src/components/business', 'src/pages/[client]'];
const forbidden = ['family-smile', 'Family Smile', 'FAMILY SMILE', 'demo-dental-clinic', 'El Kacemi', 'Lumière'];
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
for (const dir of templateDirs) {
  for (const file of walk(join(root, dir))) {
    const content = readFileSync(file, 'utf8');
    for (const term of forbidden) {
      check(`no hardcoding "${term}" in ${file.replace(root + '/', '')}`, !content.includes(term));
    }
  }
}

// Sitemap + robots exist after build.
check('sitemap generated', existsSync(join(root, 'dist', 'sitemap-index.xml')));
check('robots.txt generated', existsSync(join(root, 'dist', 'robots.txt')));

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll dental site checks passed.');
process.exit(failures ? 1 : 0);

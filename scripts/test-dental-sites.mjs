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
  {
    slug: 'family-smile',
    frName: 'Family Smile',
    arName: 'Family Smile',
    whatsapp: '212522280028',
    phone: 'tel:+212522280028',
    treatmentCount: 3,
    palette: 'ivory-forest',
    primary: '#24483D',
    whatsappMessage: 'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Family Smile.',
    foreignName: 'Oum Rabii',
  },
  {
    slug: 'centre-dentaire-oum-rabii',
    frName: 'Oum Rabii',
    arName: 'أم ربيع',
    whatsapp: '212600000101',
    phone: 'tel:+212600000101',
    treatmentCount: 3,
    palette: 'sage-champagne',
    primary: '#4F6548',
    treatmentNames: ['Consultation de démonstration', 'Prévention de démonstration', 'Esthétique de démonstration'],
    whatsappMessage: 'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Oum Rabii (démonstration).',
    foreignName: 'Family Smile',
  },
  {
    slug: 'demo-dental-clinic',
    frName: 'Lumière',
    arName: 'لوميير',
    whatsapp: 'wa.me/212600000000',
    phone: 'tel:+212600000000',
    treatmentCount: 6,
    palette: 'porcelain-navy',
    primary: '#153B60',
    whatsappMessage: 'Bonjour, je souhaite demander un rendez-vous (clinique de démonstration).',
    foreignName: 'Oum Rabii',
  },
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
  check(`${client.slug}: Arabic business name rendered`, ar.includes(client.arName));
  check(
    `${client.slug}: selected palette applied`,
    fr.includes(`data-palette="${client.palette}"`) && fr.includes(`--d-primary:${client.primary}`)
  );
  check(
    `${client.slug}: no other clinic name rendered`,
    !fr.includes(client.foreignName) && !ar.includes(client.foreignName)
  );
  check(`${client.slug}: tel link uses configured phone`, fr.includes(client.phone));
  if (client.whatsapp) {
    check(`${client.slug}: WhatsApp link uses configured number`, fr.includes(client.whatsapp));
    check(
      `${client.slug}: WhatsApp message uses configured clinic copy`,
      fr.includes(encodeURIComponent(client.whatsappMessage))
    );
  } else {
    check(`${client.slug}: no WhatsApp link invented for landline`, !/wa\.me\/\d/.test(fr));
  }
  check(
    `${client.slug}: appointment form present`,
    fr.includes('data-appointment-form') && ar.includes('data-appointment-form')
  );
  for (const [lang, html] of [
    ['FR', fr],
    ['AR', ar],
  ]) {
    const treatmentLinks = html.match(/<a[^>]*data-treatment-link[^>]*>/g) || [];
    check(
      `${client.slug}: ${lang} has working treatment appointment links`,
      treatmentLinks.length === client.treatmentCount &&
        treatmentLinks.every(
          (link) =>
            (/href="#appointment"/.test(link) || /href="[^"]*\/soins\//.test(link)) && /data-treatment="/.test(link)
        )
    );
  }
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

  if (client.slug === 'centre-dentaire-oum-rabii') {
    check(
      'Oum Rabii treatment selection is independent',
      client.treatmentNames.every((name) => fr.includes(`data-treatment="${name}"`))
    );
  }
}

const appointmentSource = read(join(root, 'src', 'templates', 'dental', 'sections', 'Appointment.astro'));
const familySource = read(join(root, 'src', 'data', 'businesses', 'clients', 'family-smile.ts'));
const localizationSource = read(join(root, 'src', 'utils', 'localization.ts'));
const dentalCssSource = read(join(root, 'src', 'templates', 'dental', 'styles', 'dental.css'));
const palettesSource = read(join(root, 'src', 'config', 'color-palettes.ts'));
const heroSource = read(join(root, 'src', 'templates', 'dental', 'sections', 'Hero.astro'));
const treatmentsSource = read(join(root, 'src', 'templates', 'dental', 'sections', 'Treatments.astro'));
check(
  'Family Smile uses the verified clinic WhatsApp number',
  familySource.includes("whatsapp: '+212522280028'") && familySource.includes("phone: '05 22 28 00 28'")
);
check(
  'Arabic prepared confirmation isolates LTR values',
  appointmentSource.includes("document.createElement('bdi')") &&
    appointmentSource.includes('isolatedValue.dir = forceLtr ||') &&
    appointmentSource.includes("config.direction === 'rtl' && hasLatinText")
);
check(
  'WhatsApp request keeps original phone text and all form values',
  appointmentSource.includes(
    "`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join('\\n'))}`"
  ) &&
    appointmentSource.includes("lines.join('\\n')") &&
    ['name', 'phone', 'service', 'date', 'time', 'message'].every((field) =>
      appointmentSource.includes(`config.labels.${field}`)
    )
);
check(
  'Arabic WhatsApp message preserves Arabic text and isolates Latin phone values',
  familySource.includes("ar: 'مرحباً، أود طلب موعد في مركز Family Smile لطب الأسنان.'") &&
    appointmentSource.includes("isolatedValue.dir = forceLtr || (config.direction === 'rtl' && hasLatinText)") &&
    appointmentSource.includes('isolatedValue.textContent = value') &&
    appointmentSource.includes('${config.labels.phone}: ${phone}')
);
check(
  'French WhatsApp message is explicitly formatted',
  familySource.includes("fr: 'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Family Smile.'") &&
    localizationSource.includes("submitWhatsapp: 'Envoyer ma demande via WhatsApp'")
);
check(
  'invalid forms cannot open WhatsApp',
  appointmentSource.includes('if (!valid)') &&
    appointmentSource.includes('return;') &&
    appointmentSource.includes("setError('consent', consent ? '' : config.errors.consent)")
);
check(
  'consent remains required',
  appointmentSource.includes('name="consent" required') &&
    appointmentSource.includes("const consent = data.get('consent') === 'on'")
);
check(
  'call action uses the configured telephone link',
  appointmentSource.includes('href={formConfig.phoneHref}') &&
    localizationSource.includes("call: 'Appeler le cabinet'") &&
    localizationSource.includes("call: 'اتصل بالمركز'")
);
check(
  'summary appears before both form actions',
  appointmentSource.indexOf('data-prepared') < appointmentSource.indexOf('form-actions')
);
check(
  'treatment cards share hover and focus-visible behavior',
  dentalCssSource.includes('.dental .treatment-card:hover,\n.dental .treatment-card:focus-visible') &&
    dentalCssSource.includes('border-color: var(--d-focus);') &&
    dentalCssSource.includes('box-shadow: 0 10px 24px rgb(0 0 0 / 0.08);') &&
    dentalCssSource.includes('transform: translateY(-4px);') &&
    dentalCssSource.includes('200ms ease') &&
    !dentalCssSource.includes('.dental .treatment-card.featured')
);
check(
  'mobile form actions remain full width',
  dentalCssSource.includes('@media (max-width: 640px)') &&
    dentalCssSource.includes('.dental .form-actions .btn {\n    width: 100%;')
);
check(
  'hero actions use consistent reusable button styles',
  heroSource.includes('class="btn btn-primary"') &&
    heroSource.includes('class="btn btn-outline"') &&
    heroSource.includes('class="arrow"') &&
    dentalCssSource.includes('.dental .btn:active:not(:disabled)') &&
    dentalCssSource.includes('.dental .btn:disabled')
);
check(
  'palette variables are centralized and reusable components contain no hardcoded hex colours',
  palettesSource.includes("name: 'Ivory & Forest'") &&
    palettesSource.includes("name: 'Slate & Platinum'") &&
    !/#[0-9a-fA-F]{3,8}/.test(dentalCssSource)
);
check(
  'treatment cards are fully clickable with clear action labels',
  treatmentsSource.includes("class:list={['treatment-card', { featured: treatment.featured }]}") &&
    treatmentsSource.includes('treatment-detail-pages') &&
    treatmentsSource.includes('data-treatment-link') &&
    treatmentsSource.includes('t.treatmentAction') &&
    localizationSource.includes("treatmentAction: 'Découvrir ce soin'") &&
    localizationSource.includes("treatmentAction: 'اكتشفوا هذا العلاج'")
);
check(
  'navigation has hover and keyboard focus feedback',
  dentalCssSource.includes('.dental .main-nav a:hover,\n.dental .main-nav a:focus-visible') &&
    dentalCssSource.includes('.dental .main-nav a:hover::after,\n.dental .main-nav a:focus-visible::after') &&
    dentalCssSource.includes('.dental .menu-button:active')
);

check(
  'treatment links prefill the appointment service',
  treatmentsSource.includes('select.value = treatment') &&
    treatmentsSource.includes("select.dispatchEvent(new Event('change', { bubbles: true }))")
);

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

// Sitemap + robots policy: the default (preview) build has no published
// clients, so no sitemap may advertise demo/concept pages and robots must
// disallow crawling. Production sitemap behaviour is covered in docs.
const sitemapPath = join(root, 'dist', 'sitemap-0.xml');
const sitemap = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
check('preview sitemap advertises no demo/concept pages', !/family-smile|demo-dental|oum-rabii/.test(sitemap));
check('robots.txt generated', existsSync(join(root, 'dist', 'robots.txt')));
const robots = readFileSync(join(root, 'dist', 'robots.txt'), 'utf8');
// Preview and production both allow crawling: preview pages carry
// noindex,nofollow in HTML, which crawlers must be able to read.
// Preview must not advertise a sitemap.
check(
  'robots matches build environment',
  robots.includes('Allow: /') &&
    !robots.includes('Disallow: /') &&
    (process.env.SITE_ENV === 'production' || !robots.includes('Sitemap:'))
);

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll dental site checks passed.');
process.exit(failures ? 1 : 0);

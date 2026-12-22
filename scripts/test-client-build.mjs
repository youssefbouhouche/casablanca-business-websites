// Per-client build isolation test (A8). Builds one client in preview
// mode and asserts dist contains only that client's root routes.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const slug = process.argv[2] ?? 'family-smile';
const root = new URL('..', import.meta.url).pathname;
execSync('npm run build', {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, CLIENT_SLUG: slug, SITE_URL: 'https://client.example.test' },
});

const dist = join(root, 'dist');
const htmlFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (entry.endsWith('.html')) htmlFiles.push(path);
  }
})(dist);

let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failures++;
};

check('FR home at dist/index.html', htmlFiles.includes(join(dist, 'index.html')));
check('AR home at dist/ar/index.html', htmlFiles.includes(join(dist, 'ar/index.html')));
check('no slug-prefixed routes', !htmlFiles.some((file) => file.includes(`/${slug}/`) || file.includes('/factory/')));
const home = readFileSync(join(dist, 'index.html'), 'utf8');
check('canonical is the client origin root', home.includes('href="https://client.example.test/"'));
const others = [
  'family-smile',
  'centre-dentaire-oum-rabii',
  'demo-dental-clinic',
  'restaurant-atlas-demo',
  'beauty-salon-demo',
]
  .filter((other) => other !== slug)
  .filter((other) => htmlFiles.some((file) => readFileSync(file, 'utf8').includes(other)));
check(`no other client slugs in output (${others.join(', ') || 'none'})`, others.length === 0);

process.exit(failures ? 1 : 0);

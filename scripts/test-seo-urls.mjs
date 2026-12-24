// Every canonical, hreflang alternate and og:url in dist must be absolute.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
let failures = 0;
let checked = 0;

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (entry.endsWith('.html')) check(path);
  }
}

function check(path) {
  const html = readFileSync(path, 'utf8');
  const tags = html.match(/<(?:link|meta)[^>]*(?:rel="canonical"|rel="alternate"|property="og:url")[^>]*>/g) ?? [];
  for (const tag of tags) {
    const url = tag.match(/(?:href|content)="([^"]*)"/)?.[1] ?? '';
    checked++;
    if (!/^https?:\/\//.test(url)) {
      failures++;
      console.log(`FAIL  relative SEO URL in ${path.replace(dist, 'dist')}: ${tag}`);
    }
  }
}

walk(dist);
if (failures) {
  console.log(`${failures} relative SEO URL(s) found.`);
  process.exit(1);
}
console.log(`PASS  all ${checked} canonical/hreflang/og:url values in dist are absolute`);

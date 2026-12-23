import fs from 'node:fs';
import os from 'node:os';
import type { AstroConfig, AstroIntegration } from 'astro';

import configBuilder, { type Config } from './utils/configBuilder';
import loadConfig from './utils/loadConfig';

export default ({ config: _themeConfig = 'src/config.yaml' } = {}): AstroIntegration => {
  let cfg: AstroConfig;
  return {
    name: 'astrowind-integration',

    hooks: {
      'astro:config:setup': async ({
        // command,
        config,
        // injectRoute,
        // isRestart,
        logger,
        updateConfig,
        addWatchFile,
      }) => {
        const buildLogger = logger.fork('astrowind');

        const virtualModuleId = 'astrowind:config';
        const resolvedVirtualModuleId = '\0' + virtualModuleId;

        const rawJsonConfig = (await loadConfig(_themeConfig)) as Config;
        const built = configBuilder(rawJsonConfig);
        // Single authoritative origin: SITE_URL env wins over config.yaml.
        // Every absolute URL (canonical, hreflang, OG, sitemap) derives from it.
        const SITE = { ...built.SITE, site: process.env.SITE_URL || built.SITE.site };
        const { I18N, METADATA, APP_BLOG, UI, ANALYTICS } = built;

        updateConfig({
          site: SITE.site,
          base: SITE.base,

          trailingSlash: SITE.trailingSlash ? 'always' : 'never',

          vite: {
            plugins: [
              {
                name: 'vite-plugin-astrowind-config',
                resolveId(id) {
                  if (id === virtualModuleId) {
                    return resolvedVirtualModuleId;
                  }
                },
                load(id) {
                  if (id === resolvedVirtualModuleId) {
                    return `
                    export const SITE = ${JSON.stringify(SITE)};
                    export const I18N = ${JSON.stringify(I18N)};
                    export const METADATA = ${JSON.stringify(METADATA)};
                    export const APP_BLOG = ${JSON.stringify(APP_BLOG)};
                    export const UI = ${JSON.stringify(UI)};
                    export const ANALYTICS = ${JSON.stringify(ANALYTICS)};
                    `;
                  }
                },
              },
            ],
          },
        });

        if (typeof _themeConfig === 'string') {
          addWatchFile(new URL(_themeConfig, config.root));

          buildLogger.info(`Astrowind \`${_themeConfig}\` has been loaded.`);
        } else {
          buildLogger.info(`Astrowind config has been loaded.`);
        }
      },
      'astro:config:done': async ({ config }) => {
        cfg = config;
      },

      'astro:build:done': async ({ dir, logger }) => {
        const buildLogger = logger.fork('astrowind');
        buildLogger.info('Updating `robots.txt` with `sitemap-index.xml` ...');

        try {
          // `dir` is the directory that gets deployed as static assets. With a
          // fully static build it equals `outDir`; when an adapter renders some
          // pages on demand it is `outDir/client`, so `cfg.outDir` would miss it.
          const outDir = dir;
          const sitemapName = 'sitemap-index.xml';
          const sitemapFile = new URL(sitemapName, outDir);
          const robotsTxtFileInOut = new URL('robots.txt', outDir);

          const hasIntegration =
            Array.isArray(cfg?.integrations) &&
            cfg.integrations?.find((e) => e?.name === '@astrojs/sitemap') !== undefined;
          const sitemapExists = fs.existsSync(sitemapFile);

          // Robots policy: preview pages carry noindex,nofollow in HTML, so
          // robots.txt must ALLOW crawling for crawlers to read that
          // directive; no sitemap is advertised in preview. Production
          // allows crawling and advertises the sitemap when present.
          if (process.env.SITE_ENV === 'production') {
            const sitemapUrl = new URL(sitemapName, String(new URL(cfg.base, cfg.site)));
            const lines = ['User-agent: *', 'Allow: /'];
            if (hasIntegration && sitemapExists) lines.push('', `Sitemap: ${sitemapUrl}`);
            fs.writeFileSync(robotsTxtFileInOut, lines.join(os.EOL) + os.EOL, { encoding: 'utf8', flag: 'w' });
          } else {
            fs.writeFileSync(robotsTxtFileInOut, ['User-agent: *', 'Allow: /', ''].join(os.EOL), {
              encoding: 'utf8',
              flag: 'w',
            });
          }
        } catch (error) {
          buildLogger.warn(`Could not update robots.txt: ${error instanceof Error ? error.message : String(error)}`);
        }
      },
    },
  };
};

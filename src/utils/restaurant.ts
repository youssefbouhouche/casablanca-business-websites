import type { Lang, WebsiteConfig, WebsitePage } from '~/data/businesses/factory-types';
import { isFactoryPageEnabled } from '~/data/businesses/factory-types';
import { factoryPagePath } from '~/utils/localization';

export function restaurantPageHref(config: WebsiteConfig, lang: Lang, page: WebsitePage): string {
  const availablePage = isFactoryPageEnabled(config, page) ? page : 'home';
  return factoryPagePath(config.slug, lang, availablePage);
}

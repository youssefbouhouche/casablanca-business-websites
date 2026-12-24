import { validateDesignConfig } from '~/config/design-variants';
import { sectionRegistry } from '~/config/section-registry';
import { isClientBuild } from '~/utils/build-target';
import { templateRegistry } from '~/config/template-registry';
import type { WebsiteConfig } from '~/data/businesses/factory-types';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateFactoryConfig(config: WebsiteConfig): string[] {
  const errors: string[] = [];
  const at = (path: string) => `${config.slug || '(no slug)'}: ${path}`;

  if (!SLUG.test(config.slug)) errors.push(at('slug must be lowercase kebab-case'));
  if (!config.businessName.fr?.trim() || !config.businessName.ar?.trim()) {
    errors.push(at('businessName requires French and Arabic'));
  }
  if (!config.tagline.fr?.trim() || !config.tagline.ar?.trim()) {
    errors.push(at('tagline requires French and Arabic'));
  }

  const template = templateRegistry[config.template.id];
  if (!template) {
    errors.push(at(`template "${config.template.id}" is not registered`));
    return errors;
  }
  if (!template.supportedCategories.includes(config.category)) {
    errors.push(at(`template "${config.template.id}" does not support category "${config.category}"`));
  }

  // Design compatibility (D1/D-4/D-5). Prefixed so assertFactoryConfigs
  // can apply studio-fail vs client-fallback-with-warning semantics.
  for (const designError of validateDesignConfig(config.template.id, config.design)) {
    errors.push(at(`design: ${designError}`));
  }

  const seen = new Set<string>();
  for (const section of config.sections) {
    if (seen.has(section.id)) errors.push(at(`duplicate section id "${section.id}"`));
    seen.add(section.id);
    const definition = sectionRegistry[section.type];
    if (!definition) errors.push(at(`section "${section.type}" is not registered`));
    if (definition && !definition.supportedTemplates.includes(config.template.id)) {
      errors.push(at(`section "${section.type}" is not compatible with template "${config.template.id}"`));
    }
  }

  if (!config.languages.length) errors.push(at('languages must not be empty'));
  if (!config.languages.includes('fr') || !config.languages.includes('ar')) {
    errors.push(at('Phase 2 prototypes require French and Arabic'));
  }
  return errors;
}

export function assertFactoryConfigs(configs: WebsiteConfig[]): void {
  const errors: string[] = [];
  const slugs = new Set<string>();
  for (const config of configs) {
    if (slugs.has(config.slug)) errors.push(`duplicate factory slug "${config.slug}"`);
    slugs.add(config.slug);
    errors.push(...validateFactoryConfig(config));
  }
  // D-5: design errors fail studio builds; in a client build they are
  // reported as visible warnings and resolveDesign() applies the
  // explicit template-default fallback at render time. All other
  // configuration errors fail every build, as before.
  const designErrors = errors.filter((error) => error.includes(': design: '));
  const fatalErrors = errors.filter((error) => !error.includes(': design: '));
  if (isClientBuild && designErrors.length > 0) {
    console.warn(
      `[design] WARNING: invalid design configuration in client build:\n- ${designErrors.join('\n- ')}\n` +
        'The explicit template-default fallback will be used (see resolveDesign).'
    );
  }
  const toThrow = isClientBuild ? fatalErrors : errors;
  if (toThrow.length) throw new Error(`Invalid factory configuration(s):\n- ${toThrow.join('\n- ')}`);
}

import type { WebsiteConfig } from '~/data/businesses/factory-types';
import { assertFactoryConfigs } from '~/utils/factory-validation';
import { beautySalonDemo } from './beauty-salon-demo';
import { restaurantAtlasDemo } from './restaurant-atlas-demo';

export const factoryBusinesses: WebsiteConfig[] = [restaurantAtlasDemo, beautySalonDemo];

assertFactoryConfigs(factoryBusinesses);

export const activeFactoryBusinesses = factoryBusinesses.filter((config) => config.status !== 'draft');

export const getFactoryBusiness = (slug: string) => activeFactoryBusinesses.find((config) => config.slug === slug);

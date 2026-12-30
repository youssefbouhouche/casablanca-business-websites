import type { BusinessProfile } from '~/data/businesses/types';
import { assertValidProfiles } from '~/utils/validation';
import { applyCmsBridge } from '~/utils/cms-bridge';
import { centreDentaireOumRabii } from './clients/centre-dentaire-oum-rabii';
import { demoDentalClinic } from './clients/demo-dental-clinic';
import { familySmile } from './clients/family-smile';
import { pocClinicTest } from './clients/poc-clinic-test';

/**
 * Client registry. Adding a clinic = add its profile file under
 * clients/ and one line here. No template or route edits.
 */
export const businesses: BusinessProfile[] = await applyCmsBridge([
  familySmile,
  centreDentaireOumRabii,
  demoDentalClinic,
  pocClinicTest,
]);

assertValidProfiles(businesses);

/** Draft profiles are never generated publicly. */
export const activeBusinesses = businesses.filter((b) => b.status !== 'draft');

export const getBusiness = (slug: string) => activeBusinesses.find((b) => b.slug === slug);

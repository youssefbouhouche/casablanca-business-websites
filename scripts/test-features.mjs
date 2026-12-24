import assert from 'node:assert/strict';
import {
  featureRegistry,
  featuresForNiche,
  isFeatureEnabled,
  resolveEntitlements,
  validateCommercial,
} from '../src/config/features.ts';

let passed = 0;
const check = (label, condition) => {
  assert.ok(condition, label);
  passed += 1;
  console.log(`PASS  ${label}`);
};

const essential = { packageId: 'essential', subscriptionStatus: 'active' };
const business = { packageId: 'business', subscriptionStatus: 'active' };
const premium = { packageId: 'premium', subscriptionStatus: 'active' };

check('essential beauty has services catalogue', isFeatureEnabled(essential, 'beauty-salon', 'services-catalogue'));
check(
  'essential beauty lacks appointment form',
  !isFeatureEnabled(essential, 'beauty-salon', 'appointment-request-form')
);
check('business beauty has appointment form', isFeatureEnabled(business, 'beauty-salon', 'appointment-request-form'));
check('business beauty lacks gift vouchers', !isFeatureEnabled(business, 'beauty-salon', 'gift-vouchers'));
check('premium beauty has gift vouchers', isFeatureEnabled(premium, 'beauty-salon', 'gift-vouchers'));
check(
  'add-on grants feature on essential',
  isFeatureEnabled({ ...essential, addOns: ['gift-vouchers'] }, 'beauty-salon', 'gift-vouchers')
);
check(
  'disabled removes package feature',
  !isFeatureEnabled({ ...premium, disabled: ['gallery'] }, 'beauty-salon', 'gallery')
);
check(
  'suspended falls back to essential only',
  !isFeatureEnabled({ packageId: 'premium', subscriptionStatus: 'suspended' }, 'beauty-salon', 'gift-vouchers')
);
check(
  'suspended keeps essential features',
  isFeatureEnabled({ packageId: 'premium', subscriptionStatus: 'suspended' }, 'beauty-salon', 'services-catalogue')
);
check(
  'cancelled ignores add-ons',
  !isFeatureEnabled(
    { packageId: 'essential', subscriptionStatus: 'cancelled', addOns: ['gift-vouchers'] },
    'beauty-salon',
    'gift-vouchers'
  )
);
check(
  'trial resolves like active',
  isFeatureEnabled({ packageId: 'business', subscriptionStatus: 'trial' }, 'dental-clinic', 'treatment-detail-pages')
);
check(
  'downgrade then upgrade restores entitlement (content retained in config)',
  (() => {
    const config = { ...premium, disabled: [] };
    const down = resolveEntitlements({ ...config, packageId: 'essential' }, 'restaurant-cafe');
    const up = resolveEntitlements(config, 'restaurant-cafe');
    return !down.has('seasonal-menus') && up.has('seasonal-menus');
  })()
);
check(
  'niche-incompatible add-on is invalid',
  validateCommercial({ ...essential, addOns: ['menu-full'] }, 'beauty-salon').length > 0
);
check('unknown feature is invalid', validateCommercial({ ...essential, addOns: ['nope'] }, 'beauty-salon').length > 0);
check(
  'add-on+disabled overlap is invalid',
  validateCommercial({ ...essential, addOns: ['gallery'], disabled: ['gallery'] }, 'beauty-salon').length > 0
);
check('valid config passes validation', validateCommercial(business, 'dental-clinic').length === 0);
check(
  'undefined commercial defaults to essential trial',
  isFeatureEnabled(undefined, 'restaurant-cafe', 'menu-full') && !isFeatureEnabled(undefined, 'restaurant-cafe', 'faq')
);
check(
  'every feature has FR and AR labels',
  Object.values(featureRegistry).every((f) => f.label.fr && f.label.ar)
);
check(
  'niche feature lists are disjoint where expected',
  featuresForNiche('dental-clinic').every((f) => !f.id.startsWith('menu-'))
);
check(
  'invalid config throws on resolve',
  (() => {
    try {
      resolveEntitlements({ ...essential, addOns: ['menu-full'] }, 'beauty-salon');
      return false;
    } catch {
      return true;
    }
  })()
);

console.log(`features: ${passed} checks passed`);

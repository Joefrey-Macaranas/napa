import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAlternatingLayoutSide,
  getServicesDropdownItems,
  resolveVerifiedService,
} from './services-helpers';

test('resolveVerifiedService resolves canonical Napa services and verified aliases', () => {
  assert.equal(resolveVerifiedService('nursing-care')?.slug, 'nursing-care');
  assert.equal(resolveVerifiedService('rehabilitation')?.slug, 'rehabilitation');
  assert.equal(resolveVerifiedService('mental-health')?.slug, 'mental-health-unit');
  assert.equal(resolveVerifiedService('social-support')?.slug, 'social-services-support');
  assert.equal(resolveVerifiedService('infusion-therapy')?.slug, 'iv-therapies');
  assert.equal(resolveVerifiedService('wound-care')?.slug, 'wound-care-management');
  assert.equal(resolveVerifiedService('cardiac-care')?.slug, 'cardiac-care');
  assert.equal(resolveVerifiedService('detoxification')?.slug, 'detoxification');
});

test('resolveVerifiedService rejects unverified categories', () => {
  assert.equal(resolveVerifiedService('dietary-services'), undefined);
  assert.equal(resolveVerifiedService('daily-activities'), undefined);
  assert.equal(resolveVerifiedService('post-stroke-care'), undefined);
});

test('getServicesDropdownItems starts with All Services and includes only verified Napa services', () => {
  const items = getServicesDropdownItems();
  assert.equal(items[0]?.label, 'All Services');
  assert.equal(items[0]?.href, '/services');
  assert.equal(items.length, 9);
  assert.equal(
    items.some((item) => /dietary|daily activities|post-stroke/i.test(item.label)),
    false
  );
});

test('getAlternatingLayoutSide alternates image left/right on even/odd sections', () => {
  assert.deepEqual(getAlternatingLayoutSide(0), { imageSide: 'left', textSide: 'right' });
  assert.deepEqual(getAlternatingLayoutSide(1), { imageSide: 'right', textSide: 'left' });
  assert.deepEqual(getAlternatingLayoutSide(2), { imageSide: 'left', textSide: 'right' });
});

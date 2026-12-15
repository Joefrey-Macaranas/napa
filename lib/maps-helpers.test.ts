import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MAP_ID,
  MAPS_ATTRIBUTION_ID,
  buildGoogleMapsExternalUrl,
  extractPlaceLocationFromPlacesResponse,
  getEffectiveMapAddress,
  isPlacesQuotaErrorPayload,
  isValidCoordinates,
  shouldTriggerQuotaExceededEvent,
} from './maps-helpers';
import { SITE_CONFIG } from './site-data';

test('getEffectiveMapAddress returns verified Napa facility address by default', () => {
  assert.equal(getEffectiveMapAddress(), '3275 Villa Ln, Napa, CA 94558');
  assert.equal(getEffectiveMapAddress(''), SITE_CONFIG.address);
  assert.equal(getEffectiveMapAddress('   '), SITE_CONFIG.address);
  assert.equal(getEffectiveMapAddress().toLowerCase().includes('downey'), false);
});

test('getEffectiveMapAddress supports configurable address override', () => {
  assert.equal(
    getEffectiveMapAddress(' 1200 Main St, Napa, CA 94559 '),
    '1200 Main St, Napa, CA 94559'
  );
});

test('isValidCoordinates validates lat/lng numeric ranges', () => {
  assert.equal(isValidCoordinates({ lat: 38.322, lng: -122.2939 }), true);
  assert.equal(isValidCoordinates({ lat: 95, lng: -122 }), false);
  assert.equal(isValidCoordinates({ lat: 38, lng: -200 }), false);
  assert.equal(isValidCoordinates(null), false);
});

test('extractPlaceLocationFromPlacesResponse extracts verified place coordinates safely', () => {
  const parsed = extractPlaceLocationFromPlacesResponse({
    places: [
      {
        formattedAddress: '3275 Villa Ln, Napa, CA 94558, USA',
        location: { latitude: 38.3220093, longitude: -122.2939349 },
      },
    ],
  });

  assert.deepEqual(parsed, {
    coordinates: { lat: 38.3220093, lng: -122.2939349 },
    formattedAddress: '3275 Villa Ln, Napa, CA 94558, USA',
  });

  assert.equal(extractPlaceLocationFromPlacesResponse({ places: [] }), null);
  assert.equal(extractPlaceLocationFromPlacesResponse({ error: { status: 'RESOURCE_EXHAUSTED' } }), null);
});

test('isPlacesQuotaErrorPayload detects 429 and RESOURCE_EXHAUSTED without false positives', () => {
  assert.equal(isPlacesQuotaErrorPayload(429, {}), true);
  assert.equal(
    isPlacesQuotaErrorPayload(403, { error: { status: 'RESOURCE_EXHAUSTED' } }),
    true
  );
  assert.equal(isPlacesQuotaErrorPayload(404, { error: { status: 'NOT_FOUND' } }), false);
  assert.equal(isPlacesQuotaErrorPayload(200, { places: [] }), false);
});

test('attribution ID and Map ID constants match Google Maps Platform compliance requirements', () => {
  assert.equal(MAPS_ATTRIBUTION_ID, 'gmp_mcp_codeassist_v1_aistudio');
  assert.equal(DEFAULT_MAP_ID, 'DEMO_MAP_ID');
});

test('buildGoogleMapsExternalUrl builds safe encoded external directions search URL', () => {
  assert.equal(
    buildGoogleMapsExternalUrl(SITE_CONFIG.address),
    'https://www.google.com/maps/search/?api=1&query=3275%20Villa%20Ln%2C%20Napa%2C%20CA%2094558'
  );
  assert.equal(buildGoogleMapsExternalUrl(''), null);
});

test('shouldTriggerQuotaExceededEvent matches only Maps quota error signatures', () => {
  assert.equal(shouldTriggerQuotaExceededEvent(['Google Maps Error: OverQuotaMapError']), true);
  assert.equal(shouldTriggerQuotaExceededEvent(['QuotaExceededError: daily limit']), true);
  assert.equal(shouldTriggerQuotaExceededEvent(['Network error fetching resource']), false);
  assert.equal(shouldTriggerQuotaExceededEvent(['ZERO_RESULTS']), false);
});

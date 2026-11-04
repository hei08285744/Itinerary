const test = require('node:test');
const assert = require('node:assert/strict');
const {
  areSameTransitStop,
  getFinalTransitStopPosition,
  getTransitRouteDurationSeconds,
} = require('./transit-stop-utils');

test('matches operator-prefixed stop names despite punctuation differences', () => {
  assert.equal(areSameTransitStop(
    { name: '[CTB] VICTORIA PARK, GLOUCESTER ROAD' },
    { name: 'Victoria Park; Gloucester Road' },
  ), true);
});

test('matches localized stop labels at the same stop location', () => {
  assert.equal(areSameTransitStop(
    { name: '[CTB] VICTORIA PARK, GLOUCESTER ROAD', coordinates: { lat: 22.279, lng: 114.19 } },
    { name: '維多利亞公園; 高士威道', coordinates: { lat: 22.27905, lng: 114.19002 } },
  ), true);
});

test('matches translated labels using the original GTFS stop name', () => {
  assert.equal(areSameTransitStop(
    { name: '[CTB] VICTORIA PARK, GLOUCESTER ROAD' },
    { name: '維多利亞公園; 高士威道', canonicalName: 'Victoria Park; Gloucester Road' },
  ), true);
});

test('does not merge nearby distinct stops beyond the coordinate tolerance', () => {
  assert.equal(areSameTransitStop(
    { name: 'Stop A', coordinates: { lat: 22.279, lng: 114.19 } },
    { name: 'Stop B', coordinates: { lat: 22.2793, lng: 114.19 } },
  ), false);
});

test('uses the route endpoint as the final stop position', () => {
  const endpoint = { lat: 22.28, lng: 114.2 };
  assert.deepEqual(getFinalTransitStopPosition([
    { coordinates: { lat: 22.27, lng: 114.19 } },
    { coordinates: { lat: 22.279, lng: 114.199 } },
  ], [{ lat: 22.275, lng: 114.195 }, endpoint]), endpoint);
});

test('includes walking legs when the reported transit duration omits them', () => {
  assert.equal(getTransitRouteDurationSeconds(60, [
    { durationSeconds: 480 },
    { durationSeconds: 60 },
    { durationSeconds: 300 },
  ]), 840);
});

test('keeps a longer reported route duration that includes transfer time', () => {
  assert.equal(getTransitRouteDurationSeconds(1200, [
    { durationSeconds: 480 },
    { durationSeconds: 60 },
  ]), 1200);
});

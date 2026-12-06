const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const { getTripProgressDayIcons } = require('./trip-progress-icons');

test('trip progress icons stay stable for a trip and vary between trips', () => {
  const firstTrip = getTripProgressDayIcons('trip-a');
  const secondTrip = getTripProgressDayIcons('trip-b');
  assert.deepEqual(getTripProgressDayIcons('trip-a'), firstTrip);
  assert.notDeepEqual(secondTrip, firstTrip);
  assert.equal(firstTrip.length, 16);
  assert.equal(new Set(firstTrip).size, 16);
  assert.deepEqual([...secondTrip].sort(), [...firstTrip].sort());
});

test('every progress icon has a matching SVG stamp', () => {
  const sprite = fs.readFileSync(`${__dirname}/../assets/trip-progress-stamps.svg`, 'utf8');
  for (const icon of getTripProgressDayIcons('trip-a')) {
    assert.match(sprite, new RegExp(`<symbol id="${icon}" `));
  }
});

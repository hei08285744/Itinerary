const assert = require('node:assert/strict');
const test = require('node:test');
const {
  addGTFSStopNameTranslation,
  cleanGTFSStopLabel,
  expandStationStopIds,
  feedCoversSegment,
  getCandidateFeeds,
  matchesGTFSStop,
  matchesGTFSRouteMode,
  normalizeGTFSName,
  scoreRouteName,
} = require('./public-gtfs').testHelpers;

const bounds = {
  'location.bounding_box.minimum_latitude': '22.2',
  'location.bounding_box.maximum_latitude': '22.5',
  'location.bounding_box.minimum_longitude': '114.0',
  'location.bounding_box.maximum_longitude': '114.4',
};

test('normalizes route and stop names without losing Unicode letters', () => {
  assert.equal(normalizeGTFSName(' Central Station-北 '), 'centralstation北');
  assert.equal(scoreRouteName({ route_short_name: 'MTR-TCL' }, 'MTR TCL'), 2);
  assert.equal(scoreRouteName({ route_short_name: '2A' }, 'Bus 2A'), 1);
  assert.equal(scoreRouteName({ route_short_name: 'Express', route_long_name: 'Airport Line' }, 'Airport Line'), 2);
  assert.equal(scoreRouteName({ route_short_name: 'EAL', route_long_name: '東鐵綫' }, ['East Rail', '東鐵綫']), 2);
});

test('cleans HTML breaks and alias lists from feed stop labels', () => {
  assert.equal(cleanGTFSStopLabel('[CTB] Rainbow School|[KMB] Rainbow School<BR>Bus Terminus'), '[CTB] Rainbow School');
});

test('uses GTFS stop-name translations matching the selected language', () => {
  const translations = new Map();
  addGTFSStopNameTranslation(translations, {
    table_name: 'stops', field_name: 'stop_name', language: 'zh-Hans', record_id: 'station-1', translation: '中环站',
  }, 'zh-Hant');
  addGTFSStopNameTranslation(translations, {
    table_name: 'stops', field_name: 'stop_name', language: 'zh', record_id: 'station-1', translation: '中環站',
  }, 'zh-Hant');
  addGTFSStopNameTranslation(translations, {
    table_name: 'stops', field_name: 'stop_name', language: 'zh-Hant', record_id: 'station-1', translation: '中環',
  }, 'zh-Hant');
  assert.equal(translations.get('station-1').name, '中環');
  addGTFSStopNameTranslation(translations, {
    table_name: 'stops', field_name: 'stop_name', language: 'en', record_id: 'station-1', translation: 'Central',
  }, 'zh-Hant');
  assert.equal(translations.get('station-1').name, '中環');
});

test('matches GTFS stop names or a close coordinate when names differ', () => {
  const stop = { stop_name: 'Central Station', coordinates: { lat: 22.3, lng: 114.17 } };
  assert.equal(matchesGTFSStop(stop, 'central-station', { lat: 22.3, lng: 114.17 }), true);
  assert.equal(matchesGTFSStop(stop, 'Central Station', { lat: 22.4, lng: 114.17 }), false);
  assert.equal(matchesGTFSStop(stop, 'Central', { lat: 22.3005, lng: 114.17 }), true);
  assert.equal(matchesGTFSStop(stop, 'Central', { lat: 22.31, lng: 114.17 }), false);
});

test('matches subway and railway route types when provider line names differ', () => {
  assert.equal(matchesGTFSRouteMode('1', 'SUBWAY'), true);
  assert.equal(matchesGTFSRouteMode('401', 'SUBWAY'), true);
  assert.equal(matchesGTFSRouteMode('2', 'RAIL'), true);
  assert.equal(matchesGTFSRouteMode('3', 'SUBWAY'), false);
  assert.equal(matchesGTFSRouteMode('3', 'BUS'), true);
});

test('expands a station match to its parent and platform stops', () => {
  const stops = new Map([
    ['station', { name: 'Central', parentStation: '' }],
    ['platform-a', { name: 'Central Platform 1', parentStation: 'station' }],
    ['platform-b', { name: 'Central Platform 2', parentStation: 'station' }],
    ['other-station', { name: 'Harbour', parentStation: '' }],
  ]);
  assert.deepEqual(
    [...expandStationStopIds(new Set(['platform-a']), stops)].sort(),
    ['platform-a', 'platform-b', 'station'],
  );
});

test('selects active public GTFS feeds covering both route endpoints', () => {
  const segment = {
    fromCoordinates: { lat: 22.3, lng: 114.1 },
    toCoordinates: { lat: 22.4, lng: 114.3 },
  };
  const feeds = [
    { ...bounds, id: 'community', data_type: 'gtfs', status: 'active', is_official: false, 'urls.latest': 'https://files.mobilitydatabase.org/community/latest.zip' },
    { ...bounds, id: 'official', data_type: 'gtfs', status: 'active', is_official: true, 'urls.latest': 'https://files.mobilitydatabase.org/official/latest.zip' },
    { ...bounds, id: 'inactive', data_type: 'gtfs', status: 'inactive', is_official: true, 'urls.latest': 'https://files.mobilitydatabase.org/inactive/latest.zip' },
    { ...bounds, id: 'realtime', data_type: 'gtfs-rt', status: 'active', is_official: true, 'urls.latest': 'https://files.mobilitydatabase.org/realtime/latest.zip' },
  ];
  assert.equal(feedCoversSegment(feeds[0], [segment.fromCoordinates, segment.toCoordinates]), true);
  assert.deepEqual(getCandidateFeeds(feeds, segment).map((feed) => feed.id), ['official', 'community']);
});

const path = require('node:path');
const { parse } = require('csv-parse');
const { parse: parseCSV } = require('csv-parse/sync');
const yauzl = require('yauzl');
const { HttpsError, onCall } = require('firebase-functions/v2/https');

const CATALOG_URL = 'https://files.mobilitydatabase.org/feeds_v2.csv';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const MAX_CATALOG_BYTES = 20 * 1024 * 1024;
const MAX_FEED_BYTES = 30 * 1024 * 1024;
const MAX_GTFS_ENTRY_BYTES = 100 * 1024 * 1024;
const feedCache = new Map();
const feedPromises = new Map();
let catalogCache;
let catalogPromise;

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function normalizeGTFSName(value) {
  return cleanText(value, 160).normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}

function cleanGTFSStopLabel(value) {
  return cleanText(value, 160).split('|')[0]
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function addGTFSStopNameTranslation(translations, row, language) {
  const requestedLanguage = cleanText(language, 35).toLowerCase().replace('_', '-');
  const rowLanguage = cleanText(row.language, 35).toLowerCase().replace('_', '-');
  if (row.table_name !== 'stops' || row.field_name !== 'stop_name'
    || !requestedLanguage || !row.record_id || !rowLanguage
    || rowLanguage.split('-')[0] !== requestedLanguage.split('-')[0]) return;
  const translation = cleanGTFSStopLabel(row.translation);
  if (!translation) return;
  const priority = rowLanguage === requestedLanguage ? 2 : rowLanguage === requestedLanguage.split('-')[0] ? 1 : 0;
  const existing = translations.get(row.record_id);
  if (!existing || priority > existing.priority) translations.set(row.record_id, { name: translation, priority });
}

function parseCoordinates(latitude, longitude) {
  const lat = Number(latitude);
  const lng = Number(longitude);
  return Number.isFinite(lat) && lat >= -90 && lat <= 90
    && Number.isFinite(lng) && lng >= -180 && lng <= 180 ? { lat, lng } : null;
}

function distanceMeters(first, second) {
  const latDistance = (first.lat - second.lat) * 111000;
  const lngDistance = (first.lng - second.lng) * 111000 * Math.cos(first.lat * Math.PI / 180);
  return Math.hypot(latDistance, lngDistance);
}

function matchesGTFSStop(stop, name, coordinates) {
  const sameName = normalizeGTFSName(stop?.stop_name) === normalizeGTFSName(name);
  if (!coordinates || !stop.coordinates) return sameName;
  const distance = distanceMeters(coordinates, stop.coordinates);
  return distance <= 200 || (sameName && distance <= 750);
}

function scoreRouteName(route, lineNames) {
  const requestedNames = (Array.isArray(lineNames) ? lineNames : [lineNames])
    .map(normalizeGTFSName)
    .filter(Boolean);
  const routeNames = [route.route_short_name, route.route_long_name, route.route_desc]
    .map(normalizeGTFSName)
    .filter(Boolean);
  return requestedNames.reduce((best, requested) => Math.max(best, ...routeNames.map((name) => (
    name === requested ? 2 : name.includes(requested) || requested.includes(name) ? 1 : 0
  ))), 0);
}

function matchesGTFSRouteMode(routeType, vehicle) {
  const type = Number.parseInt(routeType, 10);
  const mode = normalizeGTFSName(vehicle);
  if (!Number.isFinite(type) || !mode) return false;
  if (/subway|metro|underground/.test(mode)) return type === 1 || (type >= 400 && type < 500);
  if (/rail|train|tram|streetcar/.test(mode)) {
    return (type >= 0 && type <= 2) || (type >= 100 && type < 300) || (type >= 400 && type < 600);
  }
  if (/bus/.test(mode)) return type === 3 || (type >= 700 && type < 800);
  return false;
}

function expandStationStopIds(stopIds, stopsById) {
  const stationIds = new Set([...stopIds].map((stopId) => stopsById.get(stopId)?.parentStation || stopId));
  return new Set([...stopsById].filter(([stopId, stop]) => (
    stationIds.has(stopId) || stationIds.has(stop.parentStation)
  )).map(([stopId]) => stopId));
}

function getFeedBounds(feed) {
  const bounds = {
    minLat: Number(feed['location.bounding_box.minimum_latitude']),
    maxLat: Number(feed['location.bounding_box.maximum_latitude']),
    minLng: Number(feed['location.bounding_box.minimum_longitude']),
    maxLng: Number(feed['location.bounding_box.maximum_longitude']),
  };
  return Object.values(bounds).every(Number.isFinite) ? bounds : null;
}

function feedCoversSegment(feed, points) {
  const bounds = getFeedBounds(feed);
  if (!bounds) return false;
  const padding = 0.05;
  return points.every(({ lat, lng }) => lat >= bounds.minLat - padding
    && lat <= bounds.maxLat + padding
    && lng >= bounds.minLng - padding
    && lng <= bounds.maxLng + padding);
}

function getCandidateFeeds(catalog, segment) {
  const points = [segment.fromCoordinates, segment.toCoordinates].filter(Boolean);
  if (points.length !== 2) return [];
  return catalog
    .filter((feed) => feed.data_type === 'gtfs'
      && (!feed.status || feed.status === 'active')
      && feed['urls.latest']
      && feedCoversSegment(feed, points))
    .sort((first, second) => {
      const officialDifference = Number(String(second.is_official).toLowerCase() === 'true')
        - Number(String(first.is_official).toLowerCase() === 'true');
      if (officialDifference) return officialDifference;
      const firstBounds = getFeedBounds(first);
      const secondBounds = getFeedBounds(second);
      const firstArea = (firstBounds.maxLat - firstBounds.minLat) * (firstBounds.maxLng - firstBounds.minLng);
      const secondArea = (secondBounds.maxLat - secondBounds.minLat) * (secondBounds.maxLng - secondBounds.minLng);
      return firstArea - secondArea;
    })
    // shortcut: searches four nearby feeds, raise the cap if supported cities produce false negatives.
    .slice(0, 4);
}

async function fetchBuffer(url, maxBytes) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (response.status === 429) throw new HttpsError('resource-exhausted', 'Public GTFS host rate-limited the download.');
  if (!response.ok) throw new Error(`Download failed (${response.status})`);
  const advertisedSize = Number(response.headers.get('content-length'));
  if (advertisedSize > maxBytes) throw new Error(`Download exceeds ${maxBytes} bytes`);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > maxBytes) throw new Error(`Download exceeds ${maxBytes} bytes`);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, size);
}

async function getCatalog() {
  if (catalogCache && catalogCache.expiresAt > Date.now()) return catalogCache.feeds;
  if (!catalogPromise) {
    catalogPromise = (async () => {
      const data = await fetchBuffer(CATALOG_URL, MAX_CATALOG_BYTES);
      const feeds = parseCSV(data.toString('utf8'), {
        columns: true,
        bom: true,
        skip_empty_lines: true,
        relax_column_count: true,
      });
      catalogCache = { feeds, expiresAt: Date.now() + CACHE_TTL_MS };
      return feeds;
    })().finally(() => {
      catalogPromise = null;
    });
  }
  return catalogPromise;
}

function getFeedURL(feed) {
  try {
    const url = new URL(feed['urls.latest']);
    return url.protocol === 'https:' && url.hostname === 'files.mobilitydatabase.org' ? url.href : '';
  } catch (error) {
    return '';
  }
}

async function getFeedBuffer(feed) {
  const url = getFeedURL(feed);
  if (!url) throw new Error('Feed does not use a supported public download URL');
  const cached = feedCache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.buffer;
  if (!feedPromises.has(url)) {
    const download = (async () => {
      const buffer = await fetchBuffer(url, MAX_FEED_BYTES);
      for (const [cachedURL, value] of feedCache) {
        if (value.expiresAt <= Date.now()) feedCache.delete(cachedURL);
      }
      if (buffer.length <= 15 * 1024 * 1024) {
        while ([...feedCache.values()].reduce((total, item) => total + item.buffer.length, 0) + buffer.length > 30 * 1024 * 1024) {
          const oldestURL = feedCache.keys().next().value;
          if (!oldestURL) break;
          feedCache.delete(oldestURL);
        }
        feedCache.delete(url);
        feedCache.set(url, { buffer, expiresAt: Date.now() + CACHE_TTL_MS });
      }
      return buffer;
    })().finally(() => feedPromises.delete(url));
    feedPromises.set(url, download);
  }
  return feedPromises.get(url);
}

function parseGTFSFile(buffer, filename, maxRows, onRow) {
  return new Promise((resolve, reject) => {
    yauzl.fromBuffer(buffer, {
      lazyEntries: true,
      autoClose: false,
      validateEntrySizes: true,
    }, (zipError, zipfile) => {
      if (zipError) {
        reject(zipError);
        return;
      }
      let completed = false;
      const finish = (error, found = false) => {
        if (completed) return;
        completed = true;
        zipfile.close();
        if (error) reject(error);
        else resolve(found);
      };
      zipfile.on('error', (error) => finish(error));
      zipfile.on('entry', (entry) => {
        if (path.posix.basename(entry.fileName).toLowerCase() !== filename) {
          zipfile.readEntry();
          return;
        }
        if (entry.uncompressedSize > MAX_GTFS_ENTRY_BYTES) {
          finish(new Error(`${filename} exceeds the extraction limit`));
          return;
        }
        zipfile.openReadStream(entry, (streamError, stream) => {
          if (streamError) {
            finish(streamError);
            return;
          }
          const parser = parse({
            columns: true,
            bom: true,
            skip_empty_lines: true,
            relax_column_count: true,
          });
          let rowCount = 0;
          let bytesRead = 0;
          stream.on('data', (chunk) => {
            bytesRead += chunk.length;
            if (bytesRead > MAX_GTFS_ENTRY_BYTES) stream.destroy(new Error(`${filename} exceeds the extraction limit`));
          });
          parser.on('data', (row) => {
            rowCount += 1;
            if (rowCount > maxRows) {
              parser.destroy(new Error(`${filename} exceeds the row limit`));
              return;
            }
            onRow(row);
          });
          parser.on('error', (error) => finish(error));
          parser.on('end', () => finish(null, true));
          stream.on('error', (error) => parser.destroy(error));
          stream.pipe(parser);
        });
      });
      zipfile.on('end', () => finish(null, false));
      zipfile.readEntry();
    });
  });
}

function getFeedSource(feed) {
  const feedURL = getFeedURL(feed);
  if (!feedURL) return null;
  const title = [cleanText(feed.provider, 100), cleanText(feed.name, 140)].filter(Boolean).join(' · ');
  return { title: title || cleanText(feed.id, 100), url: feedURL };
}

async function findStopsInFeed(feed, segment) {
  const buffer = await getFeedBuffer(feed);
  const stopNameTranslations = new Map();
  await parseGTFSFile(buffer, 'translations.txt', 1000000, (row) => {
    addGTFSStopNameTranslation(stopNameTranslations, row, segment.language);
  });
  const requestedLines = [segment.lineShortName, segment.lineName, segment.service];
  const routeScores = new Map();
  if (!await parseGTFSFile(buffer, 'routes.txt', 100000, (route) => {
    const score = scoreRouteName(route, requestedLines);
    if (route.route_id) routeScores.set(route.route_id, { score, routeType: route.route_type });
  })) throw new Error('GTFS feed has no routes.txt');
  if (![...routeScores.values()].some(({ score }) => score)) {
    for (const [routeId, route] of routeScores) {
      if (matchesGTFSRouteMode(route.routeType, segment.vehicle)) {
        routeScores.set(routeId, { ...route, score: 0.5 });
      }
    }
  }
  for (const [routeId, route] of routeScores) {
    if (!route.score) routeScores.delete(routeId);
  }
  if (!routeScores.size) return { stops: [], reason: 'line_not_found' };

  const stopsById = new Map();
  const startStopIds = new Set();
  const endStopIds = new Set();
  if (!await parseGTFSFile(buffer, 'stops.txt', 1000000, (stop) => {
    const name = cleanGTFSStopLabel(stop.stop_name);
    const coordinates = parseCoordinates(stop.stop_lat, stop.stop_lon);
    if (!stop.stop_id || !name) return;
    stopsById.set(stop.stop_id, {
      name,
      localizedName: stopNameTranslations.get(stop.stop_id)?.name || name,
      coordinates,
      parentStation: stop.parent_station || '',
    });
    if (matchesGTFSStop({ stop_name: name, coordinates }, segment.from, segment.fromCoordinates)) startStopIds.add(stop.stop_id);
    if (matchesGTFSStop({ stop_name: name, coordinates }, segment.to, segment.toCoordinates)) endStopIds.add(stop.stop_id);
  })) throw new Error('GTFS feed has no stops.txt');
  const expandedStartStopIds = expandStationStopIds(startStopIds, stopsById);
  const expandedEndStopIds = expandStationStopIds(endStopIds, stopsById);
  if (!expandedStartStopIds.size || !expandedEndStopIds.size) return { stops: [], reason: 'endpoint_not_found' };

  const destinationName = normalizeGTFSName(segment.to);
  const requestedHeadsign = normalizeGTFSName(segment.headsign);
  const trips = [];
  if (!await parseGTFSFile(buffer, 'trips.txt', 1000000, (trip) => {
    const route = routeScores.get(trip.route_id);
    if (!route || !trip.trip_id) return;
    const headsign = normalizeGTFSName(trip.trip_headsign);
    trips.push({
      tripId: trip.trip_id,
      routeId: trip.route_id,
      routeScore: route.score,
      headsignScore: headsign && (headsign === requestedHeadsign || headsign.includes(destinationName)) ? 1 : 0,
    });
  })) throw new Error('GTFS feed has no trips.txt');
  trips.sort((first, second) => second.routeScore - first.routeScore || second.headsignScore - first.headsignScore);
  const tripCandidates = trips.slice(0, 100);
  if (!tripCandidates.length) return { stops: [], reason: 'trip_not_found' };

  const tripsById = new Map(tripCandidates.map((trip) => [trip.tripId, []]));
  if (!await parseGTFSFile(buffer, 'stop_times.txt', 5000000, (stopTime) => {
    const tripStops = tripsById.get(stopTime.trip_id);
    if (tripStops && stopTime.stop_id) {
      tripStops.push({ stopId: stopTime.stop_id, sequence: Number(stopTime.stop_sequence) });
    }
  })) throw new Error('GTFS feed has no stop_times.txt');

  const routeStopCount = Math.max(0, (Number(segment.stopCount) || 0) - 2 - (segment.knownStops || []).length);
  const matchingPatterns = [];
  for (const trip of tripCandidates) {
    const stopTimes = tripsById.get(trip.tripId).sort((first, second) => first.sequence - second.sequence);
    const startIndex = stopTimes.findIndex(({ stopId }) => expandedStartStopIds.has(stopId));
    const endIndex = stopTimes.findIndex(({ stopId }, index) => index > startIndex && expandedEndStopIds.has(stopId));
    if (startIndex < 0 || endIndex <= startIndex) continue;
    const excludedNames = new Set([segment.from, segment.to, ...(segment.knownStops || [])].map(normalizeGTFSName));
    const intermediate = stopTimes.slice(startIndex + 1, endIndex)
      .map(({ stopId }) => stopsById.get(stopId))
      .filter(Boolean)
      .map((stop) => {
        const parent = stopsById.get(stop.parentStation);
        return parent?.name ? {
          ...stop,
          name: parent.name,
          localizedName: parent.localizedName,
          coordinates: stop.coordinates || parent.coordinates,
        } : stop;
      })
      .filter((stop) => !excludedNames.has(normalizeGTFSName(stop.name)));
    const uniqueStops = intermediate.filter((stop, index) => intermediate.findIndex(
      (candidate) => normalizeGTFSName(candidate.name) === normalizeGTFSName(stop.name),
    ) === index);
    matchingPatterns.push({
      trip,
      stops: uniqueStops,
      score: trip.routeScore * 1000 + trip.headsignScore * 100
        - (routeStopCount ? Math.abs(uniqueStops.length - routeStopCount) : 0),
    });
  }
  matchingPatterns.sort((first, second) => second.score - first.score);
  if (!matchingPatterns.length) return { stops: [], reason: 'trip_not_found' };
  if (!matchingPatterns[0].stops.length) return { stops: [], reason: 'no_intermediate_stops' };
  const best = matchingPatterns[0];
  const next = matchingPatterns[1];
  const bestNames = best.stops.map((stop) => normalizeGTFSName(stop.name)).join('|');
  const nextNames = next?.stops.map((stop) => normalizeGTFSName(stop.name)).join('|');
  if (next && next.score === best.score && nextNames !== bestNames) {
    return { stops: [], reason: 'ambiguous_trip' };
  }
  return {
    stops: best.stops.map((stop) => ({
      name: stop.localizedName || stop.name,
      canonicalName: stop.name,
      coordinates: stop.coordinates,
    })),
    source: getFeedSource(feed),
  };
}

async function lookupGTFSStops(segment) {
  const candidates = getCandidateFeeds(await getCatalog(), segment);
  if (!candidates.length) return { stops: [], source: null, reason: 'no_feed_coverage' };
  let readableFeedCount = 0;
  const reasons = [];
  for (const feed of candidates) {
    try {
      const result = await findStopsInFeed(feed, segment);
      readableFeedCount += 1;
      if (result?.stops.length) return result;
      if (result?.reason) reasons.push(result.reason);
    } catch (error) {
      if (error instanceof HttpsError) throw error;
      console.warn('Public GTFS feed lookup failed', cleanText(feed.id, 100), error.message);
    }
  }
  if (candidates.length && !readableFeedCount) {
    throw new HttpsError('unavailable', 'Nearby public GTFS feeds could not be downloaded or parsed.');
  }
  const reasonPriority = [
    'ambiguous_trip',
    'no_intermediate_stops',
    'trip_not_found',
    'endpoint_not_found',
    'line_not_found',
  ];
  return {
    stops: [],
    source: null,
    reason: reasonPriority.find((reason) => reasons.includes(reason)) || 'no_matching_data',
  };
}

exports.findGTFSStops = onCall({
  region: 'asia-east2',
  timeoutSeconds: 180,
  memory: '512MiB',
}, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Sign in before searching GTFS stops.');
  const segments = (Array.isArray(request.data?.segments) ? request.data.segments : [])
    .slice(0, 5)
    .map((segment, index) => {
      const coordinates = (value) => {
        const lat = Number(value?.lat);
        const lng = Number(value?.lng);
        return Number.isFinite(lat) && lat >= -90 && lat <= 90
          && Number.isFinite(lng) && lng >= -180 && lng <= 180 ? { lat, lng } : null;
      };
      return {
        segmentIndex: Number.isInteger(Number(segment?.segmentIndex)) ? Number(segment.segmentIndex) : index,
        service: cleanText(segment?.service, 120),
        vehicle: cleanText(segment?.vehicle, 80),
        lineShortName: cleanText(segment?.lineShortName, 80),
        lineName: cleanText(segment?.lineName, 120),
        headsign: cleanText(segment?.headsign, 120),
        language: cleanText(segment?.language, 35) || 'en',
        from: cleanText(segment?.from, 160),
        to: cleanText(segment?.to, 160),
        fromCoordinates: coordinates(segment?.fromCoordinates),
        toCoordinates: coordinates(segment?.toCoordinates),
        stopCount: Math.max(0, Math.min(100, Number(segment?.stopCount) || 0)),
        knownStops: (Array.isArray(segment?.knownStops) ? segment.knownStops : [])
          .slice(0, 20)
          .map((stop) => cleanText(stop, 120))
          .filter(Boolean),
      };
    })
    .filter((segment) => segment.from && segment.to && (segment.lineShortName || segment.lineName || segment.service)
      && segment.fromCoordinates && segment.toCoordinates);
  const segmentIndexes = new Set(segments.map((segment) => segment.segmentIndex));
  if (!segments.length || segmentIndexes.size !== segments.length) {
    throw new HttpsError('invalid-argument', 'Provide distinct GTFS line segments with endpoint names and coordinates.');
  }
  try {
    const results = await Promise.all(segments.map(async (segment) => ({
      segmentIndex: segment.segmentIndex,
      ...await lookupGTFSStops(segment),
    })));
    const sources = [...new Map(results.map(({ source }) => source).filter(Boolean)
      .map((source) => [source.url, source])).values()];
    return {
      segments: results.map(({ segmentIndex, stops, reason }) => ({ segmentIndex, stops, reason })),
      sources,
    };
  } catch (error) {
    if (error instanceof HttpsError) throw error;
    console.error('Public GTFS lookup failed', error);
    throw new HttpsError('unavailable', 'Public GTFS stop lookup failed.');
  }
});

exports.testHelpers = {
  addGTFSStopNameTranslation,
  distanceMeters,
  feedCoversSegment,
  getCandidateFeeds,
  cleanGTFSStopLabel,
  findStopsInFeed,
  matchesGTFSStop,
  matchesGTFSRouteMode,
  expandStationStopIds,
  normalizeGTFSName,
  parseGTFSFile,
  scoreRouteName,
};

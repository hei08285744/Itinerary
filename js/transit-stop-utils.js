const transitStopUtils = (() => {
  function normalizeName(stop) {
    return String(stop?.canonicalName || stop?.name || '')
      .normalize('NFKC')
      .replace(/^\[[A-Z0-9]{2,8}\]\s*/i, '')
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, '');
  }

  function haveSameTransitStopName(first, second) {
    const firstName = normalizeName(first);
    return Boolean(firstName && firstName === normalizeName(second));
  }

  function areSameTransitStop(first, second) {
    if (haveSameTransitStopName(first, second)) return true;

    const firstCoordinates = first?.coordinates;
    const secondCoordinates = second?.coordinates;
    const firstLat = Number(firstCoordinates?.lat);
    const firstLng = Number(firstCoordinates?.lng);
    const secondLat = Number(secondCoordinates?.lat);
    const secondLng = Number(secondCoordinates?.lng);
    if (![firstLat, firstLng, secondLat, secondLng].every(Number.isFinite)
      || Math.abs(firstLat) > 90 || Math.abs(secondLat) > 90
      || Math.abs(firstLng) > 180 || Math.abs(secondLng) > 180) return false;

    const meanLatitude = (firstLat + secondLat) / 2 * Math.PI / 180;
    const northSouthMeters = (firstLat - secondLat) * 111320;
    const eastWestMeters = (firstLng - secondLng) * 111320 * Math.cos(meanLatitude);
    return Math.hypot(northSouthMeters, eastWestMeters) <= 20;
  }

  function getFinalTransitStopPosition(stops, routePath) {
    if (stops.length > 1 && routePath?.length) return routePath.at(-1);
    return stops.at(-1)?.coordinates || null;
  }

  function getTransitRouteDurationSeconds(reportedDurationSeconds, segments = []) {
    const reportedDuration = Math.max(0, Number(reportedDurationSeconds) || 0);
    const segmentDuration = segments.reduce(
      (total, segment) => total + Math.max(0, Number(segment?.durationSeconds) || 0),
      0,
    );
    return Math.max(reportedDuration, segmentDuration);
  }

  return {
    areSameTransitStop,
    getFinalTransitStopPosition,
    getTransitRouteDurationSeconds,
    haveSameTransitStopName,
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = transitStopUtils;
if (typeof window !== 'undefined') window.transitStopUtils = transitStopUtils;

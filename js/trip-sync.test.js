const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const start = source.indexOf('function applyRemoteTrip(');
const end = source.indexOf('\nasync function connectActiveTrip(', start);

function setup() {
  const context = vm.createContext({
    state: { activeTripId: 'shared-trip', tripLibrary: [], activities: [], expenses: [], packingBoardItems: [] },
    selectedDayIndex: 2,
    getTripDays: () => ['2026-12-10', '2026-12-11', '2026-12-12'],
    activeOnlineMembers: { other: { name: 'Other member' } },
    window: { itinerarySync: { getUid: () => 'self' } },
    saveRevisionTripId: 'shared-trip', localSaveRevision: 0, syncedSaveRevision: 0,
    pendingRemoteTripId: '',
    applyingRemoteState: false, creatingTripDraft: false,
    captureAppScrollPosition: () => ({ appShellTop: 18, windowY: 240 }),
    restoreAppScrollPosition: (position) => { context.restoredScrollPosition = position; },
    legacyAttachmentConflictTrips: new Set(),
    hasUnmatchedLegacyAttachments: () => false,
    showLegacyAttachmentConflict: () => { context.conflictShown = true; },
    syncCurrentTripToLibrary: () => {},
    persistStateLocally: () => { context.persisted = true; },
    init: (skipCollaboration, selectedDate) => {
      context.rendered = true;
      context.selectedDateToRestore = selectedDate;
      context.selectedDayIndex = context.getTripDays().indexOf(selectedDate);
    },
    saveState: () => {},
    updateCollaborationStatus: (status) => { context.status = status; },
  });
  vm.runInContext(source.slice(start, end), context);
  return context;
}

const latest = {
  activities: [{ id: 'activity', title: 'Updated itinerary' }],
  expenses: [{ id: 'bill', amount: 42 }],
  members: ['Self', 'Other member'], packingBoardItems: [],
};

test('attachment warning can be dismissed per trip without removing sync protection', () => {
  const children = [];
  const warning = {
    hidden: true, dataset: {},
    set textContent(value) { this.message = value; children.length = 0; },
    appendChild: (child) => children.push(child),
  };
  const context = vm.createContext({
    state: { activeTripId: 'first-trip', language: 'en' },
    localBackupWarning: warning,
    legacyAttachmentConflictTrips: new Set(['first-trip']),
    document: { createElement: () => ({
      setAttribute(name, value) { this[name] = value; },
      addEventListener(name, callback) { this[name] = callback; },
    }) },
    openTripRecovery: () => { context.recoveryOpened = true; },
  });
  const helperStart = source.indexOf('function createNotificationDismissButton(');
  const helperEnd = source.indexOf('\nfunction updateNotificationCache(', helperStart);
  const warningStart = source.indexOf('const dismissedAttachmentConflictTrips =');
  const warningEnd = source.indexOf('\nconst tripRecoveryDialog', warningStart);
  vm.runInContext(source.slice(helperStart, helperEnd) + source.slice(warningStart, warningEnd), context);
  context.showLegacyAttachmentConflict();
  assert.equal(warning.hidden, false);
  assert.equal(children.length, 2);
  assert.equal(children[1].title, 'Dismiss sync warning for now');
  assert.equal(children[1]['aria-label'], children[1].title);
  children[1].click();
  assert.equal(warning.hidden, true);
  assert.equal(context.legacyAttachmentConflictTrips.has('first-trip'), true);
  context.showLegacyAttachmentConflict();
  assert.equal(warning.hidden, true);
  context.state.activeTripId = 'second-trip';
  context.showLegacyAttachmentConflict();
  assert.equal(warning.hidden, false);
  children[0].click();
  assert.equal(context.recoveryOpened, true);
});

test('live itinerary, bills and members update while another member is online', () => {
  const context = setup();
  context.applyRemoteTrip(latest);
  assert.deepEqual(context.state.activities, latest.activities);
  assert.deepEqual(context.state.expenses, latest.expenses);
  assert.deepEqual(context.state.members, latest.members);
  assert.equal(context.state.activeTripId, 'shared-trip');
  assert.equal(context.persisted, true);
  assert.equal(context.rendered, true);
  assert.notEqual(context.status, 'update');
});

test('returning member receives latest cloud trip on initial sync', () => {
  const context = setup();
  context.applyRemoteTrip(latest, true);
  assert.deepEqual(context.state.expenses, latest.expenses);
  assert.deepEqual(context.state.activities, latest.activities);
});

test('initial sync does not overwrite a completion with a pending local save', () => {
  const context = setup();
  context.state.activities = [{ id: 'done', completed: true }];
  context.localSaveRevision = 1;
  context.applyRemoteTrip({ ...latest, activities: [{ id: 'done', completed: false }] }, true);

  assert.deepEqual(context.state.activities, [{ id: 'done', completed: true }]);
  assert.equal(context.pendingRemoteTripId, 'shared-trip');
  assert.equal(context.rendered, undefined);
});

test('remote trip refresh preserves the currently selected date', () => {
  const context = setup();
  context.applyRemoteTrip(latest);
  assert.equal(context.selectedDateToRestore, '2026-12-12');
  assert.equal(context.selectedDayIndex, 2);
  assert.deepEqual(context.restoredScrollPosition, { appShellTop: 18, windowY: 240 });
});

test('pending local edits and unmatched attachments remain protected', () => {
  const context = setup();
  context.localSaveRevision = 1;
  context.applyRemoteTrip(latest);
  assert.equal(context.rendered, undefined);
  assert.equal(context.pendingRemoteTripId, 'shared-trip');
  context.localSaveRevision = 0;
  context.hasUnmatchedLegacyAttachments = () => true;
  context.applyRemoteTrip(latest);
  assert.equal(context.conflictShown, true);
  assert.equal(context.legacyAttachmentConflictTrips.has('shared-trip'), true);
  assert.equal(context.rendered, undefined);
});

const syncSource = fs.readFileSync(`${__dirname}/firebase-sync.js`, 'utf8');
const connectStart = syncSource.indexOf('  async function connect(');
const connectEnd = syncSource.indexOf('\n  async function save(', connectStart);

async function setupListener() {
  const received = [];
  let listener;
  let options;
  const context = vm.createContext({
    connectionGeneration: 0, remoteStateHandler: null, statusHandler: null,
    currentTripId: '', currentDocument: null, unsubscribe: null,
    presenceUnsubscribe: null, presenceInterval: null, clientId: 'self',
    isConfigured: () => true, initializeFirebase: async () => {},
    prepareTrip: async () => ({ access: true }), getUid: () => '',
    cleanState: (value) => JSON.parse(JSON.stringify(value)),
    updateStatus: (status) => { context.status = status; },
    firestore: { collection: () => ({ doc: () => ({
      onSnapshot: (nextOptions, callback) => {
        options = nextOptions;
        listener = callback;
        return () => {};
      },
    }) }) },
  });
  vm.runInContext(syncSource.slice(connectStart, connectEnd), context);
  await context.connect({ tripId: 'shared-trip', initialState: {},
    onRemoteState: (trip, initial) => received.push({ trip, initial }) });
  return { context, received, options, emit: (state, metadata = {}, updatedBy = 'other') => listener({
    exists: true, metadata, data: () => ({ state, updatedBy }),
  }) };
}

test('reconnect waits for server data, including metadata-only cache confirmation', async () => {
  const { context, received, options, emit } = await setupListener();
  assert.equal(options.includeMetadataChanges, true);
  await emit({ activities: [], expenses: [] }, { fromCache: true });
  assert.equal(received.length, 0);
  assert.equal(context.status, 'connecting');
  await emit(latest, { fromCache: false });
  assert.deepEqual(received, [{ trip: latest, initial: true }]);
  assert.equal(context.status, 'online');
});

test('initial server state is applied even when last saved by this browser', async () => {
  const { received, emit } = await setupListener();
  await emit(latest, { hasPendingWrites: true }, 'self');
  assert.equal(received.length, 0);
  await emit(latest, {}, 'self');
  assert.deepEqual(received, [{ trip: latest, initial: true }]);
  await emit(latest, {}, 'self');
  assert.equal(received.length, 1);
  await emit({ ...latest, members: ['New member'] });
  assert.equal(received.length, 2);
  assert.equal(received[1].initial, false);
});

test('a delayed snapshot from the previous trip cannot replace the active trip', async () => {
  const { context, received, emit } = await setupListener();
  context.currentTripId = 'different-trip';
  await emit(latest);
  assert.equal(received.length, 0);
});

test('post-save refresh fetches server state and ignores results after a trip switch', async () => {
  const { context, received } = await setupListener();
  const refreshStart = syncSource.indexOf('  async function refresh(');
  const refreshEnd = syncSource.indexOf('\n  async function saveRecoveredTrip(', refreshStart);
  vm.runInContext(syncSource.slice(refreshStart, refreshEnd), context);
  context.currentDocument.get = async (options) => {
    assert.equal(options.source, 'server');
    return { exists: true, data: () => ({ state: latest }) };
  };
  assert.equal(await context.refresh('shared-trip'), true);
  assert.deepEqual(received, [{ trip: latest, initial: false }]);
  context.currentDocument.get = async () => {
    context.currentTripId = 'different-trip';
    return { exists: true, data: () => ({ state: latest }) };
  };
  assert.equal(await context.refresh('shared-trip'), false);
  assert.equal(received.length, 1);
});

test('an update received during a local save is refreshed after saving finishes', async () => {
  const context = setup();
  let scheduledSave;
  let refreshCount = 0;
  Object.assign(context, {
    collaborationStarted: true, cloudSaveTimer: null, cloudSavePromise: Promise.resolve(),
    persistLastOpenedTripLanguage: () => {}, startNotificationListeners: () => {},
    notificationListenersTripId: '', persistStateLocally: () => true,
    clearTimeout: () => {}, setTimeout: (callback) => { scheduledSave = callback; },
    createTripSnapshot: () => ({ ...context.state }),
    flushPendingStorageAttachmentDeletions: () => {}, friendOverviewCache: { notifications: [] },
  });
  Object.assign(context.window.itinerarySync, {
    isConfigured: () => true,
    save: async () => {
      context.applyRemoteTrip(latest);
      assert.equal(context.rendered, undefined);
      return true;
    },
    refresh: async (tripId) => {
      assert.equal(tripId, 'shared-trip');
      assert.equal(context.localSaveRevision, context.syncedSaveRevision);
      refreshCount += 1;
      context.applyRemoteTrip(latest);
      return true;
    },
  });
  const saveStart = source.indexOf('function saveState(');
  const saveEnd = source.indexOf('\nfunction createTripId(', saveStart);
  vm.runInContext(source.slice(saveStart, saveEnd), context);
  context.saveState();
  scheduledSave();
  assert.equal(await context.cloudSavePromise, true);
  assert.equal(refreshCount, 1);
  assert.equal(context.pendingRemoteTripId, '');
  assert.deepEqual(context.state.expenses, latest.expenses);
  assert.equal(context.rendered, true);
});
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const markup = fs.readFileSync(`${__dirname}/../index.html`, 'utf8');
const start = source.indexOf('function openItineraryShareMenu() {');
const end = source.indexOf('\nfunction updatePinDigits', start);
const classes = new Set(['hidden']);
const headerClasses = new Set();
const attributes = new Map([['inert', '']]);
let closeCallback;
let focusedCopyButton = false;
let focusedShareButton = false;
const context = vm.createContext({
  itineraryShareMenuCloseTimer: null,
  itineraryShareMenu: {
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
    },
    removeAttribute: (name) => attributes.delete(name),
    setAttribute: (name, value) => attributes.set(name, value),
  },
  itineraryShareTripBtn: {
    setAttribute: (name, value) => attributes.set(name, value),
    focus: () => { focusedShareButton = true; },
  },
  itineraryShareCopyLinkBtn: {
    focus: () => { focusedCopyButton = true; },
  },
  itineraryShareMenuAnchor: {
    closest: () => ({
      classList: {
        add: (name) => headerClasses.add(name),
        remove: (name) => headerClasses.delete(name),
      },
    }),
  },
  requestAnimationFrame: (callback) => callback(),
  clearTimeout: () => {},
  window: {
    matchMedia: () => ({ matches: false }),
    setTimeout: (callback) => {
      closeCallback = callback;
      return 1;
    },
  },
});

vm.runInContext(source.slice(start, end), context);

test('share menu opens, closes accessibly, and restores focus', () => {
  assert.match(markup, /id="itineraryShareTripBtn"[^>]*aria-controls="itineraryShareMenu"[^>]*aria-expanded="false"/);
  assert.match(markup, /id="itineraryShareMenu" class="itinerary-share-menu hidden"[^>]*aria-hidden="true" inert/);
  assert.match(markup, /id="itineraryShareCopyLinkBtn"/);
  assert.match(markup, /id="itineraryShareQrBtn"/);
  assert.match(markup, /<button id="itineraryShareQrBtn"[^>]*>[\s\S]*?<i data-lucide="qr-code"/);

  context.openItineraryShareMenu();
  assert.equal(classes.has('is-open'), true);
  assert.equal(classes.has('hidden'), false);
  assert.equal(attributes.get('aria-hidden'), 'false');
  assert.equal(attributes.has('inert'), false);
  assert.equal(attributes.get('aria-expanded'), 'true');
  assert.equal(focusedCopyButton, true);
  assert.equal(headerClasses.has('is-share-menu-open'), true);

  context.closeItineraryShareMenu();
  assert.equal(classes.has('is-closing'), true);
  assert.equal(attributes.get('aria-hidden'), 'true');
  assert.equal(attributes.has('inert'), true);
  assert.equal(attributes.get('aria-expanded'), 'false');
  assert.equal(focusedShareButton, true);

  closeCallback();
  assert.equal(classes.has('hidden'), true);
  assert.equal(classes.has('is-closing'), false);
  assert.equal(headerClasses.has('is-share-menu-open'), false);
});

test('touch focus changes on a share option do not dismiss the menu before click', () => {
  class MockElement {
    closest(selector) {
      return selector === '.itinerary-share-menu-option' ? this : null;
    }
  }

  const start = source.indexOf("itineraryShareMenuAnchor.addEventListener('focusout', (event) => {");
  const nextListener = source.indexOf("tripMemberStrip.addEventListener('focusout'", start);
  const end = source.lastIndexOf('});', nextListener) + 3;
  let animationFrames = 0;
  let closes = 0;
  let focusoutHandler;
  const focusoutContext = vm.createContext({
    Element: MockElement,
    document: { body: {}, activeElement: {} },
    itineraryShareMenu: { classList: { contains: () => false } },
    itineraryShareMenuAnchor: {
      contains: () => false,
      addEventListener: (eventName, handler) => {
        assert.equal(eventName, 'focusout');
        focusoutHandler = handler;
      },
    },
    requestAnimationFrame: () => { animationFrames += 1; },
    closeItineraryShareMenu: () => { closes += 1; },
  });

  assert.notEqual(start, -1);
  assert.ok(end > start);
  vm.runInContext(source.slice(start, end), focusoutContext);
  focusoutHandler({ target: new MockElement(), relatedTarget: null });
  assert.equal(animationFrames, 0);
  assert.equal(closes, 0);
});

test('copy-link action starts sharing before closing the menu', () => {
  const calls = [];
  let clickHandler;
  const handlerStart = source.indexOf("itineraryShareCopyLinkBtn.addEventListener('click', () => {");
  const handlerEnd = source.indexOf('\n});', handlerStart) + '\n});'.length;
  const handlerContext = vm.createContext({
    itineraryShareCopyLinkBtn: {
      addEventListener: (eventName, handler) => {
        assert.equal(eventName, 'click');
        clickHandler = handler;
      },
    },
    shareActiveTripLink: () => {
      calls.push('share');
      return Promise.resolve();
    },
    closeItineraryShareMenu: (restoreFocus) => calls.push(`close:${restoreFocus}`),
  });

  assert.notEqual(handlerStart, -1);
  assert.ok(handlerEnd > handlerStart);
  vm.runInContext(source.slice(handlerStart, handlerEnd), handlerContext);
  clickHandler();

  assert.deepEqual(calls, ['share', 'close:false']);
});

test('QR option closes without stealing focus and opens the QR sheet', () => {
  const calls = [];
  let clickHandler;
  const handlerStart = source.indexOf("itineraryShareQrBtn.addEventListener('click', () => {");
  const handlerEnd = source.indexOf('\n});', handlerStart) + '\n});'.length;
  const shareButton = {};
  const handlerContext = vm.createContext({
    itineraryShareQrBtn: {
      addEventListener: (eventName, handler) => {
        assert.equal(eventName, 'click');
        clickHandler = handler;
      },
    },
    itineraryShareTripBtn: shareButton,
    closeItineraryShareMenu: (restoreFocus) => calls.push(`close:${restoreFocus}`),
    openProfileQr: (returnFocus) => calls.push(returnFocus === shareButton ? 'open-qr' : 'wrong-focus-target'),
  });

  assert.notEqual(handlerStart, -1);
  assert.ok(handlerEnd > handlerStart);
  vm.runInContext(source.slice(handlerStart, handlerEnd), handlerContext);
  clickHandler();

  assert.deepEqual(calls, ['close:false', 'open-qr']);
});

test('QR sheet becomes visible before its image is rendered', () => {
  const functionStart = source.indexOf('function openProfileQr(returnFocus = openProfileQrBtn) {');
  const functionEnd = source.indexOf('\nopenProfileQrBtn.addEventListener', functionStart);
  const calls = [];
  let modalVisible = false;
  const context = vm.createContext({
    profileQrReturnFocus: null,
    openProfileQrBtn: {},
    profileQrModal: {
      classList: {
        remove: (name) => {
          assert.equal(name, 'hidden');
          modalVisible = true;
          calls.push('show');
        },
      },
    },
    closeProfileQrBtn: {
      focus: (options) => {
        assert.equal(options?.preventScroll, true);
        calls.push('focus');
      },
    },
    renderProfileTripQr: () => calls.push(modalVisible ? 'render' : 'render-before-show'),
  });

  assert.notEqual(functionStart, -1);
  assert.ok(functionEnd > functionStart);
  vm.runInContext(source.slice(functionStart, functionEnd), context);
  context.openProfileQr();

  assert.deepEqual(calls, ['show', 'focus', 'render']);
});

test('share action uses the native share sheet or a visible URL prompt', async () => {
  const functionStart = source.indexOf('async function shareActiveTripLink() {');
  const functionEnd = source.indexOf('\nfunction openItineraryShareMenu', functionStart);
  const calls = [];
  const shareContext = vm.createContext({
    state: { language: 'en', tripName: 'Shared trip' },
    getActiveTripShareUrl: () => ({ toString: () => 'https://example.test/share/trip' }),
    itineraryShareTripBtn: { title: 'Share trip' },
    window: {
      itineraryNative: undefined,
      prompt: (label, url) => calls.push(['prompt', label, url]),
    },
    navigator: {
      share: (data) => {
        calls.push(['share', data.url]);
        return Promise.resolve();
      },
    },
  });

  assert.notEqual(functionStart, -1);
  assert.ok(functionEnd > functionStart);
  vm.runInContext(source.slice(functionStart, functionEnd), shareContext);
  await shareContext.shareActiveTripLink();
  assert.deepEqual(calls, [['share', 'https://example.test/share/trip']]);

  delete shareContext.navigator.share;
  await shareContext.shareActiveTripLink();
  assert.deepEqual(calls[1], ['prompt', 'Copy this trip link', 'https://example.test/share/trip']);
});

const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const start = source.indexOf('let modalPageScrollY = null;');
const end = source.indexOf('\nfunction addMobileSheetGrabbers()', start);

test('modal scroll lock fixes the page in place and restores its previous position', () => {
  let hasOpenModal = false;
  let scrollY = 527;
  const classes = new Set();
  const scrollCalls = [];
  const context = vm.createContext({
    document: {
      querySelector: () => (hasOpenModal ? {} : null),
      body: {
        classList: {
          add: (name) => classes.add(name),
          remove: (name) => classes.delete(name),
        },
      },
    },
    window: {
      get scrollY() {
        return scrollY;
      },
      scrollTo: (x, y) => {
        scrollCalls.push([x, y]);
        scrollY = y;
      },
    },
  });
  vm.runInContext(source.slice(start, end), context);

  hasOpenModal = true;
  context.syncModalPageScrollLock();
  assert.equal(classes.has('modal-page-scroll-locked'), true);

  scrollY = 0;
  context.syncModalPageScrollLock();
  assert.equal(classes.has('modal-page-scroll-locked'), true);

  hasOpenModal = false;
  context.syncModalPageScrollLock();
  assert.equal(classes.has('modal-page-scroll-locked'), false);
  assert.deepEqual(scrollCalls, [[0, 527]]);
});

test('mobile backdrop taps outside a sheet cannot activate a mis-targeted field', () => {
  const sheet = {
    getBoundingClientRect: () => ({ left: 10, right: 110, top: 20, bottom: 120 }),
    querySelector: () => null,
  };
  const overlay = { querySelector: () => sheet };
  const dismissed = [];
  const context = vm.createContext({
    Element: class {
      closest(selector) {
        return selector.startsWith('.flatpickr') ? null : overlay;
      }
    },
    document: {
      querySelector: () => overlay,
    },
    window: {
      matchMedia: () => ({ matches: true }),
    },
    dismissMobileSheet: (target) => dismissed.push(target),
  });
  const handlerStart = source.indexOf('function handleMobileModalBackdropClick(event) {');
  const handlerEnd = source.indexOf('\nfunction setMobileSheetCollapsed', handlerStart);
  vm.runInContext(source.slice(handlerStart, handlerEnd), context);

  let prevented = false;
  let stopped = false;
  context.handleMobileModalBackdropClick({
    isTrusted: true,
    detail: 1,
    target: new context.Element(),
    clientX: 50,
    clientY: 10,
    preventDefault: () => { prevented = true; },
    stopImmediatePropagation: () => { stopped = true; },
  });

  assert.equal(prevented, true);
  assert.equal(stopped, true);
  assert.deepEqual(dismissed, [sheet]);
});

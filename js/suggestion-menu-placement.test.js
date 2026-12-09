const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const start = source.indexOf('function getSuggestionMenuPlacement(');
const end = source.indexOf('\nfunction positionAppSelectWidget(', start);
const window = { innerHeight: 900 };
const context = vm.createContext({ window });
vm.runInContext(source.slice(start, end), context);
vm.runInContext(source.slice(end, source.indexOf('\nfunction refreshAppSelectWidget(', end)), context);

function place(top, bottom, menuHeight, sheet = null) {
  return context.getSuggestionMenuPlacement({
    getBoundingClientRect: () => ({ top, bottom }),
    closest: () => sheet && { getBoundingClientRect: () => sheet },
  }, menuHeight);
}

test('opens upward at the sheet edge even when the viewport has room below', () => {
  const result = place(460, 510, 250, { top: 100, bottom: 600 });
  assert.equal(result.opensUp, true);
  assert.equal(result.top, 206);
  assert.equal(result.height, 250);
});

test('keeps a short menu downward when it fits', () => {
  const result = place(460, 510, 60, { top: 100, bottom: 600 });
  assert.equal(result.opensUp, false);
  assert.equal(result.top, 514);
  assert.equal(result.height, 60);
});

test('caps long menus to the roomier side, including spaces smaller than 80px', () => {
  const result = place(460, 510, 500, { top: 100, bottom: 600 });
  assert.equal(result.opensUp, true);
  assert.equal(result.height, 348);
  assert.equal(result.top, 108);
  const cramped = place(130, 170, 250, { top: 100, bottom: 200 });
  assert.equal(cramped.height, 18);
});

test('respects keyboard viewport offsets and recalculates after viewport changes', () => {
  window.visualViewport = { offsetTop: 200, height: 360 };
  try {
    const result = place(460, 510, 250, { top: 100, bottom: 800 });
    assert.equal(result.opensUp, true);
    assert.equal(result.height, 248);
    assert.equal(result.top, 208);
  } finally {
    delete window.visualViewport;
  }
  assert.equal(place(460, 510, 250).opensUp, false);
});

test('shared select menus use the sheet bounds and reset their height on reposition', () => {
  const sheet = { top: 100, bottom: 600 };
  const widget = {
    trigger: {
      isConnected: true,
      getBoundingClientRect: () => ({ top: 460, bottom: 510, left: 20, width: 140 }),
      closest: () => ({ getBoundingClientRect: () => sheet }),
    },
    menu: { hidden: false, offsetHeight: 250, style: {} },
  };
  window.innerWidth = 375;
  context.positionAppSelectWidget(widget);
  assert.equal(widget.menu.style.top, '206px');
  assert.equal(widget.menu.style.maxHeight, '250px');
  sheet.top = 400;
  context.positionAppSelectWidget(widget);
  assert.equal(widget.menu.style.top, '514px');
  assert.equal(widget.menu.style.maxHeight, '78px');
  sheet.top = 100;
  context.positionAppSelectWidget(widget);
  assert.equal(widget.menu.style.maxHeight, '250px');
});

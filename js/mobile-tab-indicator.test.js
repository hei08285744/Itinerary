const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const start = source.indexOf('function updateAppTabIndicator() {');
const end = source.indexOf('\nmobileSettingsTab.addEventListener', start);
const positions = new Map();
const barBounds = { left: 20, width: 0 };
const tabBounds = { left: 220, width: 0 };
const activeTab = {
  getBoundingClientRect: () => tabBounds,
  querySelector: () => ({ outerHTML: '<svg></svg>' }),
};
const context = vm.createContext({
  appTabBar: {
    getBoundingClientRect: () => barBounds,
    style: { setProperty: (name, value) => positions.set(name, value) },
  },
  appTabIndicator: { innerHTML: '' },
  document: {
    activeElement: {},
    body: { dataset: { activeView: 'itinerary' } },
    querySelectorAll: () => [activeTab],
  },
  getComputedStyle: () => ({ display: 'block', scale: '1' }),
  mobileSettingsTab: {
    classList: { toggle() {} },
    matches: () => false,
    toggleAttribute() {},
  },
  window: { matchMedia: () => ({ matches: false }) },
});
vm.runInContext(source.slice(start, end), context);

test('tab indicator ignores hidden measurements and recalculates when visible', () => {
  context.updateAppTabIndicator();
  assert.equal(positions.has('--active-tab-x'), false);

  barBounds.width = 300;
  tabBounds.width = 60;
  context.updateAppTabIndicator();
  assert.equal(positions.get('--active-tab-x'), '230px');
});

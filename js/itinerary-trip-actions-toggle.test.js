const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const markup = fs.readFileSync(`${__dirname}/../index.html`, 'utf8');
const start = source.indexOf('if (itineraryTripActions && itineraryTripActionsToggle) {');
const end = source.indexOf('newTripBtn.addEventListener', start);
const classes = new Set();
const attributes = new Map();
const timers = [];
let clickHandler;
const itineraryTripActions = {
  classList: {
    add: (name) => classes.add(name),
    remove: (name) => classes.delete(name),
  },
  setAttribute: (name, value) => attributes.set(name, value),
};
const itineraryTripActionsToggle = {
  setAttribute: (name, value) => attributes.set(name, value),
  getAttribute: (name) => attributes.get(name),
  addEventListener: (name, handler) => {
    assert.equal(name, 'click');
    clickHandler = handler;
  },
};
const context = vm.createContext({
  itineraryTripActions,
  itineraryTripActionsToggle,
  window: {
    clearTimeout: () => {},
    matchMedia: () => ({ matches: false }),
    setTimeout: (callback, delay) => {
      timers.push({ callback, delay });
      return timers.length;
    },
  },
});

vm.runInContext(source.slice(start, end), context);

test('trip actions arrow hides and restores only the download/share controls', () => {
  assert.match(markup, /id="itineraryTripActionsToggle"[^>]*aria-controls="itineraryTripActions"/);
  assert.equal(attributes.get('aria-expanded'), 'true');
  assert.equal(itineraryTripActions.hidden, false);

  clickHandler();
  assert.equal(attributes.get('aria-expanded'), 'false');
  assert.equal(itineraryTripActions.inert, true);
  assert.equal(classes.has('is-collapsed'), true);
  assert.equal(timers.at(-1).delay, 180);

  timers.at(-1).callback();
  assert.equal(itineraryTripActions.hidden, true);

  clickHandler();
  assert.equal(attributes.get('aria-expanded'), 'true');
  assert.equal(itineraryTripActions.hidden, false);
  assert.equal(itineraryTripActions.inert, false);
  timers.at(-1).callback();
  assert.equal(classes.has('is-collapsed'), false);
});

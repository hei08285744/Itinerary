const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const markup = fs.readFileSync(`${__dirname}/../index.html`, 'utf8');
const start = source.indexOf('function setBookingDetailsExpanded(expanded) {');
const end = source.indexOf('\nfunction toggleShoppingDetails', start);
const attributes = new Map();
const fields = { hidden: true };
const context = vm.createContext({
  bookingDetailsToggle: {
    setAttribute: (name, value) => attributes.set(name, value),
  },
  bookingDetailsFields: fields,
});
vm.runInContext(source.slice(start, end), context);

test('booking details starts collapsed and can be expanded again', () => {
  assert.match(markup, /id="bookingDetailsToggle"[^>]*aria-expanded="false"[^>]*aria-controls="bookingDetailsFields"/);
  assert.match(markup, /id="bookingDetailsFields" class="booking-details-fields" hidden/);

  context.setBookingDetailsExpanded(false);
  assert.equal(attributes.get('aria-expanded'), 'false');
  assert.equal(fields.hidden, true);

  context.setBookingDetailsExpanded(true);
  assert.equal(attributes.get('aria-expanded'), 'true');
  assert.equal(fields.hidden, false);
});

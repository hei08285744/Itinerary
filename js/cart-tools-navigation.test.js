const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('Cart tool choices target separate Cart and Packing list views', () => {
  const cartView = html.match(/<section class="shopping-haul-card card app-view" data-app-view="([^"]+)"/)?.[1];
  const packingView = html.match(/<section class="trip-prep-card card app-view app-view-hidden" data-app-view="([^"]+)"/)?.[1];
  const choices = [...html.matchAll(/data-cart-view="([^"]+)"/g)].map((match) => match[1]);

  assert.equal(cartView, 'shopping');
  assert.equal(packingView, 'packing');
  assert.notEqual(cartView, packingView);
  assert.deepEqual(choices, ['shopping', 'packing']);
});

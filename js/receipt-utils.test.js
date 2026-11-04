const assert = require('node:assert/strict');
const test = require('node:test');
const { findReceiptAmountCandidates, normalizeReceiptAmount } = require('./receipt-utils');
const serverReceiptUtils = require('../functions/receipt-utils');

test('preserves receipt decimal zeros', () => {
  assert.equal(normalizeReceiptAmount('₩29.00'), '29.00');
});

test('normalizes comma and period grouping without changing cents', () => {
  assert.equal(normalizeReceiptAmount('$1,234.00'), '1234.00');
  assert.equal(normalizeReceiptAmount('€1.234,00'), '1234.00');
  assert.equal(normalizeReceiptAmount('12,50'), '12.50');
});

test('keeps integer amounts and rejects values without digits', () => {
  assert.equal(normalizeReceiptAmount('KRW 500'), '500');
  assert.equal(normalizeReceiptAmount('not available'), '');
  assert.equal(normalizeReceiptAmount('$20 or NT$500'), '20');
});

test('prefers the printed total over larger item amounts and preserves its cents', () => {
  const candidates = findReceiptAmountCandidates('Item 1,234.00\nTotal: 29.00');
  assert.equal(candidates[0].raw, '29.00');
  assert.equal(candidates[0].valueString, '29.00');
});

test('keeps the browser and Functions receipt parsers in sync', () => {
  const text = 'Item 1,234.00\nTotal: 29.00';
  assert.deepEqual(serverReceiptUtils.findReceiptAmountCandidates(text), findReceiptAmountCandidates(text));
  assert.equal(serverReceiptUtils.normalizeReceiptAmount('$1,234.00'), normalizeReceiptAmount('$1,234.00'));
});

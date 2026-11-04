const test = require('node:test');
const assert = require('node:assert/strict');
const { getTravelAdapterTypes } = require('./packing-adapter-utils');

test('uses plug types stated in destination guidance', () => {
  assert.deepEqual(getTravelAdapterTypes('Japan', {
    title: 'Power and voltage',
    details: 'Japan uses Type A and B outlets.',
  }), ['A', 'B']);
});

test('supports slash-separated and Oxford-comma plug types', () => {
  assert.deepEqual(getTravelAdapterTypes('Unknown', {
    title: 'Power',
    details: 'Common plug types: A/B and C, E, and F.',
  }), ['A', 'B', 'C', 'E', 'F']);
});

test('falls back to common plug types for recognized destinations', () => {
  assert.deepEqual(getTravelAdapterTypes('Kyoto, Japan', {}), ['A', 'B']);
  assert.deepEqual(getTravelAdapterTypes('London, UK', {}), ['G']);
  assert.deepEqual(getTravelAdapterTypes('Sydney, Australia', {}), ['I']);
});

test('does not guess plug types for unknown destinations', () => {
  assert.deepEqual(getTravelAdapterTypes('Somewhere', {}), []);
});

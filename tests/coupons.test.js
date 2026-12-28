'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeCouponCode, applyCouponDiscount } = require('../src/services/coupons');

test('normalizeCouponCode trims whitespace and uppercases code', () => {
  assert.equal(normalizeCouponCode('  save20  '), 'SAVE20');
  assert.equal(normalizeCouponCode('spring10'), 'SPRING10');
});

test('applyCouponDiscount subtracts percentage in minor units', () => {
  assert.equal(applyCouponDiscount(1000, 15), 850);
  assert.equal(applyCouponDiscount(500, 0), 500);
});

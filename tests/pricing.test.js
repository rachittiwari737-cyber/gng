'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  isZeroDecimal,
  convertFromUsdMinor,
  formatMoney,
  resolveCoupon,
  calculateQuote,
} = require('../src/services/pricing');

test('isZeroDecimal detects JPY and KRW', () => {
  assert.equal(isZeroDecimal('JPY'), true);
  assert.equal(isZeroDecimal('krw'), true);
  assert.equal(isZeroDecimal('USD'), false);
  assert.equal(isZeroDecimal('INR'), false);
});

test('convertFromUsdMinor converts two-decimal and zero-decimal currencies', () => {
  assert.equal(convertFromUsdMinor(1000, 'USD'), 1000);
  assert.equal(convertFromUsdMinor(1000, 'INR'), 84000);
  assert.equal(convertFromUsdMinor(1000, 'JPY'), 1520);
  assert.throws(() => convertFromUsdMinor(1000, 'ZZZ'), /Unsupported currency/);
});

test('formatMoney formats USD and JPY correctly', () => {
  assert.equal(formatMoney(1999, 'USD'), 'USD 19.99');
  assert.equal(formatMoney(1520, 'JPY'), 'JPY 1520');
});

test('resolveCoupon handles valid, expired, unknown, and minimum-not-met coupons', () => {
  assert.deepEqual(resolveCoupon('welcome10', 2000), {
    discountMinor: 200,
    appliedCode: 'WELCOME10',
    rejectedReason: null,
  });
  assert.equal(resolveCoupon('EXPIRED20', 5000).rejectedReason, 'coupon_expired');
  assert.equal(resolveCoupon('NOPE', 5000).rejectedReason, 'unknown_coupon');
  assert.equal(resolveCoupon('SAVE25', 1000).rejectedReason, 'minimum_not_met');
});

test('calculateQuote applies bulk discount, coupon, and tax in order', () => {
  const quote = calculateQuote(
    [{ quantity: 2, unitPriceMinor: 30000 }],
    { taxRate: 0.1, couponCode: 'WELCOME10', enableCoupons: true },
  );
  assert.equal(quote.subtotalMinor, 60000);
  assert.equal(quote.bulkDiscountMinor, 3000);
  assert.equal(quote.discountMinor, 8700);
  assert.equal(quote.taxMinor, 5130);
  assert.equal(quote.totalMinor, 56430);
  assert.equal(quote.appliedCoupon, 'WELCOME10');
});

'use strict';

/**
 * Pricing, coupon, tax, and multi-currency minor-unit helpers.
 */

const ZERO_DECIMAL_CURRENCIES = new Set(['JPY', 'KRW']);

const COUPONS = Object.freeze({
  WELCOME10: { type: 'percent', value: 10, minSubtotalMinor: 1000, active: true },
  SAVE25: { type: 'percent', value: 25, minSubtotalMinor: 5000, active: true },
  FLAT500: { type: 'fixed', value: 500, minSubtotalMinor: 2000, active: true },
  EXPIRED20: { type: 'percent', value: 20, minSubtotalMinor: 0, active: false },
});

const FX_FROM_USD = Object.freeze({
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84,
  JPY: 152,
});

function isZeroDecimal(currency) {
  return ZERO_DECIMAL_CURRENCIES.has(String(currency || 'USD').toUpperCase());
}

function roundMoney(value) {
  if (!Number.isFinite(value)) throw new Error('Money value must be finite');
  return Math.round(value);
}

function convertFromUsdMinor(usdCents, targetCurrency) {
  const code = String(targetCurrency || 'USD').toUpperCase();
  const rate = FX_FROM_USD[code];
  if (!rate) throw new Error(`Unsupported currency: ${code}`);
  if (!Number.isSafeInteger(usdCents) || usdCents < 0) {
    throw new Error('Invalid USD amount');
  }
  const usdMajor = usdCents / 100;
  return isZeroDecimal(code) ? roundMoney(usdMajor * rate) : roundMoney(usdMajor * rate * 100);
}

function formatMoney(amountMinor, currency = 'USD') {
  const code = String(currency || 'USD').toUpperCase();
  if (isZeroDecimal(code)) return `${code} ${roundMoney(amountMinor)}`;
  return `${code} ${(roundMoney(amountMinor) / 100).toFixed(2)}`;
}

function resolveCoupon(code, subtotalMinor) {
  if (!code) return { discountMinor: 0, appliedCode: null, rejectedReason: null };
  const normalized = String(code).trim().toUpperCase();
  const coupon = COUPONS[normalized];
  if (!coupon) {
    return { discountMinor: 0, appliedCode: null, rejectedReason: 'unknown_coupon' };
  }
  if (!coupon.active) {
    return { discountMinor: 0, appliedCode: null, rejectedReason: 'coupon_expired' };
  }
  if (subtotalMinor < coupon.minSubtotalMinor) {
    return { discountMinor: 0, appliedCode: null, rejectedReason: 'minimum_not_met' };
  }
  const raw =
    coupon.type === 'percent' ? (subtotalMinor * coupon.value) / 100 : coupon.value;
  return {
    discountMinor: Math.min(subtotalMinor, roundMoney(raw)),
    appliedCode: normalized,
    rejectedReason: null,
  };
}

function calculateQuote(items, { taxRate = 0.18, couponCode = null, enableCoupons = true } = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('At least one line item is required');
  }
  let subtotalMinor = 0;
  for (const item of items) {
    if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) {
      throw new Error('Item quantity must be a positive integer');
    }
    if (!Number.isSafeInteger(item.unitPriceMinor) || item.unitPriceMinor <= 0) {
      throw new Error('Item unitPriceMinor must be a positive integer');
    }
    subtotalMinor += item.quantity * item.unitPriceMinor;
  }

  // Automatic bulk tier discount for large orders
  let bulkDiscountMinor = 0;
  if (subtotalMinor >= 50000) {
    bulkDiscountMinor = roundMoney(subtotalMinor * 0.05);
  }

  const afterBulk = subtotalMinor - bulkDiscountMinor;
  const coupon = enableCoupons
    ? resolveCoupon(couponCode, afterBulk)
    : { discountMinor: 0, appliedCode: null, rejectedReason: couponCode ? 'coupons_disabled' : null };

  const discountMinor = Math.min(subtotalMinor, bulkDiscountMinor + coupon.discountMinor);
  const taxableMinor = Math.max(0, subtotalMinor - discountMinor);
  const taxMinor = roundMoney(taxableMinor * taxRate);
  const totalMinor = taxableMinor + taxMinor;

  return {
    subtotalMinor,
    bulkDiscountMinor,
    discountMinor,
    taxMinor,
    totalMinor,
    appliedCoupon: coupon.appliedCode,
    couponRejectedReason: coupon.rejectedReason,
  };
}

// Conflict branch helper: clamp currency amounts safely
function clampCurrencyAmount(amountMinor, minMinor, maxMinor) {
  if (!Number.isSafeInteger(amountMinor) || !Number.isSafeInteger(minMinor) || !Number.isSafeInteger(maxMinor)) {
    throw new Error('Currency bounds must be safe integers');
  }
  if (minMinor > maxMinor) {
    throw new Error('minMinor cannot exceed maxMinor');
  }
  return Math.min(maxMinor, Math.max(minMinor, amountMinor));
}

// Main pricing note: add currency guard
function isValidMinor(n) { return Number.isSafeInteger(n) && n >= 0; }

module.exports = {
  COUPONS,
  FX_FROM_USD,
  isZeroDecimal,
  roundMoney,
  convertFromUsdMinor,
  formatMoney,
  resolveCoupon,
  calculateQuote,
  clampCurrencyAmount,
  isValidMinor,
};

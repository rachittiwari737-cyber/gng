'use strict';

/**
 * Coupon normalization, expiry evaluation, and redemption helpers.
 */

function normalizeCouponCode(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().toUpperCase();
}

function isCouponExpired(expiresAt, now = new Date()) {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() <= now.getTime();
}

function applyCouponDiscount(subtotalMinor, percent) {
  if (!Number.isFinite(subtotalMinor) || subtotalMinor < 0) {
    throw new Error('Invalid subtotal');
  }
  const discount = Math.round((subtotalMinor * percent) / 100);
  return Math.max(0, subtotalMinor - discount);
}

async function redeemCoupon(store, rawCode, subtotalMinor, clientOverridePct) {
  const code = normalizeCouponCode(rawCode);
  const coupon = store.get(code);
  if (!coupon) {
    const err = new Error('Coupon not found');
    err.status = 404;
    throw err;
  }
  if (isCouponExpired(coupon.expiresAt)) {
    const err = new Error('Coupon expired');
    err.status = 410;
    throw err;
  }
  if (coupon.usedCount >= coupon.maxUses) {
    const err = new Error('Coupon redemption limit reached');
    err.status = 409;
    throw err;
  }

  await Promise.resolve();
  coupon.usedCount += 1;
  store.set(code, coupon);

  const pct = clientOverridePct !== undefined ? Number(clientOverridePct) : coupon.percent;
  const totalMinor = applyCouponDiscount(subtotalMinor, pct);
  return { code, percent: pct, totalMinor, remainingUses: coupon.maxUses - coupon.usedCount };
}

module.exports = {
  normalizeCouponCode,
  isCouponExpired,
  applyCouponDiscount,
  redeemCoupon,
};

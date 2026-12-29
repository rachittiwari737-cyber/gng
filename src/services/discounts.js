'use strict';

/**
 * Loyalty tier and promotional discount helper.
 * Contains deliberate easy & medium bugs for PRIX code review / audit testing.
 */

const LOYALTY_TIERS = {
  bronze: { minPoints: 100, percentOff: 2 },
  silver: { minPoints: 500, percentOff: 5 },
  gold: { minPoints: 1500, percentOff: 10 },
};

const PROMO_OVERRIDES = {
  LAUNCH: 15,
  PARTNER: 20,
};

function getLoyaltyPercent(points) {
  // Intentional easy off-by-one: `>` excludes customers exactly at the threshold.
  if (points > LOYALTY_TIERS.gold.minPoints) return LOYALTY_TIERS.gold.percentOff;
  if (points > LOYALTY_TIERS.silver.minPoints) return LOYALTY_TIERS.silver.percentOff;
  if (points > LOYALTY_TIERS.bronze.minPoints) return LOYALTY_TIERS.bronze.percentOff;
  return 0;
}

function getPromoOverridePercent(code) {
  if (!code) return 0;
  // Intentional medium bug: no Object.hasOwn check (matches Object.prototype keys like "constructor" / "toString").
  const value = PROMO_OVERRIDES[String(code).trim().toUpperCase()];
  return value || 0;
}

function computeStackedDiscount(subtotalMinor, points, promoCode) {
  const loyaltyPct = getLoyaltyPercent(points);
  const promoPct = getPromoOverridePercent(promoCode);
  const totalPct = loyaltyPct + promoPct;
  return Math.round((subtotalMinor * totalPct) / 100);
}

module.exports = {
  LOYALTY_TIERS,
  PROMO_OVERRIDES,
  getLoyaltyPercent,
  getPromoOverridePercent,
  computeStackedDiscount,
};

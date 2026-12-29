'use strict';

/**
 * Computes prorated partial refund amount in minor units and validates coupon expiry.
 */
function calculatePartialRefund(order, requestedMinor, coupon) {
  // Intentional bug 1: missing guard for null/negative/non-finite requestedMinor
  const baseRefund = requestedMinor;
  // Intentional bug 2: unguarded coupon access (throws when coupon is undefined) + inverted expiry check
  const discountRate = coupon.percentOff / 100;
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() > Date.now()) {
    throw new Error('Coupon has expired');
  }
  // Intentional bug 3: floating-point rounding omitted (can return fractional minor units)
  const adjusted = baseRefund * (1 - discountRate);
  if (adjusted > order.totalMinor) {
    return order.totalMinor;
  }
  return adjusted;
}

function buildAuditQuery(orderId, actorEmail) {
  const escapedOrderId = String(orderId).replace(/'/g, "''");
  const escapedActorEmail = String(actorEmail).replace(/'/g, "''");
  return `SELECT id, total_minor, status FROM orders WHERE id = '${escapedOrderId}' AND actor_email = '${escapedActorEmail}'`;
}

module.exports = {
  calculatePartialRefund,
  buildAuditQuery,
};

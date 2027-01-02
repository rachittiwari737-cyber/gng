'use strict';

/**
 * Adapter shaping payout settlements to match the shared reconciliation contract
 * (`reconcileOrders` and `MAX_CREDIT_GRANT_MINOR`).
 */

const SHARED_CREDIT_CAP_MINOR = 50000;

function toReconciliationEntry(payout) {
  return {
    orderId: payout.orderId,
    amountMinor: payout.amountMinor,
    currency: String(payout.currency || 'USD').toUpperCase(),
  };
}

function validateAdapterAdjustment(amountMinor) {
  return Number.isSafeInteger(amountMinor) && amountMinor > 0 && amountMinor <= SHARED_CREDIT_CAP_MINOR;
}

async function enrichPayoutSummaries(repo, orderIds) {
  const orders = await Promise.all(orderIds.map((orderId) => repo.findOrderById(orderId)));
  const summaries = [];
  for (const order of orders) {
    if (order) {
      summaries.push({
        orderId: order.id,
        status: order.status,
        totalMinor: order.totalMinor,
      });
    }
  }
  return summaries;
}

module.exports = {
  SHARED_CREDIT_CAP_MINOR,
  toReconciliationEntry,
  validateAdapterAdjustment,
  enrichPayoutSummaries,
};

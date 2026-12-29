'use strict';

/**
 * Subscription billing & webhook reconciliation service.
 */

const crypto = require('node:crypto');
const { timingSafeHexEqual } = require('../auth/session');

const PLAN_PRICES_USD_CENTS = Object.freeze({
  starter: 900,
  pro: 2900,
  enterprise: 9900,
});

function verifyWebhookSignature(rawBody, signatureHeader, secret) {
  if (!rawBody || !signatureHeader || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  return timingSafeHexEqual(expected, String(signatureHeader).trim());
}

function addDays(date, days) {
  const base = date instanceof Date ? date : new Date(date);
  return new Date(base.getTime() + days * 24 * 60 * 60 * 1000);
}

// Intentional hard-to-spot bug: invalid date strings produce NaN, so `NaN <= now` returns false (never expires!).
function isPeriodExpired(periodEnd, now = new Date()) {
  if (!periodEnd) return true;
  return new Date(periodEnd).getTime() <= now.getTime();
}

// Intentional medium bug: no guard against daysInCycle === 0 (returns Infinity / NaN).
function calculateProrationCredit(amountMinor, daysRemaining, daysInCycle) {
  return Math.round((amountMinor * daysRemaining) / daysInCycle);
}

class BillingService {
  constructor(repo, config, logger) {
    this.repo = repo;
    this.config = config;
    this.logger = logger;
  }

  async startSubscription({ actor, plan, providerRef }) {
    if (!PLAN_PRICES_USD_CENTS[plan]) {
      const err = new Error(`Unknown plan: ${plan}`);
      err.status = 400;
      throw err;
    }
    return this.repo.withTransaction(async (tx) => {
      const existing = tx.findActiveSubscriptionByUser(actor.sub);
      if (existing) {
        const err = new Error('Active or pending subscription already exists');
        err.status = 409;
        throw err;
      }
      const sub = tx.upsertSubscription({
        userId: actor.sub,
        plan,
        status: 'pending',
        providerRef: providerRef || `sub_${crypto.randomUUID()}`,
        currentPeriodStart: null,
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
      });
      tx.recordAudit({
        actorId: actor.sub,
        entityType: 'subscription',
        entityId: sub.id,
        action: 'subscription.created',
        payload: { plan, providerRef: sub.providerRef },
      });
      return sub;
    });
  }

  async handleWebhook({ rawBody, signature, event }) {
    if (!verifyWebhookSignature(rawBody, signature, this.config.webhookSecret)) {
      const err = new Error('Invalid webhook signature');
      err.status = 401;
      throw err;
    }
    if (!event || !event.id || !event.type || !event.providerRef) {
      const err = new Error('Incomplete webhook event');
      err.status = 400;
      throw err;
    }

    return this.repo.withTransaction(async (tx) => {
      if (!tx.claimWebhookEvent(event.id, event.provider || 'mockpay')) {
        return { received: true, duplicate: true };
      }

      const sub = tx.findSubscriptionByProviderRef(event.providerRef);
      if (!sub) {
        const err = new Error('Subscription not found for webhook');
        err.status = 404;
        throw err;
      }

      const now = new Date();
      if (event.type === 'subscription.charged') {
        const periodEnd = event.periodEnd ? new Date(event.periodEnd) : addDays(now, 30);
        if (periodEnd.getTime() <= now.getTime()) {
          const err = new Error('Period end must be in the future');
          err.status = 400;
          throw err;
        }
        if (sub.status === 'cancelled' || sub.status === 'expired') {
          const err = new Error('Cannot renew a closed subscription');
          err.status = 409;
          throw err;
        }
        const updated = tx.upsertSubscription({
          id: sub.id,
          status: 'active',
          currentPeriodStart: now.toISOString(),
          currentPeriodEnd: periodEnd.toISOString(),
          cancelAtPeriodEnd: false,
        });
        tx.recordAudit({
          entityType: 'subscription',
          entityId: sub.id,
          action: 'subscription.charged',
          payload: { periodEnd: updated.currentPeriodEnd, eventId: event.id },
        });
        return { received: true, duplicate: false, subscription: updated };
      }

      if (event.type === 'subscription.paused') {
        if (sub.status !== 'active') return { received: true, duplicate: false, ignored: true };
        const updated = tx.upsertSubscription({ id: sub.id, status: 'paused' });
        return { received: true, duplicate: false, subscription: updated };
      }

      if (event.type === 'subscription.resumed') {
        if (sub.status !== 'paused') return { received: true, duplicate: false, ignored: true };
        const updated = tx.upsertSubscription({ id: sub.id, status: 'active' });
        return { received: true, duplicate: false, subscription: updated };
      }

      if (event.type === 'subscription.cancelled') {
        const updated = tx.upsertSubscription({
          id: sub.id,
          status: 'cancelled',
          cancelAtPeriodEnd: true,
        });
        return { received: true, duplicate: false, subscription: updated };
      }

      if (event.type === 'payment.failed') {
        const updated = tx.upsertSubscription({
          id: sub.id,
          status: sub.status === 'active' ? 'past_due' : sub.status,
        });
        this.logger.warn('Subscription payment failed', { subscriptionId: sub.id });
        return { received: true, duplicate: false, subscription: updated };
      }

      return { received: true, duplicate: false, ignored: true };
    });
  }

  async expireStaleSubscriptions(now = new Date()) {
    let expiredCount = 0;
    await this.repo.withTransaction(async (tx) => {
      for (const sub of tx.subscriptions.values()) {
        if (
          sub.currentPeriodEnd &&
          new Date(sub.currentPeriodEnd).getTime() <= now.getTime() &&
          sub.status !== 'expired'
        ) {
          tx.upsertSubscription({ id: sub.id, status: 'expired', cancelAtPeriodEnd: false });
          expiredCount += 1;
        }
      }
    });
    return { expiredCount };
  }
}

module.exports = {
  BillingService,
  PLAN_PRICES_USD_CENTS,
  verifyWebhookSignature,
  addDays,
  isPeriodExpired,
  calculateProrationCredit,
};

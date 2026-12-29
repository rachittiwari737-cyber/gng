'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { loadConfig } = require('../src/config');
const { createLogger } = require('../src/utils/logger');
const { OrderFlowRepository } = require('../src/db/repository');
const { BillingService, addDays } = require('../src/services/billing');

function sign(rawBody, secret) {
  return crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
}

function setup() {
  const config = loadConfig({ ORDERFLOW_WEBHOOK_SECRET: 'webhook-test-secret-key' });
  const logger = createLogger({ level: 'silent', sink: () => {} });
  const repo = new OrderFlowRepository();
  const billing = new BillingService(repo, config, logger);
  return { config, repo, billing };
}

test('subscription lifecycle handles charge, dedup, pause, resume, and expiry', async () => {
  const { config, repo, billing } = setup();
  const actor = { sub: 'u-1', role: 'customer' };
  const sub = await billing.startSubscription({ actor, plan: 'pro', providerRef: 'sub_test_1' });
  assert.equal(sub.status, 'pending');

  // Double-subscribe blocked
  await assert.rejects(
    () => billing.startSubscription({ actor, plan: 'starter' }),
    /already exists/,
  );

  const periodEnd = addDays(new Date(), 30).toISOString();
  const chargeEvent = {
    id: 'evt_1',
    type: 'subscription.charged',
    provider: 'mockpay',
    providerRef: 'sub_test_1',
    periodEnd,
  };
  const raw = JSON.stringify(chargeEvent);
  const sig = sign(raw, config.webhookSecret);

  const first = await billing.handleWebhook({ rawBody: raw, signature: sig, event: chargeEvent });
  assert.equal(first.duplicate, false);
  assert.equal(first.subscription.status, 'active');

  const dup = await billing.handleWebhook({ rawBody: raw, signature: sig, event: chargeEvent });
  assert.equal(dup.duplicate, true);

  // Invalid signature rejected
  await assert.rejects(
    () => billing.handleWebhook({ rawBody: raw, signature: 'bad', event: chargeEvent }),
    /Invalid webhook signature/,
  );

  // Pause & resume
  const pauseEvent = { id: 'evt_2', type: 'subscription.paused', providerRef: 'sub_test_1' };
  const pauseRaw = JSON.stringify(pauseEvent);
  await billing.handleWebhook({
    rawBody: pauseRaw,
    signature: sign(pauseRaw, config.webhookSecret),
    event: pauseEvent,
  });
  assert.equal(repo.findSubscriptionById(sub.id).status, 'paused');

  const resumeEvent = { id: 'evt_3', type: 'subscription.resumed', providerRef: 'sub_test_1' };
  const resumeRaw = JSON.stringify(resumeEvent);
  await billing.handleWebhook({
    rawBody: resumeRaw,
    signature: sign(resumeRaw, config.webhookSecret),
    event: resumeEvent,
  });
  assert.equal(repo.findSubscriptionById(sub.id).status, 'active');

  // Expire past periodEnd
  const { expiredCount } = await billing.expireStaleSubscriptions(addDays(new Date(), 31));
  assert.equal(expiredCount, 1);
  assert.equal(repo.findSubscriptionById(sub.id).status, 'expired');
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig } = require('../src/config');
const { createLogger } = require('../src/utils/logger');
const { hashPassword } = require('../src/auth/session');
const { OrderFlowRepository } = require('../src/db/repository');
const { OrderService } = require('../src/services/orders');
const { BillingService } = require('../src/services/billing');
const { createApiHandler } = require('../src/routes/api');

function setup() {
  const config = loadConfig({ ORDERFLOW_RATE_LIMIT_PER_MIN: '20' });
  const logger = createLogger({ level: 'silent', sink: () => {} });
  const repo = new OrderFlowRepository();
  const orderService = new OrderService(repo, config, logger);
  const billingService = new BillingService(repo, config, logger);
  const handle = createApiHandler({ config, repo, orderService, billingService, logger });

  const user = repo.createUser({
    email: 'dev@example.com',
    passwordHash: hashPassword('password123'),
    role: 'customer',
  });
  const product = repo.createProduct({ sku: 'MS-01', name: 'Mouse', priceMinor: 2500, stock: 10 });
  return { handle, user, product };
}

test('health, login, product listing, and order creation work end-to-end', async () => {
  const { handle, product } = setup();

  const health = await handle({ method: 'GET', path: '/health' });
  assert.equal(health.status, 200);
  assert.equal(health.body.ok, true);

  const unauth = await handle({ method: 'GET', path: '/orders' });
  assert.equal(unauth.status, 401);

  const badLogin = await handle({
    method: 'POST',
    path: '/auth/login',
    body: { email: 'dev@example.com', password: 'wrong' },
  });
  assert.equal(badLogin.status, 401);

  const login = await handle({
    method: 'POST',
    path: '/auth/login',
    body: { email: 'dev@example.com', password: 'password123' },
  });
  assert.equal(login.status, 200);
  assert.ok(login.body.token);

  const products = await handle({ method: 'GET', path: '/products' });
  assert.equal(products.status, 200);
  assert.equal(products.body.total, 1);

  const createRes = await handle({
    method: 'POST',
    path: '/orders',
    headers: { authorization: `Bearer ${login.body.token}`, 'idempotency-key': 'order-key-1' },
    body: { items: [{ productId: product.id, quantity: 2 }], couponCode: 'WELCOME10' },
  });
  assert.equal(createRes.status, 201);
  assert.equal(createRes.body.order.status, 'pending');

  const listRes = await handle({
    method: 'GET',
    path: '/orders',
    headers: { authorization: `Bearer ${login.body.token}` },
  });
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.total, 1);

  const cancelRes = await handle({
    method: 'POST',
    path: `/orders/${createRes.body.order.id}/cancel`,
    headers: { authorization: `Bearer ${login.body.token}` },
    body: { reason: 'changed mind' },
  });
  assert.equal(cancelRes.status, 200);
  assert.equal(cancelRes.body.order.status, 'cancelled');
});

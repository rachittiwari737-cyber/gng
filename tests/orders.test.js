'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig } = require('../src/config');
const { createLogger } = require('../src/utils/logger');
const { OrderFlowRepository } = require('../src/db/repository');
const { OrderService } = require('../src/services/orders');

function setup() {
  const config = loadConfig({});
  const logger = createLogger({ level: 'silent', sink: () => {} });
  const repo = new OrderFlowRepository();
  const orderService = new OrderService(repo, config, logger);
  const product = repo.createProduct({ sku: 'kb-01', name: 'Keyboard', priceMinor: 5000, stock: 5 });
  const customer = { sub: 'user-1', role: 'customer' };
  const otherCustomer = { sub: 'user-2', role: 'customer' };
  const support = { sub: 'staff-1', role: 'support' };
  return { repo, orderService, product, customer, otherCustomer, support };
}

test('createOrder reserves stock and supports idempotent retries', async () => {
  const { repo, orderService, product, customer } = setup();
  const first = await orderService.createOrder({
    actor: customer,
    items: [{ productId: product.id, quantity: 2 }],
    couponCode: 'WELCOME10',
    idempotencyKey: 'idem-1',
  });
  const second = await orderService.createOrder({
    actor: customer,
    items: [{ productId: product.id, quantity: 2 }],
    couponCode: 'WELCOME10',
    idempotencyKey: 'idem-1',
  });

  assert.equal(first.duplicate, false);
  assert.equal(second.duplicate, true);
  assert.equal(first.order.id, second.order.id);
  assert.equal(repo.getProductById(product.id).stock, 3);
});

test('createOrder rolls back stock when an item exceeds inventory', async () => {
  const { repo, orderService, product, customer } = setup();
  await assert.rejects(
    () =>
      orderService.createOrder({
        actor: customer,
        items: [
          { productId: product.id, quantity: 2 },
          { productId: product.id, quantity: 10 },
        ],
      }),
    /Insufficient stock/,
  );
  assert.equal(repo.getProductById(product.id).stock, 5);
});

test('cancelOrder restores stock and blocks unauthorized users', async () => {
  const { repo, orderService, product, customer, otherCustomer } = setup();
  const { order } = await orderService.createOrder({
    actor: customer,
    items: [{ productId: product.id, quantity: 2 }],
  });

  await assert.rejects(
    () => orderService.cancelOrder({ actor: otherCustomer, orderId: order.id }),
    /Forbidden/,
  );

  const cancelled = await orderService.cancelOrder({ actor: customer, orderId: order.id });
  assert.equal(cancelled.status, 'cancelled');
  assert.equal(repo.getProductById(product.id).stock, 5);
});

test('refundOrder requires support/admin role and paid state', async () => {
  const { repo, orderService, product, customer, support } = setup();
  const { order } = await orderService.createOrder({
    actor: customer,
    items: [{ productId: product.id, quantity: 1 }],
  });

  await assert.rejects(
    () => orderService.refundOrder({ actor: customer, orderId: order.id }),
    /Forbidden/,
  );
  await assert.rejects(
    () => orderService.refundOrder({ actor: support, orderId: order.id }),
    /cannot be refunded from pending/,
  );

  await orderService.markPaid({ orderId: order.id, actorId: support.sub });
  const refunded = await orderService.refundOrder({ actor: support, orderId: order.id });
  assert.equal(refunded.status, 'refunded');
  assert.equal(repo.getProductById(product.id).stock, 5);
});

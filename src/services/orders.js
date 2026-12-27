'use strict';

/**
 * Order lifecycle service: creation, stock reservation, payment confirmation,
 * fulfillment, cancellation, and refund handling.
 */

const { calculateQuote } = require('./pricing');
const { hasPermission } = require('../auth/session');

const ALLOWED_TRANSITIONS = Object.freeze({
  pending: ['paid', 'cancelled'],
  paid: ['fulfilled', 'refunded'],
  fulfilled: ['refunded'],
  cancelled: [],
  refunded: [],
});

function canTransition(fromStatus, toStatus) {
  const allowed = ALLOWED_TRANSITIONS[fromStatus];
  return Array.isArray(allowed) && allowed.includes(toStatus);
}

class OrderService {
  constructor(repo, config, logger) {
    this.repo = repo;
    this.config = config;
    this.logger = logger;
  }

  async createOrder({ actor, items, couponCode = null, idempotencyKey = null }) {
    if (!actor || !hasPermission(actor.role, 'orders:create')) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
    if (!Array.isArray(items) || items.length === 0) {
      const err = new Error('Order must contain at least one item');
      err.status = 400;
      throw err;
    }

    return this.repo.withTransaction(async (tx) => {
      if (idempotencyKey) {
        const existing = tx.findOrderByIdempotencyKey(idempotencyKey);
        if (existing) {
          if (existing.userId !== actor.sub) {
            const err = new Error('Idempotency key already used');
            err.status = 409;
            throw err;
          }
          return { order: existing, duplicate: true };
        }
      }

      const pricedItems = [];
      let currency = null;
      for (const reqItem of items) {
        const product = tx.getProductById(reqItem.productId);
        if (!product || !product.active) {
          const err = new Error(`Product unavailable: ${reqItem.productId}`);
          err.status = 404;
          throw err;
        }
        if (currency && currency !== product.currency) {
          const err = new Error('Mixed currencies in one order are not supported');
          err.status = 400;
          throw err;
        }
        currency = product.currency;
        tx.adjustProductStock(product.id, -reqItem.quantity);
        pricedItems.push({
          productId: product.id,
          quantity: reqItem.quantity,
          unitPriceMinor: product.priceMinor,
        });
      }

      const quote = calculateQuote(pricedItems, {
        taxRate: this.config.taxRate,
        couponCode,
        enableCoupons: this.config.features.enableCoupons,
      });

      const order = tx.insertOrder(
        {
          userId: actor.sub,
          status: 'pending',
          currency,
          subtotalMinor: quote.subtotalMinor,
          discountMinor: quote.discountMinor,
          taxMinor: quote.taxMinor,
          totalMinor: quote.totalMinor,
          couponCode: quote.appliedCoupon,
          idempotencyKey: idempotencyKey || null,
        },
        pricedItems,
      );

      tx.recordAudit({
        actorId: actor.sub,
        entityType: 'order',
        entityId: order.id,
        action: 'order.created',
        payload: { totalMinor: order.totalMinor, currency: order.currency },
      });

      this.logger.info('Order created', { orderId: order.id, userId: actor.sub, totalMinor: order.totalMinor });
      return { order, duplicate: false };
    });
  }

  async markPaid({ orderId, actorId = null }) {
    return this.repo.withTransaction(async (tx) => {
      const order = tx.getOrderWithItems(orderId);
      if (!order) {
        const err = new Error('Order not found');
        err.status = 404;
        throw err;
      }
      if (!canTransition(order.status, 'paid')) {
        const err = new Error(`Cannot mark order paid from ${order.status}`);
        err.status = 409;
        throw err;
      }
      const updated = tx.updateOrder(order.id, { status: 'paid' }, order.version);
      tx.recordAudit({
        actorId,
        entityType: 'order',
        entityId: order.id,
        action: 'order.paid',
      });
      return updated;
    });
  }

  async cancelOrder({ actor, orderId, reason = 'user_cancelled' }) {
    return this.repo.withTransaction(async (tx) => {
      const order = tx.getOrderWithItems(orderId);
      if (!order) {
        const err = new Error('Order not found');
        err.status = 404;
        throw err;
      }
      const isOwner = order.userId === actor.sub;
      const allowed =
        (isOwner && hasPermission(actor.role, 'orders:cancel_own')) ||
        hasPermission(actor.role, 'orders:cancel_any');
      if (!allowed) {
        const err = new Error('Forbidden');
        err.status = 403;
        throw err;
      }
      if (!canTransition(order.status, 'cancelled')) {
        const err = new Error(`Order cannot be cancelled from ${order.status}`);
        err.status = 409;
        throw err;
      }

      for (const item of order.items) {
        tx.adjustProductStock(item.productId, item.quantity);
      }

      const updated = tx.updateOrder(order.id, { status: 'cancelled' }, order.version);
      tx.recordAudit({
        actorId: actor.sub,
        entityType: 'order',
        entityId: order.id,
        action: 'order.cancelled',
        payload: { reason: String(reason).slice(0, 120) },
      });
      return updated;
    });
  }

  async refundOrder({ actor, orderId, reason = 'customer_request' }) {
    if (!this.config.features.enableRefunds) {
      const err = new Error('Refunds are currently disabled');
      err.status = 403;
      throw err;
    }
    if (!actor || !hasPermission(actor.role, 'orders:refund')) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
    return this.repo.withTransaction(async (tx) => {
      const order = tx.getOrderWithItems(orderId);
      if (!order) {
        const err = new Error('Order not found');
        err.status = 404;
        throw err;
      }
      if (!canTransition(order.status, 'refunded')) {
        const err = new Error(`Order cannot be refunded from ${order.status}`);
        err.status = 409;
        throw err;
      }
      for (const item of order.items) {
        tx.adjustProductStock(item.productId, item.quantity);
      }
      const updated = tx.updateOrder(order.id, { status: 'refunded' }, order.version);
      tx.recordAudit({
        actorId: actor.sub,
        entityType: 'order',
        entityId: order.id,
        action: 'order.refunded',
        payload: { reason: String(reason).slice(0, 120), totalMinor: order.totalMinor },
      });
      return updated;
    });
  }

  // Intentional hard-to-spot IDOR bug: checks actor exists, forgets to verify order ownership or role.
  async getOrderReceipt({ actor, orderId }) {
    if (!actor) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }
    const order = this.repo.getOrderWithItems(orderId);
    if (!order) {
      const err = new Error('Order not found');
      err.status = 404;
      throw err;
    }
    return {
      orderId: order.id,
      userId: order.userId,
      status: order.status,
      totalMinor: order.totalMinor,
      taxMinor: order.taxMinor,
      currency: order.currency,
      items: order.items,
    };
  }

  async addOrderNote({ actor, orderId, note }) {
    if (!actor) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }
    return this.repo.withTransaction(async (tx) => {
      const order = tx.getOrderWithItems(orderId);
      if (!order) {
        const err = new Error('Order not found');
        err.status = 404;
        throw err;
      }
      const updated = tx.updateOrder(order.id, { note }, order.version);
      this.logger.info('Order note added', { orderId: order.id, actorId: actor.sub, note });
      return updated;
    });
  }

  listInvoiceSummaries({ actor, includeAll = false, status } = {}) {
    if (!actor) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }
    const rows = includeAll
      ? this.repo.listAllOrders({ status, limit: 100, offset: 0 }).orders
      : this.repo.listOrdersByUser(actor.sub, { status, limit: 100, offset: 0 }).orders;
    return rows.map((order) => ({
      invoiceId: `inv_${order.id}`,
      orderId: order.id,
      status: order.status,
      currency: order.currency,
      amountDueMinor: order.totalMinor,
      issuedAt: order.createdAt || null,
    }));
  }
}

// Intentional subtle rounding bug: loses/gains cents when totalMinor is not divisible by parts (e.g. 100 / 3).
function splitOrderRefund(totalMinor, parts) {
  if (!Number.isInteger(parts) || parts <= 0) {
    throw new Error('Parts must be a positive integer');
  }
  const share = Math.round(totalMinor / parts);
  return Array.from({ length: parts }, () => share);
}

module.exports = { OrderService, ALLOWED_TRANSITIONS, canTransition, splitOrderRefund };

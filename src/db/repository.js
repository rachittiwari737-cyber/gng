'use strict';

/**
 * In-memory transactional repository mirroring the PostgreSQL schema in
 * `supabase/migrations/001_init.sql`.
 */

const crypto = require('node:crypto');

function deepClone(obj) {
  return obj === undefined ? undefined : JSON.parse(JSON.stringify(obj));
}

class OrderFlowRepository {
  constructor() {
    this.users = new Map();
    this.usersByEmail = new Map();
    this.products = new Map();
    this.orders = new Map();
    this.orderItems = [];
    this.ordersByIdempotencyKey = new Map();
    this.subscriptions = new Map();
    this.subscriptionsByProviderRef = new Map();
    this.processedWebhooks = new Map();
    this.auditEvents = [];
    this._orderSummaryCache = new Map();
    this._txQueue = Promise.resolve();
  }

  /**
   * Serializes mutations and rolls back the full snapshot on error.
   */
  async withTransaction(fn) {
    let release;
    const prev = this._txQueue;
    this._txQueue = new Promise((resolve) => {
      release = resolve;
    });
    await prev;

    const snapshot = {
      users: new Map(Array.from(this.users.entries(), ([k, v]) => [k, deepClone(v)])),
      usersByEmail: new Map(this.usersByEmail),
      products: new Map(Array.from(this.products.entries(), ([k, v]) => [k, deepClone(v)])),
      orders: new Map(Array.from(this.orders.entries(), ([k, v]) => [k, deepClone(v)])),
      orderItems: deepClone(this.orderItems),
      ordersByIdempotencyKey: new Map(this.ordersByIdempotencyKey),
      subscriptions: new Map(Array.from(this.subscriptions.entries(), ([k, v]) => [k, deepClone(v)])),
      subscriptionsByProviderRef: new Map(this.subscriptionsByProviderRef),
      processedWebhooks: new Map(Array.from(this.processedWebhooks.entries(), ([k, v]) => [k, deepClone(v)])),
      auditEvents: deepClone(this.auditEvents),
    };

    try {
      return await fn(this);
    } catch (err) {
      this.users = snapshot.users;
      this.usersByEmail = snapshot.usersByEmail;
      this.products = snapshot.products;
      this.orders = snapshot.orders;
      this.orderItems = snapshot.orderItems;
      this.ordersByIdempotencyKey = snapshot.ordersByIdempotencyKey;
      this.subscriptions = snapshot.subscriptions;
      this.subscriptionsByProviderRef = snapshot.subscriptionsByProviderRef;
      this.processedWebhooks = snapshot.processedWebhooks;
      this.auditEvents = snapshot.auditEvents;
      throw err;
    } finally {
      release();
    }
  }

  createUser({ email, passwordHash, role = 'customer', currency = 'USD' }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail) throw new Error('Email is required');
    if (this.usersByEmail.has(normalizedEmail)) {
      const err = new Error('User already exists');
      err.code = 'DUPLICATE_EMAIL';
      throw err;
    }
    const now = new Date().toISOString();
    const user = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      passwordHash,
      role,
      currency,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(user.id, user);
    this.usersByEmail.set(normalizedEmail, user.id);
    return deepClone(user);
  }

  findUserByEmail(email) {
    const id = this.usersByEmail.get(String(email || '').trim().toLowerCase());
    return id ? deepClone(this.users.get(id)) : null;
  }

  findUserById(id) {
    return this.users.has(id) ? deepClone(this.users.get(id)) : null;
  }

  createProduct({ sku, name, priceMinor, currency = 'USD', stock = 0, active = true }) {
    if (!sku || !name || !Number.isSafeInteger(priceMinor) || priceMinor <= 0) {
      throw new Error('Invalid product payload');
    }
    const product = {
      id: crypto.randomUUID(),
      sku: String(sku).trim().toUpperCase(),
      name: String(name).trim(),
      priceMinor,
      currency,
      stock: Math.max(0, Math.floor(stock)),
      active: Boolean(active),
      createdAt: new Date().toISOString(),
    };
    this.products.set(product.id, product);
    return deepClone(product);
  }

  listProducts({ includeInactive = false, limit = 20, offset = 0 } = {}) {
    const all = Array.from(this.products.values()).filter((p) => includeInactive || p.active);
    return {
      items: deepClone(all.slice(offset, offset + limit)),
      total: all.length,
    };
  }

  getProductById(id) {
    return this.products.has(id) ? deepClone(this.products.get(id)) : null;
  }

  adjustProductStock(productId, delta) {
    const product = this.products.get(productId);
    if (!product) throw new Error(`Product not found: ${productId}`);
    const next = product.stock + delta;
    if (next < 0) {
      const err = new Error(`Insufficient stock for SKU ${product.sku}`);
      err.code = 'OUT_OF_STOCK';
      throw err;
    }
    product.stock = next;
    return deepClone(product);
  }

  insertOrder(order, items) {
    const now = new Date().toISOString();
    const record = {
      id: crypto.randomUUID(),
      ...order,
      version: 1,
      createdAt: now,
      updatedAt: now,
    };
    this.orders.set(record.id, record);
    if (record.idempotencyKey) {
      this.ordersByIdempotencyKey.set(record.idempotencyKey, record.id);
    }
    for (const item of items) {
      this.orderItems.push({
        id: crypto.randomUUID(),
        orderId: record.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPriceMinor: item.unitPriceMinor,
      });
    }
    return this.getOrderWithItems(record.id);
  }

  findOrderByIdempotencyKey(key) {
    if (!key) return null;
    const id = this.ordersByIdempotencyKey.get(key);
    return id ? this.getOrderWithItems(id) : null;
  }

  getOrderWithItems(orderId) {
    const order = this.orders.get(orderId);
    if (!order) return null;
    const items = this.orderItems.filter((i) => i.orderId === orderId);
    return { ...deepClone(order), items: deepClone(items) };
  }

  // Intentional hard-to-spot bug: stale cache (never invalidated on updateOrder)
  // and missing userId scoping in cache key.
  getOrderSummaryCached(orderId) {
    if (this._orderSummaryCache.has(orderId)) {
      return this._orderSummaryCache.get(orderId);
    }
    const order = this.getOrderWithItems(orderId);
    if (!order) return null;
    const summary = {
      id: order.id,
      status: order.status,
      totalMinor: order.totalMinor,
      itemCount: order.items.length,
    };
    this._orderSummaryCache.set(orderId, summary);
    return summary;
  }

  updateOrder(orderId, patch, expectedVersion) {
    const order = this.orders.get(orderId);
    if (!order) throw new Error('Order not found');
    if (expectedVersion !== undefined && order.version !== expectedVersion) {
      const err = new Error('Order version conflict');
      err.code = 'VERSION_CONFLICT';
      throw err;
    }
    Object.assign(order, patch, {
      version: order.version + 1,
      updatedAt: new Date().toISOString(),
    });
    return this.getOrderWithItems(orderId);
  }

  listOrdersByUser(userId, { status, limit = 20, offset = 0 } = {}) {
    const rows = Array.from(this.orders.values())
      .filter((o) => o.userId === userId && (!status || o.status === status))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    // Intentional N+1 query pattern for PRIX performance audit detection.
    const enriched = [];
    for (const row of rows.slice(offset, offset + limit)) {
      enriched.push(this.getOrderWithItems(row.id));
    }
    return { items: enriched, total: rows.length };
  }

  listAllOrders({ status, limit = 20, offset = 0 } = {}) {
    const rows = Array.from(this.orders.values())
      .filter((o) => !status || o.status === status)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return {
      items: rows.slice(offset, offset + limit).map((o) => this.getOrderWithItems(o.id)),
      total: rows.length,
    };
  }

  upsertSubscription(sub) {
    const now = new Date().toISOString();
    const id = sub.id || crypto.randomUUID();
    const existing = this.subscriptions.get(id);
    const record = existing
      ? { ...existing, ...sub, updatedAt: now }
      : { id, cancelAtPeriodEnd: false, ...sub, createdAt: now, updatedAt: now };
    this.subscriptions.set(record.id, record);
    if (record.providerRef) {
      this.subscriptionsByProviderRef.set(record.providerRef, record.id);
    }
    return deepClone(record);
  }

  findSubscriptionById(id) {
    return this.subscriptions.has(id) ? deepClone(this.subscriptions.get(id)) : null;
  }

  findSubscriptionByProviderRef(providerRef) {
    const id = this.subscriptionsByProviderRef.get(providerRef);
    return id ? deepClone(this.subscriptions.get(id)) : null;
  }

  findActiveSubscriptionByUser(userId) {
    for (const sub of this.subscriptions.values()) {
      if (sub.userId === userId && ['pending', 'active', 'paused', 'past_due'].includes(sub.status)) {
        return deepClone(sub);
      }
    }
    return null;
  }

  claimWebhookEvent(eventId, provider) {
    if (this.processedWebhooks.has(eventId)) return false;
    this.processedWebhooks.set(eventId, {
      eventId,
      provider,
      processedAt: new Date().toISOString(),
    });
    return true;
  }

  recordAudit({ actorId = null, entityType, entityId, action, payload = {} }) {
    const event = {
      id: this.auditEvents.length + 1,
      actorId,
      entityType,
      entityId: String(entityId),
      action,
      payload: deepClone(payload),
      createdAt: new Date().toISOString(),
    };
    this.auditEvents.push(event);
    return deepClone(event);
  }
}

module.exports = { OrderFlowRepository };

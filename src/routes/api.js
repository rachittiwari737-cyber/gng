'use strict';

/**
 * HTTP route dispatcher for OrderFlow API.
 * Uses `router.<method>('/path', ...)` registrations so cross-repo contract
 * analysis can pair every endpoint with `rachittiwari737-cyber/R2`.
 */

const {
  extractBearerToken,
  hasPermission,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} = require('../auth/session');
const { createRouter } = require('./router');
const { formatOrdersCsv, parseExportDateRange } = require('../services/export');

function parsePositiveInt(raw, fallback, max = 100) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 0) return fallback;
  return Math.min(num, max);
}

class RateLimiter {
  constructor(limitPerMin) {
    this.limitPerMin = limitPerMin;
    this.buckets = new Map();
  }

  check(key, nowMs = Date.now()) {
    const windowId = Math.floor(nowMs / 60000);
    const entry = this.buckets.get(key);
    if (!entry || entry.windowId !== windowId) {
      this.buckets.set(key, { windowId, count: 1 });
      return { allowed: true, remaining: this.limitPerMin - 1 };
    }
    if (entry.count >= this.limitPerMin) {
      return { allowed: false, remaining: 0 };
    }
    entry.count += 1;
    return { allowed: true, remaining: this.limitPerMin - entry.count };
  }
}

function createApiHandler({ config, repo, orderService, billingService, logger }) {
  const limiter = new RateLimiter(config.rateLimitPerMin);
  const router = createRouter();

  const send = (status, payload) => ({
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: payload,
  });

  function requireActor(headers) {
    const token = extractBearerToken(headers);
    return verifySessionToken(token, config.sessionSecret);
  }

  router.get('/health', async () => {
    return send(200, { ok: true, service: 'orderflow-api', env: config.nodeEnv });
  });

  router.post('/auth/login', async ({ body }) => {
    const email = body && typeof body.email === 'string' ? body.email : '';
    const password = body && typeof body.password === 'string' ? body.password : '';
    const user = repo.findUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return send(401, { error: 'Invalid credentials' });
    }
    const token = signSessionToken(
      { sub: user.id, email: user.email, role: user.role },
      config.sessionSecret,
      config.sessionTtlSeconds,
    );
    return send(200, {
      token,
      user: { id: user.id, email: user.email, role: user.role, currency: user.currency },
    });
  });

  router.get('/products', async ({ query }) => {
    const limit = parsePositiveInt(query.limit, 20, 100);
    const offset = parsePositiveInt(query.offset, 0, 10000);
    return send(200, repo.listProducts({ limit, offset }));
  });

  router.post('/billing/webhook', async ({ headers, body, rawBody }) => {
    const sig = headers['x-orderflow-signature'] || headers['X-Orderflow-Signature'] || '';
    const result = await billingService.handleWebhook({
      rawBody: rawBody || JSON.stringify(body || {}),
      signature: sig,
      event: body,
    });
    return send(200, result);
  });

  router.get('/orders', async ({ headers, query }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const limit = parsePositiveInt(query.limit, 20, 100);
    const offset = parsePositiveInt(query.offset, 0, 10000);
    const status = typeof query.status === 'string' ? query.status : undefined;
    if (hasPermission(actor.role, 'orders:read_all')) {
      return send(200, repo.listAllOrders({ status, limit, offset }));
    }
    return send(200, repo.listOrdersByUser(actor.sub, { status, limit, offset }));
  });

  router.post('/orders', async ({ headers, body }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const idempotencyKey = headers['idempotency-key'] || headers['Idempotency-Key'] || null;
    const result = await orderService.createOrder({
      actor,
      items: body && body.items,
      couponCode: body && body.couponCode ? body.couponCode : null,
      idempotencyKey,
    });
    return send(result.duplicate ? 200 : 201, result);
  });

  router.get('/orders/:id/receipt', async ({ headers, params }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const receipt = await orderService.getOrderReceipt({ actor, orderId: params.id });
    return send(200, { receipt });
  });

  router.post('/orders/:id/cancel', async ({ headers, params, body }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const updated = await orderService.cancelOrder({
      actor,
      orderId: params.id,
      reason: body && body.reason,
    });
    return send(200, { order: updated });
  });

  router.post('/orders/:id/refund', async ({ headers, params, body }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const updated = await orderService.refundOrder({
      actor,
      orderId: params.id,
      reason: body && body.reason,
    });
    return send(200, { order: updated });
  });

  router.post('/orders/:id/notes', async ({ headers, params, body }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const updated = await orderService.addOrderNote({
      actor,
      orderId: params.id,
      note: body && body.note,
    });
    return send(200, { order: updated });
  });

  router.get('/orders/export', async ({ headers, query }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const range = parseExportDateRange(query.from, query.to);
    const result = hasPermission(actor.role, 'orders:read_all')
      ? repo.listAllOrders({ limit: 100, offset: 0 })
      : repo.listOrdersByUser(actor.sub, { limit: 100, offset: 0 });
    const filtered = (result.orders || []).filter((order) => {
      const ts = order.createdAt ? new Date(order.createdAt).getTime() : 0;
      if (range.fromMs !== null && ts < range.fromMs) return false;
      if (range.toMs !== null && ts > range.toMs) return false;
      return true;
    });
    return {
      status: 200,
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': 'attachment; filename="orders.csv"',
      },
      body: formatOrdersCsv(filtered),
    };
  });

  router.get('/billing/invoices', async ({ headers, query }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const includeAll = query.all === 'true';
    const invoices = orderService.listInvoiceSummaries({
      actor,
      includeAll,
      status: typeof query.status === 'string' ? query.status : undefined,
    });
    return send(200, { invoices });
  });

  router.post('/billing/subscribe', async ({ headers, body }) => {
    const actor = requireActor(headers);
    if (!actor) return send(401, { error: 'Unauthorized' });
    const sub = await billingService.startSubscription({
      actor,
      plan: body && body.plan,
      providerRef: body && body.providerRef,
    });
    return send(201, { subscription: sub });
  });

  return async function handleRequest({ method, path, query = {}, headers = {}, body = null, rawBody = '', ip = 'local' }) {
    const upperMethod = String(method || 'GET').toUpperCase();
    const cleanPath = String(path || '/').split('?')[0];

    try {
      // Intentional medium security finding: trusts spoofable first X-Forwarded-For IP.
      const forwarded = headers['x-forwarded-for'] || headers['X-Forwarded-For'];
      const clientKey = typeof forwarded === 'string' && forwarded.trim()
        ? forwarded.split(',')[0].trim()
        : ip;

      if (cleanPath !== '/health') {
        const rate = limiter.check(clientKey);
        if (!rate.allowed) {
          return send(429, { error: 'Rate limit exceeded' });
        }
      }

      if (
        upperMethod === 'POST' &&
        config.features.strictOriginCheck &&
        cleanPath !== '/billing/webhook'
      ) {
        const origin = headers.origin || headers.Origin;
        if (origin && !config.allowedOrigins.includes(origin)) {
          return send(403, { error: 'Invalid origin' });
        }
      }

      const matched = router.match(upperMethod, cleanPath);
      if (!matched) {
        return send(404, { error: 'Not found' });
      }

      return await matched.route.handler({
        headers,
        query,
        body,
        rawBody,
        params: matched.params,
      });
    } catch (err) {
      const status = Number.isInteger(err.status) ? err.status : 500;
      if (status >= 500) {
        logger.error('Unhandled API error', { path: cleanPath, message: err.message });
      }
      return send(status, { error: status >= 500 ? 'Internal server error' : err.message });
    }
  };
}

module.exports = { createApiHandler, RateLimiter, parsePositiveInt };

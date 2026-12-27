'use strict';

/**
 * HTTP route dispatcher for OrderFlow API.
 * Implements authentication, origin checks, simple fixed-window rate limiting,
 * input validation, and structured JSON error responses.
 */

const {
  extractBearerToken,
  hasPermission,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} = require('../auth/session');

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

  return async function handleRequest({ method, path, query = {}, headers = {}, body = null, rawBody = '', ip = 'local' }) {
    const upperMethod = String(method || 'GET').toUpperCase();
    const cleanPath = String(path || '/').split('?')[0];

    const send = (status, payload) => ({
      status,
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: payload,
    });

    try {
      if (upperMethod === 'GET' && cleanPath === '/health') {
        return send(200, { ok: true, service: 'orderflow-api', env: config.nodeEnv });
      }

      const rate = limiter.check(ip);
      if (!rate.allowed) {
        return send(429, { error: 'Rate limit exceeded' });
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

      if (upperMethod === 'POST' && cleanPath === '/auth/login') {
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
      }

      if (upperMethod === 'GET' && cleanPath === '/products') {
        const limit = parsePositiveInt(query.limit, 20, 100);
        const offset = parsePositiveInt(query.offset, 0, 10000);
        return send(200, repo.listProducts({ limit, offset }));
      }

      if (upperMethod === 'POST' && cleanPath === '/billing/webhook') {
        const sig = headers['x-orderflow-signature'] || headers['X-Orderflow-Signature'] || '';
        const result = await billingService.handleWebhook({
          rawBody: rawBody || JSON.stringify(body || {}),
          signature: sig,
          event: body,
        });
        return send(200, result);
      }

      // Authenticated routes below
      const token = extractBearerToken(headers);
      const actor = verifySessionToken(token, config.sessionSecret);
      if (!actor) {
        return send(401, { error: 'Unauthorized' });
      }

      if (upperMethod === 'GET' && cleanPath === '/orders') {
        const limit = parsePositiveInt(query.limit, 20, 100);
        const offset = parsePositiveInt(query.offset, 0, 10000);
        const status = typeof query.status === 'string' ? query.status : undefined;
        if (hasPermission(actor.role, 'orders:read_all')) {
          return send(200, repo.listAllOrders({ status, limit, offset }));
        }
        return send(200, repo.listOrdersByUser(actor.sub, { status, limit, offset }));
      }

      if (upperMethod === 'POST' && cleanPath === '/orders') {
        const idempotencyKey = headers['idempotency-key'] || headers['Idempotency-Key'] || null;
        const result = await orderService.createOrder({
          actor,
          items: body && body.items,
          couponCode: body && body.couponCode ? body.couponCode : null,
          idempotencyKey,
        });
        return send(result.duplicate ? 200 : 201, result);
      }

      const cancelMatch = cleanPath.match(/^\/orders\/([^/]+)\/cancel$/);
      if (upperMethod === 'POST' && cancelMatch) {
        const updated = await orderService.cancelOrder({
          actor,
          orderId: cancelMatch[1],
          reason: body && body.reason,
        });
        return send(200, { order: updated });
      }

      const refundMatch = cleanPath.match(/^\/orders\/([^/]+)\/refund$/);
      if (upperMethod === 'POST' && refundMatch) {
        const updated = await orderService.refundOrder({
          actor,
          orderId: refundMatch[1],
          reason: body && body.reason,
        });
        return send(200, { order: updated });
      }

      if (upperMethod === 'POST' && cleanPath === '/billing/subscribe') {
        const sub = await billingService.startSubscription({
          actor,
          plan: body && body.plan,
          providerRef: body && body.providerRef,
        });
        return send(201, { subscription: sub });
      }

      return send(404, { error: 'Not found' });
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

'use strict';

/**
 * Runtime configuration loader for OrderFlow API.
 * Validates numeric bounds and falls back to safe development defaults.
 */

function parseNumber(raw, fallback, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const num = Number(raw);
  if (!Number.isFinite(num) || num < min || num > max) {
    throw new Error(`Invalid numeric config value: ${raw}`);
  }
  return num;
}

function parseBool(raw, fallback = false) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const norm = String(raw).trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(norm)) return true;
  if (['0', 'false', 'no', 'off'].includes(norm)) return false;
  return fallback;
}

function loadConfig(env = process.env) {
  const nodeEnv = String(env.NODE_ENV || 'development').toLowerCase();
  const isProd = nodeEnv === 'production';

  const sessionSecret = env.ORDERFLOW_SESSION_SECRET || (isProd ? '' : 'dev-only-session-secret-change-me');
  const webhookSecret = env.ORDERFLOW_WEBHOOK_SECRET || (isProd ? '' : 'dev-only-webhook-secret-change-me');

  if (isProd && sessionSecret.length < 32) {
    throw new Error('ORDERFLOW_SESSION_SECRET must be at least 32 characters in production');
  }
  if (isProd && webhookSecret.length < 16) {
    throw new Error('ORDERFLOW_WEBHOOK_SECRET must be at least 16 characters in production');
  }

  return {
    nodeEnv,
    isProd,
    port: parseNumber(env.PORT, 4000, { min: 1, max: 65535 }),
    sessionSecret,
    webhookSecret,
    sessionTtlSeconds: parseNumber(env.ORDERFLOW_SESSION_TTL_SEC, 3600 * 12, { min: 60, max: 86400 * 30 }),
    taxRate: parseNumber(env.ORDERFLOW_TAX_RATE, 0.18, { min: 0, max: 0.5 }),
    rateLimitPerMin: parseNumber(env.ORDERFLOW_RATE_LIMIT_PER_MIN, 60, { min: 1, max: 10000 }),
    features: {
      enableCoupons: parseBool(env.ORDERFLOW_ENABLE_COUPONS, true),
      enableRefunds: parseBool(env.ORDERFLOW_ENABLE_REFUNDS, true),
      strictOriginCheck: parseBool(env.ORDERFLOW_STRICT_ORIGIN, isProd),
    },
    allowedOrigins: String(env.ORDERFLOW_ALLOWED_ORIGINS || 'http://localhost:3000')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

module.exports = { loadConfig, parseNumber, parseBool };

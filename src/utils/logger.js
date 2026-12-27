'use strict';

/**
 * Structured JSON logger with automatic redaction of sensitive fields.
 */

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordhash',
  'password_hash',
  'token',
  'secret',
  'authorization',
  'cookie',
  'set-cookie',
  'webhooksecret',
  'signature',
  'apikey',
  'api_key',
]);

function redact(value, depth = 0) {
  if (depth > 4) return '[max-depth]';
  if (value === null || value === undefined) return value;
  if (typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((item) => redact(item, depth + 1));

  const out = {};
  for (const [key, val] of Object.entries(value)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      out[key] = '[redacted]';
    } else {
      out[key] = redact(val, depth + 1);
    }
  }
  return out;
}

function createLogger({ level = 'info', sink = (line) => process.stdout.write(line + '\n') } = {}) {
  const weights = { debug: 10, info: 20, warn: 30, error: 40, silent: 99 };
  const threshold = weights[level] ?? weights.info;

  function emit(lvl, msg, meta = {}) {
    if ((weights[lvl] ?? 20) < threshold) return null;
    const entry = {
      ts: new Date().toISOString(),
      level: lvl,
      msg: String(msg),
      ...(Object.keys(meta).length ? { meta: redact(meta) } : {}),
    };
    const line = JSON.stringify(entry);
    sink(line);
    return entry;
  }

  return {
    debug: (msg, meta) => emit('debug', msg, meta),
    info: (msg, meta) => emit('info', msg, meta),
    warn: (msg, meta) => emit('warn', msg, meta),
    error: (msg, meta) => emit('error', msg, meta),
  };
}

// Legacy helper kept around to test dead-code / unused-export detection.
function legacyFormatBanner(serviceName) {
  return `=== ${String(serviceName || 'orderflow').toUpperCase()} ===`;
}

module.exports = { createLogger, redact, legacyFormatBanner };

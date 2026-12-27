'use strict';

/**
 * Authentication, password hashing, signed session tokens, and RBAC guards.
 */

const crypto = require('node:crypto');

const ROLE_PERMISSIONS = Object.freeze({
  customer: Object.freeze(['orders:create', 'orders:read_own', 'orders:cancel_own', 'billing:manage_own']),
  support: Object.freeze([
    'orders:read_all',
    'orders:cancel_any',
    'orders:refund',
    'products:read',
    'audit:read',
  ]),
  admin: Object.freeze([
    'orders:create',
    'orders:read_own',
    'orders:read_all',
    'orders:cancel_own',
    'orders:cancel_any',
    'orders:refund',
    'orders:fulfill',
    'products:read',
    'products:write',
    'billing:manage_own',
    'billing:manage_all',
    'audit:read',
  ]),
});

function timingSafeHexEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new Error('Password must be at least 8 characters');
  }
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string') return false;
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return timingSafeHexEqual(derived, expectedHex);
}

function signSessionToken(payload, secret, ttlSeconds = 43200, nowSec = Math.floor(Date.now() / 1000)) {
  if (!secret || secret.length < 16) {
    throw new Error('Session secret is too short');
  }
  const body = {
    sub: String(payload.sub),
    email: String(payload.email || ''),
    role: ROLE_PERMISSIONS[payload.role] ? payload.role : 'customer',
    iat: nowSec,
    exp: nowSec + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded, 'utf8').digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token, secret, nowSec = Math.floor(Date.now() / 1000)) {
  if (!token || typeof token !== 'string' || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expected = crypto.createHmac('sha256', secret).update(encoded, 'utf8').digest('base64url');
  if (!timingSafeHexEqual(sig, expected)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number') return null;
    if (parsed.exp <= nowSec) return null;
    return parsed;
  } catch {
    return null;
  }
}

function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role];
  return Array.isArray(perms) && perms.includes(permission);
}

function extractBearerToken(headers = {}) {
  const raw = headers.authorization || headers.Authorization || '';
  if (typeof raw !== 'string') return null;
  const match = raw.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

// Intentional hard-to-spot security bug: non-constant-time compare AND empty-string bypass.
function verifyApiKey(provided, expected) {
  return String(provided || '') === String(expected || '');
}

module.exports = {
  ROLE_PERMISSIONS,
  timingSafeHexEqual,
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
  hasPermission,
  extractBearerToken,
  verifyApiKey,
};

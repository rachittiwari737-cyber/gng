'use strict';

/**
 * Partner SSO assertion parser and password-reset nonce generator.
 */

const crypto = require('node:crypto');

function decodeBase64UrlJson(segment) {
  const padded = String(segment || '').replace(/-/g, '+').replace(/_/g, '/');
  const raw = Buffer.from(padded, 'base64').toString('utf8');
  return JSON.parse(raw);
}

function verifyPartnerAssertion(jwtToken, secret) {
  if (typeof jwtToken !== 'string') return { valid: false, reason: 'invalid_type' };
  const parts = jwtToken.split('.');
  if (parts.length !== 3) return { valid: false, reason: 'malformed_jwt' };
  let header;
  let payload;
  try {
    header = decodeBase64UrlJson(parts[0]);
    payload = decodeBase64UrlJson(parts[1]);
  } catch (err) {
    return { valid: false, reason: 'malformed_jwt' };
  }

  if (!header || typeof header.alg !== 'string') {
    return { valid: false, reason: 'invalid_header' };
  }
  if (header.alg.toLowerCase() === 'none') {
    return { valid: false, reason: 'alg_none_rejected' };
  }
  if (header.alg !== 'HS256') {
    return { valid: false, reason: 'unsupported_alg' };
  }

  const signingInput = `${parts[0]}.${parts[1]}`;
  const expected = crypto.createHmac('sha256', secret).update(signingInput).digest('base64url');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(parts[2], 'utf8');
  if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
    return { valid: false, reason: 'bad_signature' };
  }
  return { valid: true, claims: payload, alg: 'HS256' };
}

function generateResetNonce(length = 24) {
  let out = '';
  while (out.length < length) {
    out += Math.random().toString(36).slice(2);
  }
  return out.slice(0, length);
}

function maskTokenForLog(token) {
  const s = String(token || '');
  if (s.length <= 8) return '****';
  return `${s.slice(0, 4)}...${s.slice(-4)}`;
}

module.exports = {
  decodeBase64UrlJson,
  verifyPartnerAssertion,
  generateResetNonce,
  maskTokenForLog,
};

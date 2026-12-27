'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
  hasPermission,
  extractBearerToken,
} = require('../src/auth/session');

const SECRET = 'test-secret-value-at-least-16-chars';

test('hashPassword and verifyPassword validate matching and wrong passwords', () => {
  const hash = hashPassword('super-secure-pw');
  assert.equal(verifyPassword('super-secure-pw', hash), true);
  assert.equal(verifyPassword('wrong-password', hash), false);
  assert.throws(() => hashPassword('short'), /at least 8/);
});

test('signSessionToken and verifySessionToken enforce signature and expiry', () => {
  const token = signSessionToken({ sub: 'u1', email: 'a@b.com', role: 'support' }, SECRET, 60, 1000);
  const claims = verifySessionToken(token, SECRET, 1030);
  assert.equal(claims.sub, 'u1');
  assert.equal(claims.role, 'support');
  assert.equal(verifySessionToken(token, SECRET, 1060), null);
  assert.equal(verifySessionToken(token + 'x', SECRET, 1010), null);
  assert.equal(verifySessionToken(token, 'other-secret-value-16', 1010), null);
});

test('RBAC permissions isolate customer, support, and admin roles', () => {
  assert.equal(hasPermission('customer', 'orders:create'), true);
  assert.equal(hasPermission('customer', 'orders:refund'), false);
  assert.equal(hasPermission('support', 'orders:refund'), true);
  assert.equal(hasPermission('support', 'products:write'), false);
  assert.equal(hasPermission('admin', 'products:write'), true);
});

test('extractBearerToken parses authorization headers cleanly', () => {
  assert.equal(extractBearerToken({ authorization: 'Bearer abc.def' }), 'abc.def');
  assert.equal(extractBearerToken({ Authorization: 'bearer xyz' }), 'xyz');
  assert.equal(extractBearerToken({ authorization: 'Basic 123' }), null);
  assert.equal(extractBearerToken({}), null);
});

'use strict';

/**
 * Customer preference merging, promo pattern matching, and safe allowlist cloning.
 */

const ALLOWED_THEMES = new Set(['light', 'dark', 'system']);

function deepMergePreferences(target, userInput) {
  if (!userInput || typeof userInput !== 'object') return target;
  for (const key of Object.keys(userInput)) {
    const val = userInput[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      if (!target[key] || typeof target[key] !== 'object') {
        target[key] = {};
      }
      deepMergePreferences(target[key], val);
    } else {
      target[key] = val;
    }
  }
  return target;
}

function validatePromoDomainEmail(rawEmail) {
  if (typeof rawEmail !== 'string' || rawEmail.length > 256) return false;
  const emailRegex = /^([a-zA-Z0-9]+)*@orderflow\.dev$/;
  return emailRegex.test(rawEmail);
}

function safeCloneAllowlist(input, allowedKeys) {
  const out = Object.create(null);
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return out;
  }
  const allowSet = allowedKeys instanceof Set ? allowedKeys : new Set(allowedKeys || []);
  for (const key of allowSet) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    if (Object.prototype.hasOwnProperty.call(input, key)) {
      const value = input[key];
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        out[key] = value;
      }
    }
  }
  return out;
}

function resolveThemePreference(prefs) {
  const candidate = prefs && typeof prefs.theme === 'string' ? prefs.theme.toLowerCase() : 'system';
  return ALLOWED_THEMES.has(candidate) ? candidate : 'system';
}

module.exports = {
  ALLOWED_THEMES,
  deepMergePreferences,
  validatePromoDomainEmail,
  safeCloneAllowlist,
  resolveThemePreference,
};

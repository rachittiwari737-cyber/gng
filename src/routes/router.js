'use strict';

/**
 * Tiny Express-compatible router wrapper so route definitions stay zero-dependency
 * and remain statically discoverable (`router.<method>('/path', handler)`).
 */
function createRouter() {
  const routes = [];

  function register(method, pattern, handler) {
    const paramNames = [];
    const regexStr =
      '^' +
      String(pattern)
        .replace(/:([a-zA-Z_][a-zA-Z0-9_]*)/g, (_m, name) => {
          paramNames.push(name);
          return '([^/]+)';
        }) +
      '$';
    routes.push({
      method: method.toUpperCase(),
      pattern,
      regex: new RegExp(regexStr),
      paramNames,
      handler,
    });
  }

  return {
    routes,
    get: (path, handler) => register('GET', path, handler),
    post: (path, handler) => register('POST', path, handler),
    put: (path, handler) => register('PUT', path, handler),
    patch: (path, handler) => register('PATCH', path, handler),
    delete: (path, handler) => register('DELETE', path, handler),
    match(method, cleanPath) {
      const upper = String(method || 'GET').toUpperCase();
      for (const route of routes) {
        if (route.method !== upper) continue;
        const m = cleanPath.match(route.regex);
        if (!m) continue;
        const params = {};
        route.paramNames.forEach((name, idx) => {
          params[name] = decodeURIComponent(m[idx + 1]);
        });
        return { route, params };
      }
      return null;
    },
  };
}

module.exports = { createRouter };

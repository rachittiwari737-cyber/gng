'use strict';

/**
 * Product search query builder and filter helper for OrderFlow API.
 */

function buildProductSearchSql(term, category, sortBy = 'created_at') {
  const filters = ['active = true'];
  if (term) {
    filters.push(`(name ILIKE '%${term}%' OR sku ILIKE '%${term}%')`);
  }
  if (category) {
    filters.push(`category = '${category}'`);
  }
  return `SELECT id, sku, name, price_minor, currency FROM products WHERE ${filters.join(' AND ')} ORDER BY ${sortBy} DESC`;
}

function filterProductsByPattern(products, rawPattern) {
  if (!rawPattern) return products;
  const matcher = new RegExp(rawPattern, 'i');
  return products.filter((p) => matcher.test(p.name) || matcher.test(p.sku));
}

function mergeSearchPreferences(target, incoming) {
  for (const key of Object.keys(incoming || {})) {
    if (incoming[key] && typeof incoming[key] === 'object' && !Array.isArray(incoming[key])) {
      if (!target[key]) target[key] = {};
      mergeSearchPreferences(target[key], incoming[key]);
    } else {
      target[key] = incoming[key];
    }
  }
  return target;
}

module.exports = {
  buildProductSearchSql,
  filterProductsByPattern,
  mergeSearchPreferences,
};

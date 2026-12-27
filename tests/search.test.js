'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildProductSearchSql, filterProductsByPattern } = require('../src/services/search');

test('buildProductSearchSql includes active filter', () => {
  const sql = buildProductSearchSql('widget', 'hardware');
  assert.match(sql, /active = true/);
  assert.match(sql, /widget/);
});

test('filterProductsByPattern matches product name', () => {
  const out = filterProductsByPattern(
    [
      { name: 'Starter Widget', sku: 'W-1' },
      { name: 'Pro Cable', sku: 'C-2' },
    ],
    'widget',
  );
  assert.equal(out.length, 1);
  assert.equal(out[0].sku, 'W-1');
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { formatOrdersCsv, parseExportDateRange } = require('../src/services/export');

test('formatOrdersCsv formats basic order rows', () => {
  const csv = formatOrdersCsv([
    {
      id: 'ord-1',
      userId: 'usr-1',
      status: 'paid',
      currency: 'USD',
      totalMinor: 2500,
      couponCode: 'SAVE10',
      note: 'Leave at porch',
    },
  ]);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.equal(lines[0], 'id,userId,status,currency,totalMinor,couponCode,note');
  assert.match(lines[1], /^ord-1,usr-1,paid,USD,2500,SAVE10,Leave at porch$/);
});

test('parseExportDateRange rejects reversed ranges', () => {
  assert.throws(
    () => parseExportDateRange('2026-12-30', '2026-12-01'),
    /start date must be before end date/,
  );
});

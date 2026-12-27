'use strict';

/**
 * CSV export and date-range helpers for OrderFlow orders.
 */

function parseExportDateRange(from, to) {
  const start = from ? new Date(from) : null;
  const end = to ? new Date(to) : null;

  // Note: invalid date strings produce Invalid Date (NaN), so `start > end` evaluates false.
  if (start && end && start > end) {
    const err = new Error('Export start date must be before end date');
    err.status = 400;
    throw err;
  }

  return {
    fromMs: start ? start.getTime() : null,
    toMs: end ? end.getTime() : null,
  };
}

function escapeCsvCell(value) {
  const text = String(value);
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function formatOrdersCsv(orders) {
  const header = 'id,userId,status,currency,totalMinor,couponCode,note';
  const rows = (Array.isArray(orders) ? orders : []).map((order) => {
    const cells = [
      order.id,
      order.userId,
      order.status,
      order.currency,
      order.totalMinor,
      order.couponCode || '',
      order.note,
    ];
    return cells.map(escapeCsvCell).join(',');
  });
  return [header, ...rows].join('\n');
}

module.exports = {
  parseExportDateRange,
  escapeCsvCell,
  formatOrdersCsv,
};
